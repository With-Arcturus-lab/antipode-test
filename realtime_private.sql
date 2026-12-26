-- =====================================================================
-- Realtime の非公開化（private チャンネル）
-- まずテスト用プロジェクトで実行する。本番は承認を得てから
-- 既存の表・関数はそのまま。足すのは、列1つ・表1つ・関数・トリガー・ポリシーだけ
-- このSQLを流しても、今の（公開チャンネルを使う）アプリはそのまま動く
-- 戻すときは realtime_private_rollback.sql
-- =====================================================================

-- 1) 家族の部屋：チャンネルの鍵（招待コードとは別。メンバーが減ったときだけ変わる）
alter table public.family_rooms add column if not exists channel_key uuid not null default gen_random_uuid();
create unique index if not exists family_rooms_channel_key on public.family_rooms(channel_key);
create index if not exists family_members_account on public.family_members(account_id);

-- メンバーが減ったら鍵を作り直す（自分で抜ける・アカウント削除・自動の片づけ、どの道でも）
create or replace function public.rotate_family_key() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  update public.family_rooms set channel_key = gen_random_uuid() where id = old.room_id;
  return old;
end $$;
drop trigger if exists family_member_left on public.family_members;
create trigger family_member_left after delete on public.family_members
  for each row execute function public.rotate_family_key();

-- my_families に 'key'（今のチャンネルの鍵）を足す。メンバーにだけ返るのは今と同じ
create or replace function public.my_families() returns json
language sql stable security definer set search_path = public as $$
  select coalesce(json_agg(json_build_object(
    'id', r.id, 'code', r.invite_code, 'key', r.channel_key,
    'members', (select json_agg(json_build_object('user_id', a.user_id, 'nickname', m2.nickname, 'animal', a.animal, 'me', a.id = public.my_account()) order by m2.joined_at)
                from public.family_members m2 join public.accounts a on a.id = m2.account_id where m2.room_id = r.id)
  ) order by m.joined_at), '[]')
  from public.family_members m join public.family_rooms r on r.id = m.room_id
  where m.account_id = public.my_account()
$$;

-- 2) 2人の部屋：席（アカウントごと、最大2つ）
create table if not exists public.room_seats (
  topic      text not null,
  account_id uuid not null references public.accounts(id) on delete cascade,
  at         timestamptz not null default now(),
  primary key (topic, account_id)
);
alter table public.room_seats enable row level security;
revoke all on public.room_seats from anon, authenticated;

create or replace function public.claim_room(t text) returns boolean
language plpgsql security definer set search_path = public as $$
declare acc uuid := public.my_account();
begin
  if acc is null or t is null or t !~ '^room:[A-Za-z0-9_-]{6,120}$' then return false; end if;
  perform pg_advisory_xact_lock(hashtext(t));   -- 同時に3人来ても2席まで
  if exists (select 1 from public.room_seats where topic = t and account_id = acc) then return true; end if;
  if (select count(*) from public.room_seats where topic = t) >= 2 then return false; end if;
  insert into public.room_seats(topic, account_id) values (t, acc);
  return true;
end $$;

-- 3) チャンネルに入れるかどうか（ポリシーから呼ぶ）
--   world・談話室：ログインしている端末（匿名ログインを含む）
--   家族の部屋：その部屋のメンバーで、鍵が今のものと一致するときだけ
--   2人の部屋：先に席を取った2アカウントだけ
create or replace function public.rt_allowed(t text) returns boolean
language sql stable security definer set search_path = public as $$
  select case
    when t is null then false
    when t = 'world' or t ~ '^coffee:[0-9]{1,3}$' then auth.uid() is not null
    when t ~ '^family:[0-9a-f-]{36}$' then exists (
      select 1 from public.family_members m join public.family_rooms r on r.id = m.room_id
      where m.account_id = public.my_account() and r.channel_key::text = substr(t, 8))
    when t ~ '^room:' then exists (
      select 1 from public.room_seats s where s.topic = t and s.account_id = public.my_account())
    else false
  end
$$;

-- 4) realtime.messages のポリシー（非公開チャンネルにだけ効く。RLSはもともと有効）
drop policy if exists "antipode receive" on realtime.messages;
drop policy if exists "antipode send" on realtime.messages;
create policy "antipode receive" on realtime.messages for select to authenticated
  using (realtime.messages.extension in ('broadcast', 'presence') and public.rt_allowed((select realtime.topic())));
create policy "antipode send" on realtime.messages for insert to authenticated
  with check (realtime.messages.extension in ('broadcast', 'presence') and public.rt_allowed((select realtime.topic())));

-- 5) 権限：関数を使えるのは、ログインしている端末だけ
revoke all on function public.claim_room(text), public.rt_allowed(text), public.rotate_family_key() from public, anon;
grant execute on function public.claim_room(text), public.rt_allowed(text) to authenticated;
revoke all on function public.my_families() from public, anon;
grant execute on function public.my_families() to authenticated;

-- 6) 片づけ：1日より古い席を、毎日消す
do $$
begin
  create extension if not exists pg_cron;
  perform cron.schedule('antipode-room-seats', '27 4 * * *', $c$delete from public.room_seats where at < now() - interval '1 day'$c$);
exception when others then
  raise notice '席の自動の片づけを登録できませんでした（pg_cron が使えません）：%', sqlerrm;
end $$;
