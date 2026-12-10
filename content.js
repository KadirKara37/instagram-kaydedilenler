(() => {
  'use strict';
  if (window.__igsLoaded) return;
  window.__igsLoaded = true;

  const APP_ID = '936619743392459'; // Instagram web istemcisinin kendi uygulama kimliği
  const HASH = '#tum-kaydedilenler';
  const SAVED_API = '/api/v1/feed/saved/posts/';

  const CSS = `
    :host { all: initial; }
    [hidden] { display: none !important; }
    * { box-sizing: border-box; }
    .root {
      position: fixed; inset: 0; z-index: 2147483000;
      display: flex; flex-direction: column;
      background: #0c0c0e; color: #f1f1f3;
      font: 14px/1.4 system-ui, "Segoe UI", sans-serif;
    }
    .bar {
      display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px;
      padding: 10px 16px; background: #131316; border-bottom: 1px solid #26262c;
    }
    .title { font-size: 16px; font-weight: 650; }
    .count { color: #a4a4ae; font-variant-numeric: tabular-nums; }
    .status { display: flex; align-items: center; gap: 8px; color: #a4a4ae; min-width: 0; flex: 1 1 200px; }
    .status span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .spin {
      flex: none; width: 14px; height: 14px; border-radius: 50%;
      border: 2px solid #3a3a42; border-top-color: #f1f1f3; animation: spin .8s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
    input, select, button { font: inherit; color: inherit; }
    .search {
      width: 240px; max-width: 100%; height: 34px; padding: 0 12px;
      background: #1d1d22; border: 1px solid #33333a; border-radius: 8px; outline: none;
    }
    .search::placeholder { color: #7d7d88; }
    .search:focus-visible, select:focus-visible, button:focus-visible, .tile:focus-visible { outline: 2px solid #f1f1f3; outline-offset: 1px; }
    .seg { display: inline-flex; border: 1px solid #33333a; border-radius: 8px; overflow: hidden; }
    .seg button { height: 32px; padding: 0 12px; background: #1d1d22; border: 0; cursor: pointer; }
    .seg button[aria-pressed="true"] { background: #f1f1f3; color: #111114; font-weight: 600; }
    select { height: 34px; padding: 0 8px; background: #1d1d22; border: 1px solid #33333a; border-radius: 8px; cursor: pointer; }
    select option { background: #1d1d22; color: #f1f1f3; }
    .size { display: inline-flex; align-items: center; gap: 6px; color: #a4a4ae; }
    .size input { width: 90px; accent-color: #f1f1f3; }
    .btn { height: 34px; padding: 0 14px; background: #1d1d22; border: 1px solid #33333a; border-radius: 8px; cursor: pointer; white-space: nowrap; }
    .btn:hover, .seg button:hover:not([aria-pressed="true"]) { background: #29292f; }
    .btn.main { background: #f1f1f3; color: #111114; border-color: #f1f1f3; font-weight: 600; }
    .btn.main:hover { background: #d9d9de; }
    .scroller { flex: 1; overflow-y: auto; padding: 4px; outline: none; overscroll-behavior: contain; scrollbar-color: #44444c transparent; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(var(--tile, 190px), 1fr)); gap: 4px; }
    .tile {
      position: relative; display: block; aspect-ratio: 3 / 4; overflow: hidden;
      background: #1b1b20; border-radius: 4px; color: #fff; text-decoration: none;
      content-visibility: auto; contain-intrinsic-size: auto 250px;
    }
    .tile img { display: block; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity .2s; }
    .tile img.ok { opacity: 1; }
    .tile:hover img.ok { opacity: .8; }
    .tile .user {
      position: absolute; left: 0; right: 0; bottom: 0; padding: 20px 8px 6px;
      font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      background: linear-gradient(transparent, rgba(0, 0, 0, .78)); pointer-events: none;
    }
    .tile .kind {
      position: absolute; top: 6px; right: 6px; padding: 1px 6px; font-size: 11px;
      background: rgba(0, 0, 0, .6); border-radius: 10px; pointer-events: none;
    }
    .tile.dead::before {
      content: "Önizleme yok"; position: absolute; inset: 0; display: grid; place-items: center;
      color: #7d7d88; font-size: 12px;
    }
    .empty { padding: 60px 20px; text-align: center; color: #a4a4ae; }
    .fab { position: absolute; right: 26px; bottom: 22px; display: flex; flex-direction: column; gap: 8px; }
    .fab button {
      width: 44px; height: 44px; border-radius: 50%; border: 1px solid #44444c; cursor: pointer;
      background: rgba(29, 29, 34, .92); font-size: 18px;
    }
    .fab button:hover { background: #33333a; }
    .pill {
      position: fixed; left: 50%; bottom: 24px; transform: translateX(-50%); z-index: 2147482000;
      height: 40px; padding: 0 18px; border-radius: 20px; border: 0; cursor: pointer;
      background: #f1f1f3; color: #111114; font: 600 14px/1 system-ui, "Segoe UI", sans-serif;
      box-shadow: 0 4px 18px rgba(0, 0, 0, .35);
    }
    .pill:hover { background: #d9d9de; }
    .view {
      --pad: 520px;
      position: absolute; inset: 0; z-index: 5; outline: none;
      display: flex; align-items: center; justify-content: center; background: rgba(0, 0, 0, .88);
    }
    .card { display: flex; background: #131316; border: 1px solid #26262c; border-radius: 10px; overflow: hidden; }
    .stage { position: relative; display: grid; place-items: center; min-width: 280px; min-height: 280px; background: #000; }
    .media { display: grid; place-items: center; }
    .media img, .media video {
      display: block; width: auto; object-fit: contain; background: #000;
      aspect-ratio: var(--w) / var(--h);
      height: min(calc(100vh - 42px), calc((100vw - var(--pad)) * var(--h) / var(--w)));
    }
    .side { position: relative; flex: none; width: 340px; border-left: 1px solid #26262c; }
    .side-in { position: absolute; inset: 0; display: flex; flex-direction: column; gap: 12px; padding: 16px; }
    .who { align-self: flex-start; max-width: 100%; color: #f1f1f3; font-weight: 650; text-decoration: none; overflow: hidden; text-overflow: ellipsis; }
    .who:hover { text-decoration: underline; }
    .cap { flex: 1; min-height: 0; overflow-y: auto; white-space: pre-wrap; overflow-wrap: anywhere; color: #d2d2d8; scrollbar-color: #44444c transparent; }
    .date { color: #8b8b96; font-size: 12px; }
    a.btn { display: inline-flex; align-items: center; justify-content: center; text-decoration: none; color: #f1f1f3; }
    .vnav, .vclose {
      position: absolute; width: 48px; height: 48px; border-radius: 50%; border: 1px solid #44444c; cursor: pointer;
      background: rgba(29, 29, 34, .92); font-size: 24px; line-height: 1;
    }
    .vnav { top: 50%; transform: translateY(-50%); }
    .vnav:hover, .vclose:hover { background: #33333a; }
    .vprev { left: 16px; }
    .vnext { right: 16px; }
    .vclose { top: 14px; right: 16px; width: 40px; height: 40px; font-size: 16px; }
    .sbtn {
      position: absolute; top: 50%; transform: translateY(-50%); width: 32px; height: 32px; border-radius: 50%; border: 0;
      background: rgba(255, 255, 255, .88); color: #111114; font-size: 18px; line-height: 1; cursor: pointer;
    }
    .sprev { left: 10px; }
    .snext { right: 10px; }
    .scount { position: absolute; top: 10px; right: 10px; padding: 2px 8px; font-size: 12px; background: rgba(0, 0, 0, .65); border-radius: 10px; }
    .vnote { position: absolute; left: 12px; right: 12px; bottom: 12px; padding: 8px 12px; text-align: center; background: rgba(0, 0, 0, .78); border-radius: 8px; }
    @media (max-width: 900px) {
      .view { --pad: 150px; }
      .side { display: none; }
    }
  `;

  // ---------- küçük yardımcılar ----------
  const ext = typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.id ? chrome : null;
  const mem = {};
  const store = {
    async get(k) {
      try { if (ext) return (await ext.storage.local.get(k))[k]; } catch (e) { /* eklenti yeniden yüklenmiş olabilir */ }
      return mem[k];
    },
    async set(k, v) {
      mem[k] = v;
      try { if (ext) await ext.storage.local.set({ [k]: v }); } catch (e) { /* aynı */ }
    },
  };
  const h = (tag, props, ...kids) => {
    const e = document.createElement(tag);
    if (props) for (const k in props) { if (k in e) e[k] = props[k]; else e.setAttribute(k, props[k]); }
    e.append(...kids);
    return e;
  };
  const fmt = (n) => n.toLocaleString('tr-TR');
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const lower = (s) => (s || '').toLocaleLowerCase('tr');
  const mkErr = (kind, code) => Object.assign(new Error(kind), { kind, code });
  const uid = () => (document.cookie.match(/(?:^|;\s*)ds_user_id=(\d+)/) || [])[1] || 'hesap';
  const blank = () => ({ items: [], next: null, complete: false, updatedAt: 0 });

  // ---------- durum ----------
  let st = blank();              // { items: [yeni → eski], next: sayfalama imleci, complete, updatedAt }
  const byCode = new Map();      // kısa kod → gönderi
  const tiles = new Map();       // kısa kod → <a> kutusu
  const prefs = { order: 'new', size: 190, kind: 'all' };
  let cacheKey = 'igs:hesap';
  let ui = null, io = null, ready = null;
  let isOpen = false, loading = false, runId = 0, dirty = false;
  let phase = '', note = '', query = '', prevOverflow = '';
  let viewing = null, viewSeq = 0; // açık gönderi penceresi: { a: kutu, slides, idx }
  const infoCache = new Map();     // kısa kod → { slides, cap }

  // ---------- Instagram API ----------
  async function api(url) {
    let r;
    try {
      r = await fetch(url, { credentials: 'include', headers: { 'X-IG-App-ID': APP_ID, 'X-Requested-With': 'XMLHttpRequest' } });
    } catch (e) { throw mkErr('net'); }
    if (r.status === 429) throw mkErr('rate');
    if (r.status === 401 || r.status === 403) throw mkErr('auth');
    if (!r.ok) throw mkErr('http', r.status);
    if (!(r.headers.get('content-type') || '').includes('json')) throw mkErr('auth'); // giriş sayfasına yönlendirildi
    return r.json();
  }

  function pickThumb(m) {
    const src = m.image_versions2 || (m.carousel_media && m.carousel_media[0] && m.carousel_media[0].image_versions2);
    const c = (src && src.candidates) || [];
    if (!c.length) return '';
    const ar = c[0].width / c[0].height; // ilk aday özgün en-boy oranı; sonrakiler kare kırpımlar
    const same = c.filter((x) => Math.abs(x.width / x.height - ar) < 0.02);
    const big = same.filter((x) => x.width >= 320).sort((a, b) => a.width - b.width);
    return (big[0] || same[0] || c[0]).url || '';
  }

  function toItem(m) {
    return {
      c: m.code,
      id: String(m.id || '').split('_')[0], // pk sayı olarak geliyor ve hassasiyet kaybediyor; metin olan id'yi kullan
      k: m.product_type === 'clips' ? 'r' : m.media_type === 8 ? 'a' : m.media_type === 2 ? 'v' : 'p',
      u: (m.user && m.user.username) || '',
      cap: ((m.caption && m.caption.text) || '').slice(0, 300),
      ts: m.taken_at || 0,
      th: pickThumb(m),
    };
  }

  async function countdown(my, sec, why) {
    for (let s = sec; s > 0 && my === runId; s--) {
      phase = why + ', ' + s + ' sn sonra yeniden denenecek';
      paint();
      await sleep(1000);
    }
  }

  async function getPage(my, cursor) {
    let rate = 0, net = 0;
    for (;;) {
      try {
        const j = await api(SAVED_API + (cursor ? '?max_id=' + encodeURIComponent(cursor) : ''));
        return {
          items: (j.items || []).map((x) => x && (x.media || x)).filter((m) => m && m.code).map(toItem),
          next: j.more_available && j.next_max_id ? String(j.next_max_id) : null,
        };
      } catch (e) {
        if (my !== runId) throw e;
        if (e.kind === 'rate' && rate++ < 2) await countdown(my, 90, 'Instagram ara verdirdi');
        else if (e.kind === 'net' && net++ < 3) await countdown(my, 5, 'Bağlantı koptu');
        else throw e;
        if (my !== runId) throw e;
      }
    }
  }

  const pause = () => sleep(450 + Math.random() * 350); // sayfalar arası; Instagram'ı sıkıştırmamak için

  // Listenin sonuna doğru (eskiye) ilerle.
  async function walk(my, cursor) {
    for (let page = 1; ; page++) {
      phase = 'Yükleniyor…';
      paint();
      const pg = await getPage(my, cursor);
      if (my !== runId) return;
      const fresh = pg.items.filter((it) => !byCode.has(it.c));
      for (const it of fresh) { st.items.push(it); byCode.set(it.c, it); }
      addTiles(fresh);
      st.next = pg.next;
      dirty = true;
      if (!pg.next || pg.next === cursor) { st.next = null; st.complete = true; return; }
      cursor = pg.next;
      if (page % 5 === 0) save();
      paint();
      await pause();
      if (my !== runId) return;
    }
  }

  // Baştan, bildiğimiz bir gönderiye rastlayana kadar bak; yenileri öne ekle.
  async function updateTop(my) {
    const add = [], addSet = new Set();
    let cursor = null, replaced = false;
    for (;;) {
      phase = 'Yeni kaydedilenlere bakılıyor…';
      paint();
      const pg = await getPage(my, cursor);
      if (my !== runId) return;
      let hit = false;
      for (const it of pg.items) {
        const old = byCode.get(it.c);
        if (old) { hit = true; setThumb(old, it.th); }
        else if (!addSet.has(it.c)) { addSet.add(it.c); add.push(it); }
      }
      if (hit) break;
      if (!pg.next || pg.next === cursor) { replaced = true; break; } // eski listeyle hiç ortak yok: tamamı bu
      cursor = pg.next;
      await pause();
      if (my !== runId) return;
    }
    if (replaced) { st = blank(); byCode.clear(); st.complete = true; }
    if (add.length || replaced) {
      st.items = add.concat(st.items);
      for (const it of add) byCode.set(it.c, it);
      dirty = true;
      renderAll();
    }
  }

  // Eldeki liste ekranda kalırken tamamını baştan çek: önizlemeleri tazeler, kaydı kaldırılanları düşürür.
  async function sync(my) {
    const seen = [], seenSet = new Set();
    let cursor = null;
    for (;;) {
      phase = 'Baştan yenileniyor… ' + fmt(seen.length) + ' / ' + fmt(st.items.length);
      paint();
      const pg = await getPage(my, cursor);
      if (my !== runId) return;
      for (const it of pg.items) {
        if (seenSet.has(it.c)) continue;
        seenSet.add(it.c);
        const old = byCode.get(it.c);
        if (old) { setThumb(old, it.th); seen.push(old); } else seen.push(it);
      }
      if (!pg.next || pg.next === cursor) break;
      cursor = pg.next;
      await pause();
      if (my !== runId) return;
    }
    st.items = seen;
    st.next = null;
    st.complete = true;
    byCode.clear();
    for (const it of seen) byCode.set(it.c, it);
    dirty = true;
    renderAll();
  }

  function reset() { st = blank(); byCode.clear(); renderAll(); }

  async function run(mode) {
    const my = ++runId;
    loading = true;
    note = '';
    paint();
    try {
      if (mode === 'full' && st.items.length && st.complete) await sync(my);
      else if (mode === 'full' || !st.items.length || (!st.complete && !st.next)) { reset(); await walk(my, null); }
      else {
        await updateTop(my);
        if (my === runId && !st.complete) {
          try { await walk(my, st.next); }
          catch (e) {
            if (my !== runId || e.kind !== 'http') throw e;
            reset(); // kayıtlı imleç artık geçersiz: baştan al
            await walk(my, null);
          }
        }
      }
      if (my === runId) st.updatedAt = Date.now();
    } catch (e) {
      if (my === runId) note = errText(e);
    }
    if (my === runId) {
      loading = false;
      dirty = true;
      await save();
      paint();
    }
  }

  function stop() {
    if (!loading) return;
    runId++;
    loading = false;
    note = 'Duraklatıldı';
    save();
    paint();
  }

  function errText(e) {
    if (e.kind === 'auth') return 'Instagram oturumu açık görünmüyor. Giriş yapıp tekrar dene.';
    if (e.kind === 'rate') return 'Instagram çok fazla istek geldiğini söyledi. Biraz bekleyip devam et.';
    if (e.kind === 'net') return 'Bağlantı kurulamadı.';
    return 'Instagram beklenmeyen bir yanıt verdi' + (e.code ? ' (' + e.code + ')' : '') + '.';
  }

  async function save() {
    if (!dirty) return;
    dirty = false;
    await store.set(cacheKey, st);
  }

  // Önizleme adreslerinin süresi (oe= parametresi, onaltılık saniye) doluyor.
  function expiry(th) {
    try { const oe = new URL(th).searchParams.get('oe'); return oe ? parseInt(oe, 16) * 1000 : 0; }
    catch (e) { return 0; }
  }
  function thumbsExpired() {
    const n = st.items.length;
    if (!n) return false;
    const soon = Date.now() + 3600e3;
    return [0, n >> 1, n - 1].some((i) => { const x = expiry(st.items[i].th); return x && x < soon; });
  }

  // ---------- süresi dolmuş önizlemeleri tek tek tazele ----------
  const fixQ = [], fixTried = new Set();
  let fixing = false, fixLeft = 300;

  function setThumb(it, th) {
    if (!th || it.th === th) return;
    it.th = th;
    dirty = true;
    const a = tiles.get(it.c);
    if (a && a._bad) { a._bad = false; a.classList.remove('dead'); a._img.src = th; }
  }

  function onThumbError(a) {
    a._bad = true;
    const it = a._it;
    if (fixTried.has(it.c) || fixLeft <= 0 || !it.id) { a.classList.add('dead'); return; }
    fixTried.add(it.c);
    fixQ.push(a);
    pumpFix();
  }

  async function pumpFix() {
    if (fixing) return;
    fixing = true;
    while (fixQ.length && isOpen) {
      const a = fixQ.pop(); // en son görünen önce
      if (!a._bad) continue;
      try {
        const j = await api('/api/v1/media/' + a._it.id + '/info/');
        const th = j.items && j.items[0] ? pickThumb(j.items[0]) : '';
        if (!th || th === a._it.th) throw mkErr('http');
        fixLeft--;
        setThumb(a._it, th);
      } catch (e) {
        a.classList.add('dead');
        if (e.kind === 'rate' || e.kind === 'auth') { fixLeft = 0; for (const x of fixQ) x.classList.add('dead'); fixQ.length = 0; }
      }
      await sleep(400);
    }
    fixing = false;
  }

  // ---------- çizim ----------
  const KIND_LABEL = { r: 'Reels', v: 'Video', a: 'Albüm' };
  const kindGroup = (k) => (k === 'r' || k === 'v' ? 'video' : k === 'a' ? 'album' : 'photo');

  function matches(a) {
    if (prefs.kind !== 'all' && kindGroup(a._it.k) !== prefs.kind) return false;
    return !query || a._s.includes(query);
  }

  function makeTile(it) {
    const a = h('a', {
      className: 'tile',
      href: location.origin + (it.k === 'r' ? '/reel/' : '/p/') + it.c + '/',
      target: '_blank',
      rel: 'noopener',
      title: (it.u ? '@' + it.u : '') + (it.cap ? '\n' + it.cap : ''),
    });
    const img = h('img', { alt: '', decoding: 'async' });
    img.addEventListener('load', () => { a._bad = false; a.classList.remove('dead'); img.classList.add('ok'); });
    img.addEventListener('error', () => onThumbError(a));
    a.append(img);
    if (KIND_LABEL[it.k]) a.append(h('span', { className: 'kind', textContent: KIND_LABEL[it.k] }));
    if (it.u) a.append(h('span', { className: 'user', textContent: '@' + it.u }));
    a._it = it;
    a._img = img;
    a._bad = false;
    a._s = lower(it.u + ' ' + it.cap);
    a.hidden = !matches(a);
    tiles.set(it.c, a);
    io.observe(a);
    return a;
  }

  function renderAll() {
    const frag = document.createDocumentFragment();
    const list = prefs.order === 'new' ? st.items : st.items.slice().reverse();
    for (const it of list) frag.append(tiles.get(it.c) || makeTile(it));
    ui.grid.replaceChildren(frag);
    for (const [c, a] of tiles) if (!byCode.has(c)) { io.unobserve(a); tiles.delete(c); }
    paint();
  }

  // items: yeni → eski sıralı ve ekrandakilerin hepsinden eski
  function addTiles(items) {
    if (!items.length) return;
    const frag = document.createDocumentFragment();
    if (prefs.order === 'new') { for (const it of items) frag.append(makeTile(it)); ui.grid.append(frag); }
    else { for (let i = items.length - 1; i >= 0; i--) frag.append(makeTile(items[i])); ui.grid.prepend(frag); }
  }

  function applyFilter() {
    for (const a of tiles.values()) a.hidden = !matches(a);
    paint();
  }

  function paint() {
    if (!ui) return;
    const total = st.items.length;
    let shown = total;
    if (query || prefs.kind !== 'all') { shown = 0; for (const a of tiles.values()) if (!a.hidden) shown++; }
    ui.count.textContent = shown === total ? fmt(total) + ' gönderi' : fmt(shown) + ' / ' + fmt(total);
    ui.spin.hidden = !loading;
    ui.statusText.textContent = loading ? phase : note || (st.complete ? 'Tamamı yüklendi' : total ? 'Yarıda kaldı' : '');
    ui.go.textContent = loading ? 'Durdur' : st.complete ? 'Güncelle' : 'Devam et';
    ui.empty.hidden = loading || shown > 0;
    ui.empty.textContent = total ? 'Eşleşen gönderi yok.' : note ? '' : 'Kaydedilen gönderi bulunamadı.';
    ui.newBtn.setAttribute('aria-pressed', String(prefs.order === 'new'));
    ui.oldBtn.setAttribute('aria-pressed', String(prefs.order === 'old'));
  }

  // ---------- gönderi penceresi ----------
  const shownTiles = () => Array.prototype.filter.call(ui.grid.children, (a) => !a.hidden);

  function stopMedia() {
    const v = ui.media.querySelector('video');
    if (v) { v.pause(); v.removeAttribute('src'); v.load(); }
  }

  function toSlide(m) {
    const c = (m.image_versions2 && m.image_versions2.candidates) || [];
    const img = c.length ? c[0].url : ''; // ilk aday en büyük, özgün oranlı
    const video = (m.video_versions && m.video_versions[0] && m.video_versions[0].url) || '';
    if (!img && !video) return null;
    return { img, video, w: m.original_width || (c[0] && c[0].width) || 3, h: m.original_height || (c[0] && c[0].height) || 4 };
  }

  function drawSlide() {
    const s = viewing.slides[viewing.idx], n = viewing.slides.length;
    stopMedia();
    const el = s.video
      ? h('video', { src: s.video, poster: s.img, controls: true, autoplay: true, loop: true, playsInline: true })
      : h('img', { src: s.img, alt: '' });
    el.style.setProperty('--w', String(s.w));
    el.style.setProperty('--h', String(s.h));
    ui.media.replaceChildren(el);
    ui.sPrev.hidden = viewing.idx === 0;
    ui.sNext.hidden = viewing.idx >= n - 1;
    ui.sCount.hidden = n < 2;
    ui.sCount.textContent = (viewing.idx + 1) + ' / ' + n;
  }

  async function openView(a, stepping) {
    const my = ++viewSeq, it = a._it;
    const list = shownTiles(), i = list.indexOf(a);
    // Asıl medya gelene kadar ızgaradaki önizlemeyi göster.
    viewing = { a, idx: 0, slides: [{ img: it.th, video: '', w: a._img.naturalWidth || 3, h: a._img.naturalHeight || 4 }] };
    ui.view.hidden = false;
    ui.vPrev.hidden = i <= 0;
    ui.vNext.hidden = i < 0 || i >= list.length - 1;
    ui.vnote.hidden = true;
    ui.who.textContent = it.u ? '@' + it.u : 'Gönderi';
    ui.who.href = it.u ? location.origin + '/' + it.u + '/' : a.href;
    ui.cap.textContent = it.cap;
    ui.cap.scrollTop = 0;
    ui.date.textContent = it.ts ? new Date(it.ts * 1000).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
    ui.openLink.href = a.href;
    drawSlide();
    if (!stepping) ui.view.focus();
    try {
      let info = infoCache.get(it.c);
      if (!info) {
        if (stepping) { await sleep(220); if (my !== viewSeq) return; } // oka basılı tutulunca her gönderi için istek atma
        if (!it.id) throw mkErr('http');
        const j = await api('/api/v1/media/' + it.id + '/info/');
        const m = j.items && j.items[0];
        const slides = m ? (m.carousel_media && m.carousel_media.length ? m.carousel_media : [m]).map(toSlide).filter(Boolean) : [];
        if (!slides.length) throw mkErr('http');
        info = { slides, cap: (m.caption && m.caption.text) || '' };
        if (infoCache.size > 200) infoCache.clear();
        infoCache.set(it.c, info);
        setThumb(it, pickThumb(m));
      }
      if (my !== viewSeq) return;
      if (info.cap) ui.cap.textContent = info.cap;
      viewing.slides = info.slides;
      drawSlide();
    } catch (e) {
      if (my !== viewSeq) return;
      ui.vnote.textContent = e.kind === 'rate' ? 'Instagram ara verdirdi; biraz sonra tekrar dene.'
        : e.kind === 'auth' ? 'Instagram oturumu açık görünmüyor.'
        : 'Gönderi yüklenemedi; silinmiş ya da gizlenmiş olabilir.';
      ui.vnote.hidden = false;
    }
  }

  function closeView() {
    if (!viewing) return;
    viewSeq++;
    const a = viewing.a;
    viewing = null;
    stopMedia();
    ui.media.replaceChildren();
    ui.view.hidden = true;
    a.scrollIntoView({ block: 'nearest' });
    a.focus({ preventScroll: true });
  }

  function stepView(d) {
    const list = shownTiles(), i = list.indexOf(viewing.a);
    if (i >= 0 && list[i + d]) openView(list[i + d], true);
  }

  function stepSlide(d) {
    const i = viewing.idx + d;
    if (i >= 0 && i < viewing.slides.length) { viewing.idx = i; drawSlide(); }
  }

  function build() {
    const host = h('div', { id: 'igs-host' });
    const sh = host.attachShadow({ mode: 'open' });
    try {
      const sheet = new CSSStyleSheet();
      sheet.replaceSync(CSS);
      sh.adoptedStyleSheets = [sheet];
    } catch (e) {
      sh.append(h('style', { textContent: CSS }));
    }

    const count = h('span', { className: 'count' });
    const spin = h('span', { className: 'spin', hidden: true });
    const statusText = h('span');
    const search = h('input', { className: 'search', type: 'search', placeholder: 'Kullanıcı adı veya açıklamada ara' });
    search.setAttribute('aria-label', 'Kaydedilenlerde ara');
    const newBtn = h('button', { type: 'button', textContent: 'Yeniden eskiye' });
    const oldBtn = h('button', { type: 'button', textContent: 'Eskiden yeniye' });
    const kind = h('select', null,
      h('option', { value: 'all', textContent: 'Hepsi' }),
      h('option', { value: 'video', textContent: 'Reels ve video' }),
      h('option', { value: 'photo', textContent: 'Fotoğraf' }),
      h('option', { value: 'album', textContent: 'Albüm' }));
    kind.setAttribute('aria-label', 'Tür');
    const size = h('input', { type: 'range', min: '110', max: '340', step: '10' });
    const go = h('button', { className: 'btn main', type: 'button' });
    const full = h('button', { className: 'btn', type: 'button', textContent: 'Baştan yükle', title: 'Listeyi sıfırdan çeker; kaydını kaldırdıkların da listeden düşer' });
    const closeBtn = h('button', { className: 'btn', type: 'button', textContent: 'Kapat', title: 'Kapat (Esc)' });
    const grid = h('div', { className: 'grid' });
    const empty = h('div', { className: 'empty', hidden: true });
    const scroller = h('div', { className: 'scroller', tabIndex: -1 }, grid, empty);
    const top = h('button', { type: 'button', textContent: '↑', title: 'En üste' });
    const bottom = h('button', { type: 'button', textContent: '↓', title: 'En dibe' });
    top.setAttribute('aria-label', 'En üste');
    bottom.setAttribute('aria-label', 'En dibe');
    const status = h('div', { className: 'status' }, spin, statusText);
    status.setAttribute('aria-live', 'polite');

    const root = h('div', { className: 'root', hidden: true },
      h('div', { className: 'bar' },
        h('span', { className: 'title', textContent: 'Kaydedilenler' }), count, status,
        search,
        h('div', { className: 'seg' }, newBtn, oldBtn),
        kind,
        h('label', { className: 'size' }, 'Boyut', size),
        go, full, closeBtn),
      scroller,
      h('div', { className: 'fab' }, top, bottom));

    const media = h('div', { className: 'media' });
    const sPrev = h('button', { className: 'sbtn sprev', type: 'button', textContent: '‹', title: 'Önceki görsel' });
    const sNext = h('button', { className: 'sbtn snext', type: 'button', textContent: '›', title: 'Sonraki görsel' });
    const sCount = h('span', { className: 'scount', hidden: true });
    const vnote = h('div', { className: 'vnote', hidden: true });
    const who = h('a', { className: 'who', target: '_blank', rel: 'noopener' });
    const cap = h('div', { className: 'cap' });
    const date = h('div', { className: 'date' });
    const openLink = h('a', { className: 'btn', target: '_blank', rel: 'noopener', textContent: 'Instagram\'da aç' });
    const card = h('div', { className: 'card' },
      h('div', { className: 'stage' }, media, sPrev, sNext, sCount, vnote),
      h('div', { className: 'side' }, h('div', { className: 'side-in' }, who, cap, date, openLink)));
    const vPrev = h('button', { className: 'vnav vprev', type: 'button', textContent: '‹', title: 'Önceki gönderi (←)' });
    const vNext = h('button', { className: 'vnav vnext', type: 'button', textContent: '›', title: 'Sonraki gönderi (→)' });
    const vClose = h('button', { className: 'vclose', type: 'button', textContent: '✕', title: 'Kapat (Esc)' });
    vPrev.setAttribute('aria-label', 'Önceki gönderi');
    vNext.setAttribute('aria-label', 'Sonraki gönderi');
    vClose.setAttribute('aria-label', 'Gönderiyi kapat');
    const view = h('div', { className: 'view', hidden: true, tabIndex: -1 }, vPrev, card, vNext, vClose);
    root.append(view);

    // Düz tıklama pencereyi açar; Ctrl/orta tık her zamanki gibi yeni sekmede açar.
    grid.addEventListener('click', (e) => {
      if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest('.tile');
      if (!a) return;
      e.preventDefault();
      openView(a, false);
    });
    view.addEventListener('click', (e) => { if (e.target === view) closeView(); });
    vClose.addEventListener('click', closeView);
    vPrev.addEventListener('click', () => stepView(-1));
    vNext.addEventListener('click', () => stepView(1));
    sPrev.addEventListener('click', () => stepSlide(-1));
    sNext.addEventListener('click', () => stepSlide(1));

    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-label', 'Tüm kaydedilenler');

    const pill = h('button', { className: 'pill', type: 'button', textContent: 'Tüm kaydedilenleri tek sayfada aç', hidden: true });
    sh.append(root, pill);
    document.documentElement.append(host);

    io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const a = e.target;
        io.unobserve(a);
        if (a._it.th) a._img.src = a._it.th; else onThumbError(a);
      }
    }, { root: scroller, rootMargin: '700px 0px' });

    let timer = 0;
    search.addEventListener('input', () => {
      clearTimeout(timer);
      timer = setTimeout(() => { query = lower(search.value).trim(); applyFilter(); }, 150);
    });
    const setOrder = (o) => {
      if (prefs.order === o) return;
      prefs.order = o;
      store.set('igs:prefs', prefs);
      renderAll();
      scroller.scrollTop = 0;
    };
    newBtn.addEventListener('click', () => setOrder('new'));
    oldBtn.addEventListener('click', () => setOrder('old'));
    kind.addEventListener('change', () => { prefs.kind = kind.value; store.set('igs:prefs', prefs); applyFilter(); });
    size.addEventListener('input', () => { prefs.size = +size.value; grid.style.setProperty('--tile', prefs.size + 'px'); });
    size.addEventListener('change', () => store.set('igs:prefs', prefs));
    go.addEventListener('click', () => (loading ? stop() : run('update')));
    full.addEventListener('click', () => run('full'));
    closeBtn.addEventListener('click', close);
    top.addEventListener('click', () => scroller.scrollTo({ top: 0 }));
    bottom.addEventListener('click', () => scroller.scrollTo({ top: scroller.scrollHeight }));
    pill.addEventListener('click', open);
    // Instagram'ın klavye kısayolları arama kutusuna yazarken tetiklenmesin.
    for (const t of ['keydown', 'keyup', 'keypress']) root.addEventListener(t, (e) => e.stopPropagation());

    ui = {
      root, count, spin, statusText, go, grid, empty, scroller, newBtn, oldBtn, kind, size, pill,
      view, media, sPrev, sNext, sCount, vnote, who, cap, date, openLink, vPrev, vNext,
    };
  }

  async function init() {
    cacheKey = 'igs:' + uid();
    const p = await store.get('igs:prefs');
    if (p) Object.assign(prefs, p);
    const c = await store.get(cacheKey);
    if (c && Array.isArray(c.items)) {
      st = Object.assign(blank(), c);
      for (const it of st.items) byCode.set(it.c, it);
    }
    ui.kind.value = prefs.kind;
    ui.size.value = String(prefs.size);
    ui.grid.style.setProperty('--tile', prefs.size + 'px');
    renderAll();
  }

  async function open() {
    if (isOpen) return;
    isOpen = true;
    ui.root.hidden = false;
    ui.pill.hidden = true;
    prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    ui.scroller.focus();
    await (ready || (ready = init()));
    if (!isOpen || loading) return;
    pumpFix();
    if (!st.items.length || thumbsExpired()) run('full');
    else if (!st.complete || Date.now() - st.updatedAt > 5 * 60e3) run('update');
    else paint();
  }

  function close() {
    if (!isOpen) return;
    closeView();
    isOpen = false;
    ui.root.hidden = true;
    document.documentElement.style.overflow = prevOverflow;
    if (loading) { runId++; loading = false; note = 'Duraklatıldı'; }
    save();
  }

  // ---------- giriş noktaları ----------
  build();

  document.addEventListener('keydown', (e) => {
    if (!isOpen) return;
    if (e.key === 'Escape') {
      e.stopPropagation();
      if (viewing) closeView(); else close();
    } else if (viewing && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
      e.preventDefault();
      e.stopPropagation();
      stepView(e.key === 'ArrowLeft' ? -1 : 1);
    }
  }, true);

  function checkHash() {
    if (location.hash !== HASH) return;
    history.replaceState(history.state, '', location.pathname + location.search);
    open();
  }
  window.addEventListener('hashchange', checkHash);
  checkHash();

  // Instagram tek sayfa uygulaması olduğu için adres değişimini yoklayarak izle:
  // kaydedilenler sayfasındayken alt ortada bir kısayol düğmesi göster.
  setInterval(() => {
    ui.pill.hidden = isOpen || !/^\/[^/]+\/saved(\/|$)/.test(location.pathname);
  }, 1000);

  if (ext) {
    ext.runtime.onMessage.addListener((msg) => {
      if (msg && msg.type === 'igs-toggle') { if (isOpen) close(); else open(); }
    });
  }
  window.__igsToggle = () => (isOpen ? close() : open());
})();
