/* チャンマンの謎 — title, choosing a night, and starting. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); }, S = G.S, FP = G.FP, ORDER = ['ep1', 'ep2', 'ep3'];
  function open(i) { return i === 0 || G.cleared(ORDER[i - 1]); }
  function backdrop() {
    G.place = ''; $('hud-time').textContent = ''; $('hud-lag').textContent = ''; S.clear(0); W.follow(null); W.forceView = 'out'; W.place('hero', 'out', 54, 1); W.hide('hero'); W.snapCam(); $('objective').classList.add('hidden'); G.showTrust(false);
    FP.o = { hue: 1, lids: 0, mosaic: 0, white: 0, dark: 0 };
    if (G.cleared('ep3')) { FP.show('home', { dist: 0 }); FP.tick = function (dt) { FP.p.dist += dt * 3; }; }
    else { FP.show('drive', { dist: 0, speed: 0.6, clock: '21:09', mirror: {} }); FP.tick = function (dt) { FP.p.dist += dt * 7; FP.p.curve = Math.sin(FP.t * 0.3) * 0.35; FP.p.wheel = FP.p.curve * 0.5; }; }
    $('title').classList.remove('hidden'); $('copyright').textContent = G.copyrightLine();
  }
  function fresh(ep) { var st = G.newState(), E = EPS[ep]; return E.start(st) || st; }
  // -> {ep, ch, st, pos}
  async function title() {
    backdrop(); var intro = '大雨の峠の、古い宿。\n音が出ます。タップで進みます。';
    var standalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone || window.Capacitor, shown = true; try { shown = !!localStorage.getItem('chanman.homehint'); } catch (e) { }
    for (;;) {
      G.show(intro, 'narr'); var newest = null; ORDER.forEach(function (e, i) { var o = open(i) && G.load(e); if (o && (!newest || o.at > newest.at)) newest = o; });
      var list = [], act = [];
      if (newest) { list.push({ text: 'つづきから', tag: G.EPN[newest.ep] + '　' + ((EPS[newest.ep].chapters[newest.st.chapter] || {}).label || '') }); act.push({ load: newest }); }
      ORDER.forEach(function (e, i) { var ok = open(i); if (!ok && !open(i - 1)) { list.push({ text: '第' + (i + 1) + '夜', tag: 'まだ、開かない', cls: 'sub' }); act.push({ no: i }); return; } list.push(ok ? { text: '第' + (i + 1) + '夜「' + EPS[e].title + '」', tag: G.cleared(e) ? 'クリア' : '' } : { text: '第' + (i + 1) + '夜', tag: '第' + i + '夜のあとで開く', cls: 'sub' }); act.push(ok ? { ep: e } : { no: i }); });
      if ([1, 2, 3].some(function (i) { return G.slot(i); })) { list.push({ text: '残した場所から', cls: 'sub' }); act.push({ slots: 1 }); }
      if (HIST.ends().length) { list.push({ text: '見た結末', tag: HIST.ends().length + ' / 3', cls: 'sub' }); act.push({ ends: 1 }); }
      if (!standalone && !shown) { list.push({ text: 'ホーム画面に置いて遊ぶには', cls: 'sub' }); act.push({ home: 1 }); }
      list.push({ text: 'クレジット・権利表記', cls: 'sub' }); act.push({ about: 1 });
      var picked = G.choose(list); setTimeout(function () { $('panel').scrollTop = 0; }, 60); var a = act[await picked]; // the title opens at its top
      if (a.load) return a.load; if (a.about) { await G.about(); continue; } if (a.ends) { await HIST.showEnds(); continue; }
      if (a.home) { try { localStorage.setItem('chanman.homehint', '1'); } catch (e) { } shown = true; await G.say(null, 'ホーム画面に置くと、画面いっぱいで遊べて、記録も消えにくくなります。\niPhone：Safariの共有ボタン →「ホーム画面に追加」\nAndroid：Chromeのメニュー（︙）→「ホーム画面に追加」', { label: 'ホーム画面に置く' }); continue; }
      if (a.no != null) { await G.say(null, '第' + a.no + '夜を最後まで遊ぶと、開きます。'); continue; }
      if (a.slots) { var o = await G.slots('load'); if (!o) continue; if (!open(ORDER.indexOf(o.ep))) { G.toast('その夜は、まだ開いていません'); continue; } return o; }
      if (G.cleared(a.ep)) { var g = await G.again(a.ep); if (!g) continue; return g === 'new' ? { ep: a.ep, st: null } : g; }
      if (G.load(a.ep)) { var c = await G.choose([{ text: 'つづきから' }, 'はじめから', { text: 'もどる', cls: 'sub' }], G.EPN[a.ep] + 'の、とちゅうの記録があります。はじめから遊ぶと、その記録は書きかわります。'); if (c === 2) continue; if (c === 0) return G.load(a.ep); }
      return { ep: a.ep, st: null };
    }
  }
  async function play(o) {
    G.hush(); SND.init(); SND.ambient(true); $('title').classList.add('hidden'); FP.tick = null; FP.hide(); G.place = null; W.forceView = null; W.place('hero', 'out', 54, 1); W.follow('hero'); G.hideTip();
    var res = null, ch; if (o.st) { G.st = o.st; res = o.st.pos; ch = o.st.chapter; G.setLast(o); HIST.resume(o.ep, G.st.hn, o.slot); } else { HIST.begin(o.ep); G.st = fresh(o.ep); ch = EPS[o.ep].first; }
    HIST.show(true); G.drawTrust(); G.setTime(G.st.time || ''); if (G.st.lag) G.setLag(G.st.lag[0], G.st.lag[1]); else G.setLag(null); G.showTrust(!!o.st && G.st.mistakes > 0); G.CHARS.hero.name = (o.ep !== 'ep1' || G.st.flags.name) ? '相沢ユウ' : 'ユウ';
    var end = await G.run(o.ep, ch, res);
    if (end && end.end) { HIST.off(); HIST.show(false); FP.faces = null; FP.tick = null; FP.o = { hue: 1, lids: 0, mosaic: 0, white: 0, dark: 0 }; FP.hide(); G.objective(''); G.setLag(null); return end.next; }
    // the night is over
    HIST.off(); HIST.show(false);
    S.keep(o.ep); G.markCleared(o.ep); G.clearSave(o.ep); var i = ORDER.indexOf(o.ep), miss = G.st.mistakes; G.st = G.newState(); G.objective(''); G.setLag(null);
    FP.o = { hue: 1, lids: 0, mosaic: 0, white: 0, dark: 0 }; FP.show('black'); await G.caption(i === 2 ? 'チャンマンの謎\nおわり' : '第' + (i + 1) + '夜　おわり', '', 3000);
    if (i < 2) { await G.say(null, '第' + (i + 2) + '夜が、開きました。' + (miss ? '' : '\nろうそくを、一本も消さずに終えました。')); var c = await G.choose(['つづけて、第' + (i + 2) + '夜へ', 'タイトルへもどる']); if (c === 0) return { ep: ORDER[i + 1], st: null }; }
    return null;
  }
  G.boot = async function () { G.st = G.newState(); G.drawTrust(); var next = null; for (;;) { G.exploring = false; G.busy = 0; G.setMode(); if (!next) { HIST.off(); HIST.show(false); G.ep = null; G.st = G.newState(); next = await title(); } next = await play(next); } };
  G.boot();
})();
