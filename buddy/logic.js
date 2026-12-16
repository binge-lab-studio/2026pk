/* 觀影好夥伴：題庫、相似建議、結果統計。網頁、伺服器、測試共用。 */
(function (root) {
  'use strict';
  // 題目都要讓人忍不住想講：share 想分享、rant 想開罵、agree 求認同（不會只有我吧？）。love 固定第一題。
  // pol：1 正面、-1 負面、0 中性。spoil：理由先蓋住。role：可填角色名（文字是輸入框提示）。
  // hush：容易變成圍攻演員，不做公開統計，只留後台。
  // {w} 出題時換成「我」，猜題時換成出題者暱稱。s 是結果頁用的短名。
  function q(id, type, pol, s, t, x) { return Object.assign({ id: id, type: type, pol: pol, s: s, t: t }, x || {}); }
  var Q = {
    film: [
      q('f-love', 'love', 1, '最喜歡的電影', '今年{w}最喜歡的電影是？'),
      q('f-surprise', 'share', 1, '覺得最超出預期的電影', '今年{w}覺得最超出預期的電影是？'),
      q('f-cry', 'share', 1, '哭得最慘的電影', '今年讓{w}哭得最慘的電影是？'),
      q('f-laugh', 'share', 1, '笑到最失控的電影', '今年讓{w}笑到最失控的電影是？'),
      q('f-haunt', 'share', 0, '最走不出來的電影', '今年看完最讓{w}走不出來的電影是？'),
      q('f-acting', 'share', 1, '覺得演技最炸裂的電影', '今年{w}覺得演技最炸裂的電影是？'),
      q('f-twist', 'share', 1, '覺得反轉最震撼的電影', '今年{w}覺得反轉最震撼的電影是？', { spoil: 1 }),
      q('f-screen', 'share', 1, '覺得最該在大銀幕看的電影', '今年{w}覺得最該在大銀幕看的電影是？'),
      q('f-rewatch', 'share', 1, '最想洗掉記憶重看的電影', '今年{w}最想洗掉記憶、重新看一次的電影是？'),
      q('f-waste', 'rant', -1, '覺得最浪費時間的電影', '今年{w}覺得最浪費時間的電影是？'),
      q('f-sleepy', 'rant', -1, '看得最想睡的電影', '今年{w}看得最想睡的電影是？'),
      q('f-badend', 'rant', -1, '覺得結局最讓人火大的電影', '今年結局最讓{w}火大的電影是？', { spoil: 1 }),
      q('f-hate', 'rant', 0, '覺得角色最討人厭的電影', '今年{w}覺得角色最討人厭的電影是？', { role: '哪個角色？', hush: 1 }),
      q('f-miscast', 'rant', -1, '覺得選角最失敗的電影', '今年{w}覺得選角最失敗的電影是？', { hush: 1 }),
      q('f-trailer', 'rant', -1, '覺得預告騙最大的電影', '今年{w}覺得預告騙最大的電影是？'),
      q('f-under', 'agree', 1, '覺得最被低估的電影', '今年{w}覺得最被低估的電影是？'),
      q('f-over', 'agree', -1, '覺得最過譽的電影', '今年{w}覺得最過譽的電影是？'),
      q('f-wronged', 'agree', 1, '覺得被罵得最冤的電影', '今年{w}覺得被罵得最冤的電影是？')
    ],
    series: [
      q('s-love', 'love', 1, '最喜歡的影集', '今年{w}最喜歡的影集是？'),
      q('s-allnight', 'share', 1, '熬夜追最兇的影集', '今年讓{w}熬夜追最兇的影集是？'),
      q('s-haunt', 'share', 0, '最走不出來的影集', '今年看完最讓{w}走不出來的影集是？'),
      q('s-farewell', 'share', 1, '最捨不得完結的影集', '今年{w}最捨不得完結的影集是？'),
      q('s-cp', 'share', 1, '覺得 CP 最好嗑的影集', '今年{w}覺得 CP 最好嗑的影集是？', { role: '哪一對？' }),
      q('s-twist', 'share', 1, '覺得反轉最震撼的影集', '今年{w}覺得反轉最震撼的影集是？', { spoil: 1 }),
      q('s-next', 'share', 1, '最跪求下一季的影集', '今年{w}最跪求下一季的影集是？'),
      q('s-rewatch', 'share', 1, '最想洗掉記憶重追的影集', '今年{w}最想洗掉記憶、重新追一次的影集是？'),
      q('s-waste', 'rant', -1, '覺得最浪費時間的影集', '今年{w}覺得最浪費時間的影集是？'),
      q('s-rot', 'rant', -1, '覺得爛尾最讓人生氣的影集', '今年爛尾最讓{w}生氣的影集是？', { spoil: 1 }),
      q('s-ending', 'rant', 0, '覺得結局最意難平的影集', '今年結局最讓{w}意難平的影集是？', { spoil: 1 }),
      q('s-hate', 'rant', 0, '覺得角色最討人厭的影集', '今年{w}覺得角色最討人厭的影集是？', { role: '哪個角色？', hush: 1 }),
      q('s-eyeroll', 'rant', -1, '覺得主角最讓人翻白眼的影集', '今年主角最讓{w}翻白眼的影集是？'),
      q('s-drag', 'rant', -1, '覺得拖戲拖最兇的影集', '今年{w}覺得拖戲拖最兇的影集是？'),
      q('s-nomore', 'rant', 0, '覺得最不該拍下一季的影集', '今年{w}覺得最不該拍下一季的影集是？'),
      q('s-under', 'agree', 1, '覺得最被低估的影集', '今年{w}覺得最被低估的影集是？'),
      q('s-over', 'agree', -1, '覺得最過譽的影集', '今年{w}覺得最過譽的影集是？'),
      q('s-wronged', 'agree', 1, '覺得被罵得最冤的影集', '今年{w}覺得被罵得最冤的影集是？')
    ]
  };
  // 已退役的題目：只給之前試玩存下的題目顯示用，不再抽出。
  var OLD = [
    q('f-recommend', 'share', 1, '最想推薦的電影', '今年{w}最想推薦給朋友的電影是？'),
    q('f-ending', 'share', 1, '最喜歡的結局', '今年{w}最喜歡哪部電影的結局？', { spoil: 1 }),
    q('f-letdown', 'rant', -1, '最失望的電影', '今年最讓{w}失望的電影是？'),
    q('s-fast', 'share', 0, '最快追完的影集', '今年{w}最快追完的影集是？')
  ];
  var TYPES = { share: ['想分享', '你一定要看！'], rant: ['想開罵', '氣死我了！'], agree: ['求認同', '不會只有我吧？'] };
  var MIN = 5, MAX = 10;
  // 一點就好的理由
  var REASONS = {
    love: ['後勁很強', '演員太強', '看了不只一次'], surprise: ['本來沒期待', '被騙進去的', '越看越好看'], cry: ['哭爆', '想到家人', '衛生紙不夠'], laugh: ['笑到流淚', '旁邊的人在看我', '現在想到還笑'],
    haunt: ['後勁很強', '失眠了', '不敢再看一次'], acting: ['一個眼神就懂', '起雞皮疙瘩', '給我拿獎'], twist: ['完全沒猜到', '立刻想重看', '嘴巴合不起來'], screen: ['音效太強', '畫面太美', '手機看會後悔'],
    rewatch: ['想再被騙一次', '第一次最震撼', '每個細節都想重看'], waste: ['太長了', '還我時間', '撐到最後更氣'], sleepy: ['真的睡著了', '一直看時間', '醒來還在演'], badend: ['編劇出來', '前面都白看', '就這樣？'],
    hate: ['看到就火大', '演得太成功', '拜託快領便當'], miscast: ['完全出戲', '換人演會更好', '原作粉崩潰'], trailer: ['精華都在預告', '根本不是那種片', '再也不信預告'], under: ['太少人看', '明明很好看', '拜託去看'],
    over: ['沒那麼神', '期待太高', '跟風的錯'], wronged: ['沒那麼差', '罵的人有看嗎', '我站它這邊'], allnight: ['再一集就睡', '看到天亮', '隔天請假'], farewell: ['像失戀', '還想再看十集', '捨不得角色'],
    cp: ['給我結婚', '嘴角下不來', '對視就夠了'], next: ['斷在那裡', '還要等多久', '拜託續訂'], rot: ['編劇出來', '前面那麼好看', '還我青春'], ending: ['差一點就好', '我不接受', '想到還是難過'],
    eyeroll: ['講清楚很難嗎', '又在自己腦補', '比配角還煩'], drag: ['三集能講完', '一直回憶', '我都快轉'], nomore: ['停在這裡最好', '別再消費了', '第一季就夠了']
  };
  function reasons(id) { return REASONS[id.slice(2)]; }
  // 反應存編號，只能往後加。求認同的題目問「站不站我這邊」，其他題目是一般反應。
  var REACTS = ['果然', '蛤？', '我不同意', '我也是', '只有你', '沒看過'];
  function reactsFor(id) { return byId[id].type === 'agree' ? [3, 4, 5] : [0, 1, 2, 3]; }
  var byId = {}; Q.film.concat(Q.series, OLD).forEach(function (x) { byId[x.id] = x; });

  function pickWeighted(list, weight, rnd) {
    var sum = list.reduce(function (n, x) { return n + weight(x); }, 0), r = rnd() * sum;
    for (var i = 0; i < list.length; i++) { r -= weight(list[i]); if (r < 0) return list[i]; }
    return list[list.length - 1];
  }
  function pickFrom(kind, types, used, rnd) {
    var l = Q[kind].filter(function (x) { return types.indexOf(x.type) >= 0 && used.indexOf(x.id) < 0; }); return l.length ? l[Math.floor((rnd || Math.random)() * l.length)].id : null;
  }
  // 最喜歡 → 分享 → 開罵 → 分享或開罵 → 求認同
  function draw(kind, rnd) {
    return [['love'], ['share'], ['rant'], (rnd || Math.random)() < .5 ? ['share'] : ['rant'], ['agree']].reduce(function (out, t) { return out.concat(pickFrom(kind, t, out, rnd)); }, []);
  }
  // 換一題：同一類、這份沒用到的；看過的都輪完就重新輪。
  function swap(kind, id, seen, used, rnd) { return pickFrom(kind, [byId[id].type], seen.concat(used, id), rnd) || pickFrom(kind, [byId[id].type], used.concat(id), rnd); }
  function norm(s) { return String(s || '').normalize('NFKC').toLowerCase().replace(/[\s\p{P}\p{S}]/gu, ''); }
  function base(t) { return norm(String(t).replace(/^(新?劇場版|電影)/, '').replace(/\s*S\d.*$/, '').replace(/神祕/g, '神秘')).slice(0, 4); }
  function search(list, text) {
    var n = norm(text); if (!n) return list;
    return list.map(function (f) {
      var t = norm(f.t), at = t.indexOf(n), s = -1;
      if (at === 0) s = 5; else if (at > 0) s = 4; else if (n.length > 1 && (norm(f.d).indexOf(n) >= 0 || norm(f.c).indexOf(n) >= 0)) s = 3; else if (n.length > 2 && norm(f.o).indexOf(n) >= 0) s = 2; // 也找導演、主創、主演與原名
      else if (/[\u3400-\u9fff]/.test(n) && n.length > 1) { // 簡稱：字照順序出現、而且靠得夠近
        var i = 0, first = -1; for (var j = 0; j < t.length && i < n.length; j++) if (t[j] === n[i]) { if (first < 0) first = j; i++; }
        if (i === n.length && j - first <= n.length * 3) s = 1;
      }
      return { f: f, s: s };
    }).filter(function (x) { return x.s > 0; }).sort(function (a, b) { return b.s - a.s || b.f.f - a.f.f; }).map(function (x) { return x.f; });
  }
  function available(films, kind, qid, today) {
    return films.filter(function (f) { return f.k === kind && (!f.r || f.r <= today); });
  }
  // 相似度：電影看類型、地區、知名度；影集的觀眾跟著地區走（陸劇配陸劇），地區加重。動畫、紀錄片和真人劇情片的觀眾差很多，另外扣分。
  function likeness(a, b) {
    var hit = a.g.filter(function (g) { return b.g.indexOf(g) >= 0; }).length;
    // 大眾動畫（吉伊卡哇、柯南、瑪利歐）的觀眾也看其他大片，不只配動畫。
    var mass = a.m && b.m && a.g[0] === '動畫';
    var genre = hit / (a.g.length + b.g.length - hit) + (a.g[0] === b.g[0] ? 0.4 : 0);
    var apart = !mass && ['動畫', '紀錄片', '演唱會'].some(function (g) { return (a.g.indexOf(g) >= 0) !== (b.g.indexOf(g) >= 0); });
    var region = a.k === 'series' ? 4 : a.a === '台灣' ? 3 : 2;
    if (mass) region = 0.5;
    var same = 0; ['bl', 'cos'].forEach(function (t) { if (a[t] || b[t]) same += a[t] && b[t] ? 2 : -2; }); // BL 配 BL、古裝配古裝
    // 影集補充片單很多人沒聽過：答案是精選片時少配，答案是補充片時也優先配較多人看的。
    var known = a.k !== 'series' ? 0 : a.x ? b.f * 2 : b.x ? -2 : 0;
    return known + same + genre * (mass ? 2 : 3) + (mass ? 3 : 0) - (!a.re !== !b.re ? 3 : 0) + (a.a === b.a ? region : 0) + (1 - Math.abs(a.f - b.f)) * 4 - (apart ? 5 : 0);
  }
  function similar(list, answer, exclude) {
    exclude = exclude || [];
    var pool = list.filter(function (f) { return f.id !== answer.id && exclude.indexOf(f.id) < 0 && base(f.t) !== base(answer.t); });
    // 文字卡沒有標籤，只能先給熱門作品。
    if (!answer.g) return pool.slice().sort(function (a, b) { return b.f - a.f; });
    var ranked = pool.filter(function (f) { return f.g; }).map(function (f) { return { f: f, s: likeness(answer, f) }; }).sort(function (a, b) { return b.s - a.s; }).map(function (x) { return x.f; });
    if (!answer.m || answer.g[0] !== '動畫') return ranked;
    // 大眾動畫：動畫和真人大片交錯排，恐怖片與紀錄片不算。
    var live = ranked.filter(function (f) { return f.m && !['動畫', '恐怖', '紀錄片'].some(function (g) { return f.g.indexOf(g) >= 0; }); }).sort(function (a, b) { return Math.abs(a.f - answer.f) - Math.abs(b.f - answer.f); });
    var toon = ranked.filter(function (f) { return f.m && f.g[0] === '動畫'; }), mix = [];
    for (var i = 0; i < 6; i++) [live[i], toon[i]].forEach(function (f) { if (f) mix.push(f); });
    return mix.concat(ranked.filter(function (f) { return mix.indexOf(f) < 0; }));
  }
  // 從最像的 8 部裡隨機挑，避免同一個答案每次都配一樣的。
  function suggest(list, answer, exclude, n, rnd) {
    rnd = rnd || Math.random;
    var top = similar(list, answer, exclude).slice(0, answer.g ? 8 : 20), out = [];
    if (answer.m && answer.g && answer.g[0] === '動畫' && n === 3) { // 保證動畫、真人都有
      var toons = top.filter(function (f) { return f.g[0] === '動畫'; }), lives = top.filter(function (f) { return f.g[0] !== '動畫'; });
      [toons, lives].forEach(function (g) { if (g.length) out.push(g[Math.floor(rnd() * g.length)]); });
      top = top.filter(function (f) { return out.every(function (o) { return base(o.t) !== base(f.t); }); });
    }
    while (out.length < n && top.length) {
      var f = pickWeighted(top, function (x) { return top.length - top.indexOf(x) + 2; }, rnd);
      top = top.filter(function (x) { return x !== f && base(x.t) !== base(f.t); });
      out.push(f);
    }
    return out;
  }
  // 相反方向的題目當過答案的作品，不自動建議。
  function opposite(qid, picked) {
    var p = byId[qid].pol; if (!p) return [];
    return picked.filter(function (x) { return byId[x.q].pol === -p; }).map(function (x) { return x.id; });
  }
  var TITLES = {
    film: ['走錯影廳', '隔壁座的陌生人', '爆米花之交', '固定班底', '觀影好夥伴', '靈魂觀影夥伴'],
    series: ['走錯片場', '隔壁座的陌生人', '爆米花之交', '固定班底', '追劇好夥伴', '靈魂追劇夥伴']
  };
  var LINES = ['這是別人的朋友吧', '你們真的認識嗎？', '一起看過，但沒聊過', '偶爾還是會看走眼', '{w}的口味，你很懂', '下次看什麼，你決定就好'];
  // 不管幾題都換算成 0–5 級；全對才有最高級，全錯才是最低級
  function level(score, n) { return !score ? 0 : score === n ? 5 : Math.min(4, Math.max(1, Math.round(score / n * 5))); }
  function title(kind, score, n) { return TITLES[kind][level(score, n)]; }
  function stats(quiz) {
    var done = quiz.players.filter(function (p) { return p.guesses.length === quiz.questions.length; });
    var board = done.map(function (p) {
      var hits = p.guesses.map(function (g, i) { return g.pick === quiz.questions[i].answer; }); return { nick: p.nick, hits: hits, score: hits.filter(Boolean).length };
    }).sort(function (a, b) { return b.score - a.score; });
    board.forEach(function (b, i) { b.rank = i && board[i - 1].score === b.score ? board[i - 1].rank : i + 1; });
    var per = quiz.questions.map(function (x, i) {
      var votes = {}, reacts = {}, side = byId[x.q].type === 'agree' ? { yes: [], no: [] } : null;
      x.opts.forEach(function (o) { votes[o.id] = []; });
      done.forEach(function (p) { var g = p.guesses[i]; votes[g.pick].push(p.nick); if (g.react != null) reacts[g.react] = (reacts[g.react] || 0) + 1; if (side && g.react === 3) side.yes.push(p.nick); if (side && g.react === 4) side.no.push(p.nick); });
      return { votes: votes, reacts: reacts, side: side, right: votes[x.answer].length };
    });
    var out = { n: done.length, board: board, per: per, wrong: null, hard: null, easy: null, huh: null };
    if (done.length >= 3) {
      per.forEach(function (p, i) {
        quiz.questions[i].opts.forEach(function (o) {
          var n = p.votes[o.id].length;
          if (o.id !== quiz.questions[i].answer && n >= 2 && (!out.wrong || n > out.wrong.n)) out.wrong = { i: i, id: o.id, n: n };
        });
        if (!out.hard || p.right < per[out.hard.i].right) out.hard = { i: i };
        if (!out.easy || p.right > per[out.easy.i].right) out.easy = { i: i };
        var h = p.reacts[1] || 0; if (h && (!out.huh || h > out.huh.n)) out.huh = { i: i, n: h };
      });
      if (per[out.hard.i].right === per[out.easy.i].right) out.hard = out.easy = null;
    }
    return out;
  }
  var api = { Q: Q, byId: byId, reasons: reasons, REACTS: REACTS, reactsFor: reactsFor, TYPES: TYPES, MIN: MIN, MAX: MAX, level: level, LINES: LINES, draw: draw, swap: swap, search: search, available: available, similar: similar, suggest: suggest, opposite: opposite, title: title, stats: stats, base: base };
  if (typeof module !== 'undefined') module.exports = api; else root.Buddy = api;
})(this);
