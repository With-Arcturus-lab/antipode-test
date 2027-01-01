// node --test tests/account-pause.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const { randomUUID } = require('node:crypto');
const html = require('node:fs').readFileSync(require('node:path').join(__dirname, '..', 'index.html'), 'utf8');
const source = html.slice(html.indexOf('  async function linkTo('), html.indexOf("  $('linkAskNo').addEventListener"));
const messages = {
  paused: 'このブラウザでは、別のアカウントへの切り替えをお休みしています。',
  wrong: 'ユーザーIDか、あいことばがちがうようです',
  locked: 'まちがいが続いたので、10分ほどおいてからためしてね',
};

for (const qr of [false, true]) {
  for (const [reason, message] of Object.entries(messages)) {
    test((qr ? 'QRリンク' : '手入力') + 'の拒否時に案内と端末の記録を守る ' + reason, async () => {
      const userId = 'AAAA-BBBB', target = 'CCCC-DDDD';
      const pass = Array.from({length:6}, () => randomUUID()).join('・');
      const storage = new Map([
        ['antipode-account', JSON.stringify({userId, pass:randomUUID()})],
        ['antipode-id', userId], ['antipode-stamps', '{"place":"2027-01-01"}'],
        ['antipode-history', '{"2027-01-01":{"times":2}}'],
        ['antipode-ema-' + userId, '[{"year":2027,"id":"meiji","day":1,"animal":"tanuki"}]'],
        ['session', randomUUID()],
      ]);
      const before = JSON.stringify([...storage]);
      const nodes = {}, calls = [], writes = [];
      const $ = id => nodes[id] ??= {
        addEventListener(name, fn) { this[name] = fn; },
        classList: {remove() {}, add() {}},
      };
      const location = {hash:qr ? '#link=' + encodeURIComponent(target + '~' + pass) : '', pathname:'/', search:''};
      const localStorage = {
        getItem:key=>storage.get(key), setItem(key,v){writes.push(key); storage.set(key,v);},
        removeItem(key){writes.push(key); storage.delete(key);},
      };
      const ctx = { $, location, history:{replaceState(){location.hash='';}}, localStorage,
        normId:x=>x, normPass:x=>x, noAcct:false, acctReady:true,
        loadCred:()=>JSON.parse(storage.get('antipode-account')),
        saveCred:c=>localStorage.setItem('antipode-account',JSON.stringify(c)),
        hatsumode:{flush:async()=>true},
        rpc:async (name,args)=>{
          calls.push([name,args.u===target,args.p===pass]);
          return {ok:false,reason};
        },
      };
      vm.runInNewContext(source, ctx);
      if (qr) {
        ctx.askLink();
        assert.equal(location.hash, '');
        await $('linkAskGo').click();
      } else {
        $('linkUser').value = target;
        $('linkPass').value = pass;
        await $('linkForm').submit({preventDefault(){}});
      }
      assert.deepEqual(calls, [['link_device',true,true]]);
      assert.equal($(qr ? 'linkAskErr' : 'linkErr').textContent, message);
      assert.equal(writes.length, 0);
      assert.ok(JSON.stringify([...storage]) === before);
    });
  }
}

test('新しい端末で使える入口と、停止する切り替えを区別する', () => {
  const menu = html.match(/<details id="acctLinkBox"[\s\S]*?<\/details>/)[0];
  const qr = html.match(/<div id="linkAsk"[\s\S]*?<p class="aErr"/)[0];
  assert.match(menu, /同じアカウントに入り直す/);
  assert.match(menu, /新しい端末.*作る前に「おかえり」/);
  assert.match(qr, /まだアカウントがなければ.*引き継げます/);
  for (const text of [menu, qr]) assert.match(text, /別のアカウントへの切り替えだけ/);
  assert.doesNotMatch(html, /足し合わされます/);
});

const firstForm = html.slice(html.indexOf("  $('firstLinkForm').addEventListener"), html.indexOf("  // ===== 家族の部屋に直行"));
for (const route of ['おかえり', '新しい端末のQR', '同じアカウントの手入力', '同じアカウントのQR']) {
  test(route + 'を案内だけで止めず、新規作成を先に呼ばない', async () => {
    const fresh = !route.startsWith('同じ'), qr = route.endsWith('QR');
    const userId = 'AAAA-BBBB', pass = Array.from({ length: 6 }, () => randomUUID()).join('・');
    const trace = [], nodes = {};
    const $ = id => nodes[id] ??= {
      addEventListener(name, listener) { this[name] = listener; },
      classList: { add() {}, remove() {} },
    };
    let saved = false;
    const location = { hash: qr ? '#link=' + encodeURIComponent(userId + '~' + pass) : '' };
    const ctx = {
      $, location, history: { replaceState() { location.hash = ''; } },
      noAcct: fresh, acctReady: !fresh, normId: x=>x, normPass: x=>x,
      loadCred: () => fresh ? null : {userId, pass},
      saveCred: c => { saved = c.userId === userId && c.pass === pass; },
      ensureSession() { trace.push('session'); }, initAccount() { trace.push('init'); },
      hatsumode: { flush() { trace.push('flush'); return true; }, connected() {} },
      rpc(name, args) {
        trace.push(name);
        return { ok:args.u === userId && args.p === pass, user_id:userId };
      },
      localStorage: {setItem() {}}, clearTimeout, welcomeTimer:null,
      scene:'room', adoptAnimal() {}, keepNick() {}, useAccountId() {}, pullRecords() {},
      renderAcct() {}, toast() {}, tr:x=>x, firstDone() {},
    };
    vm.runInNewContext(source + firstForm, ctx);
    if (qr) {
      ctx.askLink();
      assert.equal(location.hash, '');
      if (fresh) await $('linkAskGo').click();
      else assert.equal($('linkAskId').textContent, undefined);
    } else {
      const prefix = fresh ? 'first' : 'link';
      $(prefix+'User').value = userId;
      $(prefix+'Pass').value = pass;
      await $(fresh ? 'firstLinkForm' : 'linkForm').submit({preventDefault() {}});
    }
    assert.deepEqual(trace, fresh ? ['session','link_device','init'] : qr ? [] : ['flush','link_device']);
    assert.equal(saved, fresh || !qr);
    if (fresh || !qr) assert.equal($(qr ? 'linkAskErr' : fresh ? 'firstErr' : 'linkErr').textContent, '');
  });
}
