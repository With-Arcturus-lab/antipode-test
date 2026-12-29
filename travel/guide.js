// 「世界を向く」リスボン先行版。権限とスタンプの書き込みはアプリ本体に任せる。
window.createTravelGuide = function ({
  lang, places, localTime, loadStamps, openTravel, openStamps,
  permissionError, alreadyAllowed, prepare, enter, returnHome, help
}) {
  const lisbon = places.find(p => p.id === 'PT-リスボン');
  if (!lisbon || !['ja', 'en'].includes(lang) || !window.HTMLDialogElement) return null;
  const t = (ja, en) => lang === 'ja' ? ja : en;
  const byId = id => document.getElementById(id);
  const root = document.createElement('dialog');
  root.id = 'travelGuide';
  document.body.append(root);
  const screens = [];
  const top = () => screens[screens.length - 1];
  const list = byId('travelModal'), album = byId('stampModal');
  root.append(list, album);
  const otherSide = { antipode: true, n: t('地球の裏側', 'The other side of Earth') };
  const closeLabel = t('自室に戻る', 'Back to my room');
  const backLabel = t('戻る', 'Back');
  const todayLabel = t('世界を向く', 'Face the world');
  const albumLabel = t('スタンプ帳', 'Stamp book');
  const introLabel = t('場所を知る', 'Explore this place');
  const discovery = t('リスボンの家々の壁を彩る飾りタイルには、「アズレージョ」という名前があります。',
    'The decorative tiles that brighten the walls of Lisbon’s houses are called azulejos.');
  const icons = {
    back: '<path d="m15 5-7 7 7 7"/>', close: '<path d="M6 6l12 12M18 6 6 18"/>',
    next: '<path d="m9 5 7 7-7 7"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    search: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
    book: '<path d="M12 6Q6 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m16 8-2 6-6 2 2-6Z"/>',
    pin: '<path d="M12 22S4 14 4 10a8 8 0 0 1 16 0q0 4-8 12Z"/><circle cx="12" cy="10" r="2.5"/>'
  };
  const icon = name => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>';
  function button(label, fn, cls = '', aria = '') {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = cls;
    b.innerHTML = label;
    if (aria) b.setAttribute('aria-label', aria);
    b.addEventListener('click', fn);
    return b;
  }
  function node(cls, html = '') {
    const el = document.createElement('div');
    el.className = cls;
    el.innerHTML = html;
    return el;
  }
  function updateClock() {
    const screen = top();
    const time = screen?.place && screen.el.querySelector('time');
    if (time) time.textContent = localTime(screen.place.tz);
  }
  // 一覧とスタンプ帳は既存のDOMを使う。戻ると検索語・スクロール位置・フォーカスを復元。
  function push(el, title, place) {
    const prev = top();
    if (prev && !prev.el.classList.contains('hidden')) {
      prev.focus = document.activeElement;
      prev.scroll = prev.scroller.scrollTop;
      prev.el.classList.add('hidden');
    }
    el.classList.remove('hidden');
    if (!el.isConnected) root.append(el);
    const scroller = el.querySelector('#travelList, #stampGrid') || el;
    screens.push({el, title, place, scroller});
    root.setAttribute('aria-label', title);
    if (!root.open) root.showModal();
    scroller.scrollTop = 0;
    el.tabIndex = -1;
    el.focus({preventScroll:true});
    updateClock();
  }
  function removeTop() {
    const {el} = screens.pop();
    if (el === list || el === album) el.classList.add('hidden');
    else el.remove();
  }
  function close() {
    while (screens.length) removeTop();
    root.close();
    returnHome();
    byId('globe').focus({preventScroll:true});
  }
  function back() {
    if (screens.length <= 1) return close();
    removeTop();
    const prev = top();
    prev.el.classList.remove('hidden');
    root.setAttribute('aria-label', prev.title);
    prev.scroller.scrollTop = prev.scroll;
    (prev.focus?.isConnected && prev.el.contains(prev.focus) ? prev.focus : prev.el).focus({preventScroll:true});
    updateClock();
  }
  root.addEventListener('cancel', e => { e.preventDefault(); back(); });
  root.addEventListener('click', e => {
    if (e.target === list || e.target === album || e.target === root) back();
  });
  for (const sheet of [list, album]) {
    sheet.querySelector('.sheet').prepend(button(icon('back'), back, 'tg-back', backLabel));
    sheet.querySelector('.xClose').setAttribute('aria-label', closeLabel);
  }
  // スタンプ帳からも同じ場所へ。未取得の絵柄は表示しない。
  function decorateAlbum() {
    album.querySelectorAll('.stamp:not(.special)').forEach((cell, i) => {
      const place = places[i];
      const b = button('', () => describe(place), cell.className);
      b.append(...cell.childNodes);
      if (place === lisbon && b.classList.contains('got')) {
        const art = stampImage();
        art.addEventListener('error', () => { b.querySelector('.f').hidden = false; });
        b.querySelector('.f').hidden = true;
        b.prepend(art);
      }
      b.setAttribute('aria-label', place.n + (b.classList.contains('got') ? t('、取得済み', ', collected') : ''));
      cell.replaceWith(b);
    });
  }
  function showAlbum() {
    openStamps();
    push(album, albumLabel);
    if (screens[screens.length - 2]?.el.querySelector('.tg-result')) {
      const stamp = album.querySelector('.tg-stamp')?.closest('button');
      stamp?.scrollIntoView({block:'center'});
      stamp?.focus({preventScroll:true});
    }
  }
  function showList() {
    openTravel();
    push(list, t('場所を探す', 'Find a place'));
  }
  function panel(title, body, place, footer) {
    const screen = node('tg-screen');
    const bar = document.createElement('header');
    const heading = document.createElement('h2');
    heading.textContent = title;
    bar.append(button(icon('back'), back, '', backLabel), heading, button(icon('close'), close, '', closeLabel));
    const center = node('tg-center');
    center.append(body);
    if (footer) center.append(footer);
    screen.append(bar, center);
    push(screen, title, place);
  }
  function stampImage() {
    const image = new Image();
    image.className = 'tg-stamp';
    image.alt = t('リスボンの黄色い路面電車の切手', 'Lisbon’s yellow tram stamp');
    image.addEventListener('error', () => image.remove());
    image.src = 'travel/lisbon-stamp.webp';
    return image;
  }
  function postcard(place, detail) {
    const card = node('tg-post');
    if (place === lisbon) {
      const image = new Image(358,165);
      image.alt = t('坂道を走る黄色い路面電車と街の灯り', 'A yellow tram on a hillside among the city lights');
      image.addEventListener('error', () => image.remove());
      image.src = 'travel/lisbon.png';
      card.append(image);
    }
    const caption = node('tg-caption', '<h3><span></span><small></small></h3><div class="tg-clock">'+icon('clock') + t('現地時刻','Local time') + '<time></time></div>');
    caption.querySelector('span').textContent = place.n;
    caption.querySelector('small').textContent = place.c;
    if (detail) {
      const date = loadStamps()[place.id];
      const state = node('tg-state');
      state.textContent = date ? t('✓ 初めて向いた日　', '✓ First visit · ') + date : t('スタンプはまだありません', 'No stamp yet');
      caption.append(state);
    } else {
      caption.append(node('tg-teaser', t('坂の街を走る、黄色い路面電車。窓の外にはどんな景色が見えるかな。', 'A yellow tram rolls up the hill. What can you see through its windows?')));
    }
    card.append(caption);
    return card;
  }
  function today() {
    const body = node('tg-panel', '<h3 class="tg-kicker">✦　'+t('今日のおすすめ先','Today’s pick')+'　✦</h3>');
    body.append(postcard(lisbon, false), button(introLabel+icon('next'), () => describe(lisbon), 'tg-primary'));
    const footer = node('tg-footer'), menu = node('tg-menu');
    menu.append(button(icon('search')+t('場所を探す','Find a place'), showList), button(icon('book')+albumLabel, showAlbum));
    footer.append(menu, button(t('地球の裏側を向く','Face the other side of Earth')+icon('next'), () => confirm(otherSide), 'tg-quiet'));
    panel(todayLabel, body, lisbon, footer);
  }
  function fact() {
    return node('tg-fact', '<h4>✦　'+t('小さな発見','A little discovery')+'</h4>'+discovery);
  }
  function describe(place) {
    const body = node('tg-panel tg-detail');
    body.append(postcard(place, true));
    if (place === lisbon) {
      body.append(node('tg-story', '<h4>'+t('リスボンからの絵はがき','A postcard from Lisbon')+'</h4>'+t(
        'リスボンの坂道を、黄色い28番の路面電車がのぼっていきます。窓の外には、タイルで飾られた家が一軒、また一軒。次の角を曲がったら、どんな模様に出会えるかな。',
        'A little yellow tram climbs a hill in Lisbon. It’s the number 28. Through the window, one tiled house slips past, then another. I wonder what pattern we’ll see around the next bend.')),
        fact(), node('tg-sources', '<span>'+t('出典　','Source · ')+'Visit Lisboa</span><a target="_blank" rel="noopener noreferrer" href="https://www.visitlisboa.com/en/places/no-28-tram">'+t('28番の電車','Tram 28')+'</a><a target="_blank" rel="noopener noreferrer" href="https://www.visitlisboa.com/en/places/lisbon-s-azulejos">'+t('タイル','Tiles')+'</a>'));
    }
    body.append(button(icon('compass')+t('この場所を向く','Face this place'), () => confirm(place), 'tg-primary'),
      node('tg-hint',t('ここから先で位置情報とコンパスを使います','The next step uses your location and compass.')));
    panel(introLabel, body, place);
  }
  function confirm(place) {
    const err = permissionError();
    if (err) return failed(place, err);
    if (alreadyAllowed()) return begin(place);
    const body = node('tg-panel tg-check', '<h3></h3>');
    body.querySelector('h3').textContent = t(place.n+'の方角を探してみますか？', 'Find the direction of '+place.n+'?');
    body.append(
      node('tg-row', icon('pin')+'<div>'+t('位置情報','Location')+'<small>'+t('今いる場所からの方角と距離を計算します。','To calculate the direction and distance from you.')+'</small></div>'),
      node('tg-row', icon('compass')+'<div>'+t('コンパス','Compass')+'<small>'+t('スマホがどちらを向いているかを調べます。','To check which way your phone is facing.')+'</small></div>'),
      button(t('許可して進む','Continue'), () => { removeTop(); begin(place); }, 'tg-primary'),
      button(t('今は使わない','Not now'), back, 'tg-quiet'));
    panel(t('方角を確かめる','Find the direction'), body);
  }
  async function begin(place) {
    // タップの同期処理で許可を要求。待機画面を離れたら、遅れて返った結果で旅を始めない。
    const pending = node('tg-panel tg-check', '<p role="status">'+t('方角を確かめています…','Checking your direction…')+'</p>');
    pending.append(button(t('やめる','Cancel'), back, 'tg-quiet'));
    panel(todayLabel, pending);
    const request = top();
    let err;
    try { err = await prepare(); } catch (_) { err = 'unavailable'; }
    if (top() !== request) return;
    removeTop();
    if (err) return failed(place, err);
    while (screens.length) removeTop();
    root.close();
    enter(place);
  }
  function failed(place, kind) {
    const blocked = kind === 'loc' || kind === 'compass';
    const body = node('tg-panel tg-check', '<h3>'+(kind === 'loc' ? t('位置情報がオフです','Location is off') :
      kind === 'compass' ? t('コンパスが使えません','Compass unavailable') :
      t('現在地を確認できませんでした','Could not find your location'))+'</h3>');
    if (blocked) {
      const details = document.createElement('details');
      details.innerHTML = '<summary>'+t('直し方を見る','How to fix this')+'</summary><p></p>';
      details.querySelector('p').textContent = help(kind);
      body.append(details);
    } else {
      body.append(button(t('もう一度試す','Try again'), () => { removeTop(); confirm(place); }, 'tg-primary'));
    }
    body.append(button(place.antipode ? backLabel : t('紹介に戻る','Back to the place'), back, blocked ? 'tg-primary' : 'tg-quiet'));
    panel(todayLabel, body);
  }
  function celebrate(first) {
    const body = node('tg-panel tg-check', '<h4>'+t('旅のスタンプ','Travel stamp')+'</h4>');
    body.append(stampImage(), node('tg-result', first ? t('リスボンのスタンプを<br>もらったよ','You got the Lisbon stamp!') :
      t('また、リスボンを向けたね','You faced Lisbon again!')), fact(),
      button(albumLabel+icon('next'), showAlbum, 'tg-primary'), button(closeLabel, close, 'tg-quiet'));
    panel(todayLabel, body);
  }
  setInterval(updateClock, 15000);
  return { today, describe, showList, showAlbum, decorateAlbum, close, celebrate,
    other: () => confirm(otherSide), isLisbon: place => place === lisbon,
    isOpen: () => root.open };
};
