/* チャンマンの謎 — first-person colour shots for the long version: the recorder, the well, the blackout, the telephone, the storehouse, the road that comes back, the old mirror, the kitchen at home. */
(function (root) {
  'use strict';
  var X = root.FPX, b = X.b, S = X.SHOT, W = X.W, H = X.H, K = X.K, BG = K.BG, CAST = X.CAST, px = b.px, add = b.add, rect = b.rect, line = b.line, oval = b.oval, poly = b.poly, glow = b.glow, mix = b.mix, clamp = b.clamp, rnd = b.rnd, SKIN = b.SKIN, YEL = K.YEL, vignette = K.vignette;

  // ------------------------------------------------------------------ the professor's tape recorder on the desk. p: {on, fast}
  S.recorder = function (p) {
    var t = p.t || 0, x, y, i;
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) { var g = rnd(x >> 3, y >> 1) * 0.12; px(x, y, mix([126, 84, 50], [44, 28, 24], clamp(Math.hypot((x - 84) / 130, (y - 40) / 90) + g, 0, 1))); }
    for (i = 0; i < 5; i++) line(0, 14 + i * 24, W, 10 + i * 24, [84, 54, 36], 1, 0.6);
    poly([[118, 6], [184, 0], [190, 44], [126, 52]], [226, 218, 194]); for (i = 0; i < 7; i++) line(126, 14 + i * 5, 180, 9 + i * 5, [130, 122, 108], 1, 0.7); line(150, 50, 186, 60, [60, 46, 40], 2); line(150, 49, 186, 59, [214, 170, 80], 1); // his notes and a pencil
    poly([[26, 30], [146, 30], [156, 100], [16, 100]], [52, 54, 60]); poly([[26, 30], [146, 30], [148, 36], [24, 36]], [104, 108, 114]); rect(24, 40, 124, 1, [34, 36, 42]);
    [[56, 0], [114, 1]].forEach(function (q) {
      var r = q[1] ? 15 : 19; oval(q[0], 60, 22, 19, [30, 30, 36]); oval(q[0], 60, r, r * 0.86, [92, 62, 42]); oval(q[0], 60, 8, 7, [214, 212, 200]); oval(q[0], 60, 3, 2.6, [40, 40, 46]);
      var a0 = (p.on ? t * (p.fast ? 9 : 2.2) : 0.4) * (q[1] ? 1.2 : 1); for (var k = 0; k < 3; k++) { var a = a0 + k * 2.094; line(q[0] + Math.cos(a) * 4, 60 + Math.sin(a) * 3.4, q[0] + Math.cos(a) * 7, 60 + Math.sin(a) * 6, [60, 62, 68], 2); }
    });
    line(42, 74, 74, 82, [70, 46, 32], 1); line(74, 82, 98, 82, [70, 46, 32], 1); line(98, 82, 126, 74, [70, 46, 32], 1);
    for (i = 0; i < 5; i++) { rect(32 + i * 13, 88, 10, 7, i === 1 && p.on ? [150, 152, 150] : [206, 206, 196]); rect(32 + i * 13, 88, 10, 1, [240, 240, 230]); } rect(104, 86, 34, 9, [22, 24, 28]);
    var lv = p.on ? 0.35 + 0.3 * Math.abs(Math.sin(t * 5.1) * Math.sin(t * 2.3)) : 0; line(121, 95, 108 + lv * 28, 87, [240, 200, 90], 1); if (p.on) { oval(142, 90, 2, 2, [240, 60, 44]); glow(142, 90, 14, [255, 70, 50], 0.4); }
    glow(70, 20, 110, [255, 190, 100], 0.26); vignette(90, 54, 118, 84, 0.45);
  };

  // ------------------------------------------------------------------ looking down the well. p: {me: 0..1 his face down there, kid, ripple, late}
  S.well = function (p) {
    var t = p.t || 0, x, y, i; b.clear([10, 12, 16]);
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) { var d = Math.hypot((x - 96) / 92, (y - 58) / 60), a = Math.atan2(y - 58, x - 96); if (d > 1.02) { px(x, y, mix([84, 84, 80], [34, 36, 40], rnd(Math.floor(a * 9), Math.floor(d * 6)))); continue; } if (d > 0.42) { var ring = Math.floor((1 - d) * 11), st = Math.floor((a + ring * 0.37) * 4); var L = clamp((d - 0.36) / 0.7, 0, 1); var c = mix([10, 12, 16], [92, 94, 88], L * (0.55 + rnd(st, ring) * 0.45)); if (((1 - d) * 11) % 1 < 0.14 || (((a + ring * 0.37) * 4) % 1 + 1) % 1 < 0.07) c = [8, 9, 12]; if (rnd(st * 3, ring + 9) > 0.8) c = mix(c, [58, 84, 54], 0.5); px(x, y, c); } else { var w = Math.sin(d * 60 - t * 5) * (p.ripple || 0); px(x, y, mix([30, 42, 58], [12, 16, 26], clamp(d / 0.42 + w * 0.3, 0, 1))); } }
    if (p.me) { var mx = 96 + (p.shift || 0), my = 58; oval(mx, my, 13, 14, mix([24, 34, 48], [30, 28, 34], p.me)); oval(mx, my + 1, 9.4, 10.6, mix([24, 34, 48], [132, 116, 104], p.me)); oval(mx - 3.6, my, 1.3, 1.6, [18, 16, 22]); oval(mx + 3.6, my, 1.3, 1.6, [18, 16, 22]); line(mx - 2, my + 6, mx + 2, my + 6, [70, 50, 50], 1); }
    if (p.kid) { var kx = 124, ky = 66; oval(kx, ky, 9, 9.6, null, function (nx) { return mix([24, 34, 48], nx < 0.1 ? YEL[2] : YEL[1], p.kid); }); oval(kx, ky + 1, 6, 6.6, mix([24, 34, 48], [120, 104, 92], p.kid)); px(kx - 2, ky, [16, 14, 20]); px(kx + 2, ky, [16, 14, 20]); }
    if (p.rope !== 0) { line(96, 0, 96, 40, [150, 122, 84], 2); }
    if (p.bucket) { oval(96, 62, 46, 38, [58, 40, 30]); oval(96, 62, 43, 35, [132, 94, 60]); oval(96, 63, 38, 30, [84, 58, 42]); oval(96, 64, 36, 28, null, function (nx, ny, x2, y2) { return mix([52, 78, 92], [24, 38, 52], clamp(Math.hypot(nx, ny) + Math.sin(Math.hypot(nx, ny) * 16 - t * 3) * 0.06, 0, 1)); }); oval(103, 70, 6.4, 5, [96, 66, 22]); oval(103, 69, 6, 4.6, YEL[2]); oval(103, 69, 4, 2.8, YEL[3]); [[-1.4, -0.8], [1.4, -0.8], [-1.4, 1], [1.4, 1]].forEach(function (q) { px(103 + q[0], 69 + q[1], [96, 62, 20]); }); line(50, 30, 96, 6, [70, 66, 62], 2); line(142, 30, 96, 6, [70, 66, 62], 2); line(96, 0, 96, 8, [150, 122, 84], 2); }
    for (i = 0; i < 26; i++) { var q = (t * 0.9 + rnd(i, 3)) % 1; if (q < 0.5) px(60 + rnd(i, 1) * 72, 34 + rnd(i, 2) * 48, [110, 130, 146], 0.5); } vignette(96, 58, 100, 74, 0.35);
  };

  // ------------------------------------------------------------------ a candle in my hand. p: {d, stop, at: shot behind ('run' by default), light}
  function candle(t, k, bend) { var f = Math.sin(t * 11) * 0.7 + Math.sin(t * 7.3) * 0.6, i; poly([[128, 112], [134, 92], [152, 90], [162, 112]], null, 1, function (x) { return x < 144 ? SKIN[2] : SKIN[1]; }); rect(138, 74, 7, 22, [236, 228, 200]); rect(143, 74, 2, 22, [190, 176, 144]); oval(141, 74, 4, 1.4, [250, 244, 214]); rect(141, 71, 1, 3, [60, 44, 36]);
    for (i = 0; i < (bend ? 7 : 9); i++) { var q = i / 8, w = Math.sin(Math.min(1, q * 1.25 + 0.18) * 3.1) * 3.4 + 0.5, fx = 141.5 + (bend ? -q * q * 6 - q * 13 : f * q), fy = 71 - (bend ? q * 6 : q * 14); oval(fx, fy, w, bend ? w * 0.8 : 2, [245, 160, 52]); } for (i = 0; i < 5; i++) { q = i / 8; oval(141.5 + (bend ? -q * q * 6 - q * 13 : f * q), 70 - (bend ? q * 6 : q * 14), 1.5, 1.5, [255, 246, 200]); }
    glow(141, 66, 70 * (k || 1), [255, 176, 80], 0.6); for (i = 0; i < 4; i++) rect(132 + i * 0.4, 94 + i * 4, 10, 3, SKIN[3]); }
  S.candle = function (p) { S.run({ t: p.t, d: p.d || 0, sway: p.sway, bob: p.bob, dim: p.dim == null ? 0.34 : p.dim, doorL: p.doorL, doorR: p.doorR, ahead: p.ahead, chaser: p.chaser, kid: p.kid, face: p.face, stand: 1, off: 1 }); if (!p.out) candle(p.t || 0, p.light, p.bend); };
  // everybody in the entrance hall in the dark, called one by one. p: {at: [ids], lit: id | 'glass', none}
  S.heads = function (p) {
    var t = p.t || 0, x, y; b.clear([9, 8, 13]); for (y = 0; y < H; y++) for (x = 0; x < W; x++) px(x, y, mix([30, 22, 26], [8, 7, 12], clamp(Math.hypot((x - 96) / 100, (y - 60) / 60), 0, 1))); K.shoji(138, 10, 3, 4, 16, 15, 0.12);
    rect(12, 12, 34, 62, [52, 36, 30]); rect(15, 15, 28, 56, [16, 22, 34]); line(29, 15, 29, 71, [52, 36, 30], 1); for (y = 0; y < 14; y++) { var k = (t * 1.6 + rnd(y, 3)) % 1; line(16 + rnd(y, 1) * 26, 15 + k * 50, 16 + rnd(y, 1) * 26, 19 + k * 50, [60, 78, 100], 1, 0.7); } // the front door's dark glass
    var X0 = { okami: 62, soichi: 92, furukawa: 122, mina: 152 }; (p.at || ['okami', 'soichi', 'furukawa', 'mina']).forEach(function (id) { K.small(X0[id], 96, id, { down: p.down && p.down[id] }); });
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) { var lx = p.lit && X0[p.lit] ? X0[p.lit] : -999, l = 0.42; if (lx > 0) l = Math.max(l, clamp(1.25 - Math.hypot(x - lx, y - 76) / 30, 0, 1)); if (p.all) l = Math.max(l, 0.75); b.mul(x, y, l); }
    if (p.lit === 'glass') { glow(29, 50, 26, [90, 120, 150], 0.5); if (p.kid) { oval(30, 58, 6, 6.6, mix([16, 22, 34], YEL[2], p.kid)); oval(30, 59, 4, 4.4, mix([16, 22, 34], [96, 80, 70], p.kid)); } }
    if (p.lit && X0[p.lit]) glow(X0[p.lit], 80, 34, [255, 170, 80], 0.34); vignette(96, 60, 110, 74, 0.4);
  };

  // ------------------------------------------------------------------ the black telephone. p: {up: the receiver lifted, ring}
  S.phone = function (p) {
    BG.dark(p.t); var t = p.t || 0, j = p.ring ? Math.round(Math.sin(t * 60)) : 0, i; rect(0, 84, W, 28, [92, 62, 40]); rect(0, 84, W, 2, [150, 104, 62]);
    poly([[62, 92], [72, 60], [120, 60], [130, 92]], [22, 23, 28]); poly([[72, 60], [120, 60], [122, 65], [70, 65]], [64, 66, 74]); oval(96, 77, 15, 12, [48, 50, 56]); oval(96, 77, 13, 10.4, [214, 210, 196]); for (i = 0; i < 10; i++) { var a = i / 10 * 5.6 + 0.6; oval(96 + Math.cos(a) * 9.4, 77 + Math.sin(a) * 7.4, 1.8, 1.6, [22, 23, 28]); } oval(96, 77, 4, 3.4, [90, 60, 40]);
    if (p.up) { line(70, 92, 40, 108, [18, 18, 22], 2); poly([[8, 30], [24, 22], [30, 60], [14, 74]], [22, 23, 28]); oval(18, 26, 13, 10, [30, 31, 37]); oval(20, 72, 13, 10, [30, 31, 37]); for (i = 0; i < 9; i++) px(14 + (i % 3) * 5, 22 + Math.floor(i / 3) * 4, [96, 98, 104]); poly([[0, 44], [22, 36], [30, 46], [28, 58], [0, 72]], null, 1, function (x) { return x < 12 ? SKIN[2] : SKIN[3]; }); }
    else { poly([[58 + j, 56], [134 + j, 56], [140 + j, 48], [132 + j, 42], [60 + j, 42], [52 + j, 48]], [22, 23, 28]); oval(60 + j, 52, 10, 8, [30, 31, 37]); oval(132 + j, 52, 10, 8, [30, 31, 37]); line(64 + j, 44, 128 + j, 44, [84, 86, 94], 1); if (p.ring) [30, 40].forEach(function (r, q) { for (i = 0; i < 40; i++) { var a2 = -2.6 + i / 40 * 2.1; if (i % 3) px(96 + Math.cos(a2) * r * 1.5, 48 + Math.sin(a2) * r, [230, 210, 150], 0.8 - q * 0.3); } }); }
    glow(96, 40, 90, [255, 180, 90], 0.2); vignette(96, 56, 104, 78, 0.35);
  };

  // ------------------------------------------------------------------ the shelf of things nobody remembers. p.gone: {id: 1}
  S.shelf = function (p) {
    var t = p.t || 0, g = p.gone || {}, x, y, i; for (y = 0; y < H; y++) for (x = 0; x < W; x++) px(x, y, mix([70, 52, 40], [16, 13, 18], clamp(Math.hypot((x - (p.torch ? p.torch[0] : 96)) / 90, (y - (p.torch ? p.torch[1] : 50)) / 70), 0, 1)));
    [38, 74, 108].forEach(function (sy) { rect(4, sy, 184, 4, [112, 76, 48]); rect(4, sy, 184, 1, [168, 122, 76]); rect(4, sy + 4, 184, 2, [30, 22, 22]); }); rect(4, 0, 5, H, [84, 56, 38]); rect(183, 0, 5, H, [84, 56, 38]); rect(94, 0, 4, H, [84, 56, 38]);
    if (!g.glasses) { oval(28, 32, 7, 5, [70, 66, 66]); oval(28, 32, 5.4, 3.8, [170, 190, 196]); oval(46, 32, 7, 5, [70, 66, 66]); oval(46, 32, 5.4, 3.8, [170, 190, 196]); line(34, 31, 40, 31, [70, 66, 66], 2); }
    if (!g.tapebox) { rect(108, 18, 40, 20, [150, 112, 70]); rect(108, 18, 40, 4, [186, 146, 96]); rect(116, 26, 24, 7, [236, 228, 204]); for (i = 0; i < 4; i++) rect(118 + i * 5, 29, 3, 1, [70, 60, 56]); }
    oval(166, 32, 8, 5, [120, 74, 46]); rect(158, 22, 16, 10, [152, 98, 60]); line(158, 22, 174, 22, [196, 140, 90], 1); // somebody's wooden bowl
    poly([[20, 74], [22, 56], [30, 52], [38, 56], [40, 74]], [128, 46, 44]); line(30, 52, 30, 48, [214, 170, 80], 1); oval(30, 62, 4, 4, [232, 220, 190]); // a cloth doll
    oval(30, 60, 5, 5, [226, 196, 160]); rect(25, 55, 10, 3, [40, 30, 32]);
    if (!g.crayon) { rect(58, 64, 26, 10, [196, 60, 48]); rect(58, 64, 26, 3, [226, 96, 74]); ['e8c040', '4a62a4', '4d6e42', 'cc3a2c'].forEach(function (c, k) { rect(61 + k * 6, 59, 4, 6, c); }); if (p.nocr !== 0) rect(61, 59, 4, 6, [60, 24, 24]); }
    poly([[110, 74], [114, 50], [134, 50], [138, 74]], [96, 100, 104]); rect(120, 46, 8, 5, [70, 74, 78]); line(116, 58, 132, 58, [140, 144, 146], 1); // an iron kettle
    poly([[152, 74], [154, 60], [172, 60], [176, 74]], [186, 156, 104]); for (i = 0; i < 5; i++) line(154 + i * 5, 60, 153 + i * 5, 74, [130, 102, 64], 1); // straw sandals, child size
    rect(20, 92, 50, 16, [66, 46, 38]); rect(20, 92, 50, 3, [104, 74, 54]); rect(40, 98, 10, 5, [214, 170, 80]); if (!g.book) { poly([[112, 107], [116, 88], [156, 88], [160, 107]], [70, 84, 110]); poly([[118, 90], [154, 90], [156, 96], [117, 96]], [226, 216, 190]); }
    if (p.torch) { for (y = 0; y < H; y++) for (x = 0; x < W; x++) { var d = Math.hypot(x - p.torch[0], (y - p.torch[1]) * 1.1); b.mul(x, y, clamp(1.6 - d / 50, 0.42, 1.35)); if (d < 44) add(x, y, [90, 74, 44], 0.4 * (1 - d / 46)); } } else vignette(96, 56, 104, 76, 0.4);
  };

  // ------------------------------------------------------------------ the pass at night, on foot, in the rain. The same bend every time -- or not quite.
  // p: {d, jizo: how many stand on the six stones (5), hood: the sixth wears yellow, lamp: -1 left | 1 right, rev: the board is the wrong way round, boots, two: another set of footprints, tree}
  S.path = function (p) {
    var t = p.t || 0, x, y, i, bob = p.bob || 0, hy = 46 + bob; for (y = 0; y < hy + 2; y++) for (x = 0; x < W; x++) px(x, y, mix([10, 14, 24], [30, 42, 58], y / hy)); for (x = 0; x < W; x++) { var saw = ((x % 13) + 13) % 13, top = 16 + rnd(Math.floor(x / 13), 3) * 16 - Math.abs(saw - 6.5) * 2.2; for (y = Math.round(hy - top); y < hy + 3; y++) px(x, y, [11, 20, 23]); }
    for (y = Math.round(hy); y < H; y++) { var s = (y - hy) / (H - hy), cx = 96 + 34 * Math.pow(1 - s, 2), half = 8 + 66 * s; for (x = 0; x < W; x++) { var e = Math.abs(x - cx) / half, g = rnd(x >> 1, (y + Math.floor((p.d || 0) * 6)) >> 1); px(x, y, e < 1 ? mix([40, 36, 38], [74, 66, 60], g * 0.7 + s * 0.3) : mix([16, 26, 24], [38, 54, 40], g * (0.5 + s * 0.4))); if (e < 0.5 && g > 0.93) px(x, y, [96, 116, 134]); } }
    var L = p.lamp || -1, lx = L < 0 ? 26 : 168, ly = 58 + bob; // the stone lantern and the board that hangs on it
    rect(lx - 3, ly + 6, 7, 24, [70, 72, 74]); rect(lx - 9, ly + 28, 19, 4, [84, 86, 88]); rect(lx - 8, ly - 8, 17, 14, [92, 94, 94]); rect(lx - 5, ly - 5, 11, 9, [250, 196, 92]); poly([[lx - 14, ly - 8], [lx, ly - 18], [lx + 14, ly - 8]], [104, 106, 106]); glow(lx, ly, 48, [255, 170, 70], 0.75);
    var bx = lx + (L < 0 ? 18 : -34); rect(bx, ly + 2, 17, 22, [58, 38, 30]); rect(bx + 1, ly + 3, 15, 20, [196, 154, 98]); var Gk = ['..#..', '#####', '..#..', '.###.', '#.#.#', '..#..', '..##.']; Gk = ['.#....', '.#..#.', '####.#', '.#.#.#', '.#.#..', '#..#..', '#.##..']; Gk.forEach(function (r, j) { for (var k = 0; k < 6; k++) if (r[p.rev ? 5 - k : k] === '#') rect(bx + 2 + k * 2, ly + 5 + j * 2, 2, 2, [40, 24, 22]); });
    var n = p.jizo == null ? 5 : p.jizo, jx = L < 0 ? 112 : 16; for (i = 0; i < 6; i++) { var q = jx + i * 13, qy = 74 + bob - i * (L < 0 ? -1 : 1) * 0.8 + (L < 0 ? 0 : 5); rect(q - 5, qy, 10, 5, [78, 80, 78]); rect(q - 5, qy, 10, 1, [112, 114, 110]); if (i < n) { var six = i === 5; poly([[q - 3, qy - 9], [q + 3, qy - 9], [q + 4, qy], [q - 4, qy]], six && p.hood ? YEL[2] : [122, 122, 116]); oval(q, qy - 11, six && p.hood ? 4.4 : 3.4, six && p.hood ? 4.6 : 3.6, six && p.hood ? YEL[3] : [140, 140, 132]); if (six && p.hood) oval(q, qy - 10.6, 2.8, 3, [140, 140, 132]); if (!(six && p.hood)) { if (p.turned) rect(q - 1, qy - 8, 3, 1, [168, 52, 46]); else rect(q - 3, qy - 8, 6, 3, [168, 52, 46]); } px(q - 1, qy - 11, [40, 40, 42]); px(q + 1, qy - 11, [40, 40, 42]); if (p.turned) { px(q - 1, qy - 11, [140, 140, 132]); px(q + 1, qy - 11, [140, 140, 132]); } } }
    if (p.boots) { rect(88, 92, 5, 8, YEL[2]); rect(86, 98, 7, 3, YEL[1]); rect(97, 92, 5, 8, YEL[3]); rect(97, 98, 7, 3, YEL[2]); }
    if (p.prints) for (i = 0; i < 6; i++) { var fy = 104 - i * 9, fx = 96 + 26 * Math.pow(i / 7, 2) + (i % 2 ? 5 : -5) * (1 - i * 0.12); oval(fx, fy, 4.6 - i * 0.5, 2.6 - i * 0.24, [16, 16, 22]); oval(fx, fy - 0.6, 3.4 - i * 0.4, 1.5 - i * 0.14, [120, 146, 166]); }
    for (i = 0; i < 90; i++) { var k2 = (t * (2 + rnd(i, 62)) + rnd(i, 63)) % 1, rx = rnd(i, 61) * 210; line(rx - k2 * 6, k2 * 120 - 8, rx - k2 * 6 - 1, k2 * 120 - 1, [110, 132, 150], 1, 0.4); } vignette(96, 60, 122, 84, 0.45);
  };

  // ------------------------------------------------------------------ the very old mirror in the storehouse. p: {era: 0 dark | 9 | 35, talk, wave, push, k}
  S.oldglass = function (p) {
    var t = p.t || 0, x, y, i; BG.dark(t); rect(40, 0, 112, H, [70, 48, 36]); rect(44, 0, 104, H, [112, 76, 48]); rect(50, 0, 92, H, [30, 20, 20]);
    for (y = 0; y < H; y++) for (x = 53; x < 139; x++) px(x, y, mix([92, 80, 62], [26, 22, 24], clamp(Math.hypot((x - 96) / 52, (y - 50) / 70), 0, 1)));
    if (p.era === 9) { rect(60, 14, 30, 36, [40, 34, 34]); rect(62, 16, 26, 32, [120, 116, 104]); for (i = 0; i < 12; i++) { var q = (t * 1.7 + rnd(i, 3)) % 1; line(63 + rnd(i, 1) * 24, 17 + q * 26, 62 + rnd(i, 1) * 24, 21 + q * 26, [70, 70, 70], 1); } var lean = (p.push || 0) * 12; K.folkFig(108 - lean, 104, 1.12, { top: [[70, 58, 60], [100, 84, 82], [126, 108, 100]], low: [[52, 44, 48], [72, 62, 64]], skirt: 1, hair: [30, 26, 28], bun: 1, arms: p.push ? -1 : 0 }); if (!p.gone) K.folkFig(80 - (p.push || 0) * 10, 104 - (p.push || 0) * 26, 0.74, { top: [[60, 72, 76], [84, 98, 98], [110, 122, 118]], low: [[44, 48, 54], [60, 64, 70]], hair: [30, 26, 28] }); if (p.talk && Math.floor(t * 8) % 2) oval(108 - lean, 104 - 51 * 1.12, 2, 1.8, [84, 24, 28]); }
    if (p.era === 35) { rect(62, 10, 68, 70, [56, 44, 38]); rect(66, 14, 60, 62, [78, 70, 60]); }
    if (p.era === 35 && p.tome) K.folkFig(114, 106, 1.02, { top: [[66, 48, 62], [98, 72, 88], [128, 98, 108]], low: [[50, 40, 52], [70, 56, 68]], skirt: 1, hair: [26, 22, 24], bun: 1, arms: -1 });
    if (p.era === 35 && p.child !== 0) { K.folkFig(96, 106, 0.86, { top: [[78, 62, 50], [112, 92, 70], [140, 118, 90]], low: [[56, 46, 42], [76, 64, 56]], hair: [28, 24, 26], t: t, arms: p.wave ? 'wave' : 0 }); if (p.back) { oval(96, 106 - 57 * 0.86, 7.6 * 0.86, 8.4 * 0.86, [28, 24, 26]); } }
    for (y = 0; y < H; y++) for (x = 53; x < 139; x++) { var i2 = 0; if (rnd(x >> 1, y >> 1) > 0.965) add(x, y, [-30, -26, -20], 0.8); if ((x * 2 + y) % 61 < 3) add(x, y, [70, 66, 54], 0.3); void i2; } b.scale(1, 0.95, 0.84); glow(96, 40, 70, [255, 200, 120], 0.12); vignette(96, 56, 92, 78, 0.3);
  };

  // ------------------------------------------------------------------ an instant photograph coming up out of the white. p: {dev: 0..1, me: he is in it after all, rest}
  S.photo = function (p) {
    BG.dark(p.t); var x, y, d = p.dev == null ? 1 : p.dev, by = 82; for (y = 14; y < by + 2; y++) for (x = 36; x < 156; x++) px(x, y, y > 66 ? [98, 74, 52] : mix([150, 128, 96], [96, 78, 62], (y - 14) / 52)); K.shoji(44, 18, 3, 3, 14, 12, 0.5); rect(120, 20, 26, 40, [70, 50, 38]); rect(122, 22, 22, 36, [28, 34, 46]);
    K.small(62, by, 'okami', {}); K.small(84, by, 'soichi', {}); K.small(118, by, 'mina', {}); if (p.me) { K.small(140, by, 'hero', {}); line(142, 71, 142, by, [150, 166, 178], 1); for (y = 73; y < by; y += 3) px(140, y, [70, 86, 104]); } for (y = 14; y < by + 2; y++) for (x = 36; x < 156; x++) px(x, y, [236, 226, 200], (1 - d) * 0.98 + 0.1);
    if (p.ghost) for (y = 62; y < 84; y++) for (x = 120; x < 136; x++) { var hd = Math.hypot((x - 128) / 5, (y - 70) / 5.4), fc = Math.hypot((x - 128) / 3, (y - 71) / 3.2), bd = y > 73 && Math.abs(x - 128) < 3 + (y - 73) * 0.3; if (hd < 1 || bd) px(x, y, fc < 1 ? [150, 126, 108] : hd < 1 ? YEL[2] : YEL[1], p.ghost); }
    rect(28, 6, 136, 8, [240, 236, 224]); rect(28, by + 2, 136, 24, [240, 236, 224]); rect(28, 6, 8, 102, [240, 236, 224]); rect(156, 6, 8, 102, [226, 220, 206]); poly([[70, 112], [76, 98], [90, 98], [94, 112]], SKIN[2]); vignette(96, 56, 104, 76, 0.35);
  };

  // the landlady with the comb on her lap instead of the lantern in front of him
  var okami0 = S.okami; S.okami = function (p) { okami0(p); if (!p.comb) return; var g = p.grip ? 1 : 0; poly([[84, 112], [88, 96], [120, 94], [126, 112]], null, 1, function (x) { return x < 104 ? SKIN[3] : SKIN[2]; }); rect(84, 88 - g, 34, 6, [196, 44, 46]); rect(84, 88 - g, 34, 2, [236, 92, 80]); for (var i = 0; i < 11; i++) rect(85 + i * 3, 94 - g, 2, 6, [168, 34, 40]); for (i = 0; i < 4; i++) rect(98 + i * 5, 96 - g * 3, 4, 9, i % 2 ? SKIN[2] : SKIN[3]); };

  // ------------------------------------------------------------------ copying games: hands up on either side of the picture, or down on the heels. p: {who, l, r, duck, eyes, mouth, bg}
  S.mimic = function (p) {
    (BG[p.bg || 'dark'] || BG.dark)(p.t); glow(98, 44, 70, [255, 176, 96], 0.5); var kid = CAST[p.who || 'suzu'].kid, dy = p.duck ? 24 : 0, o = K.withCast(p.who || 'suzu', p), hy = (kid ? 56 : 48) + dy, C = o.wearC || [YEL[1], YEL[2], YEL[3]]; X.person(98, hy, o);
    [[-1, p.l], [1, p.r]].forEach(function (q) { if (!q[1]) return; var x0 = 98 + q[0] * 24, hx = 98 + q[0] * 40, h2 = 34 + dy; poly([[x0 - 6, 92 + dy], [x0 + 6, 92 + dy], [hx + 4, h2 + 10], [hx - 4, h2 + 10]], q[0] < 0 ? C[2] : C[0]); oval(hx, h2 + 4, 5, 6, q[0] < 0 ? SKIN[3] : SKIN[2]); for (var i = 0; i < 4; i++) rect(hx - 5 + i * 2.8, h2 - 6 + (i === 0 || i === 3 ? 2 : 0), 2, 8, q[0] < 0 ? SKIN[3] : SKIN[2]); });
    vignette(98, 54, 112, 80, 0.4);
  };

  // ------------------------------------------------------------------ home: a kitchen in the daytime, and his aunt
  BG.home = function (t) { var x, y, i; for (y = 0; y < H; y++) for (x = 0; x < W; x++) px(x, y, mix([232, 214, 176], [176, 150, 114], clamp(Math.hypot((x - 40) / 150, (y - 30) / 110), 0, 1))); rect(10, 8, 62, 48, [150, 116, 80]); rect(13, 11, 56, 42, [206, 226, 226]); rect(40, 11, 2, 42, [150, 116, 80]); rect(13, 31, 56, 2, [150, 116, 80]); for (i = 0; i < 7; i++) oval(20 + i * 8, 50 - (i % 3) * 3, 6, 5, [108, 136, 84]); rect(126, 10, 60, 32, [170, 128, 84]); rect(126, 10, 60, 2, [206, 164, 114]); rect(155, 10, 1, 32, [120, 86, 56]); for (i = 0; i < 4; i++) rect(132 + i * 13, 46, 8, 8, [[214, 96, 74], [236, 228, 204], [96, 130, 140], [214, 170, 80]][i]); rect(0, 92, W, 20, [160, 112, 70]); rect(0, 92, W, 2, [206, 156, 104]); oval(28, 98, 11, 5, [236, 232, 220]); oval(28, 95, 9, 4, [250, 248, 240]); oval(164, 99, 10, 5, [120, 52, 40]); oval(164, 97, 8, 3.4, [186, 130, 74]); for (i = 0; i < 12; i++) { var q = (t * 0.3 + rnd(i, 5)) % 1; add(160 + rnd(i, 6) * 9 + Math.sin(q * 6 + i) * 2, 94 - q * 24, [150, 150, 146], 0.5 * (1 - q)); } glow(40, 30, 100, [255, 240, 200], 0.24); };
  CAST.aunt = { hair: 'bob', hairC: [96, 82, 78], hairS: [150, 136, 128], wear: 'blouse', wearC: [[70, 96, 90], [104, 134, 122], [146, 172, 156]], old: 1, mouth: 'smile', lip: [176, 88, 76] };
  BG.well = function (t) { BG.rain(t); };
})(typeof window !== 'undefined' ? window : globalThis);
