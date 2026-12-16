/* 分享圖：invite（不露答案）、answers（猜完才給）、board（排行榜）。1080×1350；邀請圖與答案圖超過 5 題用 1080×1920 */
(function () {
  'use strict';
  var B = window.Buddy, W = 1080, INK = '#111', PAPER = '#FBF7F2', YEL = '#F7D548', FONT = '"PingFang TC","Microsoft JhengHei",sans-serif';
  var COLOR = { love: [INK, '#fff'], share: [YEL, INK], rant: ['#E8553A', INK], agree: ['#2F5BEA', '#fff'] };
  function label(def) { return def.s.replace(/^覺得\s*/, '').replace(/的(電影|影集)$/, ''); } // 色塊標籤用的短題名
  function src(o, size) { return !o.p ? '' : /^\/pk-official-/.test(o.p) ? 'assets/posters' + o.p : 'https://image.tmdb.org/t/p/' + (size || 'w342') + o.p; }
  function load(o, size) { return new Promise(function (ok) { var u = src(o, size); if (!u) return ok(null); var i = new Image(); i.crossOrigin = 'anonymous'; i.onload = function () { ok(i); }; i.onerror = function () { ok(null); }; i.src = /^https/.test(u) ? u + '?card=1' : u; }); } // 另一個網址：避開一般顯示留下、沒帶跨站許可的快取
  async function draw(type, v) {
    var H = type !== 'board' && v.questions.length > 5 ? 1920 : 1350, cv = document.createElement('canvas'); cv.width = W; cv.height = H; var c = cv.getContext('2d');
    var kind = v.kind === 'film' ? '觀影' : '追劇', N = v.questions.length;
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
      c.save(); c.beginPath(); c.roundRect(x, y, w, h, 14); c.clip(); c.fillStyle = YEL; c.fillRect(x, y, w, h);
      if (img) { var k = Math.max(w / img.width, h / img.height); c.drawImage(img, x + (w - img.width * k) / 2, y + (h - img.height * k) / 2, img.width * k, img.height * k); }
      else txt(o.t, x + w / 2, y + h * .3, w - 16, 30, { max: 4, align: 'center', min: 18 });
      c.restore(); rr(x, y, w, h, 14, null, 4);
    }
    c.fillStyle = type === 'board' ? INK : YEL; c.fillRect(0, 0, W, H); rr(36, 36, W - 72, H - 72, 44, PAPER, 6);
    txt('觀影好夥伴', 84, 80, 500, 34); txt('2026 ' + (v.kind === 'film' ? '電影' : '影集') + '版', W - 84, 80, 400, 34, { align: 'right' });
    c.fillStyle = INK; c.fillRect(84, 134, W - 168, 4);
    if (type === 'invite') {
      txt(v.nick + '頒了 ' + N + ' 個年度之最', 84, 176, W - 168, 44);
      txt('你是' + v.nick + '的', 84, 240, W - 168, 88, { min: 60 }); txt(kind + '好夥伴嗎？', 84, 350, W - 168, 112);
      var from = 506, step = Math.min(170, (H - 144 - from) / N), rh = step - 18; from += (H - 144 - from - step * N) / 2;
      v.questions.forEach(function (x, i) {
        var def = B.byId[x.q], col = COLOR[def.type], y = from + i * step; rr(84, y, W - 168, rh, 24, col[0], 4);
        txt(label(def), 120, y + (rh - 54 * 1.1) / 2, 720, 54, { color: col[1] }); txt('？', W - 120, y + (rh - 72 * 1.1) / 2, 90, 72, { align: 'right', color: col[1] });
      });
      txt('你猜得中幾個？', W / 2, H - 130, W - 168, 54, { align: 'center' });
    } else if (type === 'answers') {
      // 第一題放大，其餘兩欄；題目是色塊標籤（黃分享、紅開罵、藍求認同），片名最大
      txt(v.nick + '的年度之最', 84, 164, W - 168, 84, { min: 56 });
      var ans = v.questions.map(function (x) { return x.opts.find(function (o) { return o.id === x.answer; }); });
      var imgs = await Promise.all(ans.map(function (o, i) { return load(o, i ? 'w342' : 'w500'); }));
      var rows = Math.ceil((N - 1) / 2), top0 = 290, gap = 26, room = H - 78 - top0, rowH = Math.min(310, Math.floor((room - 380) / rows) - gap), heroH = room - rows * (rowH + gap);
      v.questions.forEach(function (x, i) {
        var def = B.byId[x.q], o = ans[i], col = COLOR[def.type], hero = !i, ph = hero ? heroH : rowH, pw = Math.round(ph * 2 / 3);
        var px = hero || i % 2 ? 84 : W / 2 + 14, py = hero ? top0 : top0 + heroH + gap + Math.floor((i - 1) / 2) * (rowH + gap);
        if (!hero) pw = Math.min(pw, 176);
        var tx = px + pw + (hero ? 36 : 18), tw = (hero || i % 2 === 0 ? W - 84 : W / 2 - 14) - tx;
        var name = label(def), z = hero ? 42 : 32, pad = hero ? 20 : 12;
        for (font(z); c.measureText(name).width > tw - pad * 2 && z > 24; font(z)) z--; // 標籤一行放完
        var lw = c.measureText(name).width + pad * 2, lh = z * 1.6;
        var big = hero ? 78 : 42, to = { even: 1, max: hero ? 3 : Math.max(2, Math.floor((ph - lh - 14) / 50)), min: hero ? 54 : 32 };
        var note = x.role || (hero && x.reason && !def.spoil ? '「' + x.reason + '」' : ''), no = { max: hero ? 2 : 1, min: hero ? 34 : 26, weight: 700, color: '#55504A' };
        if (note && !hero) to.max = Math.min(to.max, 2);
        var th = txt(o.t, 0, 0, tw, big, Object.assign({ dry: 1 }, to)), nh = note ? txt(note, 0, 0, tw, hero ? 40 : 30, Object.assign({ dry: 1 }, no)) + 10 : 0;
        poster(imgs[i], o, px, py, pw, ph);
        var y = py + Math.max(0, (ph - lh - 14 - th - nh) / 2);
        rr(tx, y, lw, lh, lh * .28, col[0]); font(z); c.fillStyle = col[1]; c.textBaseline = 'middle'; c.fillText(name, tx + pad, y + lh / 2 + 1);
        y = txt(o.t, tx, y + lh + 14, tw, big, to); if (note) txt(note, tx, y + 10, tw, hero ? 40 : 30, no);
      });
    } else {
      var s = v.stats, top = s.board.slice(0, 6), y = txt(kind + '夥伴？', 84, txt('誰是' + v.nick + '的最佳', 84, 172, W - 168, 72, { min: 54 }), W - 168, 72) + 34;
      top.forEach(function (b) { rr(84, y, W - 168, 106, 22, b.rank === 1 ? YEL : '#fff', 4); txt(String(b.rank), 116, y + 24, 60, 52); txt(b.nick, 190, y + 14, 480, 42); txt(B.title(v.kind, b.score, N), 190, y + 64, 480, 26, { weight: 600 }); txt(b.score + '／' + N, W - 116, y + 28, 160, 46, { align: 'right' }); y += 122; });
      if (s.wrong && H - y > 190) {
        var x = v.questions[s.wrong.i], w = x.opts.find(function (o) { return o.id === s.wrong.id; });
        rr(84, y + 8, W - 168, Math.min(206, H - y - 70), 22, INK); txt('最大誤會', 116, y + 30, 300, 30, { color: YEL });
        txt(s.wrong.n + ' 個人以為' + v.nick + B.byId[x.q].s + '是《' + w.t + '》', 116, y + 74, W - 232, 38, { color: '#fff', max: 2, min: 28 });
      }
    }
    return cv;
  }
  window.BuddyCard = { draw: draw, src: src };
})();
