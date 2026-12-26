-- =====================================================================
-- Realtime の非公開化を戻す（realtime_private.sql で足したものを消す）
-- 先に Realtime Settings の「Allow public access」をオンに戻し、前のアプリに戻してから流す
-- 既存のアカウント・記録・家族の部屋は消えない
-- =====================================================================
drop policy if exists "antipode receive" on realtime.messages;
drop policy if exists "antipode send" on realtime.messages;

do $$ begin perform cron.unschedule('antipode-room-seats'); exception when others then null; end $$;

drop function if exists public.rt_allowed(text);
drop function if exists public.claim_room(text);
drop table if exists public.room_seats;

drop trigger if exists family_member_left on public.family_members;
drop function if exists public.rotate_family_key();

-- my_families を、鍵を返さない元の形に戻す
create or replace function public.my_families() returns json
language sql stable security definer set search_path = public as $$
  select coalesce(json_agg(json_build_object(
    'id', r.id, 'code', r.invite_code,
    'members', (select json_agg(json_build_object('user_id', a.user_id, 'nickname', m2.nickname, 'animal', a.animal, 'me', a.id = public.my_account()) order by m2.joined_at)
                from public.family_members m2 join public.accounts a on a.id = m2.account_id where m2.room_id = r.id)
  ) order by m.joined_at), '[]')
  from public.family_members m join public.family_rooms r on r.id = m.room_id
  where m.account_id = public.my_account()
$$;

drop index if exists public.family_rooms_channel_key;
alter table public.family_rooms drop column if exists channel_key;
-- family_members_account の索引は残しても害はない（消すなら次の行）
-- drop index if exists public.family_members_account;
