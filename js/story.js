/* チャンマンの謎 — what all three nights share: the people, small helpers, the runner. An original story. */
(function () {
  'use strict';
  var A = W.actors, ST = W.state, ROOM = W.ROOM, MIR = {}, m = G.m, say = G.say;
  W.MIRRORS.forEach(function (x) { MIR[x.id] = x; });
  window.EPS = {};
  G.TITLE = 'チャンマンの謎';

  G.CHARS = {
    hero: { name: 'ユウ', short: 'ユウ' }, okami: { name: '女将さん', short: '女将さん' }, soichi: { name: '宗一さん', short: '宗一さん', low: true },
    furukawa: { name: '古川先生', short: '古川先生', low: true }, mina: { name: 'ミナ', short: 'ミナ' }, suzu: { name: '鈴ちゃん', short: '鈴ちゃん' }, boy: { name: '鏡の子', short: '鏡の子' }, aunt: { name: '叔母さん', short: '叔母さん' }, police: { name: '警察の人', short: '警察の人', low: true }
  };
  W.addActor('hero', { hero: 1, leg: 7, torso: 8, d2: { adult: 1, style: 'messy', top: 10, bottom: 3, hair: 5, sleeve: 10 } });
  W.addActor('okami', { leg: 7, torso: 8, d2: { adult: 1, style: 'bun', top: 8, bottom: 6, hair: 9, long: 1, obi: 4 } });
  W.addActor('soichi', { leg: 8, torso: 9, d2: { adult: 1, style: 'cap', capC: 11, top: 11, bottom: 4, hair: 5, vneck: 1 } });
  W.addActor('furukawa', { leg: 8, torso: 9, d2: { adult: 1, style: 'slick', top: 6, bottom: 5, hair: 9, vneck: 1, tie: 1 } });
  W.addActor('mina', { leg: 6, torso: 8, d2: { style: 'pony', top: 9, bottom: 4, hair: 5, sleeve: 9 } });
  W.addActor('suzu', { girl: 1, leg: 5, torso: 7, d2: { style: 'twin', top: 10, bottom: 9, sock: 10, hair: 5, collar: 1 } });
  W.addActor('boy', { leg: 5, torso: 7, d2: { style: 'hood', top: 10, bottom: 5, hair: 10, coat: 1, boots: 1 } });
  A.hero.speed = 74;

  G.PEOPLE = {
    hero: { name: 'ユウ', role: '僕', desc: '車で木にぶつかり、記憶をなくした。左のまゆに、古い傷がある。' },
    okami: { name: '笹本千代', ruby: '<ruby>笹本<rt>ささもと</rt></ruby> <ruby>千代<rt>ちよ</rt></ruby>', role: 'かさね屋の女将（おかみ）', desc: 'おだやかで、背すじがまっすぐ。お客の食事を、いちばん気にかける。' },
    soichi: { name: '笹本宗一', ruby: '<ruby>笹本<rt>ささもと</rt></ruby> <ruby>宗一<rt>そういち</rt></ruby>', role: '板前（いたまえ）。女将の息子', desc: '口数は少ないが、よく見ている。' },
    furukawa: { name: '古川先生', ruby: '<ruby>古川<rt>ふるかわ</rt></ruby>先生', role: '言い伝えを調べる学者', desc: '丸い眼鏡の、やさしい先生。小さな録音機を持ち歩いている。' },
    mina: { name: '三浦ミナ', ruby: '<ruby>三浦<rt>みうら</rt></ruby> ミナ', role: '大学生のお客', desc: 'ききょうの間のとなり、かえでの間に泊まっている。' },
    suzu: { name: '笹本鈴', ruby: '<ruby>笹本<rt>ささもと</rt></ruby> <ruby>鈴<rt>すず</rt></ruby>', role: '女将の娘。九つ', desc: 'かくれんぼが大好き。まだ、一度も会えていない。' },
    boy: { name: '鏡の子', role: '黄色いかっぱの子', desc: '鏡の中にいる。' }
  };
  G.CLUES = {}; G.PAPERS = {};

  // ------------------------------------------------------------------ helpers
  function F(k, v) { return G.flag(k, v); }
  function chap() { return G.st.chapter; }
  var S = G.S = { A: A, ST: ST, ROOM: ROOM, MIR: MIR, F: F, chap: chap };
  S.inCh = function () { var l = [].slice.call(arguments); return function () { return l.indexOf(chap()) >= 0; }; };
  S.stop = function () { W.halt(A.hero); };
  S.interlude = function (fn) { var p = A.hero, path = p.path, cb = p.onArrive; p.path = []; p.onArrive = null; G.runAction(async function () { await fn(); if (G.exploring && !p.path.length) { p.path = path; p.onArrive = cb; } }); };
  S.cu = async function (name, p, ms) { G.cu(name, p); if (ms) await G.wait(ms); };
  S.dots = async function (ms) { G.show('……'); await G.wait(ms || 900); };
  // the inn the other way round
  S.flip = function (on) { ST.flip = !!on; ['screen', 'mini'].forEach(function (i) { var e = $(i); if (e) e.classList.toggle('flip', !!on); }); };
  // everybody away, every room open and lit, the third floor closed
  S.clear = function (dark) {
    W.ROOMS.forEach(function (r) { r.lit = true; r.locked = false; r.lockMsg = null; }); ROOM.kagami.locked = true; ROOM.kagami.lit = false; ROOM.kagami.lockMsg = '鏡の間。重い錠前がかかっている。'; ROOM.ura.locked = ROOM.kura.locked = true; S.flip(false); ST.oldMirror = false;
    W.MIRRORS.forEach(function (x) { x.covered = false; });
    Object.keys(A).forEach(function (k) { if (k !== 'hero') W.hide(k); A[k].talk = null; A[k].fresh = false; A[k].alpha = null; });
    ST.dark = dark || 0; ST.dinner = false; ST.flicker = 0; W.forceDim = false; G.cuHide(); G.hideTip(); W.overlay = null;
  };
  S.npc = function (id, area, x, facing, talk, fresh) { W.place(id, area, x, facing); A[id].talk = talk ? async function () { G.person(id); await talk(); } : null; A[id].fresh = !!fresh; };
  // a person with several things to talk about: each once with a mark, then short repeats
  // topics: [{id, q, when, f}], idle: what they say when nothing is left
  S.talk = function (id, topics, idle, all) { // all: what was said stays said for the whole night, not only this chapter
    var K = function (t) { return 'tk_' + (all ? 'all' : chap()) + id + t.id; };
    return async function () {
      for (;;) {
        var l = topics.filter(function (t) { return (!t.when || t.when()) && !F(K(t)); });
        if (!l.length) { await idle(); return; }
        if (l[0].first) { F(K(l[0]), true); await l[0].f(); if (!l[0].go) return; continue; }
        var c = await G.choose(l.slice(0, 3).map(function (t) { return t.q; }).concat([{ text: 'またあとで', cls: 'sub' }]), G.CHARS[id].name);
        if (c >= Math.min(3, l.length)) return;
        F(K(l[c]), true); await l[c].f();
      }
    };
  };
  // someone comes to where he is: in at the door of the room, and up to him. Someone already in the room only turns round. Says whether they had to come
  S.comes = async function (id) {
    var h = A.hero, ar = W.AREAS[h.area], r = ar.room, a = A[id];
    if (a.visible && a.area === h.area) { a.facing = h.x >= a.x ? 1 : -1; h.facing = -a.facing; return false; }
    var free = function (x) { return x > ar.x0 + 4 && x < ar.x1 - 4 && !Object.keys(A).some(function (k) { return k !== id && k !== 'hero' && A[k].visible && A[k].area === h.area && Math.abs(A[k].x - x) < 13; }); };
    var d = r ? r.inDoors[0] : h.x + 60, s = d >= h.x ? 1 : -1, x = [s * 20, -s * 20, s * 34, -s * 34, s * 48].map(function (q) { return h.x + q; }).filter(free)[0]; if (x == null) x = h.x + s * 20;
    W.place(id, r ? 'c' + r.f : h.area, r ? r.doors[0] : h.x + s * 60, 1); SND.play('slide'); await G.wait(250); h.facing = s;
    await new Promise(function (ok) { var p = W.route(a, h.area, x); if (!p) { a.area = h.area; a.x = x; a.y = ar.y; ok(); return; } a.path = p; a.moving = true; a.onArrive = ok; });
    a.facing = h.x >= a.x ? 1 : -1; h.facing = -a.facing; return true;
  };
  S.rain = function () { W.overlay = function () {
    if (W.viewArea !== 'out' && W.viewArea !== 'ura') return; var ox = W.viewArea === 'ura' ? Math.round(W.cam.x) : 0; for (var i = 0; i < 74; i++) { var k = (W.t * (2.1 + (i % 5) * 0.23) + i * 0.377) % 1, x = ox + ((i * 37) % 168) - Math.round(k * 12), y = 222 + Math.round(k * 88) - 6; W.R(x, y, 1, 4, i % 3 ? 'rgba(163,163,167,0.34)' : 'rgba(232,232,234,0.42)'); }
    for (i = 0; i < 12; i++) if ((Math.floor(W.t * 9) + i * 5) % 7 < 2) W.R(ox + (i * 31 + Math.floor(W.t * 9) * 17) % 144, 301 + i % 5, 2, 1, 'rgba(198,198,201,0.5)');
  }; };
  S.level = function (area) { SND.level(area === 'out' || area === 'ura' ? 'out' : 'in'); };
  // the two-column flood from grey to colour, a talk in colour, and back
  S.colour = async function (shot, p, faces, fn, from) { G.setMode(); $('objective').classList.add('hidden'); G.FP.faces = faces || null; await G.FP.open(shot, p, from); await fn(G.FP); if (G.FP.on) await G.FP.close(from); G.FP.faces = null; if (G.st.obj) $('objective').classList.remove('hidden'); };
  S.lag = function (t, sec) { G.setLag(t, sec); var e = $('hud-lag'); e.classList.remove('pulse'); void e.offsetWidth; e.classList.add('pulse'); };
  function $(id) { return document.getElementById(id); }

  // ------------------------------------------------------------------ the runner
  // EPS.epN = {no, title, first, start(st), spots, hooks:{portal, blocked, reflect, enter, stairStep}, deduceReady, deduce, hint, chapters:{id:{label, setup, run}}}
  // setup puts the world as this chapter begins (also when resuming); run plays it and gives the next chapter's id, or null at the end
  G.run = async function (ep, ch, resume) {
    var E = EPS[ep]; G.ep = ep; G.spots = E.spots; G.deduceReady = E.deduceReady; G.EP = { deduce: E.deduce }; G.hintFn = E.hint; G.goalFn = E.goal || null; G.clueless = false;
    ['portal', 'blocked', 'reflect', 'stairStep'].forEach(function (k) { W.hooks[k] = E.hooks[k] || null; });
    W.hooks.enter = function (a, prev) { S.level(a); if (E.hooks.enter) E.hooks.enter(a, prev); };
    W.forceView = null; W.cam.tx = W.cam.ty = null; W.follow('hero');
    while (ch) {
      var C = E.chapters[ch], fresh = G.st.chapter !== ch; if (fresh && G.st.chapter) { G.exploring = false; }
      G.st.chapter = ch; C.setup(!!resume); S.rain();
      if (resume && resume.area && W.AREAS[resume.area] && C.walk !== false) { var ar = W.AREAS[resume.area], r = ar.room; if (!(r && r.locked)) { W.place('hero', resume.area, 0, 1); A.hero.x = Math.max(ar.x0, Math.min(ar.x1, resume.x)); } }
      S.level(A.hero.area); W.snapCam(); W.fade = 1; if (!resume) { HIST.head(G.tr(C.label)); G.save(); } if (C.fork) HIST.keep(C.fork, G.lastRec()); resume = null;
      ch = await C.run();
      G.exploring = false; G.setMode(); if (ch && ch.end) return ch;
    }
    return true;
  };
  // another ending than the last one. fork: where the way parted; miss: what was passed by without a choice [question, seen, not seen]. The record goes back to the fork, so going on begins there
  S.badEnd = async function (id, fork, why, miss) {
    G.show(''); if (miss) HIST.fork(fork, miss[0], 1, miss.slice(1)); var a = await HIST.ended(id, why), r = G.forkRec(fork); if (r) G.putAuto(r); return { end: id, next: a === 'again' ? r : null };
  };
  // how many of these are still to find, for the objective line
  S.left = function (text, list) { var n = list.filter(function (x) { return !x; }).length; return n ? text + '（あと' + n + 'つ）' : null; };
  // walking about until something ends the chapter with G.endExplore(next)
  S.walkabout = async function (obj, time) { if (time) G.setTime(time); if (obj) G.objective(obj); G.newGoal(); G.busy = 0; return await G.explore(); };
  // keep what tonight leaves for the nights after
  S.keep = function (ep) { try { localStorage.setItem('chanman.carry.' + ep + '.v2', JSON.stringify({ clues: G.st.clues, clueText: G.st.clueText, papers: G.st.papers, heard: G.st.heard, people: G.st.people, flags: G.st.flags })); } catch (e) { } S.carry[ep] = JSON.parse(JSON.stringify(G.st)); };
  S.carry = {};
  // which way was taken at a fork, tonight or on a night before: 1, 2, or 0 when it is not known
  S.way = function (id) { for (var f = G.st.flags; f; f = f.old) if (f[id]) return f[id]; return 0; };
  S.kept = function (ep) { if (S.carry[ep]) return S.carry[ep]; try { return JSON.parse(localStorage.getItem('chanman.carry.' + ep + '.v2')) || null; } catch (e) { return null; } };
  S.from = function (st, ep, must) { // begin a night with the notebook of the last one. `must` is what every way through that night leaves behind
    var k = S.kept(ep) || {}; st.clues = (k.clues || []).slice(); st.papers = (k.papers || []).slice(); st.heard = (k.heard || []).slice(); st.people = k.people || {}; st.clueText = k.clueText || {}; st.flags = { old: k.flags || {} };
    (must.clues || []).forEach(function (c) { if (st.clues.indexOf(c) < 0) st.clues.push(c); }); (must.papers || []).forEach(function (c) { if (st.papers.indexOf(c) < 0) st.papers.push(c); });
    ['okami', 'soichi', 'furukawa', 'mina', 'suzu'].forEach(function (p) { st.people[p] = st.people[p] || []; }); return st;
  };
})();
