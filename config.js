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

/* 通信の件数を数える（テスト版だけ・URLに ?count=1 のときだけ）。Realtime の WebSocket を出入りするフレームを数える。
   ・Broadcast（向きなど。binary のフレーム）と Presence（presence / presence_state / presence_diff）を分けて数える
   ・トークン更新（access_token の送信）と、つなぎ直し（WebSocket を開いた回数）も数える
   ・フレーム数は料金上の件数とは同じではない。料金の比較は Supabase の使用量画面と見比べて行う */
(() => {
  if (!/[?&]count=1/.test(location.search)) return;
  const hm = () => new Date().toTimeString().slice(0, 5);
  const rt = window.__rt = { since: Date.now(), out: {}, in: {}, min: [], sockets: 0, tokens: 0, tokenAt: [], opens: [] };
  const kind = d => {
    if (typeof d !== 'string') return 'binary';
    try { const m = JSON.parse(d); const ev = Array.isArray(m) ? m[3] : m.event; const p = Array.isArray(m) ? m[4] : m.payload;
      if (ev === 'broadcast') return 'broadcast:' + ((p && p.event) || '?');
      if (ev === 'presence') return 'presence:' + ((p && p.event) || '?');
      return ev; } catch (_) { return 'other'; }
  };
  const group = k => /^(binary|broadcast)/.test(k) ? 'b' : /^presence/.test(k) ? 'p' : null;
  const add = (box, k) => { box[k] = (box[k] || 0) + 1; };
  const WS = window.WebSocket;
  if (WS) {
    window.WebSocket = function (url, proto) {
      const ws = proto === undefined ? new WS(url) : new WS(url, proto);
      rt.sockets++; rt.opens.push(hm()); if (rt.opens.length > 20) rt.opens.shift();
      const send = ws.send.bind(ws);
      ws.send = d => { const k = kind(d); add(rt.out, k); if (k === 'access_token') { rt.tokens++; rt.tokenAt.push(hm()); if (rt.tokenAt.length > 20) rt.tokenAt.shift(); } return send(d); };
      ws.addEventListener('message', e => add(rt.in, kind(e.data)));
      return ws;
    };
    window.WebSocket.prototype = WS.prototype;
    Object.assign(window.WebSocket, { CONNECTING: 0, OPEN: 1, CLOSING: 2, CLOSED: 3 });
  }
  const tot = (box, g) => Object.entries(box).filter(([k]) => group(k) === g).reduce((a, [, v]) => a + v, 0);
  const snap = () => ({ bo: tot(rt.out, 'b'), bi: tot(rt.in, 'b'), po: tot(rt.out, 'p'), pi: tot(rt.in, 'p') });
  let last = snap();
  setInterval(() => { const n = snap(); rt.min.push({ t: hm(), bo: n.bo - last.bo, bi: n.bi - last.bi, po: n.po - last.po, pi: n.pi - last.pi }); if (rt.min.length > 240) rt.min.shift(); last = n; }, 60000);
  addEventListener('DOMContentLoaded', () => {
    const el = document.createElement('pre'); el.id = 'rtCount';
    el.style.cssText = 'position:fixed;right:4px;top:22px;z-index:100000;margin:0;padding:5px 7px;font:10px/1.35 monospace;color:#cfe;background:rgba(0,0,0,.75);border-radius:6px;pointer-events:none;white-space:pre';
    document.body.appendChild(el);
    setInterval(() => {
      const m = (Date.now() - rt.since) / 60000, n = snap(), pm = rt.min.slice(-1)[0];
      el.textContent =
        '経過 ' + m.toFixed(1) + '分（' + new Date(rt.since).toTimeString().slice(0, 5) + '〜）\n' +
        'Broadcast 送' + n.bo + ' 受' + n.bi + '\n' +
        'Presence  送' + n.po + ' 受' + n.pi + '\n' +
        '直近1分 B 送' + (pm ? pm.bo : '-') + ' 受' + (pm ? pm.bi : '-') + ' / P 送' + (pm ? pm.po : '-') + ' 受' + (pm ? pm.pi : '-') + '\n' +
        'つなぎ直し ' + Math.max(0, rt.sockets - 1) + '回 ' + rt.opens.slice(1).slice(-3).join(' ') + '\n' +
        'トークン更新 ' + rt.tokens + '回 ' + rt.tokenAt.slice(-3).join(' ');
    }, 1000);
  });
})();
