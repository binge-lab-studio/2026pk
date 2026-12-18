(function () {
  'use strict';
  var B = window.Buddy, FILMS = null, app = document.getElementById('app'), TODAY = new Date().toLocaleDateString('sv');
  function h(tag, a) {
    var e = document.createElement(tag); a = a || {};
    Object.keys(a).forEach(function (k) { var v = a[k]; if (v == null || v === false) return; if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), v); else if (k === 'class') e.className = v; else if (k === 'value') e.value = v; else e.setAttribute(k, v === true ? '' : v); });
    Array.prototype.slice.call(arguments, 2).flat(9).forEach(function (c) { if (c != null && c !== false) e.append(c); }); return e;
  }
  function show() { app.replaceChildren.apply(app, arguments); scrollTo(0, 0); }
  var tt; function toast(s) { var t = document.getElementById('toast'); t.textContent = s; clearTimeout(tt); tt = setTimeout(function () { t.textContent = ''; }, 2600); }
  var store = { get: function (k, d) { try { return JSON.parse(localStorage.getItem('buddy:' + k)) || d; } catch (e) { return d; } }, set: function (k, v) { try { localStorage.setItem('buddy:' + k, JSON.stringify(v)); } catch (e) {} } };
  async function api(path, body, key) {
    var r; try { r = await fetch(window.BUDDY_API + '/api' + path, { method: body ? 'POST' : 'GET', headers: Object.assign(body ? { 'content-type': 'application/json' } : {}, key ? { 'x-key': key } : {}), body: body ? JSON.stringify(body) : undefined }); } catch (e) { throw new Error('連線失敗，請再試一次'); }
    var j = await r.json(); if (!r.ok) throw new Error(j.error); return j;
  }
  // 片單只有出題的人需要，猜題的朋友不下載
  var filmsJob; function needFilms() {
    return filmsJob = filmsJob || new Promise(function (ok, no) { var s = document.createElement('script'); s.src = window.BUDDY_FILMS || 'data/films.js'; s.onload = function () { FILMS = window.FILMS; ok(); }; s.onerror = function () { filmsJob = null; s.remove(); no(new Error('片單載入失敗，請再試一次')); }; document.head.append(s); });
  }
  function count(kind, name) { fetch(window.BUDDY_API + '/api/event', { method: 'POST', keepalive: true, headers: { 'content-type': 'application/json' }, body: JSON.stringify({ kind: kind, name: name }) }).catch(function () {}); } // 只送次數，失敗不影響遊戲
  function tools(o) { return window.BuddyPreview ? window.BuddyPreview(h, o) : null; }
  // 避免重複點擊；失敗時顯示原因並恢復按鈕
  function busy(fn) { return async function (ev) { var b = ev.currentTarget; if (b.disabled) return; b.disabled = true; try { await fn(ev); } catch (e) { toast(e.message); } finally { b.disabled = false; } }; }
  var EYES = '<g fill="var(--eye)"><rect x="50" y="54" width="9" height="20" rx="4.5"/><rect x="70" y="54" width="9" height="20" rx="4.5"/></g><g fill="#111"><rect x="122" y="86" width="9" height="20" rx="4.5"/><rect x="142" y="86" width="9" height="20" rx="4.5"/></g>';
  var ART = { // 幾何圖形和 PK 賽同一套：圓、星芒、場記板、電視
    brand: '<svg viewBox="0 0 34 31" aria-hidden="true"><g stroke="#111" stroke-width="2" stroke-linejoin="round"><path d="M4 13h27v15H4z" fill="var(--pri)"/><path d="m3 8 26-6 1.500 6L4.500 14z" fill="#FBF7F2"/></g><path d="m8 7 5 4.500 4-1-5-4.500zM17 5l5 4.500 4-1L21 4z"/></svg>',
    buddies: '<svg viewBox="0 0 200 160" aria-hidden="true"><g stroke="#111" stroke-width="4" stroke-linejoin="round"><circle cx="58" cy="62" r="54" fill="var(--sec)"/><path d="' + BuddyCard.burst(141, 101, 55) + '" fill="var(--yel)"/></g>' + EYES + '</svg>',
    film: '<svg viewBox="0 0 150 112" aria-hidden="true"><g stroke="#111" stroke-width="3" stroke-linejoin="round"><circle cx="98" cy="54" r="46" fill="#F7D548"/><circle cx="112" cy="82" r="8" fill="#FBF7F2"/><g transform="rotate(-8 60 70)"><path d="M8 40h100v62a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6z" fill="#FBF7F2"/><g transform="rotate(-8 8 40)"><path d="M8 20h100v20H8z" fill="#FBF7F2"/><path d="m16 20 14 20h14L30 20zM44 20l14 20h14L58 20zM72 20l14 20h14L86 20z" fill="#111" stroke="none"/></g></g></g><text x="57" y="92" transform="rotate(-8 60 70)" text-anchor="middle" font-size="46" font-weight="900" fill="#111">？</text></svg>',
    series: '<svg viewBox="0 0 150 112" aria-hidden="true"><g stroke="#111" stroke-width="3"><rect x="15" y="15" width="126" height="86" rx="15" fill="#111"/><rect x="8" y="8" width="126" height="86" rx="15" fill="#2F5BEA"/><rect x="19" y="20" width="82" height="62" rx="9" fill="#F7D548"/><circle cx="117" cy="36" r="5" fill="#FBF7F2"/><circle cx="117" cy="56" r="5" fill="#FBF7F2"/><path d="M50 102h44v7H50z" fill="#FBF7F2"/></g><text x="60" y="67" text-anchor="middle" font-size="44" font-weight="900" fill="#111">？</text></svg>'
  };
  function art(name) { var t = document.createElement('template'); t.innerHTML = ART[name]; return t.content.firstChild; }
  function theme(kind) { document.documentElement.setAttribute('data-kind', kind || 'film'); } // 電影藍、影集粉
  function mast(right) { return h('header', { class: 'mast' }, h('button', { class: 'brand', onclick: function () { go(''); } }, art('brand'), '觀影好夥伴'), right && h('span', {}, right)); }
  function poster(o, size) { var p = h('span', { class: 'ps' }, h('b', {}, o ? o.t : '')), u = o && BuddyCard.src(o, size); if (u) { var i = h('img', { alt: '', loading: 'lazy', decoding: 'async' }); i.onerror = function () { i.remove(); }; i.src = u; p.append(i); } return p; }
  var kindName = { film: '電影', series: '影集' }, pal = function (k) { return k === 'film' ? '觀影' : '追劇'; };
  function phrase(q, who) { return B.byId[q].t.replace('{w}', who); }
  function dots(n, at) { return h('div', { class: 'dots', 'aria-hidden': 'true' }, Array.from({ length: n }, function (_, i) { return h('i', { class: i <= at ? 'on' : '' }); })); }
  function go(hash) { if (location.hash.slice(1) === hash) route(); else location.hash = hash; }

  /* ---------- 首頁 ---------- */
  function home() {
    theme();
    needFilms().catch(function () {}); // 先在背景載入，按下出題就不用等
    var nick = h('input', { class: 'field', placeholder: '你的暱稱', 'aria-label': '你的暱稱', maxlength: 10, value: store.get('nick', ''), autocomplete: 'off' });
    function start(kind) { var n = nick.value.trim(); if (!n) { toast('先輸入暱稱'); nick.focus(); return; } store.set('nick', n); D = newDraft(kind, n); store.set('draft', D); go('make'); }
    var all = h('div', { class: 'stack' }), draft = loadDraft(), mine = store.get('mine', []);
    show(h('div', { class: 'page' }, mast(window.BuddyPreview && '本機預覽'),
      h('section', { class: 'hero grain' }, h('div', {}, h('b', { class: 'yr' }, '2026'), h('h1', {}, '誰是你的', h('span', { class: 'nb' }, '觀影好夥伴？')), h('p', {}, '頒出你的年度之最，讓朋友來猜')), art('buddies')),
      nick,
      h('div', { class: 'kinds' }, ['film', 'series'].map(function (k) { return h('button', { class: 'kind ' + k, onclick: function () { start(k); } }, h('i', { 'aria-hidden': 'true' }, '→'), art(k), h('span', {}, k === 'film' ? '電影版' : '影集版', h('small', {}, '出題給朋友猜'))); })),
      draft && h('button', { class: 'btn', onclick: function () { D = draft; go('make'); } }, '繼續上次沒出完的' + kindName[draft.kind] + '題'),
      mine.length > 0 && h('section', { class: 'mine panel' }, h('h2', {}, '我出過的題'), mine.slice(0, 5).map(function (m) { return h('button', { onclick: function () { go('q=' + m.id); } }, h('span', {}, kindName[m.kind] + '版・' + m.at), '看結果 →'); })),
      all, pkLink('film', 'pkhome'), foot(), tools({ at: 'home', again: home })));
    api('/stats').then(function (s) {
      var n = (s.film && s.film.made || 0) + (s.series && s.series.made || 0); if (!['film', 'series'].some(function (k) { return s[k] && s[k].boards.length; })) return;
      all.append(h('button', { class: 'btn', onclick: function () { go('stats'); } }, '看大家的年度之最', n > 0 && h('small', {}, '已經出了 ' + n.toLocaleString() + ' 份題目')));
    }).catch(function () {});
  }
  function pkLink(kind, name) { return h('a', { class: 'pk', href: 'https://binge-lab-studio.github.io/2026pk/', onclick: function () { count(kind, name); } }, h('b', {}, '2026 影視 PK 賽'), h('span', {}, '兩部挑一部，選出你的年度冠軍'), h('i', { 'aria-hidden': 'true' }, '→')); }
  function foot() { return h('p', { class: 'foot' }, h('button', { class: 'link', onclick: function () { go('privacy'); } }, '資料與隱私'), h('br'), 'This product uses the TMDB API but is not endorsed or certified by TMDB.'); }

  /* ---------- 出題 ---------- */
  var D = null, ui = {};
  function newDraft(kind, nick) { return { kind: kind, nick: nick, step: 0, chip: store.get('chip', {})[kind], plat: store.get('plat', ''), began: Date.now(), qs: B.draw(kind).map(blank) }; }
  function blank(q) { return { q: q, seen: [q], opts: [null, null, null, null], own: [], reason: '', role: '' }; }
  function reached(name) { D.seen = D.seen || []; if (D.seen.indexOf(name) < 0) { D.seen.push(name); store.set('draft', D); count(D.kind, name); } } // 每份草稿每一步只算一次
  function usedQ() { return D.qs.map(function (x) { return x.q; }); }
  function loadDraft() { // 題庫改過：草稿裡已退役或放錯位置的題目換成新的
    var d = store.get('draft', null); if (!d) return null;
    var live = function (x) { return B.Q[d.kind].some(function (y) { return y.id === x.q; }); };
    if (d.qs.every(live)) return d;
    var fresh = B.draw(d.kind), keep = d.qs.filter(live).map(function (x) { return x.q; });
    d.qs = d.qs.map(function (x, i) { if (live(x)) return x; var q = keep.indexOf(fresh[i]) < 0 ? fresh[i] : B.swap(d.kind, fresh[i], [], keep); keep.push(q); return blank(q); });
    d.step = d.qs.findIndex(function (x) { return !x.opts.every(Boolean); }); store.set('draft', d); return d;
  }
  // 兩排分類可以疊加：上排選來源，下排再縮小（類型、平台、題材）
  var FLAG = { '藝術影展': 'art', '經典重映': 're', '歐洲': 'eu', '歐洲劇': 'eu', 'BL・GL': 'bl', '古裝': 'cos', '高分冷門': 'hi' };
  var AREA = { '台劇': '台灣', '韓劇': '韓國', '日劇': '日本', '陸劇': '中港', '歐美劇': '歐美', '泰劇與其他': '其他', '其他地區': '其他' };
  var TOP = {
    film: ['藝術影展', '經典重映', '台灣', '歐美', '歐洲', '日本', '韓國', '中港', '其他地區', '動畫', '紀錄片', '演唱會'],
    series: ['台劇', '韓劇', '日劇', '陸劇', '歐美劇', '動畫', '高分冷門', '歐洲劇', '泰劇與其他', '紀錄片']
  };
  var GENRES = ['懸疑驚悚', '喜劇愛情', '劇情', '動作冒險', '科幻奇幻', '恐怖'];
  var SUB = { film: GENRES.concat('動畫', '紀錄片'), series: GENRES.concat('古裝', 'BL・GL') };
  var PLATS = ['Netflix', 'Disney+', 'HBO Max', 'Apple TV', 'Prime Video', '愛奇藝', 'WeTV', 'LINE TV', 'friDay影音', 'Hami Video', 'MyVideo', 'CATCHPLAY', 'KKTV', '動畫瘋', '公視'];
  function inChip(f, c) {
    if (FLAG[c]) return !!f[FLAG[c]] && !(c === '歐洲劇' && f.g[0] === '動畫');
    if (AREA[c]) return f.a === AREA[c] && (f.k === 'film' || (f.g[0] !== '動畫' && f.g[0] !== '紀錄片')); // 日劇不混動畫
    return f.a === c || (f.g || []).indexOf(c) >= 0;
  }
  function make() {
    if (!D) D = loadDraft(); if (!D) return go('');
    theme(D.kind);
    if (!FILMS) { show(h('div', { class: 'page' }, mast(), h('p', {}, '片單載入中…'))); return needFilms().then(function () { if (location.hash === '#make') make(); }).catch(fail); }
    if (D.step >= D.qs.length) return review();
    reached('s' + (D.step + 1));
    var cur = D.qs[D.step], def = B.byId[cur.q], list = B.available(FILMS, D.kind, cur.q, TODAY);
    ui = { slot: 0, chip: D.chip || '熱門', sub: '', text: '', max: 90 };
    if (ui.chip !== '熱門' && TOP[D.kind].indexOf(ui.chip) < 0) ui.chip = D.chip = '熱門';
    var grid = h('div', { class: 'grid' }), tray = h('div', { class: 'tray' }), chips = h('div', { class: 'chips' }), subs = h('div', { class: 'chips subs' });
    var search = h('input', { class: 'field', type: 'search', placeholder: D.kind === 'film' ? '🔍 片名、導演或演員' : '🔍 劇名或演員', 'aria-label': '搜尋作品', autocomplete: 'off', oninput: function () { ui.text = search.value; paintGrid(); } });
    // 影集可選平台，和兩排分類疊加；選了就記住，整份題目和下次都沿用
    var plat = D.kind === 'series' ? D.plat || '' : '';
    function onPlat(f) { return !plat || (f.w || []).indexOf(plat) >= 0; }
    var platSel = D.kind === 'series' && h('select', { class: 'plat' + (plat ? ' on' : ''), 'aria-label': '觀看平台', onchange: function () {
      plat = D.plat = platSel.value; store.set('plat', plat); save(); platSel.classList.toggle('on', !!plat);
      ui.sub = ''; ui.text = search.value = ''; paintChips(); paintGrid(); } },
      [h('option', { value: '' }, '全部平台')].concat(PLATS.filter(function (p) { return p === plat || list.filter(function (f) { return (f.w || []).indexOf(p) >= 0; }).length >= 3; }).map(function (p) { return h('option', { value: p }, p); })));
    if (platSel) platSel.value = plat;
    function used() { // 我選過的：這次和以前出題用過的答案
      var ids = []; D.qs.forEach(function (x) { if (x !== cur && x.opts[0]) ids.push(x.opts[0].id); }); store.get('picked', []).forEach(function (id) { ids.push(id); });
      return ids.filter(function (id, i) { return ids.indexOf(id) === i; }).map(function (id) { return list.find(function (f) { return f.id === id; }); }).filter(Boolean);
    }
    function save() { store.set('draft', D); }
    function fill(all) { // 補滿沒手動改過的選項
      var a = cur.opts[0]; if (!a) return;
      var full = FILMS.find(function (f) { return f.id === a.id; }) || a;
      var picked = D.qs.filter(function (x) { return x !== cur && x.opts[0]; }).map(function (x) { return { q: x.q, id: x.opts[0].id }; });
      if (all) cur.own = [];
      var keep = [1, 2, 3].filter(function (i) { return cur.own.indexOf(i) >= 0 && cur.opts[i] && cur.opts[i].id !== a.id; });
      var old = all ? [1, 2, 3].map(function (i) { return cur.opts[i] && cur.opts[i].id; }) : [];
      var out = B.suggest(list, full, B.opposite(cur.q, picked).concat(keep.map(function (i) { return cur.opts[i].id; }), old), 3 - keep.length);
      [1, 2, 3].forEach(function (i) { if (keep.indexOf(i) < 0) cur.opts[i] = out.shift(); }); cur.own = keep;
    }
    function choose(f) {
      var at = cur.opts.findIndex(function (o) { return o && o.id === f.id; }), o = { id: f.id, t: f.t, p: f.p, g: f.g };
      if (ui.slot === 0) {
        if (at === 0) return;
        // 記住從哪一類挑的，下一題直接停在那一類；搜尋冷門片的人也帶去「藝術影展」
        var from = ui.text ? (f.art ? '藝術影展' : '') : ['相似的', '我選過的'].indexOf(ui.chip) < 0 ? ui.chip : ''; if (from) { D.chip = from; var cs = store.get('chip', {}); cs[D.kind] = from; store.set('chip', cs); }
        cur.src = ui.text ? 'search' : ui.chip === '我選過的' ? 'used' : ui.chip === '熱門' && !ui.sub && !plat ? 'hot' : 'chip';
        cur.opts[0] = o; if (at > 0) { cur.opts[at] = null; cur.own = cur.own.filter(function (i) { return i !== at; }); } fill();
        if (D.qs.filter(function (x) { return x.opts[0] && x.opts[0].id === f.id; }).length === 3) toast('這部已經選了 3 次，朋友會很好猜');
      } else {
        if (at >= 0) return toast('這部已經在選項裡了');
        cur.opts[ui.slot] = o; if (cur.own.indexOf(ui.slot) < 0) cur.own.push(ui.slot); ui.slot = 0; ui.chip = D.chip || '熱門'; ui.sub = ''; ui.text = search.value = ''; toast('換好了'); paintChips();
      }
      save(); paintTray(); paintGrid(true);
    }
    function fromChip() { // 「熱門」只放精選片單；再加下排條件時才把全部作品放進來
      if (ui.chip === '熱門') return list.filter(function (f) { return f.p && onPlat(f); });
      var r = list.filter(function (f) { return inChip(f, ui.chip) && onPlat(f) && (f.p || !f.x); });
      return ui.chip === '藝術影展' ? r.filter(function (f) { return !f.m; }).concat(r.filter(function (f) { return f.m; })) : r; // 大片排後面
    }
    function paintChips() {
      var names = ['熱門']; if (used().length) names.push('我選過的');
      TOP[D.kind].forEach(function (c) { if (list.filter(function (f) { return inChip(f, c) && onPlat(f) && (f.p || !f.x); }).length >= (plat ? 1 : 3)) names.push(c); });
      if (ui.slot) names.unshift('相似的');
      if (names.indexOf(ui.chip) < 0) ui.chip = '熱門'; // 這個平台沒有原本那一類
      chips.replaceChildren.apply(chips, names.map(function (c) { return h('button', { class: 'chip', 'aria-pressed': String(ui.chip === c), onclick: function () { ui.chip = c; ui.sub = ''; ui.text = search.value = ''; paintChips(); paintGrid(); } }, c); }));
      var now = fromChip(), plain = ui.chip === '相似的' || ui.chip === '我選過的';
      var opts = plain ? [] : SUB[D.kind].filter(function (c) { var n = now.filter(function (f) { return inChip(f, c); }).length; return c === ui.sub || (c !== ui.chip && n >= 3 && n < now.length); });
      subs.hidden = !opts.length;
      subs.replaceChildren.apply(subs, opts.map(function (c) { return h('button', { class: 'chip', 'aria-pressed': String(ui.sub === c), onclick: function () { ui.sub = ui.sub === c ? '' : c; ui.text = search.value = ''; var at = subs.scrollLeft; paintChips(); subs.scrollLeft = at; paintGrid(); } }, c); }));
      var on = chips.querySelector('[aria-pressed=true]'); if (on) chips.scrollLeft = on.offsetLeft - chips.offsetLeft - 60;
    }
    function markCell(el, id) {
      var at = cur.opts.findIndex(function (o) { return o && o.id === id; }), t = el.querySelector('.tag'); if (t) t.remove();
      el.className = 'cell' + (at >= 0 ? ' used' : '') + (at === 0 ? ' ans' : ''); if (at >= 0) el.prepend(h('span', { class: 'tag' }, at ? '選項' : '答案'));
    }
    var painted = '';
    function paintGrid(stay) {
      var view = plat + '|' + ui.chip + '|' + ui.sub + '|' + ui.text; if (view !== painted) ui.max = 90;
      if (stay === true && view === painted && ui.chip !== '相似的') { grid.querySelectorAll('[data-id]').forEach(function (el) { markCell(el, el.getAttribute('data-id')); }); return; }
      painted = view;
      var top = grid.scrollTop, r, a = cur.opts[0];
      if (ui.text.trim()) { r = B.search(list, ui.text); r = r.filter(onPlat).concat(r.filter(function (f) { return !onPlat(f); })); } // 搜尋不限平台，選的平台排前面
      else if (ui.chip === '相似的') r = B.similar(list.filter(onPlat), FILMS.find(function (f) { return f.id === a.id; }) || a).slice(0, 24);
      else if (ui.chip === '我選過的') r = used();
      else { r = fromChip(); if (ui.sub) r = r.filter(function (f) { return inChip(f, ui.sub); }); else if (ui.chip === '熱門' && !plat) r = r.filter(function (f) { return !f.x; }); }
      var cells = r.slice(0, ui.max).map(function (f) {
        var el = h('button', { class: 'cell', 'data-id': f.id, onclick: function () { choose(f); } }, poster(f, 'w185'), h('span', {}, f.t)); markCell(el, f.id); return el;
      });
      if (r.length > ui.max) cells.push(h('button', { class: 'btn wide', onclick: function () { ui.max += 90; paintGrid('more'); } }, '看更多'));
      var t = ui.text.trim();
      if (t && !r.some(function (f) { return f.t === t; })) cells.push(h('button', { class: 'btn wide', onclick: function () { var s = Array.from(t).slice(0, 30).join(''); choose({ id: 'c:' + s, t: s, p: '' }); } }, '用「' + t + '」做一張文字卡'));
      grid.replaceChildren.apply(grid, cells); grid.scrollTop = stay ? top : 0;
    }
    function paintTray() {
      var ready = cur.opts.every(Boolean);
      tray.replaceChildren(
        h('div', { class: 'tray-h' }, h('span', {}, !ready ? '點一張海報當答案' : ui.slot ? '點上面的海報換掉這個選項' : '可以點選項替換'), ready && h('button', { class: 'link', onclick: function () { fill(true); ui.slot = 0; if (ui.chip === '相似的') ui.chip = D.chip || '熱門'; save(); paintChips(); paintTray(); paintGrid(true); } }, '⟳ 換一組選項')),
        h('div', { class: 'slots' }, cur.opts.map(function (o, i) {
          return h('button', { class: 'slot' + (o ? '' : ' empty'), disabled: !o, 'aria-pressed': String(ready && ui.slot === i && i > 0), 'aria-label': (i ? '選項 ' : '答案 ') + (o ? o.t : '未選'), onclick: function () {
            ui.slot = ui.slot === i ? 0 : i; ui.chip = ui.slot ? '相似的' : D.chip || '熱門'; ui.sub = ''; ui.text = search.value = ''; paintChips(); paintTray(); paintGrid(); } }, i === 0 && h('span', { class: 'tag' }, '答案'), poster(o, 'w185'));
        }), h('button', { class: 'btn go', disabled: !ready, onclick: function () { D.step++; save(); make(); } }, D.step < D.qs.length - 1 ? '下一題' : '完成')));
    }
    show(h('div', { class: 'make' }, h('div', { class: 'make-top' }, h('div', { class: 'band' },
      h('div', { class: 'bar' }, h('button', { class: 'link', onclick: function () {
        if (D.step >= B.MIN && !cur.opts[0]) { D.qs.splice(D.step, 1); D.step = D.qs.length; save(); make(); } // 加題還沒選片就返回：不加了
        else if (D.step) { D.step--; save(); make(); } else go(''); } }, '← 返回'), dots(D.qs.length, D.step), (D.step + 1) + '／' + D.qs.length),
      h('div', { class: 'ask' }, h('h2', {}, phrase(cur.q, '我')), D.step > 0 && h('button', { class: 'swap', onclick: function () {
        if (D.step >= B.MIN) return pickQ(D.step); // 自己加的題目從清單換
        var n = B.swap(D.kind, cur.q, cur.seen, usedQ()); if (!n) return; (D.swaps = D.swaps || []).push(cur.q); if (cur.seen.indexOf(n) >= 0) cur.seen = []; cur.seen.push(n); cur.q = n; cur.opts = [null, null, null, null]; cur.own = []; cur.reason = cur.role = ''; save(); make(); } }, '⟳ 換一題')),
      def.hint && h('p', { class: 'sm dim' }, def.hint)), platSel ? h('div', { class: 'find' }, search, platSel) : search, chips, subs), grid, tray));
    paintChips(); paintGrid(); paintTray();
  }
  // 從清單挑題：at 是要換掉的那題，沒給就是加一題
  function pickQ(at) {
    var used = usedQ();
    show(h('div', { class: 'page' }, h('div', { class: 'bar' }, h('button', { class: 'link', onclick: function () { make(); } }, '← 返回')), h('h1', {}, at == null ? '加哪一題？' : '換哪一題？'),
      Object.keys(B.TYPES).map(function (t) {
        var l = B.Q[D.kind].filter(function (x) { return x.type === t && used.indexOf(x.id) < 0; });
        return l.length > 0 && h('section', { class: 'qs ' + t }, h('h2', {}, B.TYPES[t][1]), l.map(function (x) { return h('button', { onclick: function () {
          if (at == null) { D.qs.push(blank(x.id)); D.step = D.qs.length - 1; } else { (D.swaps = D.swaps || []).push(D.qs[at].q); D.qs[at] = blank(x.id); }
          store.set('draft', D); make(); } }, x.s.replace(/^覺得\s*/, '')); }));
      })));
  }
  function review() {
    reached('review');
    show(h('div', { class: 'page' }, h('div', { class: 'bar' }, h('button', { class: 'link', onclick: function () { D.step = D.qs.length - 1; make(); } }, '← 返回')),
      h('h1', {}, D.qs.length + ' 題出好了'),
      D.qs.length < B.MAX && h('button', { class: 'btn add', onclick: function () { pickQ(); } }, '＋ 再加一題', h('small', {}, '最多 ' + B.MAX + ' 題')),
      h('h2', {}, '說說為什麼？'), h('p', { class: 'dim' }, '可以不寫。朋友猜完才會看到。'),
      D.qs.map(function (x, at) {
        var def = B.byId[x.q], input = h('input', { class: 'field', maxlength: 40, placeholder: '自己寫一句', 'aria-label': def.s + '的理由', value: x.reason, oninput: function () { x.reason = input.value; mark(); store.set('draft', D); } });
        var chips = B.reasons(x.q).map(function (r) { return h('button', { class: 'chip', onclick: function () { x.reason = input.value = x.reason === r ? '' : r; mark(); store.set('draft', D); } }, r); });
        function mark() { chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c.textContent === x.reason)); }); } mark();
        var role = def.role && h('input', { class: 'field', maxlength: 20, placeholder: def.role, 'aria-label': def.role, value: x.role, oninput: function () { x.role = role.value; store.set('draft', D); } });
        return h('section', { class: 'rev' }, poster(x.opts[0], 'w185'), h('div', {}, h('h3', {}, def.s, at >= B.MIN && h('button', { class: 'link', 'aria-label': '刪除' + def.s, onclick: function () { D.qs.splice(at, 1); D.step = D.qs.length; store.set('draft', D); var y = scrollY; review(); scrollTo(0, y); } }, '刪除')), h('strong', {}, x.opts[0].t), role, h('div', { class: 'chips' }, chips), input));
      }),
      h('button', { class: 'btn go', onclick: busy(async function () {
        var r = await api('/quiz', { kind: D.kind, nick: D.nick, swaps: D.swaps, again: Object.keys(store.get('play', {})).length > 0, questions: D.qs.map(function (x) { return { q: x.q, opts: x.opts.map(function (o) { return { id: o.id }; }), reason: x.reason, role: x.role, src: x.src }; }) });
        var mine = store.get('mine', []); mine.unshift({ id: r.id, owner: r.owner, kind: D.kind, at: new Date().toLocaleString('zh-TW', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })}); store.set('mine', mine);
        var ids = D.qs.map(function (x) { return x.opts[0].id; }).concat(store.get('picked', [])); store.set('picked', ids.filter(function (id, i) { return ids.indexOf(id) === i; }).slice(0, 60));
        store.set('draft', null); D = null; go('q=' + r.id);
      }) }, '完成，拿連結'), h('p', { class: 'sm dim' }, '題目保留 30 天，到期自動刪除。')));
  }

  /* ---------- 分享 ---------- */
  function urlOf(id) { return location.origin + location.pathname + '#q=' + id; }
  async function copy(t) {
    try { await navigator.clipboard.writeText(t); return toast('已複製，貼給朋友吧'); } catch (e) {}
    var x = h('textarea', { class: 'off', readonly: '' }), ok = false; x.value = t; document.body.append(x); x.select(); x.setSelectionRange(0, t.length); // 內建瀏覽器常擋新寫法，改用舊寫法
    try { ok = document.execCommand('copy'); } catch (e) {} x.remove(); toast(ok ? '已複製，貼給朋友吧' : '無法自動複製，請長按連結');
  }
  function shareText(text, id) { var full = text + ' 👉 ' + urlOf(id); if (navigator.share) return navigator.share({ text: full }).catch(function (e) { if (e.name !== 'AbortError') return copy(full); }); return copy(full); }
  function imageBox(type, label, v) {
    var box = h('div', { class: 'stack' }), b = h('button', { class: 'btn', onclick: busy(async function () { var cv = await BuddyCard.draw(type, v); var blob = await new Promise(function (ok) { cv.toBlob(ok, 'image/png'); }); if (!blob) throw new Error('圖片產生失敗，請再試一次'); var u = cv.toDataURL('image/png'), name = 'movie-buddy-' + type + '.png', file = null; try { file = new File([blob], name, { type: 'image/png' }); if (!navigator.canShare || !navigator.canShare({ files: [file] })) file = null; } catch (e) { file = null; }
      // LINE 等內建瀏覽器不能下載，用 data 網址才能長按存圖
      box.replaceChildren(h('img', { class: 'img', src: u, alt: label }), h('p', { class: 'sm dim' }, '長按圖片可以存下來'), file ? h('button', { class: 'btn', onclick: busy(async function () { try { await navigator.share({ files: [file] }); } catch (e) { if (e.name !== 'AbortError') toast('分享沒成功，請長按圖片存下來'); } }) }, '分享或儲存' + label) : h('a', { class: 'btn', href: u, download: name }, '下載' + label)); b.hidden = true; }) }, '做一張' + label);
    return h('div', { class: 'stack' }, b, box);
  }

  // 年度之最一整套：總覽＋每題一張。先畫好第一張就顯示，其餘接著補上；JPEG 比較小，LINE 長按也存得下來
  function answerSet(v) {
    var n = v.questions.length + 1, box = h('div', { class: 'stack' }), b = h('button', { class: 'btn', onclick: busy(async function () {
      await needFilms().catch(function () {}); // 片單拿不到就少幾行作品資料
      if (FILMS) { v.info = {}; var want = {}; v.questions.forEach(function (x) { want[x.answer] = 1; }); FILMS.forEach(function (f) { if (want[f.id]) v.info[f.id] = f; }); }
      var files = [], imgs = [], now = 0, at = h('span', {}, '1／' + n), all = h('button', { class: 'btn', disabled: true }, '圖片製作中…'), one = h('button', { class: 'btn', onclick: busy(function () { return send([files[now]]); }) }, '分享或儲存這張');
      for (var i = 0; i < n; i++) imgs.push(h('img', { alt: i ? B.byId[v.questions[i - 1].q].s : '年度之最總覽' }));
      var strip = h('div', { class: 'strip', tabindex: '0', 'aria-label': '年度之最圖片，左右滑動', onscroll: function () { now = Math.max(0, Math.min(n - 1, Math.round(strip.scrollLeft / (strip.scrollWidth / n)))); at.textContent = (now + 1) + '／' + n; one.disabled = !files[now]; } }, imgs);
      async function send(l) {
        l = l.filter(Boolean); if (!l.length) return; var can = false; try { can = navigator.canShare && navigator.canShare({ files: l }); } catch (e) {}
        if (can) { try { await navigator.share({ files: l }); } catch (e) { if (e.name !== 'AbortError') toast('分享沒成功，請長按圖片存下來'); } return; }
        for (var k = 0; k < l.length; k++) { var u = URL.createObjectURL(l[k]); h('a', { href: u, download: l[k].name }).click(); await wait(300); URL.revokeObjectURL(u); }
      }
      async function paint(i) {
        var cv = await BuddyCard.draw(i ? 'one' : 'answers', v, i - 1), blob = await new Promise(function (ok) { cv.toBlob(ok, 'image/jpeg', .92); }); if (!blob) throw new Error('圖片產生失敗，請再試一次');
        imgs[i].src = cv.toDataURL('image/jpeg', .92); files[i] = new File([blob], 'my-2026-' + (i + 1) + '.jpg', { type: 'image/jpeg' }); one.disabled = !files[now];
      }
      await paint(0); box.replaceChildren(strip, h('div', { class: 'strip-h' }, h('span', { class: 'sm dim' }, '左右滑看全部，長按可以存圖'), at), one, all); b.hidden = true;
      (async function () { for (var i = 1; i < n; i++) await paint(i); all.replaceWith(h('button', { class: 'btn', onclick: busy(function () { return send(files); }) }, '全部分享或儲存（' + n + ' 張）')); })().catch(function (e) { all.remove(); toast(e.message); });
    }) }, '做一套年度之最圖', h('small', {}, n + ' 張')); return h('div', { class: 'stack' }, b, box);
  }

  /* ---------- 出題者頁 ---------- */
  async function ownerPage(id, m) {
    var v = await api('/quiz/' + id, null, m.owner), n = v.stats.n; theme(v.kind);
    show(h('div', { class: 'page' }, mast(kindName[v.kind] + '版'),
      h('section', { class: 'hero grain' }, h('div', {}, h('h1', {}, n ? n + ' 個朋友猜完了' : '題目出好了'), h('p', {}, n ? '看看誰最懂你' : '傳給朋友，看誰最懂你')), art('buddies')),
      h('button', { class: 'btn go', onclick: function () { count(v.kind, 'share'); shareText('我頒了 ' + v.questions.length + ' 個年度之最，你是我的' + pal(v.kind) + '好夥伴嗎？猜猜看', id); } }, '傳給朋友'),
      h('div', { class: 'linkbox' }, urlOf(id)),
      n > 0 && results(v), crowd(v), n > 0 && h('button', { class: 'btn', onclick: busy(function () { return ownerPage(id, m); }) }, '更新結果'),
      imageBox('invite', '邀請圖', v), n > 0 && imageBox('board', '排行榜圖', v), answerSet(v),
      wipe('刪除這份題目', '朋友也會看不到，刪了救不回來', async function () { await api('/quiz/' + id + '/delete', { owner: m.owner }); store.set('mine', store.get('mine', []).filter(function (x) { return x.id !== id; })); go(''); toast('已刪除'); }, v.expires),
      tools({ at: 'owner', id: id, friend: function () { var p = store.get('play', {}); delete p[id]; store.set('play', p); go('q=' + id + '&friend'); }, again: function () { ownerPage(id, m).catch(fail); } })));
  }
  function wipe(label, warn, fn, until) { // 按一次先確認，再按才刪
    var box = h('div', { class: 'wipe' });
    function idle() { box.replaceChildren(h('span', {}, '保留到 ' + (+until.slice(5, 7)) + ' 月 ' + (+until.slice(8)) + ' 日'), h('button', { class: 'link', onclick: ask }, label)); }
    function ask() { box.replaceChildren(h('span', {}, warn), h('button', { class: 'link', onclick: idle }, '取消'), h('button', { class: 'link red', onclick: busy(fn) }, '確定刪除')); }
    idle(); return box;
  }
  // 和全站比：該題滿 30 份才有
  function crowd(v) {
    var l = v.questions.map(function (x, i) { return { x: x, c: v.crowd && v.crowd[i] }; }).filter(function (y) { return y.c; }); if (!l.length) return null;
    l.sort(function (a, b) { return a.c.pct - b.c.pct; });
    return h('section', { class: 'camp panel' }, h('h2', {}, '你的答案有多特別？'), l.slice(0, 3).map(row), l.length > 3 && h('button', { class: 'link', onclick: function (e) { e.currentTarget.replaceWith.apply(e.currentTarget, l.slice(3).map(row)); } }, '看其他 ' + (l.length - 3) + ' 題'));
    function row(y) {
      var o = y.x.opts.find(function (o) { return o.id === y.x.answer; });
      return h('div', {}, poster(o, 'w185'), h('div', {}, h('p', { class: 'sm dim' }, B.byId[y.x.q].s), h('strong', {}, !y.c.same ? '目前只有你選這部' : pct(y.c.pct) + ' 的題目也選這部'), h('p', {}, '《' + o.t + '》')));
    }
  }
  function pct(n) { return n < 1 ? '不到 1%' : Math.round(n) + '%'; }

  /* ---------- 朋友猜題 ---------- */
  async function friendPage(id) {
    var key = store.get('play', {})[id], v = await api('/quiz/' + id, null, key); theme(v.kind);
    if (v.me) return v.me.guesses.length < v.questions.length ? guessPage(v, id, key, v.me.guesses.length) : friendResult(v, id);
    if (key) { var gone = store.get('play', {}); delete gone[id]; store.set('play', gone); } // 紀錄已刪除，重新開始
    var seen = store.get('opened', []); if (seen.indexOf(id) < 0) { store.set('opened', [id].concat(seen).slice(0, 50)); count(v.kind, 'open'); }
    var nick = h('input', { class: 'field', placeholder: '你的暱稱', 'aria-label': '你的暱稱', maxlength: 10, value: store.get('nick', ''), autocomplete: 'off' });
    show(h('div', { class: 'page' }, mast(kindName[v.kind] + '版'),
      h('section', { class: 'hero tall grain' }, art('buddies'), h('div', {}, h('p', {}, v.nick + '頒了 ' + v.questions.length + ' 個年度之最'), h('h1', {}, '你是' + v.nick + '的', h('span', { class: 'nb' }, pal(v.kind) + '好夥伴嗎？')), h('p', {}, '你猜得中幾個？'))),
      nick, h('button', { class: 'btn go', onclick: busy(async function () { var r = await api('/quiz/' + id + '/join', { nick: nick.value }); var p = store.get('play', {}); p[id] = r.player; store.set('play', p); await friendPage(id); }) }, '開始猜 →'),
      h('p', { class: 'sm dim' }, v.nick + '和其他猜完的朋友會看到你的暱稱與答案，最多保留 30 天')));
  }
  function wait(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }
  function guessPage(v, id, key, i) {
    var x = v.questions[i], last = v.questions.length - 1, cells, after = h('div', { class: 'stack' }), locked = false, here = location.hash;
    async function pick(o, ev) {
      if (locked) return; locked = true; cells.forEach(function (c) { c.disabled = true; }); ev.currentTarget.classList.add('picked');
      var nv; try { nv = (await Promise.all([api('/quiz/' + id + '/guess', { player: key, i: i, pick: o.id }), wait(700)]))[0]; } catch (e) { toast(e.message); if (location.hash === here) friendPage(id).catch(fail); return; } // 揭曉前停一下
      if (location.hash !== here) return;
      var r = nv.questions[i], ok = o.id === r.answer, ans = r.opts.find(function (y) { return y.id === r.answer; });
      cells.forEach(function (c, n) {
        var y = x.opts[n], who = r.others.filter(function (g) { return g.pick === y.id; }).map(function (g) { return g.nick; }); c.classList.remove('picked');
        if (y.id === r.answer) { c.classList.add('right', 'pop'); c.prepend(h('span', { class: 'tag' }, '答案')); } else if (y.id === o.id) { c.classList.add('miss'); c.prepend(h('span', { class: 'tag' }, '你猜的')); } else c.classList.add('fade');
        if (who.length) c.append(h('span', { class: 'who' }, who.slice(0, 3).join('、') + (who.length > 3 ? ' 等 ' + who.length + ' 人' : '') + (y.id === o.id ? '也猜這部' : '猜這部')));
      });
      var def = B.byId[x.q], why = (r.role || r.reason) && (def.spoil ? h('button', { class: 'link', onclick: function (e) { e.currentTarget.replaceWith(quote()); } }, '看' + v.nick + '怎麼說（可能爆雷）') : quote());
      function quote() { return h('p', { class: 'quote' }, r.role, r.role && r.reason && h('br'), r.reason && '「' + r.reason + '」'); }
      var side = def.type === 'agree', reacts = B.reactsFor(x.q).map(function (n) { return h('button', { class: 'chip', 'aria-pressed': 'false', onclick: busy(async function (e) { var me = e.currentTarget; await api('/quiz/' + id + '/react', { player: key, i: i, react: n }); reacts.forEach(function (b) { b.setAttribute('aria-pressed', String(b === me)); }); }) }, B.REACTS[n]); });
      after.replaceChildren(h('section', { class: 'verdict pop' + (ok ? '' : ' no') }, h('h2', {}, ok ? '猜中了！' : '是《' + ans.t + '》'), why, side && h('h3', {}, '你也這樣覺得嗎？'), h('div', { class: 'reacts' + (side ? ' side' : '') }, reacts)),
        h('button', { class: 'btn go', onclick: busy(async function () { if (i < last) guessPage(nv, id, key, i + 1); else await friendPage(id); }) }, i < last ? '下一題' : '看結果'));
      after.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'end' });
    }
    var plain = x.opts.some(function (o) { return !o.p; }); // 混一張文字卡會洩漏答案，所以整題都用文字卡
    cells = x.opts.map(function (o) { return h('button', { class: 'cell', onclick: function (ev) { pick(o, ev); } }, poster(plain ? { t: o.t } : o, 'w342'), h('span', {}, o.t)); });
    show(h('div', { class: 'page' }, h('div', { class: 'band' }, h('div', { class: 'bar' }, dots(last + 1, i), (i + 1) + '／' + (last + 1)), h('h2', {}, phrase(x.q, v.nick))), h('div', { class: 'opts' }, cells), after));
  }
  function friendResult(v, id) {
    var score = v.me.guesses.filter(function (g, i) { return g.pick === v.questions[i].answer; }).length, all = v.questions.length, t = B.title(v.kind, score, all);
    show(h('div', { class: 'page' }, mast(kindName[v.kind] + '版'),
      h('section', { class: 'result pop' }, h('div', { class: 'up grain' }, art('buddies'), h('p', {}, '你是' + v.nick + '的'), h('h1', {}, t)),
        h('div', { class: 'down' }, h('span', { class: 'score', role: 'img', 'aria-label': '猜中 ' + score + ' 題，共 ' + all + ' 題' }, score, h('small', {}, '／' + all)), h('div', {}, h('p', {}, B.LINES[B.level(score, all)].replace('{w}', v.nick)), v.beat >= 50 && h('p', {}, '贏過 ' + v.beat + '% 的朋友')))),
      h('button', { class: 'btn go', onclick: function () { go(''); } }, '換我出題，讓' + v.nick + '猜'),
      h('button', { class: 'btn', onclick: function () { shareText('我是' + v.nick + '的「' + t + '」，猜中 ' + score + ' 個！你呢？', id); } }, '分享結果'),
      results(v), h('button', { class: 'btn', onclick: busy(function () { return friendPage(id); }) }, '更新排名'), pkLink(v.kind, 'pkdone'),
      wipe('刪除我的紀錄', '你會從排名消失', async function () { await api('/quiz/' + id + '/delete', { player: store.get('play', {})[id] }); var p = store.get('play', {}); delete p[id]; store.set('play', p); go(''); toast('已刪除'); }, v.expires),
      store.get('mine', []).some(function (m) { return m.id === id; }) && tools({ at: 'friend', back: function () { go('q=' + id); } })));
  }

  /* ---------- 共用結果 ---------- */
  function results(v) {
    var s = v.stats, who = v.owner ? '你' : v.nick, opt = function (i, oid) { return v.questions[i].opts.find(function (o) { return o.id === oid; }); }, name = function (i) { return B.byId[v.questions[i].q].s; };
    function duo(head, i, wrong, l) { return h('section', { class: 'mis' }, h('h2', {}, head), h('div', { class: 'pair' }, [[wrong, l], [v.questions[i].answer, '其實是']].map(function (p) { var o = opt(i, p[0]); return h('div', { class: 'cell' }, h('span', {}, p[1]), poster(o), h('span', {}, o.t)); }))); }
    var out = [h('section', { class: 'panel' }, h('h2', {}, '誰是' + who + '的最佳' + pal(v.kind) + '夥伴？'), h('ol', { class: 'board' }, s.board.map(function (b) {
      return h('li', { class: v.me && v.me.nick === b.nick ? 'me' : '' }, h('span', { class: 'rk' }, b.rank), h('span', {}, b.nick, h('small', {}, B.title(v.kind, b.score, v.questions.length))), h('span', { class: 'pts' }, b.score + '／' + v.questions.length, h('span', { class: 'hits', role: 'img', 'aria-label': '各題：' + b.hits.map(function (x) { return x ? '對' : '錯'; }).join('') }, b.hits.map(function (x) { return h('i', { class: x ? 'ok' : '' }); }))));
    })))];
    // 求認同的題目：有幾個朋友站出題者這邊（沒看過的不算）
    var sides = v.questions.map(function (x, i) { return { x: x, i: i, s: s.per[i].side }; }).filter(function (y) { return y.s && y.s.yes.length + y.s.no.length; });
    if (sides.length) out.push(h('section', { class: 'camp panel' }, h('h2', {}, '誰跟' + who + '同一國？'), sides.map(function (y) {
      var yes = y.s.yes, n = yes.length + y.s.no.length, o = opt(y.i, y.x.answer);
      return h('div', {}, poster(o, 'w185'), h('div', {}, h('p', { class: 'sm dim' }, name(y.i)), h('strong', {}, !yes.length && n === 1 ? y.s.no[0] + '不站' + who + '這邊' : !yes.length ? '這題全世界只有' + who + '這樣想' : yes.length === n ? (n > 1 ? n + ' 個朋友全部' : yes[0]) + '站' + who + '這邊' : n + ' 個朋友裡，' + yes.length + ' 個跟' + who + '同一國'),
        h('p', {}, '《' + o.t + '》'), yes.length > 0 && n > 1 && h('p', { class: 'sm dim' }, '同一國：' + yes.join('、'))));
    })));
    if (s.wrong) out.push(duo(s.wrong.n + ' 個人都誤會了' + who + name(s.wrong.i), s.wrong.i, s.wrong.id, '大家以為'));
    else if (s.n < 3 && v.me) { var m = v.me.guesses.findIndex(function (g, i) { return g.pick !== v.questions[i].answer; }); if (m >= 0) out.push(duo(who + name(m), m, v.me.guesses[m].pick, '你以為')); }
    if (s.n >= 3) {
      var f = [];
      if (s.hard) { var r = s.per[s.hard.i].votes[v.questions[s.hard.i].answer]; f.push(h('p', { class: 'fact' }, h('span', {}, '最難猜'), name(s.hard.i) + '：' + (r.length ? '只有' + r.join('、') + '猜中' : '沒有人猜中'))); }
      if (s.easy) { var e = s.per[s.easy.i].right; f.push(h('p', { class: 'fact' }, h('span', {}, '最好猜'), name(s.easy.i) + '：' + (e === s.n ? '全部人都猜中' : e + ' 個人猜中'))); }
      if (s.huh) f.push(h('p', { class: 'fact' }, h('span', {}, '最多人「蛤？」'), name(s.huh.i) + '：《' + opt(s.huh.i, v.questions[s.huh.i].answer).t + '》'));
      if (f.length) out.push(h('section', { class: 'facts panel' }, f));
    }
    out.push(h('section', { class: 'panel' }, h('h2', {}, '大家猜了什麼'), v.questions.map(function (x, i) { return h('details', {}, h('summary', {}, name(i)), h('div', { class: 'dist' }, x.opts.map(function (o) { var p = s.per[i].votes[o.id]; return h('div', { class: o.id === x.answer ? 'ok' : '' }, poster(o, 'w185'), h('span', {}, o.t + (o.id === x.answer ? '（答案）' : ''), h('br'), h('span', { class: 'dim' }, p.length ? p.join('、') : '沒有人猜'))); }))); })));
    return out;
  }
  /* ---------- 大家的年度之最 ---------- */
  var statKind = 'film';
  async function statsPage() {
    var all = await api('/stats'); if (!(all[statKind] && all[statKind].boards.length)) statKind = statKind === 'film' ? 'series' : 'film';
    theme(statKind);
    var s = all[statKind] || { boards: [], clash: [], alone: [] }, label = function (q) { return B.byId[q].s.replace(/^覺得\s*/, ''); };
    function row(o, right, sub) { return h('li', {}, poster(o, 'w185'), h('span', {}, o.t, sub && h('small', {}, sub)), right && h('b', {}, right)); }
    show(h('div', { class: 'page' }, mast('玩家統計'), h('h1', {}, '大家的年度之最'),
      h('div', { class: 'chips' }, ['film', 'series'].map(function (k) { return h('button', { class: 'chip', 'aria-pressed': String(k === statKind), disabled: !(all[k] && all[k].boards.length), onclick: function () { statKind = k; statsPage().catch(fail); } }, kindName[k]); })),
      !s.boards.length && h('p', {}, '還在累積中，玩的人夠多就會公開。'),
      s.clash.length > 0 && h('section', { class: 'mis' }, h('h2', {}, '最喜歡也最過譽'), h('ul', { class: 'rank' }, s.clash.map(function (o) { return row(o, '', '最喜歡第 ' + o.love + ' 名・最過譽第 ' + o.over + ' 名'); }))),
      s.alone.length > 0 && h('section', { class: 'camp panel' }, h('h2', {}, '朋友最不同意'), h('ul', { class: 'rank' }, s.alone.map(function (o) { return row(o, pct(o.pct), '被選為' + label(o.q) + '，朋友說「只有你」'); }))),
      s.boards.map(function (b) { return h('section', { class: 'bd ' + B.byId[b.q].type }, h('h2', {}, label(b.q)), h('div', { class: 'first' }, poster(b.top[0]), h('div', {}, h('strong', {}, b.top[0].t), h('b', {}, pct(b.top[0].pct)), h('ol', {}, b.top.slice(1).map(function (o) { return h('li', {}, h('i', {}, o.rank), h('span', {}, o.t), h('b', {}, pct(o.pct))); })), h('p', { class: 'sm dim' }, '共 ' + b.total.toLocaleString() + ' 份')))); }),
      s.boards.length > 0 && h('p', { class: 'sm dim' }, '只代表玩家的選擇。有朋友猜完的題目才列入。'),
      h('button', { class: 'btn go', onclick: function () { go(''); } }, '我也要出題'), tools({ at: 'stats', again: function () { statsPage().catch(fail); } })));
  }
  /* ---------- 資料與隱私 ---------- */
  function privacyPage() {
    theme();
    function part(t, l) { return h('section', { class: 'law' }, h('h2', {}, t), h('ul', {}, l.map(function (x) { return h('li', {}, x); }))); }
    show(h('div', { class: 'page' }, mast(), h('h1', {}, '資料與隱私'),
      part('不用登入', ['不收姓名、email、電話、LINE 帳號、年齡或性別。', '暱稱可以隨便取，不要填真名或聯絡方式。']),
      part('保留 30 天', ['出題者的暱稱、題目、選項、答案、理由，和朋友的暱稱、猜測、反應，會存在本站後台，用來顯示排名。', '拿到連結的人都能猜題；猜完的人會看到答案、理由和所有人的猜測。', '建立 30 天後自動刪除。出題者可以提前刪除整份題目，朋友可以刪除自己的紀錄。']),
      part('長期只留加總', ['我們會統計每部作品被選幾次、猜中幾次、「我也是／只有你／沒看過」各幾次、題目被換掉幾次、快捷理由幾次，以及每天開始、完成、分享、點去 PK 賽的次數。', '這些數字沒有暱稱和題目編號，提前刪除題目後仍會保留。', '你自己寫的理由和自己打的片名，只有拿到連結的人看得到，不會進入統計或公開排行。']),
      part('你的瀏覽器', ['草稿、出過的題目和猜題紀錄的鑰匙存在這個瀏覽器。清除瀏覽資料後，就不能再管理那些題目。', '不使用 cookie，沒有廣告或第三方分析程式。分享圖在你的手機上產生，不會上傳。']),
      part('其他服務', ['後台由 Cloudflare 代管，傳輸時會看到你的連線來源（IP）。我們只用它短暫判斷是否送出太頻繁，不存進資料庫。', '海報從 TMDB 載入，TMDB 也會看到你的連線來源。']),
      h('button', { class: 'btn', onclick: function () { go(''); } }, '回首頁')));
  }
  function fail(e) { show(h('div', { class: 'page' }, mast(), h('h1', {}, e.message), h('button', { class: 'btn go', onclick: route }, '再試一次'), h('button', { class: 'btn', onclick: function () { go(''); } }, '回首頁'))); }
  async function route() {
    var x = location.hash.slice(1), m = x.match(/^q=([\w-]+)(&friend)?$/);
    try {
      if (x === 'make') return make(); if (x === 'stats') return await statsPage(); if (x === 'privacy') return privacyPage(); if (!m) return home();
      var own = !m[2] && store.get('mine', []).find(function (q) { return q.id === m[1]; });
      await (own ? ownerPage(m[1], own) : friendPage(m[1]));
    } catch (e) { fail(e); }
  }
  addEventListener('hashchange', route); route();
})();
