/* Antipode テスト環境の設定。このファイルはテスト用リポジトリ（With-Arcturus-lab/antipode-test）にだけ置く。
   テスト用Supabaseプロジェクト（本番とは別の無料組織）につながる。公開してよい値だけを書く。 */
window.ANTIPODE_ENV = Object.freeze({
  name: 'test',
  places: [{ host: 'with-arcturus-lab.github.io', path: '/antipode-test/' }],
  supabaseUrl: 'https://hhsbeqfryhrjuaazojav.supabase.co',
  supabaseKey: 'sb_publishable_KwapMEeTrDT2HqPDqPzFvQ_9x9anmgy',
});
(() => {
  // 本番と同じドメインに置くので、端末に保存する名前の頭に「antipode-test:」をつけて本番と分ける
  const P = 'antipode-test:', S = Storage.prototype;
  for (const m of ['getItem', 'setItem', 'removeItem']) { const f = S[m]; S[m] = function (k, ...a) { return f.call(this, P + k, ...a); }; }
  // 検索エンジンに載せない
  const meta = document.createElement('meta'); meta.name = 'robots'; meta.content = 'noindex'; document.head.appendChild(meta);
  // 画面の上に「テスト版」と出す
  addEventListener('DOMContentLoaded', () => {
    const b = document.createElement('div'); b.id = 'testBadge'; b.textContent = 'テスト版';
    b.style.cssText = 'position:fixed;left:50%;top:0;transform:translateX(-50%);z-index:100000;background:#c0392b;color:#fff;font:700 11px/1 sans-serif;padding:3px 10px;border-radius:0 0 6px 6px;pointer-events:none';
    document.body.appendChild(b);
    document.title = 'Antipode テスト版';
  });
})();

/* 通信の件数を数える（テスト版だけ）。Realtime の WebSocket を出入りするフレームを種類ごとに数える。
   画面に出すには URL の末尾に ?count=1 をつける。数は window.__rt で見られる */
(() => {
  if (!/[?&]count=1/.test(location.search)) return;   // 数えるのは ?count=1 のときだけ（ふだんのテストには影響させない）
  const rt = window.__rt = { since: Date.now(), out: {}, in: {}, min: [] };
  const kind = d => {
    if (typeof d !== 'string') return 'binary';
    try { const m = JSON.parse(d); const ev = Array.isArray(m) ? m[3] : m.event; const p = Array.isArray(m) ? m[4] : m.payload;
      if (ev === 'broadcast') return 'broadcast:' + ((p && p.event) || '?');
      if (ev === 'presence') return 'presence:' + ((p && p.event) || '?');
      return ev; } catch (_) { return 'other'; }
  };
  const add = (box, k) => { box[k] = (box[k] || 0) + 1; };
  const WS = window.WebSocket;
  if (WS) {
    window.WebSocket = function (url, proto) {
      const ws = proto === undefined ? new WS(url) : new WS(url, proto);
      const send = ws.send.bind(ws);
      ws.send = d => { add(rt.out, kind(d)); return send(d); };
      ws.addEventListener('message', e => add(rt.in, kind(e.data)));
      return ws;
    };
    window.WebSocket.prototype = WS.prototype;
    Object.assign(window.WebSocket, { CONNECTING: 0, OPEN: 1, CLOSING: 2, CLOSED: 3 });
  }
  const sum = box => Object.entries(box).filter(([k]) => /^(broadcast|presence|binary)/.test(k)).reduce((a, [, v]) => a + v, 0);
  let last = { o: 0, i: 0 };
  setInterval(() => { const o = sum(rt.out), i = sum(rt.in); rt.min.push({ t: new Date().toTimeString().slice(0, 5), out: o - last.o, in: i - last.i }); if (rt.min.length > 180) rt.min.shift(); last = { o, i }; }, 60000);
  addEventListener('DOMContentLoaded', () => {
    const el = document.createElement('pre'); el.id = 'rtCount';
    el.style.cssText = 'position:fixed;right:4px;top:22px;z-index:100000;margin:0;padding:5px 7px;font:10px/1.35 monospace;color:#cfe;background:rgba(0,0,0,.75);border-radius:6px;pointer-events:none;white-space:pre';
    document.body.appendChild(el);
    setInterval(() => {
      const m = Math.max(1, (Date.now() - rt.since) / 60000), o = sum(rt.out), i = sum(rt.in);
      const lst = (box) => Object.entries(box).filter(([k]) => /^(broadcast|presence|binary)/.test(k)).map(([k, v]) => '  ' + k + ' ' + v).join('\n');
      const pm = rt.min.slice(-1)[0];
      el.textContent = '送信 ' + o + '  受信 ' + i + '  (' + m.toFixed(1) + '分)\n直近1分 送' + (pm ? pm.out : '-') + ' 受' + (pm ? pm.in : '-') + '\n送信の内訳\n' + lst(rt.out) + '\n受信の内訳\n' + lst(rt.in);
    }, 1000);
  });
})();
