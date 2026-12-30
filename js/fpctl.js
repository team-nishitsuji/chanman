/* チャンマンの謎 — the first-person colour picture: showing shots, moving between colour and black-and-white, the drive, looking around, the chase. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cv = $('fp'), cx = cv.getContext('2d'), img = cx.createImageData(FPX.W, FPX.H);
  function fresh() { return { hue: 1, lids: 0, mosaic: 0, white: 0, dark: 0 }; }
  var FP = window.FPD = G.FP = { on: false, t: 0, shot: 'black', p: {}, o: fresh(), tick: null, calm: calm };
  var last = performance.now(), acc = 0, alive = 3;
  function loop(now) {
    requestAnimationFrame(loop);
    var dt = Math.min(0.1, (now - last) / 1000); last = now; if (!FP.on || (FP.tick && paused())) return;
    acc += dt; if (acc < 0.03) return; dt = acc; acc = 0; FP.t += dt;
    if (FP.tick) FP.tick(dt);
    if (FP.living) { alive -= dt; if (alive < 0) { FP.p.blink = FP.p.still ? 0 : 1; if (alive < -0.15) { FP.p.blink = 0; alive = 2.6 + Math.random() * 2.4; } } }
    draw();
  }
  function paused() { return HIST.isOpen() || !$('modal').classList.contains('hidden'); } // the menu is open: the road and the corridor wait
  function draw() { FP.p.t = FP.t; if (FP.living) FP.p.talk = !!G.typing && FP.voice; FPX.draw(FP.shot, FP.p, img.data, FP.o); cx.putImageData(img, 0, 0); }
  requestAnimationFrame(loop);
  FP.show = function (name, p) { FP.shot = name; FP.p = p || {}; FP.on = true; FP.living = name === 'talk' || name === 'okami'; cv.classList.remove('hidden'); draw(); };
  FP.hide = function () { FP.on = false; FP.tick = null; FP.living = false; cv.classList.add('hidden'); FP.o = fresh(); };
  // move one of the finishing values (hue, lids, mosaic, white, dark) over ms
  var to = FP.to = function (key, v, ms) {
    var a = FP.o[key] || 0, t0 = performance.now(); ms = ms * (G.pace == null ? 1 : G.pace);
    return new Promise(function (res) { var iv = setInterval(function () { var k = ms <= 0 ? 1 : Math.min(1, (performance.now() - t0) / ms); FP.o[key] = a + (v - a) * k * k * (3 - 2 * k); if (k >= 1) { clearInterval(iv); FP.o[key] = v; res(); } }, 25); });
  };
  // move a value of the shot itself
  FP.move = function (key, v, ms) { var a = FP.p[key] || 0, p = FP.p, t0 = performance.now(); ms = ms * (G.pace == null ? 1 : G.pace); return new Promise(function (res) { var iv = setInterval(function () { var k = ms <= 0 ? 1 : Math.min(1, (performance.now() - t0) / ms); p[key] = a + (v - a) * k; if (k >= 1) { clearInterval(iv); res(); } }, 30); }); };
  FP.blink = async function () { await to('lids', 1, 90); await to('lids', 0, 130); };
  // colour floods in from one point; and drains away again
  FP.open = async function (name, p, from) { G.setMode(); G.hush(); G.cuHide(); FP.t = 0; FP.o = fresh(); FP.o.hue = 0; FP.o.from = from || [96, 52]; FP.show(name, p); SND.play('bell'); await to('hue', 1, calm ? 250 : 1500); };
  FP.close = async function (from) { G.hush(); FP.o.from = from || [96, 52]; await to('hue', 0, calm ? 250 : 1300); await to('dark', 1, 300); W.fade = 1; FP.hide(); };
  // cut to another shot without draining the colour
  FP.cut = async function (name, p, ms) { await to('dark', 1, ms || 200); FP.show(name, p); await to('dark', 0, ms || 200); };
  // the speaker's face. The picture stays on the last person while he himself speaks or thinks
  FP.face = function (who, p) { var q = { who: who, bg: FP.bg || 'room' }; for (var k in (p || {})) q[k] = p[k]; if (who === 'okami') FP.show('okami', p || { smile: 1 }); else FP.show('talk', q); };
  FP.onSay = function (who, opt) {
    FP.voice = !!who && who !== 'm' && who !== 'hero';
    if (FP.faces && who && FP.faces[who] && !(opt && opt.stay)) { if (FP.p.who !== who || (opt && opt.face)) { var f = {}, k, b = FP.faces[who]; for (k in b) f[k] = b[k]; if (opt && opt.face) for (k in opt.face) f[k] = opt.face[k]; FP.face(who, f); FP.p.who = who; } }
    else if (opt && opt.face && FP.living) for (k in opt.face) FP.p[k] = opt.face[k];
  };

  // ------------------------------------------------------------------ hands on the wheel
  var steer = 0, held = {}, press = null;
  function setSteer(d, on) { held[d] = on; steer = (held.r ? 1 : 0) - (held.l ? 1 : 0); $('st-l').classList.toggle('on', !!held.l); $('st-r').classList.toggle('on', !!held.r); }
  [['st-l', 'l'], ['st-r', 'r']].forEach(function (b) {
    var e = $(b[0]); e.addEventListener('pointerdown', function (ev) { ev.preventDefault(); SND.init(); setSteer(b[1], true); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (n) { e.addEventListener(n, function () { setSteer(b[1], false); }); });
    e.addEventListener('contextmenu', function (ev) { ev.preventDefault(); });
  });
  function point(e) { var r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) / (r.width || 1) * FPX.W, y: (e.clientY - r.top) / (r.height || 1) * FPX.H }; }
  cv.addEventListener('pointerdown', function (e) {
    SND.init(); SND.ambient(true);
    if (G.driving) { setSteer(point(e).x < FPX.W / 2 ? 'l' : 'r', true); return; }
    if (FP.looking) { press = { x: e.clientX, y: e.clientY, far: false }; FP.looking(point(e), false); return; } // a finger that slides only moves the light; one that lifts where it landed is a tap
    G.advance();
  });
  cv.addEventListener('pointermove', function (e) { if (!FP.looking) return; if (press && Math.abs(e.clientX - press.x) + Math.abs(e.clientY - press.y) > 14) press.far = true; FP.looking(point(e), false); });
  cv.addEventListener('pointerup', function (e) { var q = press; press = null; if (FP.looking && q && !q.far) FP.looking(point(e), true); });
  cv.addEventListener('pointercancel', function () { press = null; });
  // the same with the arrow keys: a small frame moves over the picture, and Space or Enter picks what is under it
  var ARROW = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }, down = {};
  function open() { return FP.looking && !HIST.isOpen() && $('modal').classList.contains('hidden'); }
  document.addEventListener('keydown', function (e) {
    if (!open()) return; if (ARROW[e.key]) { e.preventDefault(); e.stopPropagation(); down[e.key] = true; aim(3); return; }
    if ((e.key === ' ' || e.key === 'Enter') && !(document.activeElement && document.activeElement.tagName === 'BUTTON' && !FP.cursor)) { e.preventDefault(); e.stopPropagation(); if (e.repeat) return; if (!FP.cursor) aim(0); else FP.looking({ x: FP.cursor.x, y: FP.cursor.y }, true); }
  }, true);
  document.addEventListener('keyup', function (e) { delete down[e.key]; });
  function aim(d) {
    var c = FP.cursor || (FP.cursor = { x: FP.p.torch ? FP.p.torch[0] : FPX.W / 2, y: FP.p.torch ? FP.p.torch[1] : FPX.H / 2 });
    Object.keys(down).forEach(function (k) { if (ARROW[k]) { c.x = Math.max(4, Math.min(FPX.W - 4, c.x + ARROW[k][0] * d)); c.y = Math.max(4, Math.min(FPX.H - 4, c.y + ARROW[k][1] * d)); } });
    var i = $('fpcur'); if (!i) { i = document.createElement('i'); i.id = 'fpcur'; $('stage').appendChild(i); }
    i.style.left = (c.x / FPX.W * 100) + '%'; i.style.top = (c.y / FPX.H * 100) + '%'; FP.looking(c, false);
  }
  setInterval(function () { if (open() && Object.keys(down).length) aim(2.4); }, 33);
  function letAll() { held = {}; setSteer('l', false); }
  window.addEventListener('pointerup', letAll); window.addEventListener('pointercancel', letAll); document.addEventListener('visibilitychange', letAll);
  document.addEventListener('keydown', function (e) { if (!G.driving) return; if (e.key === 'ArrowLeft' || e.key === 'a') { e.preventDefault(); setSteer('l', true); } if (e.key === 'ArrowRight' || e.key === 'd') { e.preventDefault(); setSteer('r', true); } });
  document.addEventListener('keyup', function (e) { if (e.key === 'ArrowLeft' || e.key === 'a') setSteer('l', false); if (e.key === 'ArrowRight' || e.key === 'd') setSteer('r', false); });

  function ease(a, b, t) { var k = Math.max(0, Math.min(1, (t - a) / (b - a))); return k * k * (3 - 2 * k); }
  function bend(t) { return 0.5 * (ease(6.6, 8, t) - ease(9.6, 11, t)) - 0.88 * (ease(13.4, 15, t) - ease(17, 18.6, t)); }
  var REC0 = 13, REC1 = 19, LAG = 10, HIT = 26.4; // the wheel's movement on the left bend comes back ten seconds later
  var LINES = [
    [0.2, 'ひどい雨だ。……前が、ほとんど見えない。'],
    [4.4, '道が、ゆるく【右】へ曲がっている。'],
    [11.2, 'こんどは、【左】の急カーブ。ハンドルを左へ。'],
    [18.6, '……ふう。まっすぐな道に出た。'],
    [20.6, 'いま、バックミラーの中の僕が、遅れてまばたきをしなかったか？'],
    [22.75, '……鈴の、音？'],
    [23.7, 'ハンドルが、ひとりでに――！']
  ];
  FP.drive = function () {
    var rec = [], s = { t: 0, wheel: 0, lat: 0, yaw: 0, dist: 0, said: -1, beat: -1, blinkAt: 20.3, fired: {} };
    FP.t = 0; FP.o = fresh(); FP.o.dark = 1; to('dark', 0, 900);
    G.place = '山道'; G.setTime('21:09'); FP.show('drive', { dist: 0, speed: 0.6, clock: '21:09', mirror: {}, sign: 14.9 * 8.6 });
    FP.s = s; G.driving = true; $('app').classList.add('driving', 'talking'); $('actbar').classList.add('hidden'); $('steer').classList.remove('hidden', 'dead');
    G.tip('◀ ▶ か、絵の左半分・右半分を<b>押しているあいだ</b>、ハンドルが回ります。');
    SND.level('car'); SND.engine(0.6);
    function once(k, at, f) { if (s.t >= at && !s.fired[k]) { s.fired[k] = 1; f(); } }
    return new Promise(function (res) {
      FP.tick = function (dt) {
        dt *= FP.fast || 1; s.t += dt; var t = s.t, p = FP.p, c = bend(t);
        LINES.forEach(function (l, i) { if (t >= l[0] && i > s.said) { s.said = i; G.show('（' + l[1] + '）'); } });
        var want, taken = t >= REC0 + LAG;
        if (!taken) {
          want = c * 0.52 + steer * 0.34; s.wheel += (Math.max(-0.95, Math.min(0.95, want)) - s.wheel) * Math.min(1, dt * 5);
          s.lat += (s.wheel - c * 0.6) * dt * 0.75 - s.lat * dt * 0.8; s.lat = Math.max(-0.5, Math.min(0.5, s.lat));
          if (t >= REC0 && t <= REC1) rec.push([t, s.wheel]);
        } else {
          // the same movement again, by itself. if he somehow never turned it, a plain left turn stands in
          var u = t - LAG, i = 0; while (i < rec.length - 1 && rec[i][0] < u) i++;
          var peak = Math.min.apply(null, rec.map(function (r) { return r[1]; })), v = rec.length ? rec[i][1] : 0;
          want = peak < -0.3 ? v : -0.6 * ease(REC0 + 0.6, REC0 + 2, u);
          s.wheel += (want - s.wheel) * Math.min(1, dt * 9); var pull = ease(REC0 + LAG + 0.7, HIT, t);
          s.yaw = -0.72 * pull; s.lat += (-1.35 * pull - s.lat) * Math.min(1, dt * 4); p.tree = Math.max(0, Math.min(1, (t - (HIT - 1.7)) / 1.7));
        }
        var sp = taken ? 0.62 - 0.25 * ease(HIT - 1.2, HIT, t) : 0.6 - Math.abs(c) * 0.12; s.dist += sp * 14.3 * dt; SND.engine(sp);
        p.dist = s.dist; p.speed = sp; p.curve = c; p.wheel = s.wheel; p.lat = s.lat; p.yaw = s.yaw; p.heading = (p.heading || 0) - c * dt * 0.9; var ck = t > 17 ? '21:10' : '21:09'; if (p.clock !== ck) { p.clock = ck; G.setTime(ck); }
        p.bump = calm ? 0 : (taken && t > HIT - 1.4 ? Math.round(Math.sin(t * 40) * 1.4) : Math.sin(t * 23) > 0.93 ? 1 : 0);
        p.lightning = calm ? 0 : Math.max(0, 0.5 - Math.abs(t - 3.3) * 3) + Math.max(0, 0.35 - Math.abs(t - 3.75) * 3);
        // his face in the mirror does what he did, a beat late
        var m = p.mirror; m.look = c < -0.25 || (taken && t > HIT - 0.5) ? -1 : c > 0.2 ? 1 : 0;
        m.blink = [s.blinkAt + 0.9, 5.4, 12.2].reduce(function (b, at) { return Math.max(b, Math.max(0, 1 - Math.abs(t - at) * (at > 20 ? 4.5 : 8))); }, 0);
        m.yellow = Math.max(0, Math.min(1, 1.6 - Math.abs(t - 22.95) * 3.4));
        once('blink', s.blinkAt, function () { FP.blink(); });
        once('thunder', 4.6, function () { SND.play('thump'); });
        once('bell', 22.6, function () { SND.play('chime'); });
        once('dead', REC0 + LAG + 0.5, function () { $('steer').classList.add('dead'); G.hideTip(); SND.play('creak'); });
        once('skid', HIT - 1.5, function () { SND.play('skid'); }); once('skid2', HIT - 0.8, function () { SND.play('skid'); });
        var bt = Math.floor(FP.t / FPX.wiperPeriod * 2); if (bt !== s.beat) { s.beat = bt; SND.play('wiper'); }
        if (t >= HIT) { FP.tick = null; G.driving = false; letAll(); res(); }
      };
    });
  };
  FP.crash = async function () {
    G.place = '……'; SND.engine(0); SND.play('crash'); if (!calm) G.shake();
    $('steer').classList.add('hidden'); $('app').classList.remove('driving'); G.hideTip(); G.show('');
    if (calm) { FP.shot = 'black'; } else { FP.o.white = 1; await G.wait(110); FP.shot = 'black'; await to('white', 0, 420); }
    SND.level('far'); SND.play('ring'); await G.wait(1500);
    for (var i = 0; i < 3; i++) { SND.play('heart'); await G.wait(1150); }
  };

  // ------------------------------------------------------------------ looking around in colour: tap things in the picture.
  // spec: {shot, p, spots:[{id,x,y,w,h,label,use}], need:[ids], enough:'text', done:'…', torch, intro}
  G.look = async function (spec) {
    var seen = {}, p = spec.p || {}, res = null;
    FP.show(spec.shot, p); var pad = document.createElement('div'); pad.id = 'glints'; $('stage').appendChild(pad);
    function left() { return spec.spots.filter(function (s) { return (!s.when || s.when()) && !seen[s.id]; }); }
    for (;;) {
      var pick = await new Promise(function (r) {
        var t0 = performance.now(), over = false;
        function fin(v) { if (over) return; over = true; FP.looking = null; clearInterval(iv); pad.innerHTML = ''; if ($('fpcur')) $('fpcur').remove(); FP.cursor = null; press = null; r(v); }
        FP.looking = function (q, tap) {
          if (spec.torch) FP.p.torch = [q.x, q.y]; if (!tap) return;
          var best = null, bd = 1e9; spec.spots.forEach(function (s) { if (s.when && !s.when()) return; if (q.x >= s.x - 5 && q.x <= s.x + s.w + 5 && q.y >= s.y - 5 && q.y <= s.y + s.h + 5) { var d = Math.abs(q.x - s.x - s.w / 2) + Math.abs(q.y - s.y - s.h / 2); if (d < bd) { bd = d; best = s; } } });
          if (best) fin(best); else { SND.play('tap'); t0 -= 1500; }
        };
        // what has not been looked at begins to glint after a while
        var iv = setInterval(function () { if (performance.now() - t0 < 7000 || pad.childNodes.length) return; left().forEach(function (s) { var i = document.createElement('i'); i.style.left = ((s.x + s.w / 2) / FPX.W * 100) + '%'; i.style.top = ((s.y + s.h / 2) / FPX.H * 100) + '%'; pad.appendChild(i); }); }, 400);
        FP.lookPick = function (id) { fin(spec.spots.filter(function (s) { return s.id === id; })[0]); }; FP.lookLeft = left;
        var need = (spec.need || []).filter(function (id) { return !seen[id]; });
        G.choose([{ text: need.length ? (spec.leave || 'もう、いいだろうか') : (spec.enough || 'ここは、もういい'), cls: 'sub' }], spec.q || '絵の中の、気になるところを【タップ】。').then(function () { fin(0); });
      });
      if (pick === 0) { var nd = (spec.need || []).filter(function (id) { return !seen[id]; }); if (!nd.length) break; await G.m(spec.notyet || '（まだ、見ていないところがある）'); continue; }
      if (spec.torch) FP.p.torch = [pick.x + pick.w / 2, pick.y + pick.h / 2];
      SND.play('pick'); await pick.use(!!seen[pick.id], FP.p); seen[pick.id] = 1; res = seen;
    }
    FP.lookPick = null; FP.cursor = null; if ($('fpcur')) $('fpcur').remove(); pad.remove(); return res;
  };

  // ------------------------------------------------------------------ running: the corridor in first person.
  // nodes: [{text, p:{shot values}, options:[{text, ok, bad:'…'}], sec}], each reached by running. A miss goes back to the last node, never further
  G.chase = async function (spec) {
    var i = 0, miss = 0, bar = document.createElement('div'); bar.id = 'chasebar'; bar.innerHTML = '<i></i>'; $('stage').appendChild(bar);
    var spd = 1, near = 0;
    FP.o = fresh(); FP.show('run', { d: 0 }); SND.tension(true);
    var beat = 0; FP.tick = function (dt) { if (!FP.p.stop) { FP.p.d = (FP.p.d || 0) + dt * 2.6 * spd; if (!calm) { FP.p.sway = Math.sin(FP.t * 5.2) * 0.35; FP.p.bob = Math.abs(Math.sin(FP.t * 5.2)) * 2 - 1; } beat += dt * spd; if (beat > 0.3) { beat = 0; SND.play('step'); if (spec.echo !== false) setTimeout(function () { SND.play('echo'); }, 170); } } void near; };
    function keep(p) { var d = FP.p.d || 0; FP.show('run', p || {}); FP.p.d = d; }
    while (i < spec.nodes.length) {
      var N = spec.nodes[i];
      keep({}); G.show('……'); await G.wait(N.run || 1300);
      if (N.hold) { // a cupboard: do not touch the screen until it has gone by
        FP.tick = null; FP.show('closet', { shade: 0 }); await G.m(N.text);
        for (;;) {
          G.show('【動くな。】画面にも、さわらないで。'); var hb = -1;
          var ok = await G.still(N.ms || 6000, function (k) { var b = Math.floor(k * 9); if (b !== hb) { hb = b; SND.play(k > 0.2 && k < 0.8 ? 'floor' : 'heart'); } FP.p.shade = k < 0.25 ? k * 4 : k < 0.7 ? 1 : Math.max(0, (1 - k) / 0.3); FP.p.eye = N.eye && k > 0.4 && k < 0.6; });
          if (ok) break; FP.p.shade = 0.96; FP.p.eye = 0; SND.play('creak'); await G.m('（音を立ててしまった。……息を止めて、もう一度）');
        }
        await G.m(N.after); var tk = 0; FP.tick = function (dt) { FP.p.d = (FP.p.d || 0) + dt * 2.6 * spd; if (!calm) FP.p.sway = Math.sin(FP.t * 5.2) * 0.35; tk += dt; if (tk > 0.3) { tk = 0; SND.play('step'); } }; FP.show('run', {}); i++; continue;
      }
      keep(N.p || {}); spd = 0.35; if (N.sfx) SND.play(N.sfx);
      var hint = miss >= 2 && N.hint ? '\n' + N.hint : '', limit = (N.sec || 14) * 1000 * (1 + miss * 0.4) * (G.pace == null ? 1 : Math.max(0.2, G.pace)), done = false, t0 = performance.now(), iv;
      var c = await Promise.race([G.choose(N.options.map(function (o) { return o.text; }), N.text + hint), new Promise(function (r) { iv = setInterval(function () { if (done) return; var k = (performance.now() - t0) / limit; if (document.hidden || paused()) { t0 += 100; return; } bar.firstChild.style.width = Math.max(0, 100 - k * 100) + '%'; if (k >= 1) r(-1); }, 100); })]);
      done = true; clearInterval(iv); bar.firstChild.style.width = '0'; spd = 1;
      if (c >= 0 && N.options[c].ok) { if (N.options[c].after) { G.show(N.options[c].after); HIST.inner(N.options[c].after); await G.wait(Math.max(1300, Math.min(4200, 600 + N.options[c].after.length * 105))); } miss = 0; i++; continue; }
      miss++; G.show(''); keep({ chaser: 0.9, face: 0, kid: spec.kid, stop: 1 }); SND.play('sting'); G.shake(); await G.wait(500); await to('dark', 1, 250);
      await G.m(c < 0 ? (spec.slow || '（迷っているうちに、足音が、すぐうしろに来た）') : N.options[c].bad); await G.m(spec.caught || '（つめたい手が、肩にふれた。……ふりほどいて、また走る）'); FP.o.dark = 0;
    }
    FP.tick = null; bar.remove(); SND.tension(false);
  };
})();
