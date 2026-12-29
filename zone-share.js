/* 系列專區的分享圖與分級圖。每張圖只留一個設計元素。
   分享圖三種風格 a／b／c：哈利波特＝金框、滿版海報（小閃電）、報紙；漫威＝白框、滿版海報、漫畫分格。
   ZoneShare.card(canvas, poolId, {style, size, films:[第1–4名], img:e=>圖, hero:冠軍的無片名圖})  1080×1920
   ZoneShare.sources(poolId, style, films)  這種風格每個名次要抓的圖：[{poster, size, alt}]
   ZoneShare.tier(canvas, poolId, {title, rows:[[作品]], labels, img:e=>圖})  1080×1920，片太多才加長
   ZoneShare.ready(poolId)  哈利波特的明體字圖載好才畫；載不到就用系統字 */
(function (root) {
  'use strict';
  const W = 1080, H = 1920, INK = '#17130e';
  const SANS = '"PingFang TC","Heiti TC","Noto Sans TC","Microsoft JhengHei",system-ui,sans-serif';
  const TIER = ['#e0705f', '#e3a152', '#e2c65a', '#86b98c', '#7fa9cc'];
  const themes = {
    'harry-potter-16': { name: '哈利波特', styles: ['金框', '滿版海報', '報紙'], fg: '#efe6d2', accent: '#d9b45f', foot: '#a89d89', serif: true },
    marvel: { name: '漫威', styles: ['白框', '滿版海報', '漫畫分格'], fg: '#f3f1ec', accent: '#f2c744', foot: '#a2a5ad' }
  };
  let glyphs = null, loading = null;
  function ready(id) {
    const G = root.PK_HP_GLYPHS;
    if (!themes[id] || !themes[id].serif || !G) return Promise.resolve();
    return loading || (loading = new Promise(resolve => {
      const img = new Image(), timer = setTimeout(resolve, 5000);
      img.onload = () => { clearTimeout(timer); glyphs = { img, at: new Map(Array.from(G.chars).map((ch, i) => [ch, [i, G.adv[i]]])) }; resolve(); };
      img.onerror = () => { clearTimeout(timer); loading = null; resolve(); };
      img.src = G.src;
    }));
  }

  function kit(cv, id, h, look) {
    const T = Object.assign({}, themes[id], look); cv.width = W; cv.height = h;
    const c = cv.getContext('2d'); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    let bg;
    if (T.paper) bg = T.paper;
    else if (T.serif) {
      bg = c.createRadialGradient(W / 2, H * .34, 0, W / 2, H * .34, 1000);
      bg.addColorStop(0, '#362d24'); bg.addColorStop(.62, '#1a1512'); bg.addColorStop(1, '#120f0c');
    } else { bg = c.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, '#1b1f29'); bg.addColorStop(.7, '#0e1016'); }
    c.fillStyle = bg; c.fillRect(0, 0, W, h);

    const drawn = t => T.serif && glyphs && Array.from(t).every(ch => ch === ' ' || glyphs.at.has(ch));
    const width = (t, s) => {
      if (drawn(t)) return Array.from(t).reduce((n, ch) => n + (ch === ' ' ? .28 : glyphs.at.get(ch)[1]) * s, 0);
      c.font = '900 ' + s + 'px ' + SANS; return c.measureText(t).width;
    };
    // cy＝這行字的中線
    function text(t, x, cy, s, color, align) {
      const w = width(t, s), left = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x, base = cy + s * .37;
      if (!drawn(t)) { c.font = '900 ' + s + 'px ' + SANS; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.fillStyle = color; c.fillText(t, left, base);
        if (s >= 46) { c.strokeStyle = color; c.lineWidth = s * .028; c.lineJoin = 'round'; c.strokeText(t, left, base); }   // 手機內建黑體不夠粗，描一圈補粗
        return; }
      const k = s / 128, S = 168, tmp = document.createElement('canvas');
      tmp.width = Math.ceil(w + 40 * k); tmp.height = Math.ceil(S * k);
      const d = tmp.getContext('2d'); d.imageSmoothingQuality = 'high'; let px = 0;
      Array.from(t).forEach(ch => {
        if (ch === ' ') { px += .28 * s; return; }
        const [i, adv] = glyphs.at.get(ch);
        d.drawImage(glyphs.img, i % 16 * S, Math.floor(i / 16) * S, S, S, px, 0, S * k, S * k); px += adv * s;
      });
      d.globalCompositeOperation = 'source-in'; d.fillStyle = color; d.fillRect(0, 0, tmp.width, tmp.height);
      c.drawImage(tmp, left - 20 * k, base - 130 * k);
    }
    // 先縮字放一行；小於 one 才換行，優先斷在「：」後面，不留單字成行
    function fit(t, max, big, one, min, lines) {
      for (let s = big; s >= one; s -= 2) if (width(t, s) <= max) return { s, l: [t] };
      const cut = t.indexOf('：') + 1 || t.indexOf('與') + 1;
      for (let s = Math.min(big, one); cut && s >= min; s -= 1) {
        const l = [t.slice(0, cut), t.slice(cut)]; if (l.every(x => width(x, s) <= max)) return { s, l };
      }
      const a = Array.from(t);
      for (let s = Math.min(big, one); s >= min; s -= 1) for (let n = 2; n <= lines; n++) {
        const per = Math.ceil(a.length / n), l = [];
        for (let i = 0; i < a.length; i += per) l.push(a.slice(i, i + per).join(''));
        if (l.every(x => width(x, s) <= max && !'：，、。！？）'.includes(x[0]))) return { s, l };
      }
      return { s: min, l: [t] };
    }
    function block(t, x, cy, max, big, one, min, lines, color, align) {
      const f = fit(t, max, big, one, min, lines), lh = f.s * 1.22;
      f.l.forEach((l, i) => text(l, x, cy + (i - (f.l.length - 1) / 2) * lh, f.s, color, align));
      return f.l.length * lh;
    }
    function poster(e, img, x, y, w, hh) {
      if (img) {
        const iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height, k = Math.max(w / iw, hh / ih);
        c.drawImage(img, (iw - w / k) / 2, (ih - hh / k) / 2, w / k, hh / k, x, y, w, hh); return;
      }
      c.fillStyle = '#2b2a2e'; c.fillRect(x, y, w, hh); if (!e) return;   // 海報抓不到：寫片名，不留空白
      const s = Math.max(14, w / 7); block(e.title, x + w / 2, y + hh / 2, w * .86, s, s, 12, 5, '#f3f1ec', 'center');
    }
    function foot() {
      text('pk.binge-lab.com', 80, h - 87, 32, T.foot, 'left');
      text('影視追劇研究所 · 海報 TMDB', W - 80, h - 87, 32, T.foot, 'right');
    }
    return { T, c, text, width, fit, block, poster, foot };
  }

  const art = e => (root.PK_ZONE_ART || {})[e.film_id];
  function sources(id, style, films) {
    return films.map((e, i) => {
      const A = art(e), small = { poster: e.poster, size: i ? 'small' : false };
      if (!A || style === 'a' || (i && !(style === 'c' && id === 'marvel'))) return small;
      if (style === 'c' && A[2]) return { poster: A[2], size: 'wide', alt: small };
      return A[0] ? { poster: A[0], size: small.size, alt: small } : small;
    });
  }
  // 第 2–4 名：小海報＋名次＋片名
  function ranks(k, o, y) {
    o.films.slice(1, 4).forEach((e, i) => {
      const x = 80 + i * 313;
      k.poster(e, o.img(e), x, y, 116, 174);
      k.text(String(i + 2), x + 132, y + 40, 52, k.T.accent, 'left');
      const f = k.fit(e.title, 164, 28, 26, 22, 3), lh = f.s * 1.3;
      f.l.forEach((l, n) => k.text(l, x + 132, y + 94 + n * lh, f.s, k.T.fg, 'left'));
    });
  }
  // 「N 部裡，我的第一名」＋片名；片名要兩行時縮小、小字往上讓位
  function headline(k, o, x, ky, cy, big, align, lift) {
    const t = o.films[0].title, two = k.width(t, 80) > 920;
    k.text(o.size + ' 部裡，我的第一名', x[0], ky - (two ? lift : 0), 46, k.T.accent, align);
    k.block(t, x[1], cy + (two ? 10 : 0), 920, two ? 72 : big, 80, 60, 2, k.T.fg, align);
  }
  // 圖鋪滿一塊區域；fx、fy＝主角在圖上的位置，盡量落在區域中間、上方 at 的地方
  function cover(c, img, x, y, w, h, fx, fy, at) {
    if (!img) { c.fillStyle = '#2b2a2e'; c.fillRect(x, y, w, h); return; }
    const iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height, s = Math.max(w / iw, h / ih), sw = w / s, sh = h / s;
    const lim = (v, max) => Math.max(0, Math.min(max, v));
    c.drawImage(img, lim(iw * fx - sw / 2, iw - sw), lim(ih * fy - sh * at, ih - sh), sw, sh, x, y, w, h);
  }
  function fade(c, x, y, w, h, stops) {
    const g = c.createLinearGradient(0, y, 0, y + h); stops.forEach(s => g.addColorStop(s[0], s[1])); c.fillStyle = g; c.fillRect(x, y, w, h);
  }

  function framed(cv, id, o) {
    const k = kit(cv, id, H), { T, c } = k, win = o.films[0];
    k.block(T.name + ' PK 賽', W / 2, 124, 920, 72, 72, 72, 1, T.fg, 'center');
    c.save(); c.shadowColor = '#0009'; c.shadowBlur = 70; c.shadowOffsetY = 34;
    if (T.serif) {
      const g = c.createLinearGradient(228, 204, 852, 1120);
      [[0, '#a9812f'], [.3, '#ecd08a'], [.55, '#9c742a'], [.8, '#e2c176'], [1, '#8f6a25']].forEach(s => g.addColorStop(...s));
      c.fillStyle = g;
    } else c.fillStyle = T.fg;
    c.fillRect(228, 204, 624, 916); c.restore();
    if (T.serif) { c.fillStyle = INK; c.fillRect(242, 218, 596, 888); }
    const p = T.serif ? 23 : 14;
    k.poster(win, o.img(win), 228 + p, 204 + p, 624 - 2 * p, 916 - 2 * p);
    headline(k, o, [W / 2, W / 2], 1190, 1294, 126, 'center', 16);
    ranks(k, o, 1418);
    k.text('你的第一名是哪部？', W / 2, 1701, 52, T.fg, 'center');
    k.foot();
  }

  // b：海報滿版；哈利波特只加一道小閃電
  function full(cv, id, o) {
    const hp = themes[id].serif, dark = hp ? '7,9,15' : '14,16,22', k = kit(cv, id, H, { paper: `rgb(${dark})`, fg: '#f4f1ea', foot: '#a9a79f' }), { T, c } = k;
    const win = o.films[0], A = art(win), f = A && A[0] ? A[1] : .3, img = o.img(win), y = Math.max(-200, Math.min(150, 470 - f * 1620));
    if (img) cover(c, img, 0, y, W, 1620, .5, .5, .5);
    if (y > 0) fade(c, 0, y - 2, W, 260, [[0, `rgba(${dark},1)`], [1, `rgba(${dark},0)`]]);
    fade(c, 0, 0, W, 330, [[0, `rgba(${dark},.88)`], [.5, `rgba(${dark},.55)`], [1, `rgba(${dark},0)`]]);
    fade(c, 0, 800, W, H - 800, [[0, `rgba(${dark},0)`], [.27, `rgba(${dark},.86)`], [.46, `rgba(${dark},1)`], [1, `rgba(${dark},1)`]]);
    k.block(T.name + ' PK 賽', W / 2, 124, 920, 72, 72, 72, 1, T.fg, 'center');
    if (hp) {
      c.save(); c.translate(80, 1102); c.scale(.5, .5); c.fillStyle = T.accent; c.fill(new Path2D('M58 0 L10 58 L44 58 L22 120 L88 46 L52 46 L82 0 Z')); c.restore();
    }
    headline(k, o, [hp ? 140 : 80, 80], 1132, 1252, 134, 'left', 24);
    ranks(k, o, 1400);
    k.text('你的第一名是哪部？', 80, 1692, 52, T.fg, 'left');
    k.foot();
  }

  // c（哈利波特）：報紙頭版，大標題＋橫式劇照
  function paper(cv, id, o) {
    const INK2 = '#1d1812', k = kit(cv, id, H, { paper: '#e8dfcb', fg: INK2, accent: INK2, foot: INK2 }), { T, c } = k, win = o.films[0], A = art(win);
    k.block(T.name + ' PK 賽', W / 2, 124, 920, 72, 72, 72, 1, T.fg, 'center');
    c.fillStyle = INK2; c.fillRect(80, 200, 920, 3); c.fillRect(80, 1766, 920, 3);
    k.text(o.size + ' 部裡，我的第一名', 80, 256, 46, T.fg, 'left');
    // 標題：六個字內一行；長的斷在「：」「與」後面或「的」前面，選兩行最平均的
    const t = win.title, n = t.length, cuts = [t.indexOf('：') + 1, t.indexOf('與') + 1, t.indexOf('的', 2)].filter(i => i > 1 && i < n);
    const cut = t.includes('：') ? cuts[0] : cuts.sort((a, b) => Math.max(a, n - a) - Math.max(b, n - b))[0] || Math.ceil(n / 2);
    const l = k.width(t, 150) <= 920 ? [t] : [t.slice(0, cut), t.slice(cut)];
    let s = l.length > 1 ? 180 : 200; while (l.some(x => k.width(x, s) > 920)) s -= 2;
    l.forEach((x, i) => k.text(x, 80, 306 + s * (.6 + i * 1.18), s, T.fg, 'left'));
    const top = Math.round(306 + s * (l.length > 1 ? 2.36 : 1.2) + 26), img = o.img(win);
    cover(c, img, 80, top, 920, 1376 - top, A ? A[3] : .5, .4, .4);
    c.save(); c.globalCompositeOperation = 'saturation'; c.globalAlpha = .35; c.fillStyle = '#888'; c.fillRect(80, top, 920, 1376 - top); c.restore();
    ranks(k, o, 1420);
    k.text('你的第一名是哪部？', 80, 1690, 56, T.fg, 'left');
    k.foot();
  }

  // c（漫威）：漫畫分格，第一名一大格、第 2–4 名三小格
  function comic(cv, id, o) {
    const k = kit(cv, id, H, { paper: '#0d0e13' }), { T, c } = k, win = o.films[0];
    k.block(T.name + ' PK 賽', W / 2, 124, 920, 72, 72, 72, 1, T.fg, 'center');
    const edge = x => 1190 - 110 * x / W;   // 大格與小格之間的斜線
    function panel(e, pts, at) {
      const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), x = Math.min(...xs), y = Math.min(...ys), w = Math.max(...xs) - x, h = Math.max(...ys) - y, A = art(e);
      c.save(); c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.closePath(); c.clip();
      cover(c, o.img(e), x, y, w, h, .5, A ? A[1] : .25, at);
      fade(c, x, y + h * .42, w, h * .58, [[0, 'rgba(13,14,19,0)'], [.62, 'rgba(13,14,19,.86)'], [1, 'rgba(13,14,19,.96)']]);
      c.restore();
    }
    panel(win, [[0, 210], [W, 210], [W, edge(W) - 9], [0, edge(0) - 9]], .34);
    headline(k, o, [80, 80], 930, 1034, 126, 'left', 26);
    const bot = 1640, slant = 46, x0 = [-slant, 366, 726, W + slant];
    o.films.slice(1, 4).forEach((e, i) => {
      const a = x0[i] + (i ? 9 : 0), b = x0[i + 1] - (i < 2 ? 9 : 0), up = i ? slant / 2 : 0, ub = i < 2 ? slant / 2 : 0;
      panel(e, [[a + up, edge(a) + 9], [b + ub, edge(b) + 9], [b - ub, bot], [a - up, bot]], .3);
      const left = i ? a + 14 : 40;
      k.text(String(i + 2), left, 1482, 64, T.accent, 'left');
      const f = k.fit(e.title, (i < 2 ? b - 30 : W - 30) - left, 36, 34, 24, 2);
      f.l.forEach((l, n) => k.text(l, left, 1552 + n * f.s * 1.26, f.s, T.fg, 'left'));
    });
    k.text('你的第一名是哪部？', W / 2, 1722, 52, T.fg, 'center');
    k.foot();
  }
  function card(cv, id, o) {
    ({ a: framed, b: full, c: themes[id].serif ? paper : comic }[o.style] || framed)(cv, id, o);
  }

  // 每排 4–8 部，選放得下的最大海報；8 部還放不下就把圖加長
  function layout(rows) {
    for (let cols = 4; ; cols++) {
      const w = (724 - (cols - 1) * 12) / cols, ph = w * 1.5, lines = rows.map(r => Math.max(1, Math.ceil(r.length / cols)));
      const used = lines.reduce((n, l) => n + l * ph + (l - 1) * 12, 0), fits = used + 4 * 36 <= 1446;
      if (fits || cols === 8) return { cols, w, ph, lines, gap: fits ? Math.min(84, (1446 - used) / 4) : 36, extra: fits ? 0 : Math.ceil(used + 4 * 36 - 1446) };
    }
  }
  function tier(cv, id, o) {
    const L = layout(o.rows), h = H + L.extra, k = kit(cv, id, h), { T, c } = k;
    k.block(o.title, W / 2, 118, 920, 72, 50, 38, 2, T.fg, 'center');
    let y = 226;
    o.rows.forEach((row, i) => {
      const rh = L.lines[i] * L.ph + (L.lines[i] - 1) * 12, label = o.labels[i], n = Array.from(label).length;
      if (i) { c.fillStyle = '#ffffff1c'; c.fillRect(80, y - L.gap / 2 - 1, 920, 2); }
      c.fillStyle = TIER[i]; c.fillRect(80, y, 172, rh);
      k.text(label, 166, y + rh / 2, n === 1 ? Math.min(/[A-Z]/.test(label) ? 150 : 124, rh * .8) : n === 2 ? 68 : 50, INK, 'center');
      if (!i && row.length) {
        const m = Math.min(row.length, L.cols);
        c.strokeStyle = T.serif ? T.accent : T.fg; c.lineWidth = 5;
        c.strokeRect(266.5, y - 7.5, m * L.w + (m - 1) * 12 + 19, rh + 15);
      }
      row.forEach((e, j) => k.poster(e, o.img(e), 276 + j % L.cols * (L.w + 12), y + Math.floor(j / L.cols) * (L.ph + 12), L.w, L.ph));
      y += rh + L.gap;
    });
    k.text('你會怎麼排？', 80, h - 172, 56, T.fg, 'left');
    k.foot();
  }
  root.ZoneShare = { styles: id => themes[id].styles, sources, ready, card, tier };
})(window);
