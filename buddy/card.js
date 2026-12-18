/* 分享圖，1080×1920，和 PK 賽的圖卡同一套：主題色底＋顆粒、米白面板、墨框、星芒。
   invite（只放選項，不露答案）、answers（年度之最總覽，猜完才給）、one（第 at 題的詳細圖）、board（排行榜）
   v.info：作品編號 → 片單資料（類型、導演、平台…），沒有也能畫 */
(function () {
  'use strict';
  var B = window.Buddy, W = 1080, H = 1920, INK = '#111', PAPER = '#FBF7F2', YEL = '#F7D548', FONT = '"PingFang TC","Microsoft JhengHei",sans-serif';
  var THEME = { film: { pri: '#2F5BEA', on: '#fff', sec: '#F4A6C8', eye: INK }, series: { pri: '#F4A6C8', on: INK, sec: '#2F5BEA', eye: '#fff' } };
  var COLOR = { love: [INK, '#fff'], share: [YEL, INK], rant: ['#E8553A', INK], agree: ['#2F5BEA', '#fff'] };
  function label(def) { return def.s.replace(/^覺得\s*/, '').replace(/的(電影|影集)$/, ''); } // 色塊標籤用的短題名
  function burst(x, y, r) { var d = ''; for (var i = 0; i < 28; i++) { var t = i * Math.PI / 14 - Math.PI / 2, q = i % 2 ? r * .74 : r; d += (i ? 'L' : 'M') + (x + Math.cos(t) * q).toFixed(1) + ' ' + (y + Math.sin(t) * q).toFixed(1); } return d + 'Z'; }
  function src(o, size) { return !o.p ? '' : /^\/pk-official-/.test(o.p) ? 'assets/posters' + o.p : 'https://image.tmdb.org/t/p/' + (size || 'w342') + o.p; }
  function load(o, size) { return new Promise(function (ok) { var u = src(o, size); if (!u) return ok(null); var i = new Image(); i.crossOrigin = 'anonymous'; i.onload = function () { ok(i); }; i.onerror = function () { ok(null); }; i.src = /^https/.test(u) ? u + '?card=1' : u; }); } // 另一個網址：避開一般顯示留下、沒帶跨站許可的快取
  async function draw(type, v, at) {
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H; var c = cv.getContext('2d');
    var kind = v.kind === 'film' ? '觀影' : '追劇', N = v.questions.length, T = THEME[v.kind] || THEME.film;
    c.imageSmoothingQuality = 'high';
    function font(s, w) { c.font = (w || 900) + ' ' + s + 'px ' + FONT; }
    function rr(x, y, w, h, r, fill, line) { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (line) { c.lineWidth = line; c.strokeStyle = INK; c.stroke(); } }
    function wrap(s, w) { // 英文單字與數字不拆開；標點不放行首
      var lines = [''];
      for (var ch of s.match(/[A-Za-z0-9'’.&+-]+|./gu) || []) { var l = lines[lines.length - 1]; if (l && c.measureText(l + ch).width > w && !/^[，。、：；！？）》」…～]$/.test(ch)) lines.push(ch.trim()); else lines[lines.length - 1] += ch; }
      return lines;
    }
    // 自動縮字＋換行，畫完回傳底部 y
    function txt(s, x, y, w, size, o) {
      o = o || {}; var lines, max = o.max || 1, z = size, min = o.min || size * .6;
      for (;;) { font(z, o.weight); lines = wrap(s, w); if (lines.length <= max || z <= min) break; z -= 2; }
      if (o.even && lines.length > 1 && lines.length <= max) { // 各行長度平均、不留單字；能斷在標點或空格後面就優先
        var good = function (l) { return l.slice(0, -1).filter(function (x) { return /[：，、～\s]$/.test(x); }).length; }, n = lines.length, best = good(lines);
        for (var t = w - 8; t > w * .4; t -= 8) { var tight = wrap(s, t); if (tight.length > n) break; if (good(tight) >= best) { lines = tight; best = good(tight); } }
      }
      if (lines.length > max) { lines = lines.slice(0, max); var e = lines[max - 1]; while (c.measureText(e + '…').width > w) e = e.slice(0, -1); lines[max - 1] = e + '…'; }
      if (o.dry) return lines.length * z * 1.22;
      c.fillStyle = o.color || INK; c.textBaseline = 'top'; c.textAlign = o.align || 'left';
      lines.forEach(function (l, i) { c.fillText(l, x, y + i * z * 1.22); }); c.textAlign = 'left'; return y + lines.length * z * 1.22;
    }
    function poster(img, o, x, y, w, h) {
      c.save(); c.beginPath(); c.roundRect(x, y, w, h, 16); c.clip(); c.fillStyle = YEL; c.fillRect(x, y, w, h);
      if (img) { var k = Math.max(w / img.width, h / img.height); c.drawImage(img, x + (w - img.width * k) / 2, y + (h - img.height * k) / 2, img.width * k, img.height * k); }
      else txt(o.t, x + w / 2, y + h * .3, w - 16, 30, { max: 4, align: 'center', min: 18 });
      c.restore(); rr(x, y, w, h, 16, null, 4);
    }
    // 顆粒：from 是最濃的角落（tl、tr、bl、br）或往下變濃（down）
    function grain(x, y, w, h, color, from, seed) {
      var gw = Math.round(w / 2), gh = Math.round(h / 2), t = document.createElement('canvas'); t.width = gw; t.height = gh;
      var tc = t.getContext('2d'), d = tc.createImageData(gw, gh), n = seed, rgb = color.slice(1).match(/../g).map(function (z) { return parseInt(z, 16); });
      for (var i = 0; i < gw * gh; i++) {
        var u = (i % gw) / gw, e = Math.floor(i / gw) / gh, p = from === 'down' ? e : 1 - Math.hypot(from.indexOf('l') > 0 ? u : 1 - u, from[0] === 't' ? e : 1 - e);
        p = Math.max(0, Math.min(1, p)); n = (Math.imul(n, 1664525) + 1013904223) >>> 0; if (n / 4294967296 < p * p * (3 - 2 * p)) { d.data[i * 4] = rgb[0]; d.data[i * 4 + 1] = rgb[1]; d.data[i * 4 + 2] = rgb[2]; d.data[i * 4 + 3] = 255; }
      }
      tc.putImageData(d, 0, 0); c.save(); c.imageSmoothingEnabled = false; c.drawImage(t, x, y, w, h); c.restore();
    }
    function film(o) { return (v.info || {})[o.id] || {}; }
    function brief(o) { var f = film(o); return [(f.g || [])[0], f.a === '其他' ? '' : f.a, v.kind === 'film' ? f.d && f.d.split('、')[0] : (f.w || [])[0]].filter(Boolean).join('・'); }
    function shape(d, fill, line) { var p = new Path2D(d); c.fillStyle = fill; c.fill(p); if (line) { c.lineWidth = line; c.lineJoin = 'round'; c.strokeStyle = INK; c.stroke(p); } }
    function buddies(x, y, w, star) { // 和網頁同一個圖形
      c.save(); c.translate(x, y); c.scale(w / 200, w / 200);
      c.beginPath(); c.arc(58, 62, 54, 0, 7); c.fillStyle = T.sec; c.fill(); c.lineWidth = 3.5; c.strokeStyle = INK; c.stroke(); shape(burst(141, 101, 55), star || YEL, 3.5);
      [[50, 54, T.eye], [70, 54, T.eye], [122, 86, INK], [142, 86, INK]].forEach(function (e) { c.beginPath(); c.roundRect(e[0], e[1], 9, 20, 4.5); c.fillStyle = e[2]; c.fill(); }); c.restore();
    }
    function pill(s, x, y, z, col, line) { font(z); var w = c.measureText(s).width + z * 1.1, ph = z * 1.6; rr(x, y, w, ph, ph / 2, col[0], line === 0 ? 0 : 4); c.fillStyle = col[1]; c.textBaseline = 'middle'; c.textAlign = 'left'; c.fillText(s, x + z * .55, y + ph / 2 + 1); return w; }
    function year(x, y, z, color) { font(z); c.save(); c.letterSpacing = -z * .06 + 'px'; c.fillStyle = color || INK; c.textBaseline = 'top'; c.fillText('2026', x, y); c.restore(); }
    function header(l1, l2) { rr(40, 40, 1000, 220, 36, PAPER, 6); year(68, 70, 152); [l1, l2].forEach(function (l, i) { var z = 64; for (font(z); c.measureText(l).width > 536 && z > 36; font(z)) z--; c.fillStyle = INK; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(l, 470, 112 + i * 80); }); }
    function footer(tmdb) { rr(40, 1750, 1000, 130, 36, PAPER, 6); txt('影視追劇研究所 / @tw.binge.lab', 76, 1775, 620, 30); txt('binge-lab-studio.github.io/2026pk/buddy', 76, 1820, 700, 26, { weight: 600 }); if (tmdb) txt('海報來源：TMDB', 1004, 1822, 260, 22, { weight: 500, align: 'right', color: '#55504A' }); }
    c.fillStyle = T.pri; c.fillRect(0, 0, W, H);
    if (type === 'invite') {
      grain(0, 0, 460, 350, YEL, 'tl', 101); grain(620, 1280, 460, 640, YEL, 'br', 404);
      header(v.nick + '的', N + ' 個年度之最');
      buddies(600, 272, 440);
      txt('你是' + v.nick + '的', 60, 326, 536, 68, { min: 34, color: T.on });
      txt(kind + '好', 60, 404, 620, 100, { color: T.on }); txt('夥伴嗎？', 60, 506, 620, 100, { color: T.on });
      rr(40, 620, 1000, 1100, 36, PAPER, 6);
      // 每題放四個選項的海報；混了文字卡會洩漏答案，那題改放問號
      var rh = 1076 / N, ph = Math.min(176, rh - 26), pw = ph * 2 / 3, gap = 14, all = await Promise.all(v.questions.map(function (x) { return x.opts.some(function (o) { return !o.p; }) ? null : Promise.all(x.opts.map(function (o) { return load(o, 'w185'); })); }));
      v.questions.forEach(function (x, i) {
        var y = 632 + i * rh, def = B.byId[x.q], col = COLOR[def.type], x0 = 1004 - pw * 4 - gap * 3, hide = !all[i] || all[i].some(function (m) { return !m; });
        if (i) { c.fillStyle = '#C6BEB4'; c.fillRect(76, y - 1, 928, 2); }
        var tw = x0 - 76 - 36, th = txt(label(def), 0, 0, tw - 34, 52, { dry: 1, max: 2, min: 30, even: 1 });
        c.beginPath(); c.arc(88, y + rh / 2, 12, 0, 7); c.fillStyle = col[0]; c.fill(); c.lineWidth = 4; c.strokeStyle = INK; c.stroke();
        txt(label(def), 116, y + (rh - th) / 2 + 3, tw - 34, 52, { max: 2, min: 30, even: 1 });
        x.opts.forEach(function (o, k) {
          var px = x0 + k * (pw + gap), py = y + (rh - ph) / 2;
          if (hide) { rr(px, py, pw, ph, 14, [YEL, T.sec, YEL, T.sec][k], 4); txt('？', px + pw / 2, py + ph * .28, pw, ph * .36, { align: 'center', color: k % 2 ? T.eye : INK }); } else poster(all[i][k], o, px, py, pw, ph);
        });
      });
      footer(all.some(Boolean));
    } else if (type === 'answers') {
      // 第一題像 PK 賽的冠軍卡放大，其餘兩欄
      var ans = v.questions.map(function (x) { return x.opts.find(function (o) { return o.id === x.answer; }); });
      var imgs = await Promise.all(ans.map(function (o, i) { return load(o, i ? 'w342' : 'w780'); }));
      var rows = Math.ceil((N - 1) / 2), rowH = rows > 2 ? Math.max(180, 250 - rows * 14) : 262, sum = taste(), base = 1740 - rows * rowH - (sum ? 74 : 0), first = v.questions[0], t0 = ans[0].t;
      // 這份題目的口味：同類型、同地區各有幾部
      function taste() {
        if (rows > 3) return ''; var seen = {}, g = {}, a = {}; ans.forEach(function (o) { if (seen[o.id]) return; seen[o.id] = 1; var f = film(o); (f.g || []).forEach(function (k) { g[k] = (g[k] || 0) + 1; }); if (f.a && f.a !== '其他') a[f.a] = (a[f.a] || 0) + 1; });
        var top = function (m) { var k = Object.keys(m).sort(function (x, y) { return m[y] - m[x]; })[0]; return k && m[k] > 1 ? k + ' ' + m[k] + ' 部' : ''; }, l = [top(g), top(a)].filter(Boolean); return l.length ? '這 ' + N + ' 題裡：' + l.join('・') : '';
      }
      var note0 = first.reason && !B.byId[first.q].spoil ? '「' + first.reason + '」' : '', z0 = { max: 2, min: 64, even: 1, color: T.on };
      var bandH = 130 + txt(t0, 0, 0, 960, 108, Object.assign({}, z0, { dry: 1 })) + (note0 ? 66 : 0) + (brief(ans[0]) ? 50 : 0) + 34, cut = base - 30 - bandH;
      var hw = Math.min(800, cut * .84), hx = (W - hw) / 2;
      grain(0, 0, 420, 560, YEL, 'tl', 101);
      c.save(); c.beginPath(); c.rect(hx, 0, hw, cut); c.clip();
      if (imgs[0]) { var k0 = hw / imgs[0].width; c.drawImage(imgs[0], hx, 0, hw, imgs[0].height * k0); grain(hx, cut - 150, hw, 150, T.pri, 'down', 303); } else { c.fillStyle = YEL; c.fillRect(hx, 0, hw, cut); c.restore(); c.save(); buddies(hx + hw / 2 - 260, cut / 2 - 208, 520); }
      c.restore(); c.fillStyle = INK; c.fillRect(0, cut, W, 6);
      shape(burst(948, cut, 88), YEL, 6); font(40); c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('2026', 948, cut + 2); c.textAlign = 'left';
      txt(v.nick + '的年度之最', 60, cut + 34, 780, 38, { color: T.on, min: 28 }); txt(B.byId[first.q].s, 60, cut + 80, 780, 34, { color: T.on, weight: 600 });
      var ty = txt(t0, 60, cut + 130, 960, 108, z0); if (brief(ans[0])) ty = txt(brief(ans[0]), 60, ty + 4, 960, 34, { color: T.on, weight: 600, min: 24 }); if (note0) txt(note0, 60, ty + 10, 960, 42, { color: T.on, weight: 600, min: 30 });
      var by = base - 30; c.fillStyle = PAPER; c.fillRect(0, by, W, H - by);
      c.setLineDash([22, 14]); c.lineWidth = 6; c.strokeStyle = INK; c.beginPath(); c.moveTo(40, by); c.lineTo(W - 40, by); c.stroke(); c.setLineDash([]);
      [0, W].forEach(function (cx) { c.beginPath(); c.arc(cx, by, 34, 0, 7); c.fillStyle = PAPER; c.fill(); c.lineWidth = 6; c.stroke(); });
      v.questions.slice(1).forEach(function (x, i) {
        var def = B.byId[x.q], o = ans[i + 1], col = COLOR[def.type], ph = rowH - 26, pw = Math.round(ph * 2 / 3), px = i % 2 ? 556 : 60, py = base + 12 + Math.floor(i / 2) * rowH, tx = px + pw + 20, tw = px + 464 - tx;
        poster(imgs[i + 1], o, px, py, pw, ph);
        var name = label(def), z = 30; for (font(z); c.measureText(name).width + z * 1.1 > tw && z > 20; font(z)) z--;
        var to = { even: 1, max: ph > 190 ? 3 : 2, min: 28 }, info = brief(o), note = x.role || (x.reason && !def.spoil ? '「' + x.reason + '」' : ''), lh = z * 1.6; if (note || info) to.max = 2;
        var th = txt(o.t, 0, 0, tw, 42, Object.assign({ dry: 1 }, to)), left = ph - lh - 10 - th; if (note && left < 38) note = ''; if (info && left < (note ? 74 : 34)) info = ''; // 放不下就先省略資料列
        var y = py + Math.max(0, (left - (note ? 40 : 0) - (info ? 36 : 0)) / 2);
        pill(name, tx, y, z, col); y = txt(o.t, tx, y + lh + 10, tw, 42, to); if (info) y = txt(info, tx, y + 2, tw, 26, { weight: 600, color: '#55504A', min: 20 }); if (note) txt(note, tx, y + 6, tw, 28, { weight: 700, min: 22 });
      });
      if (sum) pill(sum, 60, 1684, 30, [YEL, INK]);
      c.fillStyle = INK; c.fillRect(60, 1762, 960, 4); txt('影視追劇研究所 / @tw.binge.lab', 60, 1786, 620, 30); txt('binge-lab-studio.github.io/2026pk/buddy', 60, 1832, 700, 26, { weight: 600 }); txt('海報來源：TMDB', 1020, 1834, 260, 22, { weight: 500, align: 'right', color: '#55504A' });
    } else if (type === 'one') {
      // 一題一張：底色跟著題目類型換，作品資料、理由、朋友怎麼猜都放上來
      var x = v.questions[at], def = B.byId[x.q], love = def.type === 'love', bg = love ? T.pri : COLOR[def.type][0], on = love ? T.on : COLOR[def.type][1], pop = bg === YEL ? T.sec : YEL;
      var o = x.opts.find(function (y) { return y.id === x.answer; }), f = film(o), others = x.opts.filter(function (y) { return y !== o; }), st = v.stats, per = st.per[at], n = st.n;
      var big = await load(o, 'w780'), small = await Promise.all(x.opts.map(function (y) { return load(y, 'w342'); }));
      c.fillStyle = bg; c.fillRect(0, 0, W, H); grain(620, 0, 460, 190, pop, 'tr', 77); grain(0, 1400, 420, 520, pop, 'bl', 404);
      pill((at + 1) + '／' + N, 60, 56, 36, [PAPER, INK]); txt(v.nick + '的年度之最', 210, 64, 620, 40, { color: on, min: 28 });
      var y = txt(def.s.replace(/^覺得\s*/, ''), 60, 138, 960, 120, { color: on, max: 2, min: 88, even: 1 }) + 22, mh = y > 330 ? 594 : 678, mw = mh * 2 / 3, mx = 72 + mw + 36, iw0 = 1004 - mx;
      rr(40, y, 1000, mh + 64, 36, PAPER, 6); poster(big, o, 72, y + 32, mw, mh);
      var ty = txt(o.t, mx, y + 34, iw0, 72, { max: 3, min: 46, even: 1 }) + 20, end = y + mh + 40, crowd = v.crowd && v.crowd[at];
      [['類型', (f.g || []).slice(0, 2).join('、')], ['地區', f.a === '其他' ? '' : f.a], ['導演', f.d], ['平台', (f.w || []).slice(0, 3).join('、')], ['主演', f.c], [v.kind === 'film' ? '上映' : '首播', f.r && f.r.replace(/-/g, '.')], ['大家', crowd && (crowd.same ? (crowd.pct < 1 ? '不到 1' : Math.round(crowd.pct)) + '% 的題目也選這部' : '目前只有' + v.nick + '選這部')]].forEach(function (r) {
        if (!r[1]) return; var op = { max: 2, min: 26, weight: 700 }, hh = txt(r[1], 0, 0, iw0 - 90, 32, Object.assign({ dry: 1 }, op)); if (ty + hh + 18 > end) return;
        c.fillStyle = '#C6BEB4'; c.fillRect(mx, ty, iw0, 2); txt(r[0], mx, ty + 14, 80, 26, { color: '#55504A', weight: 600 }); ty = txt(r[1], mx + 90, ty + 10, iw0 - 90, 32, op) + 10;
      });
      y += mh + 94;
      var why = x.reason && !def.spoil ? '「' + x.reason + '」' : '';
      if (x.role || why) { // 角色名和理由
        var ro = { min: 40, weight: 700 }, wo = { max: 2, min: 40, even: 1 }, qh = 56 + (x.role ? txt(x.role, 0, 0, 900, 44, Object.assign({ dry: 1 }, ro)) + 6 : 0) + (why ? txt(why, 0, 0, 920, 60, Object.assign({ dry: 1 }, wo)) : 0);
        rr(40, y, 1000, qh, 36, bg === YEL ? PAPER : YEL, 6); var qy = y + 28; if (x.role) qy = txt(x.role, 80, qy, 900, 44, ro) + 6; if (why) txt(why, x.role ? 80 : 66, qy, 920, 60, wo); y += qh + 30;
      }
      var bh = 1720 - y; rr(40, y, 1000, bh, 36, PAPER, 6);
      if (n) {
        txt(per.right === n ? (n > 1 ? n + ' 個朋友全部猜中' : '朋友猜中了') : per.right ? n + ' 個朋友，' + per.right + ' 個猜中' : n + ' 個朋友都沒猜中', 76, y + 26, 560, 44);
        var rx = 1004; Object.keys(per.reacts).sort(function (a, b) { return per.reacts[b] - per.reacts[a]; }).slice(0, 2).reverse().forEach(function (k) { var l = B.REACTS[k] + ' ' + per.reacts[k]; font(28); rx -= c.measureText(l).width + 28 * 1.1; pill(l, rx, y + 28, 28, [YEL, INK]); rx -= 12; });
        var eh = (bh - 112) / 4, ih = Math.min(eh - 12, 150), iw = ih * 2 / 3;
        x.opts.map(function (a, k) { return { o: a, img: small[k], n: per.votes[a.id].length }; }).sort(function (a, b) { return (b.o === o) - (a.o === o) || b.n - a.n; }).forEach(function (r, k) {
          var ry = y + 94 + k * eh, mid = ry + eh / 2, bx = 76 + iw + 22, bw = 1004 - bx - 130, me = r.o === o, z = Math.min(36, eh * .4), bt = Math.min(20, eh * .22);
          poster(r.img, r.o, 76, mid - ih / 2, iw, ih); txt(r.o.t + (me ? '（答案）' : ''), bx, mid - (z * 1.22 + bt + 4) / 2, bw, z, { min: z * .7 });
          var by = mid - (z * 1.22 + bt + 4) / 2 + z * 1.22 + 4; rr(bx, by, bw, bt, bt / 2, '#E3DCD2'); if (r.n) rr(bx, by, Math.max(bt, bw * r.n / n), bt, bt / 2, me ? '#3BA55D' : INK);
          txt(r.n + ' 人', 1004, mid - 22, 120, 36, { align: 'right' });
        });
      } else {
        txt('另外三個選項', 76, y + 28, 800, 44); var ow = 296, oh = bh - 180, pw = Math.min(oh * 2 / 3, ow - 40);
        others.forEach(function (a, k) { var cx = 76 + k * 316 + ow / 2; poster(small[x.opts.indexOf(a)], a, cx - pw / 2, y + 100, pw, pw * 1.5); txt(a.t, cx, y + 112 + pw * 1.5, ow, 32, { align: 'center', min: 24 }); });
      }
      footer(true);
    } else {
      var s = v.stats, one = s.board[0], rest = s.board.slice(1, s.wrong ? 6 : 8), wrongH = s.wrong ? 400 : 0;
      grain(0, 0, 460, 350, YEL, 'tl', 101); grain(620, 1280, 460, 640, YEL, 'br', 404);
      header('誰最懂', v.nick + '？');
      var room = 1720 - 290 - (wrongH ? wrongH + 30 : 0), eachH = rest.length ? Math.min(132, (room - 420) / rest.length) : 0, listH = rest.length ? rest.length * eachH + 24 : 0, topH = room - (listH ? listH + 30 : 0), y1 = 290;
      // 冠軍：票根，右邊是分數
      rr(40, y1, 1000, topH, 36, PAPER, 6); c.save(); c.beginPath(); c.roundRect(43, y1 + 3, 994, topH - 6, 33); c.clip(); c.fillStyle = YEL; c.fillRect(43, y1, 694, topH); c.restore();
      c.setLineDash([18, 12]); c.lineWidth = 5; c.strokeStyle = INK; c.beginPath(); c.moveTo(740, y1 + 30); c.lineTo(740, y1 + topH - 30); c.stroke(); c.setLineDash([]);
      [y1, y1 + topH].forEach(function (cy, i) { c.beginPath(); c.arc(740, cy, 28, i ? Math.PI : 0, i ? 0 : Math.PI); c.fillStyle = T.pri; c.fill(); c.lineWidth = 6; c.stroke(); c.fillRect(713, i ? cy - 1 : cy - 5, 54, 7); });
      var art = Math.min(460, (topH - 340) / .8), ay = y1 + (topH - (art > 120 ? art * .8 : 0) - 260) / 2; if (art > 120) { buddies(84, ay, art, PAPER); ay += art * .8 + 14; }
      pill('第 ' + one.rank + ' 名', 80, ay, 34, [INK, '#fff'], 0); txt(one.nick, 80, ay + 70, 620, 104, { min: 56 }); txt(B.title(v.kind, one.score, N), 80, ay + 196, 620, 42, { weight: 700 });
      txt(String(one.score), 890, y1 + topH / 2 - 150, 280, 220, { align: 'center' }); txt('／' + N, 890, y1 + topH / 2 + 84, 280, 64, { align: 'center', color: '#55504A' });
      var y2 = y1 + topH + 30;
      if (listH) { rr(40, y2, 1000, listH, 36, PAPER, 6); rest.forEach(function (b, i) {
        var y = y2 + 12 + i * eachH, m = y + eachH / 2; if (i) { c.fillStyle = '#C6BEB4'; c.fillRect(76, y - 1, 928, 2); }
        txt(String(b.rank), 84, m - 36, 80, 60); txt(b.nick, 190, m - 46, 560, 44); txt(B.title(v.kind, b.score, N), 190, m + 10, 560, 27, { weight: 600, color: '#55504A' }); txt(b.score + '／' + N, 996, m - 30, 200, 50, { align: 'right' }); }); y2 += listH + 30; }
      if (s.wrong) {
        var x = v.questions[s.wrong.i], find = function (id) { return x.opts.find(function (o) { return o.id === id; }); }, w = find(s.wrong.id), a = find(x.answer), im = await Promise.all([load(w, 'w342'), load(a, 'w342')]);
        rr(40, y2, 1000, wrongH, 36, INK, 6); pill('最大誤會', 80, y2 + 44, 32, [YEL, INK], 0);
        var wy = txt(s.wrong.n + ' 個人以為' + v.nick, 80, y2 + 116, 440, 44, { color: '#fff', min: 26 }); wy = txt(B.byId[x.q].s + '是', 80, wy + 4, 440, 44, { color: '#fff', min: 28 }); txt('《' + w.t + '》', 66, wy + 4, 454, 48, { color: YEL, max: 2, min: 30, even: 1 });
        [[im[0], w, '以為'], [im[1], a, '其實']].forEach(function (p, i) { poster(p[0], p[1], 560 + i * 226, y2 + 46, 206, 309); pill(p[2], 574 + i * 226, y2 + 60, 26, i ? [YEL, INK] : [PAPER, INK]); });
      }
      footer(!!s.wrong);
    }
    return cv;
  }
  window.BuddyCard = { draw: draw, src: src, burst: burst };
})();
