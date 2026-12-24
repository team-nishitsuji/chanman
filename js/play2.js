/* チャンマンの謎 — the things to do that came with the long version: writing down what is heard, a walk by candle, a telephone that answers late, a road that comes back, a copying game. */
(function () {
  'use strict';
  var S = G.S, FP = G.FP, m = G.m, n = G.n, say = G.say;

  // ------------------------------------------------------------------ writing down what is heard. The sound is certain, the letters are not.
  // items: [{sound:'…【おと】…', opts:[…], ok: i, no:{i: why not}, again:'what comes just before or after, when he winds it back', yes: line, then: fn}]
  G.transcribe = async function (spec) {
    var who = spec.label || 'テープの声', notes = [];
    for (var i = 0; i < spec.items.length; i++) {
      var it = spec.items[i], back = false, tried = {};
      FP.p.on = 1; SND.play('hiss'); await n(it.sound, { label: who });
      for (;;) {
        FP.p.on = 0;
        var list = it.opts.map(function (t, k) { return { text: t, hidden: !!tried[k] }; }).concat([{ text: back ? 'もう一度、聞く' : '少し巻きもどして、前後を聞く', cls: 'sub' }]);
        var c = await G.choose(list, '聞こえた音：「' + it.sound.replace(/^……|……$/g, '') + '」\n【どう書く？】');
        if (c === it.opts.length) { back = true; FP.p.on = 1; FP.p.fast = 1; SND.play('hiss'); await G.wait(700); FP.p.fast = 0; await n(it.again, { label: who }); continue; }
        if (c === it.ok) { SND.play('right'); notes.push(it.write || it.opts[c]); if (it.yes) await (typeof it.yes === 'function' ? it.yes() : m(it.yes)); break; }
        tried[c] = 1; SND.play('tick'); await m(it.no && it.no[c] || '（書いた字で、読みなおしてみる。……前後の話と、つながらない）');
      }
      if (it.then) await it.then();
    }
    return notes;
  };

  // ------------------------------------------------------------------ the corridor by candlelight. While the flame stands straight he may walk; when it bends, something is moving, and he must not
  // rounds: [{bend: 0|1, text, kid: 0..1}]
  G.candleWalk = async function (rounds) {
    var walk = 0; FP.show('candle', { d: 0 }); FP.tick = function (dt) { if (walk) { FP.p.d += dt * 1.3; if (!FP.calm) FP.p.bob = Math.sin(FP.t * 4) * 1; walk -= dt; if (Math.floor(FP.t * 2.2) !== FP._cs) { FP._cs = Math.floor(FP.t * 2.2); SND.play('step'); } if (walk < 0) walk = 0; } };
    for (var i = 0; i < rounds.length; i++) {
      var r = rounds[i]; FP.p.bend = r.bend ? 1 : 0; FP.p.light = r.bend ? 0.62 : 1; FP.p.dim = r.bend ? 0.2 : 0.34; if (r.sfx) SND.play(r.sfx); FP.p.chaser = r.kid || 0; FP.p.kid = r.kid ? 1 : 0; FP.p.face = r.face ? 1 : 0;
      for (;;) {
        var c = await G.choose(['進む ▲', '止まって、じっとする'], r.text);
        if (!!c === !!r.bend) break;
        if (r.bend) { SND.play('sting'); FP.p.light = 0.15; FP.p.dim = 0.06; await m('（一歩、出した。……その足音に、もうひとつ、足音が重なった）'); await m('（火が消えかけて、また、ついた。……火がゆれているあいだは、動いちゃだめだ）'); FP.p.light = 0.62; FP.p.dim = 0.2; }
        else await m('（火は、まっすぐ立っている。……いまのうちに、進もう）');
      }
      if (r.bend) { await S.dots(1600); if (r.after) await m(r.after); FP.p.bend = 0; FP.p.light = 1; FP.p.dim = 0.34; FP.p.chaser = 0; } else { walk = 1.7; G.show('……'); await G.wait(1700); if (r.after) await m(r.after); }
    }
    FP.tick = null;
  };

  // ------------------------------------------------------------------ the telephone: every answer belongs to the question before
  // spec: {label, first: the answer to his "hello", qs:[{id, q, a, react}], last: what he says to bring out the last answer}
  G.latePhone = async function (spec) {
    var left = spec.qs.slice(), hold = spec.first, asked = [], heard = [];
    while (left.length) {
      var c = await G.choose(left.map(function (q) { return q.q; }), asked.length ? '次は、何を聞こう' : '何を聞こう'); var q = left.splice(c, 1)[0]; asked.push(q);
      await say('hero', q.q.replace(/^「|」$/g, '')); await S.dots(1100); await say(null, hold, { label: spec.label }); heard.push(hold); hold = q.a; if (spec.after[asked.length]) await spec.after[asked.length](asked);
    }
    await say('hero', spec.last); await S.dots(1100); await say(null, hold, { label: spec.label }); return asked;
  };

  // ------------------------------------------------------------------ the same bend in the road, again and again. If anything has changed it is the wrong one: turn back
  // rounds: [{p: picture, odd: 0|1, what: line said when it was odd and he turned back, sfx}]
  G.sameRoad = async function (spec) {
    var walk = 0, miss = 0; function show(p) { var q = { d: 0 }; for (var k in p) q[k] = p[k]; FP.show('path', q); }
    FP.tick = function (dt) { if (!walk) return; FP.p.d += dt * 2; if (!FP.calm) FP.p.bob = Math.abs(Math.sin(FP.t * 5)) * 2; if (Math.floor(FP.t * 3) !== FP._cs) { FP._cs = Math.floor(FP.t * 3); SND.play('step'); } };
    async function pass() { walk = 1; G.show('……'); await G.wait(1300); walk = 0; await FP.to('dark', 1, 380); }
    for (var i = 0; i < spec.rounds.length; i++) {
      var r = spec.rounds[i]; show(r.p); await FP.to('dark', 0, 420); if (r.sfx) SND.play(r.sfx); if (r.text) await m(r.text);
      var c = await G.choose(['このまま、進む ▲', '引き返す ▼'], '（同じ道か。……それとも、どこかが、ちがうか）' + (miss >= 2 && r.hint ? '\n' + r.hint : ''));
      if (!!c === !!r.odd) { if (r.odd) { SND.play('mirror'); await m(r.what); if (r.then) { show({}); await m(r.then); } } await pass(); continue; }
      miss++; SND.play('sting'); G.shake(); await m(r.odd ? '（進んだ先で、足もとが、つめたいガラスになった。……' + r.miss + '）' : '（引き返した。……でも、何も変わっていなかったはずだ。もう一度、よく見よう）'); await FP.to('dark', 1, 300); i--;
    }
    FP.tick = null;
  };

  // ------------------------------------------------------------------ copying: she shows, he follows, like a mirror
  // rounds: ['LR', 'RDL', …]  L/R: a hand on the left/right of the picture, D: down on the heels
  G.copyGame = async function (spec) {
    var NAME = { L: '◀ こっちの手', R: 'こっちの手 ▶', D: 'しゃがむ ▼' };
    function pose(k) { FP.p.l = k === 'L' ? 1 : 0; FP.p.r = k === 'R' ? 1 : 0; FP.p.duck = k === 'D' ? 1 : 0; }
    for (var i = 0; i < spec.rounds.length; i++) {
      var seq = spec.rounds[i].seq; if (spec.rounds[i].say) await spec.rounds[i].say();
      for (;;) {
        FP.show('mimic', { who: spec.who, mouth: 'smile', eyes: 'open' }); G.show('（よく見て、おぼえる）'); await G.wait(900);
        for (var j = 0; j < seq.length; j++) { SND.play('tick'); pose(seq[j]); await G.wait(780); pose(''); await G.wait(320); }
        var ok = true; for (j = 0; j < seq.length; j++) { G._copy = seq[j]; var ks = ['L', 'D', 'R'], c = await G.choose(ks.map(function (k) { return NAME[k]; }), '鏡みたいに、同じほうを。（' + (j + 1) + '／' + seq.length + '）'); pose(ks[c]); SND.play('floor'); await G.wait(420); pose(''); if (ks[c] !== seq[j]) { ok = false; break; } }
        if (ok) { SND.play('pick'); break; } FP.p.eyes = 'smile'; await say(spec.who, spec.slip || 'ぶー。もういっかい！');
      }
      if (spec.rounds[i].done) await spec.rounds[i].done();
    }
  };
})();
