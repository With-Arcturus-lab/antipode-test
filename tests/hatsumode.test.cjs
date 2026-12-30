// node --test tests/hatsumode.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = p => fs.readFileSync(path.join(__dirname,'..',p),'utf8');
const readEvent = name => read('hatsumode/'+name+'.js');
const env = { window: {} };
for (const name of ['catalog','visit','art','event']) vm.runInNewContext(readEvent(name),env);
const h = env.window.Hatsumode;
function storage() {
  const items = new Map();
  return { getItem: k=>items.get(k) || null, setItem: (k,v)=>items.set(k,v) };
}

test('初詣は現地の1/1〜1/15。プレビューはテスト版に限定',()=>{
  assert.equal(h.available(new Date(2026,11,31,23,59)),false);
  for (const d of [1,3,4,15]) assert.equal(h.available(new Date(2027,0,d,23,59)),true);
  assert.equal(h.available(new Date(2027,0,16)),false);
  assert.equal(h.available(new Date(2027,1,1)),false);
  assert.equal(h.today(true).getFullYear(),2027);
  assert.match(read('index.html'),/ENV.name === 'test' && params.get\('hatsumode'\) === '2027'/);
});
test('14か所の座標、固有IDと画像の対応。7匹と十二支の並び',()=>{
  assert.equal(h.byId.size,14);
  assert.deepEqual(Array.from(h.places,p=>p.tile).sort((a,b)=>a-b),Array.from({length:14},(_,i)=>i));
  for (const p of h.places) {
    assert(p.lat>25 && p.lat<45 && p.lon>125 && p.lon<144);
    assert(p.about && p.area && p.name);
  }
  assert.equal(h.animals.length,7);
  assert.equal(h.zodiac(2027),7); assert.equal(h.zodiac(2035),3); assert.equal(h.zodiac(2037),5);
  assert.equal(h.zodiac(2027),h.zodiac(2039));
  for (const base of ['approach','entrance','wood','places','prayer','zodiac']) {
    const buf = fs.readFileSync(path.join(__dirname,'../hatsumode/'+base+'.webp'));
    assert.equal(buf.toString('ascii',8,12),'WEBP');
  }
});
test('同じ年・同じ参拝先では最初の動物と日付を保ち、翌年・別の場所・別の人の記録を分ける',()=>{
  const s=storage();
  const get=(year,day,id='izumo',animal='tanuki')=>h.receive(s,'a',new Date(year,0,day),id,animal);
  assert.equal(get(2027,1).repeat,false);
  const again=get(2027,5,'izumo','usagi');
  assert.equal(again.repeat,true);assert.equal(again.entry.animal,'tanuki');assert.equal(again.entry.day,1);
  assert.equal(get(2027,6,'ise').repeat,false);assert.equal(get(2028,1).repeat,false);
  assert.equal(get(2027,16),null);assert.equal(get(2027,1,'bad'),null);
  assert.equal(h.read(s,'a').length,3);assert.equal(h.read(s,'b').length,0);
  assert.equal(h.read(s,'antipode-stamps').length,0);
});
test('記録が壊れていても勝手に上書きせず、共有文は年と参拝先だけから作る',()=>{
  const s=storage();
  s.setItem('a','invalid');
  assert.throws(()=>h.receive(s,'a',new Date(2027,0,1),'izumo','tanuki'));
  assert.equal(s.getItem('a'),'invalid');
  const message=h.post({id:'izumo',year:2027,nick:'秘密',account:'private',lat:35.88,share:'招待'});
  assert.match(message,/2027年.*星空の初詣/);assert.match(message,/出雲大社/);
  assert.doesNotMatch(message,/秘密|private|35\.88|招待/);
});
test('北の境界を左右から横切れる',()=>{
  assert.equal(h.offset(1,359),2);
  assert.equal(h.offset(359,1),-2);
});
function fixture() {
  let tick, now=0, callbacks, visibility, resolve;
  const stats={bell:0,received:0,active:false,denied:0};
  const sensors={
    setActive(on){stats.active=on},
    current:()=>({lat:35,lon:139}),
    askCompass:()=>Promise.resolve(true),
    beginLocation:()=>new Promise(r=>{resolve=r})
  };
  const doc={hidden:false,addEventListener:(name,fn)=>{visibility=fn}};
  const win={
    addEventListener(){},Hatsumode:h,HatsumodeArt:{load:async()=>({}),sprite(){}},
    AntipodeGeo:{bearing:()=>90,distance:()=>400},
    createAntipodeSensors(c){callbacks=c;return sensors}
  };
  vm.runInNewContext(readEvent('visit'),{window:win,document:doc,Image:class{},performance:{now:()=>now},
    setInterval(fn){tick=fn;return 1},clearInterval(){tick=null}});
  const node={style:{},classList:{toggle(){},add(){}},setAttribute(){},getContext:()=>({clearRect(){}})};
  const view=win.createHatsumodeVisit({bell:()=>stats.bell++});
  const stage={...node,querySelector:()=>({...node})};
  return { stats,sensors,start:()=>view.start(stage,h.byId.get('izumo'),'tanuki',()=>stats.received++,()=>stats.denied++),
    stop:view.stop,ready:async()=>{resolve(true);await new Promise(r=>setImmediate(r))},
    face:n=>callbacks.onHeading(n),hide:value=>{doc.hidden=value;visibility()},
    advance:ms=>{for(let i=0;i<ms;i+=50){now+=50;tick?.()}} };
}
test('一瞬の向き合わせや非表示時間は数えず、鈴の後はスマホを下ろしても1枚だけ受け取る',async()=>{
  const f=fixture(); f.start(); await f.ready();
  f.face(90); f.advance(900); f.hide(true); f.advance(4000); f.hide(false); f.face(90); f.advance(600);
  assert.equal(f.stats.bell,0);
  f.face(170); f.advance(400); f.face(90); f.advance(1100);
  assert.equal(f.stats.bell,1);assert.equal(f.stats.active,false);
  f.face(180);f.advance(10000);
  assert.equal(f.stats.received,1);
});
test('許可確認の途中で閉じたら、遅れて届いた位置情報を採用しない',async()=>{
  const f=fixture(); f.start(); f.stop(); await f.ready();f.face(90);f.advance(9000);
  assert.equal(f.stats.active,false);assert.equal(f.stats.received,0);assert.equal(f.stats.bell,0);
});
test('コンパス拒否時に参拝や手動操作を開始しない',async()=>{
  const f=fixture();f.sensors.askCompass=async()=>false;f.start();await f.ready();f.advance(9000);
  assert.equal(f.stats.denied,1);assert.equal(f.stats.active,false);assert.equal(f.stats.received,0);
});
