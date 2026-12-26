/* 換網域（2026-12-26）：舊網址 binge-lab-studio.github.io/2026pk/ → pk.binge-lab.com
   玩家的冠軍清單、成就、好夥伴的題目與管理鑰匙只存在瀏覽器裡、跟著網址走，所以在舊網址打開時，
   把紀錄放進新網址 # 後面帶過去（# 後面不會送到伺服器），新網址收下後立刻從網址列清掉。
   這個檔一定要是頁面的第一支程式，而且舊網址的 GitHub Pages 要留著，不能關、不能設自訂網域。 */
(function (root) {
  'use strict';
  var OLD = 'binge-lab-studio.github.io', BASE = '/2026pk', HOME = 'https://pk.binge-lab.com';
  var DONE = 'pk2026.moved.v1', STAY = 'pk2026.stay.v1', MAX = 400000;
  // 只搬這些；清單外的一律不收，免得有人用假連結塞別的東西
  var PK = ['pk2026.champions.v1', 'pk2026.tags.v1', 'pk2026.ach_events.v1'];
  var BUDDY = ['nick', 'draft', 'mine', 'play', 'opened', 'picked', 'plat', 'chip'].map(function (k) { return 'buddy:' + k; });
  var KEYS = PK.concat(BUDDY);
  var KEEP = { 'buddy:nick': 1, 'buddy:draft': 1, 'buddy:plat': 1 };   // 新網址已經有就用新的，不混在一起
  function enc(s) { return btoa(unescape(encodeURIComponent(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function dec(s) { return decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/')))); }
  function isObj(x) { return !!x && typeof x === 'object' && !Array.isArray(x); }
  function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function idOf(x) { return isObj(x) ? String(x.pool || x.id || JSON.stringify(x)) : JSON.stringify(x); }
  /** 合併：新網址的優先，舊網址的補進去。 */
  function merge(now, old) {
    if (now === null || now === undefined) return old;
    if (Array.isArray(now) && Array.isArray(old)) {
      var seen = {}, out = [];
      now.concat(old).forEach(function (x) { var id = 'k' + idOf(x); if (!own(seen, id)) { seen[id] = 1; out.push(x); } });
      return out;
    }
    if (isObj(now) && isObj(old)) {
      var o = {};
      Object.keys(now).forEach(function (k) { if (k !== '__proto__') o[k] = now[k]; });
      Object.keys(old).forEach(function (k) { if (k !== '__proto__') o[k] = own(now, k) ? merge(now[k], old[k]) : old[k]; });
      return o;
    }
    return now;
  }
  function collect(store) {
    var d = {}, n = 0;
    KEYS.forEach(function (k) { var v = store.getItem(k); if (v !== null && v !== 'null') { d[k] = v; n++; } });
    return n ? enc(JSON.stringify(d)) : '';
  }
  /** 舊網址該去的新網址；不用搬就回空字串。 */
  function target(loc, store) {
    if (loc.hostname !== OLD || (loc.pathname !== BASE && loc.pathname.indexOf(BASE + '/') !== 0)) return '';
    var data = ''; try { data = collect(store); } catch (e) { /* 瀏覽器不給讀就只轉網址 */ }
    if (data.length > MAX) return '';                    // 大到放不進網址就留在舊網址玩，紀錄不能丟
    var hash = (loc.hash || '').replace(/^#/, '');
    var to = HOME + (loc.pathname.slice(BASE.length) || '/') + (loc.search || '');
    return data ? to + '#mv=' + data + '&h=' + encodeURIComponent(hash) : to + (hash ? '#' + hash : '');
  }
  /** 收下帶過來的紀錄；同一份只收一次，之後在新網址刪掉的不會又跑回來。 */
  function receive(data, store) {
    if (data.length > MAX || store.getItem(DONE) === data.length + ':' + sum(data)) return 0;
    var d = JSON.parse(dec(data)), n = 0;
    if (!isObj(d)) return 0;
    KEYS.forEach(function (k) {
      if (!own(d, k) || typeof d[k] !== 'string') return;
      try {
        var old = JSON.parse(d[k]), raw = store.getItem(k), now = null;
        try { now = raw === null ? null : JSON.parse(raw); } catch (e) { now = null; }
        var next = KEEP[k] && now !== null ? now : merge(now, old);
        store.setItem(k, JSON.stringify(next)); n++;
      } catch (e) { /* 壞掉的那一項跳過，其他照搬 */ }
    });
    store.setItem(DONE, data.length + ':' + sum(data));
    return n;
  }
  function sum(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36); }
  /** 10 分鐘內剛試過、連不到新網址。 */
  function stay() { try { var t = Number(root.sessionStorage.getItem(STAY)); return t > 0 && Date.now() - t < 600000; } catch (e) { return false; } }
  var api = { target: target, receive: receive, merge: merge, collect: collect, KEYS: KEYS, DONE: DONE };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }

  var loc = root.location, store = null;
  try { store = root.localStorage; } catch (e) { /* 不給用就沒有紀錄可搬 */ }
  var to = target(loc, store);
  if (to && !stay()) {
    document.write('<plaintext hidden>');                // 後面的頁面不要執行，免得瀏覽次數被算兩次
    // 先確認這個網路連得到新網址才轉；連不到（新網域還沒傳到、被學校或公司擋）就留在舊網址照常玩
    var over = false, end = function (ok) {
      if (over) return; over = true;
      if (!ok) { try { root.sessionStorage.setItem(STAY, String(Date.now())); if (stay()) return loc.reload(); } catch (e) { /* 記不住就直接轉，不然會一直重新整理 */ } }
      loc.replace(to);
    };
    setTimeout(function () { end(false); }, 4000);
    try { fetch(HOME + '/sitemap.xml', { mode: 'no-cors', cache: 'no-store', credentials: 'omit' }).then(function () { end(true); }, function () { end(false); }); } catch (e) { end(true); }
    return;
  }
  var m = /^#mv=([A-Za-z0-9_-]+)&h=([^&]*)$/.exec(loc.hash || '');
  if (m) {
    try { if (store) receive(m[1], store); } catch (e) { /* 收不下來也要能玩 */ }
    var h = ''; try { h = decodeURIComponent(m[2]); } catch (e) { /* 略過 */ }
    root.history.replaceState(null, '', loc.pathname + loc.search + (h ? '#' + h : ''));
  }
})(typeof window === 'undefined' ? globalThis : window);
