/* チャンマンの謎 — more first-person colour shots: the people of the inn, the supper table, the car, the corridors, the morning after. */
(function (root) {
  'use strict';
  var X = root.FPX, b = X.b, S = X.SHOT, W = X.W, H = X.H, px = b.px, add = b.add, rect = b.rect, line = b.line, oval = b.oval, poly = b.poly, glow = b.glow, mix = b.mix, clamp = b.clamp, rnd = b.rnd, SKIN = b.SKIN, sprite = b.sprite;
  var YEL = [[96, 62, 20], [163, 95, 20], [214, 138, 34], [245, 184, 60], [255, 220, 120]];

  // ------------------------------------------------------------------ backgrounds
  function shoji(x0, y0, cols, rows, cw, ch, lit) {
    rect(x0 - 2, y0 - 2, cols * cw + 3, rows * ch + 3, [40, 26, 22]);
    for (var i = 0; i < cols; i++) for (var j = 0; j < rows; j++) for (var y = 0; y < ch - 2; y++) for (var x = 0; x < cw - 2; x++) px(x0 + i * cw + x, y0 + j * ch + y, mix([58, 38, 30], lit === 2 ? [150, 170, 190] : [224, 160, 80], clamp((lit || 0.7) * 0.8 - i * 0.08 + rnd(i * 5 + j, 81) * 0.1, 0, 1)));
  }
  function floorBoards(y0, near, far) { for (var y = y0; y < H; y++) for (var x = 0; x < W; x++) px(x, y, mix(near, far, clamp(Math.abs(x - 96) / 130 + (y - y0) / 110, 0, 1))); }
  var BG = {
    room: function (t) { for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) px(x, y, mix([120, 84, 50], [36, 25, 24], clamp(Math.hypot((x - 60) / 130, (y - 30) / 90), 0, 1))); shoji(118, 10, 4, 4, 18, 17, 0.9); rect(0, 80, W, 3, [54, 34, 24]); floorBoards(83, [116, 98, 58], [40, 34, 26]); rect(24, 0, 5, 80, [62, 40, 28]); rect(48, 14, 30, 48, [150, 120, 76]); rect(51, 18, 24, 40, [206, 184, 138]); for (var an = 0; an < 5.8; an += 0.1) px(Math.round(63 + Math.cos(an) * 7), Math.round(38 + Math.sin(an) * 8), [40, 30, 28]); glow(96, 0, 90, [255, 190, 100], 0.3); },
    dark: function (t) { for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) px(x, y, mix([44, 32, 34], [11, 10, 16], clamp(Math.hypot((x - 96) / 100, (y - 40) / 70), 0, 1))); shoji(8, 8, 3, 4, 17, 17, 0.28); for (y = 0; y < H; y += 1) { px(74, y, [28, 20, 20]); px(75, y, [58, 38, 30]); } shoji(134, 8, 3, 4, 17, 17, 0.2); floorBoards(84, [44, 30, 26], [12, 10, 15]); },
    kitchen: function (t) { for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) px(x, y, mix([110, 78, 50], [24, 20, 24], clamp(Math.hypot((x - 150) / 140, (y - 60) / 90), 0, 1))); for (var i = 0; i < 6; i++) { rect(16 + i * 11, 12, 5, 20 + i % 3 * 4, [120, 128, 130]); rect(16 + i * 11, 8, 5, 5, [70, 46, 30]); } rect(6, 6, 76, 2, [60, 40, 30]); rect(126, 58, 66, 30, [58, 50, 48]); rect(126, 56, 66, 3, [92, 80, 70]); var f = 1 + Math.sin((t || 0) * 9) * 0.1; for (i = 0; i < 7; i++) line(146 + i * 5, 56, 146 + i * 5, 50 - (i % 2) * 2 * f, [245, 150, 50], 1); glow(162, 52, 46 * f, [255, 140, 40], 0.42); rect(144, 36, 38, 13, [40, 40, 46]); rect(140, 38, 46, 2, [70, 70, 78]); for (i = 0; i < 16; i++) { var k = ((t || 0) * 0.3 + rnd(i, 4)) % 1; add(150 + rnd(i, 5) * 26 + Math.sin(k * 6 + i) * 3, 34 - k * 30, [90, 92, 94], 0.6 * (1 - k)); } floorBoards(88, [70, 56, 46], [20, 17, 20]); },
    mirror: function (t) { for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) px(x, y, [20, 15, 18]); for (x = 2; x < W; x += 13) line(x, 0, x, H, [36, 25, 24], 1); rect(38, 0, 116, H, [82, 52, 30]); rect(41, 0, 110, H, [122, 78, 42]); rect(44, 0, 104, H, [40, 24, 20]); for (y = 0; y < H; y++) for (x = 47; x < 145; x++) px(x, y, mix([44, 60, 78], [12, 18, 30], clamp(Math.hypot((x - 96) / 56, (y - 46) / 74), 0, 1))); for (var i = 0; i < 3; i++) line(52 + i * 14, 0, 47 + i * 2, 20 + i * 12, [90, 116, 134], 1, 0.5); },
    rain: function (t) { for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) px(x, y, mix([14, 20, 32], [30, 42, 58], y / H)); for (x = 0; x < W; x++) { var sw = ((x % 15) + 15) % 15, top = 44 + rnd(Math.floor(x / 15), 3) * 20 - Math.abs(sw - 7.5) * 3; for (y = Math.round(80 - top); y < H; y++) px(x, y, [11, 20, 23]); } for (var i = 0; i < 90; i++) { var k = ((t || 0) * (2 + rnd(i, 62)) + rnd(i, 63)) % 1, rx = rnd(i, 61) * 210; line(rx - k * 6, k * 120 - 8, rx - k * 6 - 1, k * 120 - 1, [110, 132, 150], 1, 0.45); } },
    dawn: function (t) { sky(t); for (var y = 72; y < H; y++) for (var x = 0; x < W; x++) px(x, y, mix([96, 112, 62], [44, 66, 40], clamp((y - 72) / 40 + rnd(x >> 1, y) * 0.3, 0, 1))); }
  };
  function sky(t) { for (var y = 0; y < 70; y++) for (var x = 0; x < W; x++) px(x, y, y < 34 ? mix([86, 112, 142], [196, 186, 170], y / 34) : mix([240, 196, 128], [250, 220, 160], (y - 34) / 36)); for (var i = 0; i < 7; i++) oval(20 + i * 29 + (t || 0) * 0.6 % 30, 14 + rnd(i, 7) * 18, 16 + rnd(i, 8) * 10, 1.6, [224, 206, 178]); for (x = 0; x < W; x++) { var h = 12 + Math.sin(x * 0.04) * 7 + Math.sin(x * 0.11 + 1) * 3; for (y = Math.round(66 - h); y < 74; y++) px(x, y, [98, 120, 128]); h = 6 + Math.sin(x * 0.07 + 2) * 4; for (y = Math.round(72 - h); y < 80; y++) px(x, y, [58, 84, 78]); } }

  // ------------------------------------------------------------------ people, head and shoulders
  // o: {hair, hairC, hairS, brow, eyes: open|shut|down|wide|blank, mouth: flat|smile|open|sad, blink, talk, glasses, tears, scar, scarR, old, kid, wear, wearC, shift, dark, look}
  function person(cx, hy, o) {
    var t = o.t || 0, kid = !!o.kid, rx = kid ? 15.5 : 15.5, ry = kid ? 17 : 20, HR = o.hairC || [38, 30, 34], HS = o.hairS || [78, 66, 70], sy = hy + (kid ? 20 : 24), x, y, i, tone = o.tone || 0, sd = o.lightFrom === 'right' ? -1 : 1;
    function sk(k) { return SKIN[clamp(k, 0, 4)]; }
    // shoulders
    var C = o.wearC || [[60, 70, 92], [88, 102, 128], [120, 138, 160]], sw = kid ? 27 : 37;
    if (o.wear === 'raincoat') { C = [YEL[1], YEL[2], YEL[3]]; }
    poly([[cx - 9, sy - 1], [cx + 9, sy - 1], [cx + sw - 7, sy + 8], [cx + sw, H + 2], [cx - sw, H + 2], [cx - sw + 7, sy + 8]], null, 1, function (xx, yy) { var k = 0.55 - (xx - cx) * sd / sw * 0.55; return k < 0.35 ? mix(C[0], C[1], k / 0.35) : mix(C[1], C[2], clamp((k - 0.35) / 0.65, 0, 1)); });
    if (o.wear === 'chef') { poly([[cx - 9, sy - 1], [cx + 2, sy + 16], [cx - 3, sy + 20], [cx - 14, sy + 4]], C[2]); poly([[cx + 9, sy - 1], [cx - 4, sy + 22], [cx - 8, sy + 18], [cx + 3, sy]], C[1]); line(cx - 5, sy + 20, cx - 5, H, C[0], 1); }
    if (o.wear === 'suit') { poly([[cx - 6, sy - 1], [cx + 6, sy - 1], [cx + 1, sy + 24], [cx - 1, sy + 24]], [226, 222, 208]); poly([[cx - 2, sy + 3], [cx + 2, sy + 3], [cx + 3, sy + 22], [cx, sy + 26], [cx - 3, sy + 22]], [120, 40, 40]); line(cx - 9, sy, cx - 1, sy + 26, C[0], 2); line(cx + 9, sy, cx + 1, sy + 26, C[0], 2); }
    if (o.wear === 'blouse') { poly([[cx - 10, sy - 1], [cx, sy + 7], [cx - 6, sy + 11], [cx - 14, sy + 3]], [240, 236, 224]); poly([[cx + 10, sy - 1], [cx, sy + 7], [cx + 6, sy + 11], [cx + 14, sy + 3]], [214, 210, 200]); line(cx, sy + 8, cx, H, C[0], 1); for (i = 0; i < 4; i++) px(cx + 2, sy + 14 + i * 7, [240, 236, 224]); }
    if (o.wear === 'dress') { poly([[cx - 8, sy], [cx, sy + 6], [cx - 6, sy + 9], [cx - 12, sy + 3]], [240, 236, 224]); poly([[cx + 8, sy], [cx, sy + 6], [cx + 6, sy + 9], [cx + 12, sy + 3]], [222, 216, 204]); rect(cx - 2, sy + 6, 4, 3, [204, 58, 44]); }
    if (o.wear === 'raincoat') { line(cx, sy + 2, cx, H, YEL[1], 1); for (i = o.lost ? 1 : 0; i < 3; i++) { rect(cx + 2, sy + 8 + i * 9, 2, 2, [92, 62, 22]); } }
    if (o.wear === 'police') { poly([[cx - 6, sy - 1], [cx + 6, sy - 1], [cx + 2, sy + 12], [cx - 2, sy + 12]], [214, 218, 222]); rect(cx - 1, sy + 2, 3, 14, [24, 26, 40]); rect(cx + 14, sy + 14, 8, 5, [214, 170, 80]); line(cx - 9, sy, cx - 2, sy + 14, C[0], 2); line(cx + 9, sy, cx + 2, sy + 14, C[0], 2); }
    // neck
    poly([[cx - 6, sy - 9], [cx + 6, sy - 9], [cx + 7, sy + 1], [cx, sy + 5], [cx - 7, sy + 1]], null, 1, function (xx) { return (xx - cx) * sd > 1 ? sk(1) : sk(2); });
    // hair behind
    if (o.hair === 'twin') { [[-1], [1]].forEach(function (e) { var s = e[0]; poly([[cx + s * 14, hy - 4], [cx + s * 25, hy + 2], [cx + s * 24, hy + 24], [cx + s * 17, hy + 27], [cx + s * 15, hy + 8]], HR); line(cx + s * 21, hy + 4, cx + s * 21, hy + 22, HS, 1); }); }
    if (o.hair === 'pony') { oval(cx + 20, hy - 14, 6, 6, HR); poly([[cx + 18, hy - 12], [cx + 27, hy - 10], [cx + 29, hy + 16], [cx + 23, hy + 26], [cx + 19, hy + 8]], HR); line(cx + 24, hy - 6, cx + 25, hy + 18, HS, 1); rect(cx + 16, hy - 16, 4, 5, [204, 58, 44]); }
    if (o.hair === 'hood') { oval(cx, hy - 1, rx + 7, ry + 8, null, function (nx, ny) { return nx * sd < -0.2 ? YEL[3] : nx * sd < 0.5 ? YEL[2] : YEL[1]; }); oval(cx, hy + 2, rx + 2.5, ry + 2, YEL[0]); }
    else oval(cx, hy - 5, rx + (o.hair === 'slick' ? 2 : 5), ry - 0.5, HR); if (o.hair === 'bob') { oval(cx, hy + 3, rx + 6.5, ry - 1, HR); line(cx - 20, hy, cx - 20, hy + 12, HS, 1); }
    // face
    oval(cx, hy + 2, rx, ry, null, function (nx, ny) { var k = nx * sd * 0.8 + 0.5 + ny * 0.12; return ny > 0.95 ? sk(2 - tone) : k < 0.5 ? mix(sk(4 - tone), sk(3 - tone), clamp(k * 1.6, 0, 1)) : mix(sk(3 - tone), sk(2 - tone), clamp((k - 0.5) * 1.5, 0, 1)); });
    if (o.hair !== 'hood') { oval(cx - rx - 0.6, hy + 5, 2.2, 3.6, sk(sd > 0 ? 3 - tone : 1)); oval(cx + rx + 0.6, hy + 5, 2.2, 3.6, sk(sd > 0 ? 1 : 3 - tone)); }
    // fringe
    var top = hy - ry - 3;
    for (y = Math.round(top); y < hy + 2; y++) for (x = cx - 22; x < cx + 23; x++) {
      var R0 = rx + (o.hair === 'slick' ? 2 : 5), nx = (x - cx) / R0, ny = (y - hy + 5) / (ry - 0.5); if (o.hair === 'hood') { nx = (x - cx) / rx; ny = (y - hy - 2) / ry; } if (nx * nx + ny * ny > 1) continue;
      var d = Math.abs(x - cx), lim;
      if (o.hair === 'slick') lim = hy - 13 + Math.pow(d / 13, 4) * 12; else if (o.hair === 'twin') lim = hy - 6 + (d < 2 ? -4 : 0) + (d > 12 ? 9 : 0); else if (o.hair === 'pony') lim = hy - 9 + Math.max(0, (x - cx + 6) * -0.35) + (d > 13 ? 8 : 0); else if (o.hair === 'cap' || o.hair === 'police') lim = d > 13 ? hy + 3 : hy - 12; else lim = hy - 6 + ((x + 40) % 5 < 2 ? 3 : 0) + (d > 12 ? 7 : 0) - (o.hair === 'hood' ? 1 : 0);
      if (y < lim) px(x, y, ((x * 2 + y) % 9 < 2 && y < lim - 2) ? HS : HR);
    }
    if (o.hair === 'cap') { oval(cx, hy - 17, 19, 8, [226, 222, 210]); rect(cx - 19, hy - 17, 38, 7, [206, 204, 196]); line(cx - 19, hy - 10, cx + 19, hy - 10, [150, 152, 150], 1); for (i = 0; i < 5; i++) line(cx - 14 + i * 7, hy - 23, cx - 13 + i * 7, hy - 12, [186, 186, 180], 1, 0.6); }
    if (o.hair === 'police') { oval(cx, hy - 19, 23, 8, [34, 42, 70]); rect(cx - 18, hy - 17, 36, 6, [24, 30, 52]); rect(cx - 18, hy - 12, 36, 2, [90, 100, 130]); poly([[cx - 17, hy - 10], [cx + 17, hy - 10], [cx + 12, hy - 5], [cx - 12, hy - 5]], [12, 14, 24]); oval(cx, hy - 19, 3, 3, [214, 170, 80]); }
    if (o.hair === 'twin') { [[-1], [1]].forEach(function (e) { oval(cx + e[0] * 18, hy - 3, 3, 3, [214, 170, 80]); px(cx + e[0] * 18 - 1, hy - 4, [255, 240, 190]); px(cx + e[0] * 18, hy - 1, [92, 62, 22]); }); }
    // eyes and brows
    var ey = hy + (kid ? 4 : 2), dx = kid ? 7 : 7, lk = Math.round((o.look || 0) * 2), st = (o.blink || 0) > 0.5 ? 'shut' : (o.eyes || 'open'), LN = [44, 28, 30];
    [[-1], [1]].forEach(function (e) {
      var s = e[0], ex = cx + s * dx, q;
      var bt = o.brow === 'sad' ? s : o.brow === 'stern' ? -s : 0; // sad: inner ends up
      for (q = -4; q <= 4; q++) px(ex + q, ey - (kid ? 6 : 7) + (Math.abs(q) > 2 ? 1 : 0) + Math.round(bt * q * 0.28) + (o.brow === 'up' ? -1 : 0), o.old ? [120, 104, 98] : mix(HR, sk(1), 0.25));
      if (st === 'shut') { for (q = -4; q <= 4; q++) px(ex + q, ey + 1 + (Math.abs(q) > 2 ? -1 : 0), LN); }
      else if (st === 'down') { for (q = -4; q <= 4; q++) px(ex + q, ey + (Math.abs(q) > 2 ? 0 : 1), LN); for (q = -2; q <= 2; q++) px(ex + q, ey + 2, [90, 62, 52]); }
      else if (st === 'smile') { for (q = -4; q <= 4; q++) px(ex + q, ey + (Math.abs(q) < 2 ? -1 : Math.abs(q) < 4 ? 0 : 1), LN); }
      else {
        var hh = kid || st === 'wide' ? 4 : 3;
        for (q = -4; q <= 4; q++) px(ex + q, ey - 1 + (Math.abs(q) > 2 ? 1 : 0), LN);
        for (var j = 0; j < hh; j++) for (q = -3; q <= 3; q++) { if (j === hh - 1 && Math.abs(q) > 2) continue; var ir = Math.abs(q - lk) < (kid ? 2 : 2) && st !== 'blank'; px(ex + q, ey + j, st === 'blank' ? [214, 220, 224] : ir ? (Math.abs(q - lk) < 1 || j === 0 ? [20, 14, 18] : [84, 56, 40]) : [240, 236, 226]); }
        if (st !== 'blank') px(ex + lk - 1, ey, [255, 255, 250]);
      }
      if (o.old) line(ex - 2, ey + 5, ex + 2, ey + 5, sk(2 - tone), 1, 0.7);
      if (o.tears) { px(ex + s * 2, ey + 4, [190, 224, 236]); px(ex + s * 2, ey + 5 + Math.floor((t * 5) % 9), [214, 240, 246]); px(ex + s * 2, ey + 6 + Math.floor((t * 5) % 9), [160, 200, 220]); }
    });
    if (o.glasses) { [[-1], [1]].forEach(function (e) { var ex = cx + e[0] * dx; for (var a = 0; a < 28; a++) { var an = a / 28 * 6.283; px(Math.round(ex + Math.cos(an) * 6), Math.round(ey + 1 + Math.sin(an) * 5), [60, 52, 50]); } px(ex - 3, ey - 2, [240, 246, 246]); px(ex - 2, ey - 3, [240, 246, 246]); }); line(cx - 1, ey, cx + 1, ey, [60, 52, 50], 1); }
    if (o.scar || o.scarR) { var se = cx + (o.scarR ? -1 : 1) * dx; [[2, -10], [1, -9], [1, -8], [0, -7], [0, -6], [-1, -5]].forEach(function (q) { px(se + q[0], ey + q[1] + (kid ? 1 : 0), [255, 236, 214]); px(se + q[0] + 1, ey + q[1] + (kid ? 1 : 0), [168, 90, 72]); }); }
    // nose, mouth
    if (kid) { px(cx + 1, hy + 11, sk(1)); px(cx, hy + 11, sk(2)); } else { line(cx + sd, hy + 3, cx + 2 * sd, hy + 8, sk(2 - tone), 1); px(cx - 1, hy + 9, sk(1)); px(cx + 2, hy + 9, sk(1)); }
    if (o.blush) { oval(cx - 10, hy + 10, 3.4, 2, [236, 160, 130]); oval(cx + 10, hy + 10, 3.4, 2, [220, 140, 112]); }
    var my = hy + (kid ? 15 : 14), mc = o.lip || [150, 74, 62], mo = o.talk ? Math.floor(t * 9) % 3 : 0, mt = o.mouth || 'flat';
    if (mt === 'smile') { line(cx - 4, my, cx + 4, my, mc, 1); px(cx - 5, my - 1, mc); px(cx + 5, my - 1, mc); } else if (mt === 'sad') { line(cx - 3, my, cx + 3, my, mc, 1); px(cx - 4, my + 1, mc); px(cx + 4, my + 1, mc); } else if (mt === 'grin') { for (i = -7; i <= 7; i++) { px(cx + i, my - Math.round(Math.abs(i) * 0.45), [70, 20, 26]); if (Math.abs(i) < 6) px(cx + i, my + 1 - Math.round(Math.abs(i) * 0.45), i % 2 ? [240, 236, 226] : [200, 196, 188]); px(cx + i, my + 2 - Math.round(Math.abs(i) * 0.45), [70, 20, 26]); } } else if (mt === 'open') { oval(cx, my + 1, 3.4, 2.6, [84, 24, 28]); } else line(cx - 3, my, cx + 3, my, mc, 1);
    if (mo) rect(cx - 2, my, 5, 1 + mo, [84, 24, 28]);
    if (o.beard) for (i = 0; i < 26; i++) px(cx - 9 + rnd(i, 91) * 19, my + 2 + rnd(i, 92) * 6, sk(1), 0.7);
  }
  // the cast, in one place
  var CAST = {
    mina: { hair: 'pony', wear: 'blouse', wearC: [[110, 48, 50], [168, 74, 66], [206, 110, 88]], blush: 1, lip: [196, 78, 72], mouth: 'smile' },
    soichi: { hair: 'cap', wear: 'chef', wearC: [[140, 146, 150], [190, 192, 188], [228, 226, 214]], brow: 'stern', beard: 1, tone: 1 },
    furukawa: { hair: 'slick', hairC: [104, 98, 98], hairS: [160, 154, 150], wear: 'suit', wearC: [[56, 46, 40], [92, 76, 60], [126, 106, 82]], glasses: 1, old: 1, mouth: 'smile' },
    suzu: { hair: 'twin', kid: 1, wear: 'dress', wearC: [[120, 34, 40], [176, 52, 50], [214, 84, 66]], blush: 1, lip: [196, 78, 72] },
    boy: { hair: 'hood', kid: 1, wear: 'raincoat', scarR: 1, lost: 1 },
    police: { hair: 'police', wear: 'police', wearC: [[24, 30, 54], [40, 50, 84], [66, 80, 122]], brow: 'up', tone: 0 }
  };
  X.CAST = CAST; X.person = person;
  function withCast(who, p) { var o = {}, k; for (k in CAST[who]) o[k] = CAST[who][k]; for (k in p) if (p[k] !== undefined) o[k] = p[k]; return o; }
  function vignette(cx, cy, w, h, lo) { for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) { var v = clamp(1.3 - Math.pow((x - cx) / w, 2) - Math.pow((y - cy) / h, 2), lo, 1); if (v < 1) b.mul(x, y, v); } }

  // p: {who, bg, ...}
  S.talk = function (p) {
    var bg = p.bg || 'room'; (BG[bg] || BG.room)(p.t); if (bg === 'dark') glow(98, 44, 58, [255, 176, 96], 0.42); var bob = Math.round(Math.sin((p.t || 0) * 1.4) * 0.6), kid = CAST[p.who].kid;
    if (!p.gone) person(p.x || 98, (kid ? 54 : 46) + bob + (p.dy || 0), withCast(p.who, p));
    if (p.brush && !p.gone) { // brushing his teeth: foam, the brush going to and fro, the hand and sleeve below it
      var bx = 98 + Math.round(Math.sin((p.t || 0) * 11) * 2), my = 46 + bob + 14; rect(94, my - 1, 9, 3, [236, 240, 240]); px(95, my + 2, [220, 228, 230]); px(100, my + 2, [236, 240, 240]);
      line(bx + 1, my, bx + 20, my + 7, [120, 190, 176], 2); rect(bx - 2, my - 2, 5, 2, [250, 250, 244]);
      poly([[bx + 14, my + 3], [bx + 24, my + 4], [bx + 27, my + 13], [bx + 16, my + 14]], [226, 176, 134]); line(bx + 15, my + 7, bx + 23, my + 8, [180, 124, 92], 1); poly([[bx + 15, my + 14], [bx + 28, my + 12], [bx + 44, H], [bx + 22, H]], [104, 86, 68]);
    }
    if (bg === 'mirror') { for (var y = 0; y < H; y++) for (var x = 47; x < 145; x++) { if ((x + y) % 31 < 3 && x < 100) add(x, y, [70, 90, 104], 0.35); } b.scale(0.94, 0.96, 1.02); }
    if (bg === 'dark') { glow(70, 40, 74, [255, 150, 60], 0.12); }
    vignette(98, 52, 120, 84, bg === 'dawn' || bg === 'home' ? 0.92 : 0.4);
  };

  // ------------------------------------------------------------------ supper: seven little tables. p.at: who is there, p.laugh: {id: 1}, p.shift
  function small(cx, y, id, o) { // a figure sitting across the room
    var C = { okami: [[28, 40, 86], [44, 62, 124]], soichi: [[190, 192, 188], [228, 226, 214]], furukawa: [[92, 76, 60], [126, 106, 82]], mina: [[168, 74, 66], [206, 110, 88]], suzu: [[176, 52, 50], [214, 84, 66]], boy: [YEL[2], YEL[3]], hero: [[168, 176, 188], [222, 226, 230]] }[id], kid = id === 'suzu' || id === 'boy', r = kid ? 6.6 : 7.6, hy = y - (kid ? 16 : 21), HC = id === 'furukawa' ? [128, 122, 120] : id === 'okami' ? [66, 58, 62] : [40, 32, 34];
    poly([[cx - 5, hy + 7], [cx + 5, hy + 7], [cx + (kid ? 10 : 14), y - 3], [cx + (kid ? 11 : 16), y + 3], [cx - (kid ? 11 : 16), y + 3], [cx - (kid ? 10 : 14), y - 3]], null, 1, function (x) { return x > cx + 2 ? C[0] : C[1]; });
    if (id === 'suzu') { oval(cx - 8, hy + 5, 2.6, 5, HC); oval(cx + 8, hy + 5, 2.6, 5, HC); } if (id === 'mina') { oval(cx + 9, hy + 1, 3, 8, HC); }
    if (id === 'boy') oval(cx, hy, r + 2.6, r + 3, YEL[2]); else oval(cx, hy - 2, r + 1.6, r + 0.6, HC);
    oval(cx, hy + 1, r, r + 0.6, null, function (nx) { return nx > 0.35 ? SKIN[2] : SKIN[3]; });
    for (var x = -7; x <= 7; x++) for (var yy = -9; yy < -2; yy++) if (x * x / ((r + 1) * (r + 1)) + (yy + 2) * (yy + 2) / (r * r) < 1 && yy < -4 + Math.abs(x) * 0.25 && !(id === 'furukawa' && yy > -6)) px(cx + x, hy + yy + 1, id === 'boy' ? (yy < -6 ? YEL[2] : HC) : HC);
    if (id === 'soichi') rect(cx - 8, hy - 9, 16, 5, [222, 220, 210]); if (id === 'okami') oval(cx, hy - 10, 4, 3, HC); if (id === 'suzu') { px(cx - 7, hy - 1, YEL[4]); px(cx + 7, hy - 1, YEL[4]); }
    var l = o.laugh, d = o.down, E = [40, 26, 28];
    [[-3], [3]].forEach(function (e) { var ex = cx + e[0]; if (l) { px(ex - 1, hy + 1, E); px(ex, hy, E); px(ex + 1, hy + 1, E); } else if (d) { px(ex - 1, hy + 1, E); px(ex, hy + 1, E); px(ex + 1, hy + 1, E); } else { px(ex, hy, E); px(ex, hy + 1, E); } });
    if (id === 'furukawa') { [[-3], [3]].forEach(function (e) { px(cx + e[0] - 2, hy, [80, 70, 66]); px(cx + e[0] + 2, hy, [80, 70, 66]); px(cx + e[0], hy + 3, [80, 70, 66]); }); }
    if (l) { rect(cx - 2, hy + 4, 5, 2, [96, 28, 30]); } else rect(cx - 1, hy + 5, 3, 1, [150, 74, 62]);
    if (o.eat) { line(cx + 3, hy + 6, cx + 10, hy + 9, [150, 90, 50], 1); oval(cx - 4, hy + 11, 4, 2.4, [236, 232, 220]); }
  }
  function tray(cx, y, k, kidBowl, st, t) { var w = 13 * k; poly([[cx - w, y - 4 * k], [cx + w, y - 4 * k], [cx + w + 2 * k, y + 3 * k], [cx - w - 2 * k, y + 3 * k]], [96, 32, 28]); line(cx - w, y - 4 * k, cx + w, y - 4 * k, [150, 58, 44], 1); rect(cx - w, y + 3 * k, 2 * k, 3 * k, [48, 18, 18]); rect(cx + w - 2 * k, y + 3 * k, 2 * k, 3 * k, [48, 18, 18]); oval(cx - 6 * k, y - 3 * k, (kidBowl ? 2.6 : 3.8) * k, 2.6 * k, kidBowl ? [120, 170, 190] : [70, 90, 130]); oval(cx - 6 * k, y - 4.6 * k, (kidBowl ? 2.2 : 3.2) * k, 1.6 * k, [244, 242, 230]); oval(cx + 5 * k, y - 2.6 * k, 3.4 * k, 2.2 * k, [60, 26, 22]); oval(cx + 5 * k, y - 3.4 * k, 2.6 * k, 1.2 * k, [150, 98, 52]); if (st && k > 1) for (var i = 0; i < 10; i++) { var q = (t * 0.35 + rnd(i + cx, 7)) % 1; add(cx + 5 * k + Math.sin(q * 7 + i) * 3, y - 5 * k - q * 18, [120, 122, 120], 0.5 * (1 - q)); } }
  S.dinner = function (p) {
    var t = p.t || 0, at = p.at || ['soichi', 'okami', 'furukawa', 'mina'], lg = p.laugh || {}, x, y, dim = p.dim || 0;
    for (y = 0; y < 58; y++) for (x = 0; x < W; x++) px(x, y, mix([146, 100, 56], [48, 32, 28], clamp(Math.hypot((x - 96) / 120, (y - 10) / 70), 0, 1))); shoji(6, 6, 3, 3, 15, 15, 0.7); shoji(142, 6, 3, 3, 15, 15, 0.7); rect(80, 2, 32, 46, [104, 72, 42]); rect(87, 6, 18, 34, [212, 190, 142]); for (var a = 0; a < 40; a++) { var an = a / 40 * 5.9; px(Math.round(96 + Math.cos(an) * 6), Math.round(22 + Math.sin(an) * 6), [44, 32, 30]); } rect(0, 55, W, 3, [62, 40, 28]);
    for (y = 58; y < H; y++) for (x = 0; x < W; x++) { var pt = (x - 96) / (y - 20); px(x, y, Math.abs((pt * 6 + 60) % 1) < 0.07 ? [92, 84, 46] : mix([168, 150, 88], [84, 74, 46], clamp((y - 58) / 60 + Math.abs(x - 96) / 220, 0, 1))); }
    var SEAT = { soichi: 26, okami: 60, furukawa: 96, mina: 133, suzu: 168, boy: 151 };
    if (at.indexOf('suzu') >= 0) SEAT = { soichi: 18, okami: 46, furukawa: 75, mina: 104, boy: 134, suzu: 164 };
    if (p.comb) { p.hug = 1; SEAT = { soichi: 18, okami: 50, suzu: 68, furukawa: 104, mina: 136, boy: 168 }; } else if (p.hug) { SEAT.okami = 58; SEAT.suzu = 74; SEAT.mina = 112; SEAT.boy = 142; }
    at.forEach(function (id) { small(SEAT[id], (p.hug && id === 'suzu' ? 65 : 62) + (lg[id] ? Math.round(Math.sin(t * 16) * 0.8) : 0), id, { laugh: lg[id], down: (p.hug && (id === 'okami' || id === 'suzu')) || (p.down && p.down[id]), eat: p.eat && p.eat[id] }); });
    if (at.indexOf('suzu') >= 0) ['soichi', 'okami', 'furukawa', 'mina', 'boy', 'suzu'].forEach(function (id) { tray(SEAT[id], 72, 0.92, id === 'boy', 0, t); });
    else { [26, 60, 96, 133].forEach(function (sx, i) { if (p.gone && i === 2) return; tray(sx, 72, 1, false, 0, t); }); if (p.gone) tray(96, 72, 1, false, 0, t); tray(168, 72, 1, false, 0, t); tray(180, 90, 1.1, true, 0, t); }
    tray(92, 104, 2.6, false, true, t); // my own
    line(70, 109, 118, 107, [150, 96, 50], 1); line(70, 111, 118, 109, [120, 72, 40], 1);
    glow(96, 0, 110, [255, 190, 100], 0.26); if (dim) b.scale(1 - dim * 0.75, 1 - dim * 0.78, 1 - dim * 0.7);
  };

  // ------------------------------------------------------------------ the car, up close (for looking around with a torch). p.torch [x,y], p.open: {glove, visor}
  S.car = function (p) {
    var t = p.t || 0, x, y, o = p.open || {};
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) px(x, y, mix([54, 58, 70], [34, 36, 46], y / H));
    for (y = 0; y < 34; y++) for (x = 0; x < W; x++) px(x, y, mix([24, 36, 54], [44, 62, 80], y / 34)); for (var i = 0; i < 40; i++) { var k = (t * (0.3 + rnd(i, 2) * 0.5) + rnd(i, 3)) % 1; rect(rnd(i, 4) * W, k * 34, 1, 3, [110, 140, 156], 0.6); }
    line(150, 0, 96, 34, [180, 200, 206], 1, 0.6); line(150, 0, 128, 34, [180, 200, 206], 1, 0.5);
    rect(0, 32, W, 4, [92, 98, 110]); rect(0, 36, W, 28, [62, 66, 78]); // dash
    rect(18, 40, 58, 18, [44, 47, 57]); rect(18, 40, 58, 1, [98, 104, 116]); rect(44, 47, 8, 3, [150, 154, 160]); // glove box
    if (o.glove) { rect(18, 40, 58, 18, [16, 17, 22]); rect(16, 58, 62, 5, [70, 74, 86]); if (!o.gloveTaken) { rect(28, 48, 26, 9, [150, 58, 50]); rect(29, 49, 24, 7, [186, 78, 62]); } }
    rect(92, 41, 30, 12, [10, 12, 16]); b.digits(97, 44, '21:10', Math.floor(t * 1.2) % 2 ? [150, 244, 196] : [60, 120, 96]); rect(92, 56, 30, 5, [30, 32, 40]);
    for (i = 0; i < 40; i++) { var an = 2.5 + i / 40 * 2.6; line(178 + Math.cos(an) * 34, 78 + Math.sin(an) * 40, 178 + Math.cos(an) * 37, 78 + Math.sin(an) * 43, [28, 30, 38], 2); }
    poly([[4, 112], [10, 74], [66, 70], [78, 112]], [96, 84, 74]); poly([[10, 74], [66, 70], [68, 78], [10, 82]], [128, 114, 98]); line(20, 84, 22, 112, [74, 64, 58], 1); line(52, 80, 58, 112, [74, 64, 58], 1); // passenger seat
    if (!o.flowers) b.bouquet(26, 70, true);
    rect(84, 78, 26, 34, [40, 42, 52]); rect(86, 80, 22, 10, [24, 25, 32]); if (!o.trayTaken) { rect(90, 82, 13, 7, [232, 228, 214]); line(92, 84, 100, 84, [120, 120, 124], 1); line(92, 86, 98, 86, [150, 150, 152], 1); } // console, a slip of paper
    rect(118, 98, 40, 14, [18, 18, 24]); if (!o.floorTaken) { poly([[126, 104], [142, 101], [145, 108], [129, 111]], [58, 40, 34]); line(127, 105, 142, 102, [120, 86, 60], 1); } // floor: a card case
    rect(116, 2, 62, 9, o.visor ? [120, 112, 100] : [104, 98, 90]); rect(116, 11, 62, 1, [60, 56, 54]); if (!o.visorTaken) rect(134, 8, 14, 5, [238, 234, 220]); // sun visor, a corner of a photo
    b.mirrorEyes(60, 8, { tilt: 0.1, blink: p.blink || 0 });
    b.scale(1.25, 1.25, 1.25); var T = p.torch || [96, 60]; for (y = 0; y < H; y++) for (x = 0; x < W; x++) { var d = Math.hypot(x - T[0], (y - T[1]) * 1.1), L = clamp(1.7 - d / 44, 0.5, 1.5); b.mul(x, y, L); if (d < 46) add(x, y, [90, 74, 44], 0.5 * (1 - d / 46)); }
  };
  // the boot, prised open. p.open: {box, paper, letter}
  S.trunk = function (p) {
    var t = p.t || 0, o = p.open || {}, x, y, i; BG.rain(t); poly([[10, 0], [182, 0], [172, 22], [20, 22]], [53, 100, 104]); line(20, 22, 172, 22, [95, 148, 144], 2); poly([[4, 98], [20, 40], [172, 40], [188, 98], [188, H], [4, H]], [53, 100, 104]); poly([[14, 96], [28, 44], [164, 44], [178, 96]], [24, 22, 26]); for (y = 46; y < 96; y += 1) for (x = 16; x < 176; x++) if (rnd(x, y) > 0.7 && x > 28 - (y - 44) * 0.26 && x < 164 + (y - 44) * 0.26) px(x, y, [38, 35, 40]);
    if (o.showflowers) { for (i = 0; i < 5; i++) { var fx = 44 + i * 9, fy = 62 - (i % 2) * 5; line(fx, fy, 62 + i * 2, 90, [62, 104, 56], 1); } poly([[48, 74], [84, 74], [74, 94], [60, 94]], [214, 216, 210]); line(56, 76, 62, 93, [160, 168, 170], 1); for (i = 0; i < 5; i++) { fx = 44 + i * 9; fy = 60 - (i % 2) * 5; oval(fx, fy, 6, 5, null, function (nx, ny, xx, yy) { return (Math.floor((Math.atan2(ny, nx) + 3.2) * 4) % 2) ? [246, 244, 232] : [206, 212, 208]; }); oval(fx, fy, 1.6, 1.4, [214, 190, 96]); } }
    if (!o.box) { poly([[100, 66], [138, 64], [142, 84], [102, 87]], [114, 74, 44]); poly([[100, 66], [138, 64], [134, 58], [104, 60]], [152, 104, 62]); line(119, 59, 121, 86, [60, 36, 26], 1); rect(116, 70, 7, 5, [214, 170, 80]); } else { poly([[100, 70], [138, 68], [142, 84], [102, 87]], [70, 44, 30]); if (o.box < 2) { oval(120, 74, 11, 7, [150, 58, 44]); oval(120, 74, 9, 5.4, [160, 196, 206]); line(113, 76, 119, 71, [236, 246, 246], 1); } }
    if (!o.paper) { poly([[146, 60], [168, 58], [172, 74], [150, 78]], [150, 146, 130]); for (i = 0; i < 4; i++) line(149, 63 + i * 4, 168, 61 + i * 4, [96, 94, 88], 1); }
    if (!o.letter) { poly([[44, 70], [74, 66], [77, 82], [47, 86]], [232, 226, 206]); line(45, 71, 61, 77, [168, 158, 138], 1); line(61, 77, 74, 67, [168, 158, 138], 1); rect(66, 78, 5, 4, [178, 74, 60]); }
    glow(96, 60, 80, [255, 200, 120], 0.24); vignette(96, 62, 110, 70, 0.35);
  };
  // the rear-view mirror, filling the view, showing the same hour yesterday. p.kid 0..1, p.wheel, p.blink
  S.rear = function (p) {
    var t = p.t || 0, x, y; for (y = 0; y < H; y++) for (x = 0; x < W; x++) px(x, y, [16, 18, 26]); for (var i = 0; i < 70; i++) { var k = (t * 1.6 + rnd(i, 3)) % 1; line(rnd(i, 1) * W, k * H, rnd(i, 1) * W - 2, k * H + 6, [70, 92, 112], 1, 0.4); }
    rect(10, 14, 172, 78, [74, 80, 92]); rect(12, 16, 168, 74, [30, 32, 40]);
    for (y = 18; y < 88; y++) for (x = 14; x < 178; x++) px(x, y, mix([26, 34, 48], [12, 14, 22], clamp((y - 18) / 60, 0, 1)));
    rect(64, 22, 80, 26, [36, 50, 68]); for (i = 0; i < 26; i++) { k = (t * 0.7 + rnd(i, 9)) % 1; rect(66 + rnd(i, 8) * 76, 22 + k * 24, 1, 2, [120, 146, 160]); } rect(14, 62, 164, 26, [46, 40, 42]); rect(14, 62, 164, 2, [74, 66, 66]);
    if (p.kid) { var kx = 146, ky = 60; b.oval(kx, ky, 15, 19, null, function (nx, ny) { var c = nx < -0.2 ? YEL[3] : nx < 0.5 ? YEL[2] : YEL[1]; return mix([26, 34, 48], c, p.kid); }); oval(kx, ky + 3, 10, 12, mix([26, 34, 48], [30, 18, 18], p.kid)); if (p.kid > 0.7) line(kx - 5, ky + 11, kx + 5, ky + 11, [90, 56, 48], 1, 0.7); poly([[kx - 20, 88], [kx - 14, 74], [kx + 14, 74], [kx + 20, 88]], mix([46, 40, 42], YEL[2], p.kid));
      if (p.hands) for (i = -1; i <= 1; i += 2) { var wa = (p.turnw || 0) * 0.9, hx = kx + Math.cos(wa) * 9 * i, hz = 79 - Math.sin(wa) * 9 * i * -1; line(kx + 15 * i, 84, hx + i * 2, hz + 2, YEL[1], 5); line(kx + 15 * i, 83, hx + i * 2, hz + 1, YEL[3], 3); oval(hx, hz, 3, 2.8, SKIN[2]); px(hx - 1, hz - 1, SKIN[4]); } } // both hands held out, turning a wheel that is not there
    person(62, 58, { t: t, hair: 'messy', wearC: [[146, 150, 148], [186, 186, 176], [220, 216, 202]], scarR: 1, blink: p.blink, look: p.look, mouth: p.talk ? 'open' : 'flat', brow: p.brow });
    for (y = 18; y < 88; y++) for (x = 14; x < 178; x++) if ((x + y * 2) % 47 < 4) add(x, y, [90, 110, 124], 0.18);
    rect(12, 88, 168, 2, [44, 48, 58]); rect(10, 90, 172, 2, [74, 80, 92]);
    for (y = 92; y < H; y++) for (x = 0; x < W; x++) px(x, y, [16, 18, 26]); for (i = 0; i < 70; i++) { k = (t * 1.6 + rnd(i, 3)) % 1; if (k * H > 92) line(rnd(i, 1) * W, k * H, rnd(i, 1) * W - 2, k * H + 6, [70, 92, 112], 1, 0.4); } // nothing of him hangs out of the mirror
    b.scale(0.92, 0.96, 1.06);
  };
  // the tall mirror in the professor's room. p.k 0..1 how far in he has gone, p.hand: a small hand in his
  S.tall = function (p) {
    BG.dark(p.t); rect(58, 0, 76, H, [82, 52, 30]); rect(61, 0, 70, H, [36, 22, 20]); for (var y = 0; y < H; y++) for (var x = 64; x < 128; x++) px(x, y, mix([58, 78, 96], [14, 20, 32], clamp(Math.hypot((x - 96) / 40, (y - 50) / 70), 0, 1)));
    for (var i = 0; i < 5; i++) { var q = i * 5; rect(66 + q, 8 + q, 60 - q * 2, 1, [44, 60, 76], 0.7); rect(66 + q, 8 + q, 1, 104, [44, 60, 76], 0.7); rect(125 - q, 8 + q, 1, 104, [44, 60, 76], 0.7); }
    var k = p.k || 0, s = 1 - k * 0.55, cx = 96, by = 112 - k * 26 + (p.low || 0) * 20, C = [92, 76, 60];
    if (p.gone) { oval(84, 106, 4, 2.4, [180, 190, 194]); oval(94, 107, 4, 2.4, [180, 190, 194]); line(87, 106, 91, 107, [60, 52, 50], 1); return vignette(96, 56, 90, 80, 0.3); }
    poly([[cx - 12 * s, by - 58 * s], [cx + 12 * s, by - 58 * s], [cx + 17 * s, by - 18 * s], [cx + 13 * s, by], [cx - 13 * s, by], [cx - 17 * s, by - 18 * s]], null, 1, function (xx) { return mix(xx > cx + 3 ? [56, 46, 40] : C, [30, 42, 56], k * 0.6); });
    oval(cx, by - 68 * s, 9 * s, 11 * s, null, function (nx, ny) { return mix(p.turn && ny > -0.2 ? SKIN[2] : [140, 134, 130], [40, 54, 70], k * 0.5); }); if (p.turn) { px(cx - 3 * s, by - 67 * s, [30, 22, 24]); px(cx + 3 * s, by - 67 * s, [30, 22, 24]); line(cx - 2, by - 62 * s, cx + 2, by - 62 * s, [120, 70, 60], 1); if (p.noGlasses && !p.bare) for (i = -1; i <= 1; i += 2) for (var a = 0; a < 16; a++) px(Math.round(cx + i * 3.6 + Math.cos(a / 16 * 6.283) * 2.6), Math.round(by - 67 + Math.sin(a / 16 * 6.283) * 2.4), [60, 52, 50]); }
    if (p.hand) { line(cx - 15 * s, by - 26 * s, cx - 21 * s, by - 16 * s, mix(SKIN[3], [60, 80, 96], k * 0.4), 2); line(cx - 21 * s, by - 16 * s, cx - 28 * s, by - 14 * s, mix(YEL[2], [40, 54, 70], k * 0.4), 3); }
    if (!p.noGlasses) { oval(84, 106, 4, 2.4, [180, 190, 194]); oval(94, 107, 4, 2.4, [180, 190, 194]); line(87, 106, 91, 107, [60, 52, 50], 1); }
    if (p.book) { var bk = by - 44; rect(cx - 21, bk, 42, 25, [40, 44, 52]); rect(cx - 19, bk + 1, 19, 22, [206, 208, 198]); rect(cx + 1, bk + 1, 18, 22, [226, 224, 210]); line(cx, bk + 1, cx, bk + 22, [120, 120, 116], 1); for (i = 0; i < 5; i++) for (var bj = 0; bj < 4; bj++) if ((i * 3 + bj + p.book) % 5) rect(cx - 17 + (i > 1 ? 4 : 0) + i * 7, bk + 4 + bj * 4, 4, 2, [48, 52, 66]); [-1, 1].forEach(function (q) { oval(cx + q * 21, bk + 14, 3, 5, SKIN[2]); }); }
    vignette(96, 56, 90, 80, 0.3);
  };

  // ------------------------------------------------------------------ running through the inn. p: {d: how far along, sway, doorL/doorR/ahead: {plate, rev, lit}, shake, crack, back: turned round, chaser 0..1, kid, fall}
  function plate(x, y, k, txt, rev) { // a room's wooden name board, right way round or mirrored
    var w = Math.max(5, 22 * k), h = Math.max(7, 27 * k); rect(x - w / 2 - 1, y - 1, w + 2, h + 2, [40, 26, 22]); rect(x - w / 2, y, w, h, [214, 172, 112]); rect(x - w / 2, y, w, 1, [246, 214, 150]); if (k < 0.5) return; var G = GL[txt] || GL.ki, s = k >= 0.7 ? 2 : 1; G.forEach(function (r, j) { for (var i = 0; i < r.length; i++) if (r[rev ? r.length - 1 - i : i] === '#') rect(x - r.length * s / 2 + i * s, y + 4 * k + j * s, s, s, [36, 22, 20]); });
  }
  var GL = { ki: ['..#....', '#######', '...#...', '#######', '....#..', '.#...##', '.#.....', '..####.'], ka: ['..#....', '..#....', '######.', '..#..##', '.#..#.#', '.#..#..', '#...#..', '#.##...'], hi: ['.......', '###..#.', '..#..#.', '.#...##', '#....#.', '#...#..', '#...#..', '.###...'], fu: ['..##...', '....#..', '...#...', '...##..', '.#...#.', '#.#...#', '..#..#.', '..###..'] };
  S.run = function (p) {
    var t = p.t || 0, cx = 96 + (p.sway || 0) * 14, hy = 44 + (p.bob || 0), x, y, i, z, dim = p.dim == null ? 1 : p.dim;
    b.clear([8, 7, 12]);
    // the walls, floor and ceiling run to one point. d scrolls the posts
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
      var dx = Math.abs(x - cx), dyF = (y - hy), k;
      var zW = dx / 84, zF = dyF > 0 ? dyF / 62 : -dyF / 46; k = Math.max(zW, zF); if (k < 0.1) { px(x, y, [10, 9, 15]); continue; }
      z = 1 / k; var u = z * 1.3 + p.d, L = clamp(1.15 - z / 8.5, 0.05, 1) * dim, c;
      if (zW >= zF) { // wall of paper doors
        var h2 = dyF / (k * 62), m = u - Math.floor(u), post = m < 0.08, sill = h2 > 0.88 || h2 < -0.62; c = post || sill ? [64, 42, 30] : h2 > 0.46 ? [96, 62, 38] : ((m * 5 % 1) < 0.12 || Math.abs((h2 * 5 + 20) % 1) < 0.11) ? [92, 62, 40] : (Math.floor(u) + (x > cx ? 1 : 0)) % 3 === 0 && !p.off ? [212, 150, 76] : [128, 96, 66];
      } else if (dyF > 0) { var v = (x - cx) / (k * 84); c = Math.abs((v * 4 + 20) % 1) < 0.07 ? [40, 26, 22] : Math.floor(u * 2) % 2 ? [122, 80, 48] : [106, 68, 42]; }
      else { c = Math.floor(u) % 2 && Math.abs(x - cx) < 14 * k * 2.2 && k > 0.2 ? (p.off ? [70, 62, 58] : [255, 214, 130]) : [44, 32, 30]; }
      px(x, y, mix([9, 9, 15], c, L));
    }
    if (!p.off) glow(cx, hy - 14, 70, [255, 160, 70], 0.16 * dim);
    function side(o, s) { if (!o) return; var k = o.k || 0.8, xx = cx + s * 84 * k; if (o.open) { poly([[cx + s * 84 * k * 0.72, hy - 28 * k * 0.72], [xx + s * 8, hy - 32 * k], [xx + s * 8, hy + 62 * k], [cx + s * 84 * k * 0.72, hy + 62 * k * 0.72]], [14, 11, 16]); glow(xx, hy + 10, o.cold ? 44 : 30, o.cold ? [110, 170, 220] : [255, 170, 80], o.cold ? 0.8 : 0.2); } plate(cx + s * 84 * k * 0.6, hy - 6 * k, k, o.plate, o.rev); }
    side(p.doorL, -1); side(p.doorR, 1);
    if (p.ahead) { rect(cx - 15, hy - 14, 30, 32, [58, 38, 30]); rect(cx - 13, hy - 12, 12, 30, p.ahead.dark ? [30, 24, 30] : [206, 146, 74]); rect(cx + 1, hy - 12, 12, 30, p.ahead.dark ? [26, 20, 28] : [186, 128, 64]); plate(cx, hy - 34, 0.8, p.ahead.plate, p.ahead.rev); }
    if (p.fork || p.stairs || p.genkan) { // the corridor ends in a wall: a turning either way, the stairs, or the front door
      rect(cx - 36, hy - 20, 73, 47, [84, 58, 42]); rect(cx - 36, hy - 20, 73, 3, [52, 36, 28]); rect(cx - 36, hy + 12, 73, 2, [52, 36, 28]); rect(cx - 36, hy + 14, 73, 13, [66, 44, 32]);
      if (p.fork) [-1, 1].forEach(function (q) { poly([[cx + q * 36, hy - 19], [cx + q * 58, hy - 30], [cx + q * 58, hy + 42], [cx + q * 36, hy + 27]], [13, 11, 18]); poly([[cx + q * 36, hy + 24], [cx + q * 58, hy + 34], [cx + q * 58, hy + 42], [cx + q * 36, hy + 27]], [44, 30, 26]); line(cx + q * 36, hy - 20, cx + q * 36, hy + 27, [46, 31, 25], 2); line(cx + q * 58, hy - 31, cx + q * 58, hy + 42, [46, 31, 25], 2); });
      if (p.stairs) {
        rect(cx - 35, hy - 20, 30, 47, [16, 13, 20]); for (i = 0; i < 6; i++) { var sk = 1 - i * 0.13; rect(cx - 10 - i * 5, hy + 20 - i * 7, 5, 7 + i * 7, [70 * sk, 46 * sk, 34 * sk]); rect(cx - 11 - i * 5, hy + 20 - i * 7, 6, 2, [176 * sk, 124 * sk, 72 * sk]); } line(cx - 6, hy + 4, cx - 34, hy - 19, [150, 104, 62], 1); line(cx - 6, hy + 4, cx - 6, hy + 26, [150, 104, 62], 2);
        rect(cx + 6, hy + 27, 34, 26, [9, 8, 14]); rect(cx + 6, hy + 26, 34, 1, [40, 27, 22]); for (i = 0; i < 6; i++) { var dk = 1 - i * 0.15; rect(cx + 6 + i * 5, hy + 28 + i * 4, 6, 2, [176 * dk, 124 * dk, 72 * dk]); rect(cx + 6 + i * 5, hy + 30 + i * 4, 6, 22 - i * 4, [70 * dk, 46 * dk, 34 * dk]); } line(cx + 6, hy + 8, cx + 6, hy + 28, [150, 104, 62], 2); line(cx + 6, hy + 8, cx + 39, hy + 30, [150, 104, 62], 1);
      }
      if (p.genkan === 'open') { rect(cx - 28, hy - 18, 57, 45, [46, 31, 25]); rect(cx - 25, hy - 16, 51, 43, [24, 36, 56]); for (i = 0; i < 16; i++) line(cx - 24 + rnd(i, 31) * 48, hy - 15 + ((rnd(i, 32) + t * 1.7) % 1) * 36, cx - 25 + rnd(i, 31) * 48, hy - 11 + ((rnd(i, 32) + t * 1.7) % 1) * 36, [110, 142, 176], 1); rect(cx - 25, hy + 20, 51, 7, [40, 46, 54]); [-1, 1].forEach(function (q) { rect(cx + (q < 0 ? -33 : 25), hy - 16, 9, 42, [112, 142, 168]); rect(cx + (q < 0 ? -29 : 29), hy - 16, 1, 42, [52, 38, 34]); rect(cx + (q < 0 ? -33 : 25), hy + 12, 9, 14, [74, 50, 38]); }); folk('okami', cx - 17, hy + 31, 0.6, -1); folk('mina', cx + 17, hy + 31, 0.58, 1); }
      else if (p.genkan) { rect(cx - 22, hy - 15, 45, 42, [46, 31, 25]); for (i = 0; i < 2; i++) { var gx = cx - 20 + i * 21; rect(gx, hy - 13, 20, 38, [112, 142, 168]); for (var gi = 1; gi < 4; gi++) rect(gx + gi * 5, hy - 13, 1, 38, [52, 38, 34]); rect(gx, hy - 1, 20, 1, [52, 38, 34]); rect(gx, hy + 14, 20, 11, [74, 50, 38]); } rect(cx - 7, hy + 6, 15, 3, [150, 104, 62]); glow(cx, hy + 2, 34, [110, 150, 190], 0.3); }
    }
    if (p.behind) { var bs = Math.sin(t * 9) * 3, bx0 = cx + bs * 0.4; for (y = Math.round(hy + 26); y < H; y++) for (x = 0; x < W; x++) { var by2 = (y - hy - 26) / (H - hy - 26), wd = by2 < 0.3 ? 9 * Math.sqrt(Math.max(0, 1 - Math.pow((by2 - 0.15) / 0.15, 2))) : by2 < 0.4 ? 5 : 15 + by2 * 16; if (Math.abs(x - bx0) < wd) b.mul(x, y, 0.3); } } // his shadow, falling past me from behind
    if (p.crack) for (i = 0; i < 9; i++) { var ax = rnd(i, 1) * W, ay = rnd(i, 2) * 40; for (var j = 0; j < 5; j++) { var bx = ax + (rnd(i * 7 + j, 3) - 0.5) * 22, by = ay + 8 + rnd(i * 7 + j, 4) * 9; line(ax, ay, bx, by, [10, 8, 12], 1, clamp(p.crack * 1.3 - i * 0.1, 0, 1)); ax = bx; ay = by; } }
    if (p.fall) for (i = 0; i < 30; i++) { var fk = (t * (0.7 + rnd(i, 5) * 0.8) + rnd(i, 6)) % 1, fs = 1 + rnd(i, 7) * 4 * fk; rect(rnd(i, 8) * W, fk * fk * 120 - 6, fs, fs, i % 3 ? [92, 62, 40] : [128, 110, 90]); } if (p.fall) for (i = 0; i < 60; i++) add(rnd(i, 21) * W, rnd(i, 22 + Math.floor(t * 8)) * H, [90, 76, 60], 0.4);
    if (p.beam) { // a pillar has come down across the way, and he has his shoulder under it
      poly([[cx - 74, hy + 6], [cx - 74, hy + 18], [cx + 66, hy - 26], [cx + 66, hy - 38]], null, 1, function (x, y) { return [92, 62, 42]; }); line(cx - 74, hy + 6, cx + 66, hy - 38, [150, 106, 66], 2); line(cx - 74, hy + 17, cx + 66, hy - 27, [48, 32, 26], 2); folk('soichi', cx + 34, hy + 52, 1, 'up'); }
    if (p.lamp) { var lx = cx + p.lamp * 40; glow(lx, hy + 8, 46, [255, 190, 96], 0.75); folk('furukawa', lx, hy + 38, 0.7, -p.lamp); var hx = lx - p.lamp * 13, hy2 = hy + 7; rect(hx - 3, hy2, 7, 9, [255, 214, 130]); rect(hx - 3, hy2 - 1, 7, 1, [60, 42, 32]); rect(hx - 3, hy2 + 9, 7, 1, [60, 42, 32]); }
    if (p.bell) { [[30, 30], [96, 20], [160, 40], [60, 80], [130, 84]].forEach(function (q, k2) { glow(q[0] + Math.sin(t + k2) * 6, q[1], 52, [150, 124, 96], 0.42); }); glow(cx + p.bell * 48, hy + 12, 20, [255, 206, 120], 0.6); } // thick dust, and a glint where the bell rang
    if (p.chaser) { var c2 = p.chaser, sz = 0.18 + c2 * 0.95, gy = hy + 62 * (0.2 + c2 * 0.8), st = Math.sin((p.t || 0) * 9) * (p.stand ? 0 : 1);
      if (p.kid) kidFig(cx, gy, sz, { turn: p.face ? 1 : 0, t: t, step: st, eyes: p.eyes, mouth: p.mouth }); else manFig(cx, gy, sz * 1.3, { step: st, face: p.face }); for (y = 0; y < H; y++) for (x = 0; x < W; x++) if (p.murk) b.mul(x, y, 1 - p.murk * 0.5); }
    vignette(96, 54, 118, 80, 0.3);
  };
  S.closet = function (p) { // through the crack of the cupboard door
    b.clear([7, 6, 10]); var s = p.shade || 0; for (var y = 0; y < H; y++) for (var x = 86; x < 106; x++) { var c = y > 84 ? [96, 64, 40] : ((y + 3) % 17 < 2 || (x - 86) % 16 < 1) ? [70, 46, 32] : [186, 130, 68]; px(x, y, mix(c, [8, 8, 14], clamp(s, 0, 0.96))); } line(85, 0, 85, H, [44, 30, 24], 1); line(106, 0, 106, H, [44, 30, 24], 1); for (y = 0; y < H; y += 9) line(0, y, 80, y + 2, [14, 11, 14], 1); if (p.eye) { oval(96, 50, 8, 5, [236, 232, 222]); oval(96 , 50, 3.6, 4.4, [30, 20, 22]); px(95, 48, [255, 255, 250]); line(88, 46, 104, 46, [20, 14, 18], 1); }
    glow(96, 56, 30, [200, 120, 50], 0.2 * (1 - s)); };

  // ------------------------------------------------------------------ the contest: she stands before the big mirror and copies. p: {who, hand, shake, half, eyes, mouth}
  S.copy = function (p) {
    BG.mirror(p.t); var o = withCast(p.who || 'mina', { t: p.t, blush: 0, eyes: p.eyes || 'open', mouth: p.mouth || 'flat', talk: p.talk }), x0 = 98 + (p.shake || 0);
    person(x0, 48, o); var C = o.wearC || [YEL[1], YEL[2], YEL[3]];
    if (p.hand || p.half) { var up = p.hand ? 1 : 0.45, hx = x0 - 34, hy = 86 - up * 52; poly([[x0 - 22, 84], [x0 - 32, 78], [hx - 5, hy + 12], [hx + 5, hy + 12]], C[2]); oval(hx, hy + 5, 6, 7, SKIN[2]); for (var i = 0; i < 4; i++) rect(hx - 6 + i * 3.4, hy - 7 + (i === 0 || i === 3 ? 2 : 0), 2.4, 10, SKIN[3]); line(hx + 7, hy + 6, hx + 10, hy + 1, SKIN[2], 2); }
    glow(98, 50, 90, [90, 130, 170], 0.16); vignette(98, 52, 100, 80, 0.35);
  };
  function kidFig(cx, by, s, p) {
    var C = [YEL[1], YEL[2], YEL[3]];
    var lf = (p.step || 0) * 3 * s; poly([[cx - 9 * s, by - 9 * s], [cx - 3 * s, by - 9 * s], [cx - 3 * s, by - Math.max(0, lf)], [cx - 11 * s, by - Math.max(0, lf)]], [40, 60, 104]); poly([[cx + 9 * s, by - 9 * s], [cx + 3 * s, by - 9 * s], [cx + 3 * s, by - Math.max(0, -lf)], [cx + 11 * s, by - Math.max(0, -lf)]], [30, 46, 84]); rect(cx - 11 * s, by - Math.max(0, lf) - 3 * s, 8 * s, 3 * s, [232, 228, 214]); rect(cx + 3 * s, by - Math.max(0, -lf) - 3 * s, 8 * s, 3 * s, [196, 192, 182]); // no boots: only socks
    poly([[cx - 8 * s, by - 44 * s], [cx + 8 * s, by - 44 * s], [cx + 15 * s, by - 9 * s], [cx - 15 * s, by - 9 * s]], null, 1, function (x) { return x < cx - 3 ? C[2] : x < cx + 5 ? C[1] : C[0]; }); if (p.turn !== 0) line(cx, by - 40 * s, cx, by - 9 * s, YEL[0], 1);
    [[-1], [1]].forEach(function (e) { var q = e[0]; if (p.hand && q < 0) { line(cx - 9 * s, by - 38 * s, cx - 17 * s, by - 54 * s, C[2], Math.round(5 * s)); oval(cx - 18 * s, by - 58 * s, 3 * s, 3.4 * s, SKIN[3]); } else { line(cx + q * 9 * s, by - 38 * s, cx + q * 15 * s, by - 18 * s, q < 0 ? C[2] : C[0], Math.round(5 * s)); oval(cx + q * 15.5 * s, by - 15 * s, 2.6 * s, 2.8 * s, SKIN[2]); } });
    oval(cx, by - 54 * s, 13 * s, 14 * s, null, function (nx) { return nx < -0.2 ? C[2] : nx < 0.5 ? C[1] : C[0]; });
    if (p.turn !== 0) { oval(cx, by - 52 * s, 9.4 * s, 10 * s, null, function (nx) { return nx > 0.3 ? SKIN[2] : SKIN[3]; }); for (var x = -9; x <= 9; x++) rect(cx + x * s, by - 62 * s, s + 0.6, (3 + (x + 20) % 3) * s, [40, 30, 32]); var E = [28, 18, 22]; [[-1], [1]].forEach(function (e) { if (p.eyes === 'shut') line(cx + e[0] * 4 * s - 1.6 * s, by - 51 * s, cx + e[0] * 4 * s + 1.6 * s, by - 51 * s, E, 1); else { oval(cx + e[0] * 4 * s, by - 51 * s, 1.5 * s, 2 * s, E); px(cx + e[0] * 4 * s - 1, by - 52 * s, [255, 255, 250]); } }); line(cx - 6 * s, by - 58 * s, cx - 4 * s, by - 53 * s, [255, 236, 214], 1); if (p.mouth === 'smile') { line(cx - 2 * s, by - 46 * s, cx + 2 * s, by - 46 * s, [150, 74, 62], 1); px(cx - 3 * s, by - 47 * s, [150, 74, 62]); px(cx + 3 * s, by - 47 * s, [150, 74, 62]); } else if (p.talk && Math.floor((p.t || 0) * 8) % 2) oval(cx, by - 46 * s, 1.6 * s, 1.4 * s, [84, 24, 28]); else line(cx - 1.5 * s, by - 46 * s, cx + 1.5 * s, by - 46 * s, [150, 74, 62], 1); }
  }
  // one of the household, seen whole from the front. s: height scale. o: {top, low, hair, skirt, cap, bun, pony, arms: 'up' | -1 | 1}
  function folkFig(cx, by, s, o) {
    var T = o.top, Lw = o.low, SK = SKIN[3];
    if (o.skirt) poly([[cx - 6 * s, by - 28 * s], [cx + 6 * s, by - 28 * s], [cx + 8 * s, by - 2 * s], [cx - 8 * s, by - 2 * s]], null, 1, function (x) { return x < cx ? Lw[1] : Lw[0]; });
    else { rect(cx - 6 * s, by - 27 * s, 5 * s, 25 * s, Lw[1]); rect(cx + 1 * s, by - 27 * s, 5 * s, 25 * s, Lw[0]); }
    rect(cx - 6 * s, by - 2 * s, 5 * s, 2 * s, [30, 22, 24]); rect(cx + 1 * s, by - 2 * s, 5 * s, 2 * s, [30, 22, 24]);
    poly([[cx - 7 * s, by - 50 * s], [cx + 7 * s, by - 50 * s], [cx + 8 * s, by - 27 * s], [cx - 8 * s, by - 27 * s]], null, 1, function (x) { return x < cx - 2 * s ? T[2] : x < cx + 3 * s ? T[1] : T[0]; });
    if (o.obi) rect(cx - 8 * s, by - 36 * s, 16 * s, 7 * s, o.obi);
    [-1, 1].forEach(function (q) { var ex, ey; if (o.arms === 'wave' && q > 0) { ex = cx + 12 * s; ey = by - (72 + Math.sin(o.t * 6) * 3) * s; } else if (o.arms === 'up') { ex = cx + q * 11 * s; ey = by - 74 * s; } else if (o.arms === q) { ex = cx + q * 19 * s; ey = by - 44 * s; } else { ex = cx + q * 11 * s; ey = by - 27 * s; } line(cx + q * 7 * s, by - 47 * s, ex, ey, q < 0 || o.arms === 'wave' ? T[2] : T[0], Math.max(2, Math.round(4 * s))); oval(ex, ey, 2.4 * s, 2.4 * s, SK); });
    if (o.pony) line(cx + 7 * s, by - 62 * s, cx + 10 * s, by - 46 * s, o.hair, Math.max(2, Math.round(3.4 * s)));
    oval(cx, by - 58 * s, 7.6 * s, 8.4 * s, o.hair); if (o.bun) oval(cx, by - 68 * s, 4.4 * s, 3.4 * s, o.hair); oval(cx, by - 56 * s, 5.6 * s, 6.4 * s, SK); rect(cx - 6 * s, by - 65 * s, 12 * s, 4 * s, o.hair);
    if (o.cap) rect(cx - 7 * s, by - 69 * s, 14 * s, 7 * s, [226, 224, 212]);
    rect(cx - 3 * s, by - 57 * s, Math.max(1, 1.4 * s), Math.max(1, 1.8 * s), [28, 18, 22]); rect(cx + 2 * s, by - 57 * s, Math.max(1, 1.4 * s), Math.max(1, 1.8 * s), [28, 18, 22]); line(cx - 1.4 * s, by - 52 * s, cx + 1.4 * s, by - 52 * s, [150, 70, 62], 1);
  }
  var FOLK = { okami: { top: [[28, 38, 78], [38, 54, 104], [54, 74, 134]], low: [[28, 38, 78], [40, 56, 108]], obi: [176, 84, 60], skirt: 1, hair: [36, 28, 34], bun: 1 }, mina: { top: [[110, 48, 50], [168, 74, 66], [206, 110, 88]], low: [[44, 50, 76], [58, 66, 98]], hair: [40, 30, 34], pony: 1 }, soichi: { top: [[140, 146, 150], [190, 192, 188], [228, 226, 214]], low: [[36, 40, 54], [50, 56, 72]], hair: [36, 30, 34], cap: 1 }, furukawa: { top: [[56, 46, 40], [92, 76, 60], [126, 106, 82]], low: [[48, 40, 36], [70, 58, 48]], hair: [150, 146, 144] }, suzu: { top: [[120, 34, 40], [176, 52, 50], [214, 84, 66]], low: [[120, 34, 40], [176, 52, 50]], skirt: 1, hair: [40, 30, 34] } };
  function folk(who, cx, by, s, arms) { var o = {}, k; for (k in FOLK[who]) o[k] = FOLK[who][k]; o.arms = arms; folkFig(cx, by, s, o); }
  // someone my own size: rumpled hair, pale shirt
  function manFig(cx, by, s, p) {
    var lf = (p.step || 0) * 3 * s, C = [[120, 124, 126], [170, 170, 162], [206, 202, 188]];
    poly([[cx - 6 * s, by - 26 * s], [cx, by - 26 * s], [cx - 1 * s, by - Math.max(0, lf)], [cx - 7 * s, by - Math.max(0, lf)]], [40, 44, 58]); poly([[cx + 6 * s, by - 26 * s], [cx, by - 26 * s], [cx + 1 * s, by - Math.max(0, -lf)], [cx + 7 * s, by - Math.max(0, -lf)]], [30, 33, 46]);
    poly([[cx - 7 * s, by - 50 * s], [cx + 7 * s, by - 50 * s], [cx + 10 * s, by - 44 * s], [cx + 7 * s, by - 24 * s], [cx - 7 * s, by - 24 * s], [cx - 10 * s, by - 44 * s]], null, 1, function (x) { return x < cx - 2 ? C[2] : x < cx + 4 ? C[1] : C[0]; });
    line(cx - 9 * s, by - 46 * s, cx - 12 * s, by - 27 * s, C[2], Math.max(1, Math.round(3.4 * s))); line(cx + 9 * s, by - 46 * s, cx + 12 * s, by - 27 * s, C[0], Math.max(1, Math.round(3.4 * s)));
    oval(cx, by - 58 * s, 7.4 * s, 8 * s, [38, 30, 34]); oval(cx, by - 56 * s, 5.8 * s, 6.6 * s, p.face ? SKIN[3] : [22, 17, 22]); for (var x = -6; x <= 6; x++) rect(cx + x * s, by - 65 * s, s + 0.6, (5 + (x + 20) % 3) * s, [38, 30, 34]);
    if (p.face) { oval(cx - 2.4 * s, by - 56 * s, 0.9 * s, 1.1 * s, [24, 16, 20]); oval(cx + 2.4 * s, by - 56 * s, 0.9 * s, 1.1 * s, [24, 16, 20]); }
  }
  // the child in the big mirror, seen whole. p: {k: 0 in the glass .. 1 stepped out, turn: 0 back,1 face, hand, still, eyes}
  S.glassboy = function (p) {
    BG.mirror(p.t); var k = p.k || 0, s = 0.8 + k * 0.5, cx = 96, by = 100 + k * 14, H1 = 74 * s, C = [YEL[1], YEL[2], YEL[3]], bob = 0;
    if (p.lag) { oval(96, 52, 30, 40, null, function (nx, ny) { return null; }); }
    kidFig(cx, by, s, p);
    if (k < 0.5) { for (var y = 0; y < H; y++) for (var x = 47; x < 145; x++) if ((x + y) % 37 < 3) add(x, y, [70, 90, 104], 0.3); b.scale(0.92, 0.96, 1.03); } glow(96, 60, 80, [120, 160, 190], 0.14 * (1 - k)); if (k > 0.5) glow(96, 60, 100, [255, 180, 90], 0.2); vignette(96, 56, 96, 80, 0.3);
  };
  // chalk marks of growing children on a post
  S.post = function (p) { BG.dark(0); rect(70, 0, 52, H, [122, 78, 46]); rect(70, 0, 3, H, [160, 110, 68]); rect(118, 0, 4, H, [78, 48, 32]); for (var i = 0; i < 9; i++) line(76 + i * 5, 0, 77 + i * 5, H, [104, 66, 40], 1); [[20, 1], [36, 1], [66, 1], [50, 2], [80, 1]].forEach(function (m) { line(76, m[0], 112, m[0], m[1] === 1 ? [236, 232, 218] : YEL[4], 1); if (m[1] === 1) [92, 101].forEach(function (sx, k) { if (k) { px(sx + 7, m[0] - 9, [236, 232, 218]); px(sx + 9, m[0] - 9, [236, 232, 218]); } sprite(sx, m[0] - 9, ['.#####.', '...#...', '.####..', '.#.#...', '..##...', '..#....', '.#.....'], { '#': [236, 232, 218] }); }); else { for (var q = 0; q < 46; q++) px(92 + Math.floor(rnd(q, 41) * 17), m[0] - 6 + Math.floor(rnd(q, 42) * 5), [224, 218, 204]); } }); glow(96, 50, 70, [255, 180, 90], 0.3); vignette(96, 54, 90, 76, 0.3); };

  // ------------------------------------------------------------------ after
  function wreck(x, y, k) { poly([[x, y], [x + 6 * k, y - 9 * k], [x + 34 * k, y - 10 * k], [x + 44 * k, y - 1 * k], [x + 62 * k, y], [x + 62 * k, y + 12 * k], [x, y + 12 * k]], null, 1, function (xx, yy) { return yy < y - 1 ? [95, 148, 144] : [53, 100, 104]; }); poly([[x + 9 * k, y - 2 * k], [x + 12 * k, y - 8 * k], [x + 32 * k, y - 8 * k], [x + 38 * k, y - 2 * k]], [40, 56, 66]); line(x + 22 * k, y - 8 * k, x + 22 * k, y - 2 * k, [95, 148, 144], 2); oval(x + 12 * k, y + 12 * k, 6 * k, 6 * k, [20, 20, 26]); oval(x + 50 * k, y + 12 * k, 6 * k, 6 * k, [20, 20, 26]); oval(x + 12 * k, y + 12 * k, 2.4 * k, 2.4 * k, [120, 126, 130]); oval(x + 50 * k, y + 12 * k, 2.4 * k, 2.4 * k, [120, 126, 130]); poly([[x - 3, y + 1], [x + 6 * k, y - 4 * k], [x + 8 * k, y + 6 * k], [x - 1, y + 9 * k]], [31, 63, 66]); }
  function cedar(x, y, w, h) { b.bark(x - w / 2, x + w / 2, Math.max(0, y - h), y, x - w * 0.2, y - h * 0.4, h * 0.9, 0.22); for (var i = 0; i < 9; i++) { var yy = y - h + i * h * 0.05, ww = 10 + i * 5; for (var q = 0; q < 7; q++) for (var x2 = -ww; x2 < ww; x2++) if (rnd(x2 * 3 + q, i) > 0.3) px(x + x2, yy + q, i % 2 ? [38, 72, 50] : [48, 80, 54]); } }
  S.dawn = function (p) {
    var t = p.t || 0, x, y, i; sky(t);
    for (y = 66; y < H; y++) for (x = 0; x < W; x++) { var g = rnd(x >> 1, y); var sl = 70 + (x > 60 ? (x - 60) * -0.09 : 0); if (y < sl) continue; px(x, y, mix([96, 112, 62], [44, 66, 40], clamp((y - sl) / 46 + g * 0.3, 0, 1))); }
    for (i = 0; i < 90; i++) { var gx = rnd(i, 11) * W, gy = 74 + rnd(i, 12) * 36; line(gx, gy, gx + Math.sin(t + i) * 1.5, gy - 4 - rnd(i, 13) * 5, i % 3 ? [125, 148, 85] : [214, 190, 120], 1); }
    if (!p.noTree) { cedar(34, 88, 17, 100); wreck(44, 80, 0.86); } if (p.stones) for (i = 0; i < 8; i++) rect(112 + rnd(i, 31) * 66, 84 + rnd(i, 32) * 16, 5 + rnd(i, 33) * 6, 3, [120, 118, 108]);
    glow(150, 58, 90, [255, 214, 140], 0.34);
    if (p.patrol) { var k = p.patrol, px0 = 210 - k * 78, py = 84 + k * 4, bl = Math.floor(t * 5) % 2; rect(px0, py - 10, 62, 20, [238, 236, 226]); rect(px0, py - 1, 62, 11, [26, 28, 36]); poly([[px0 + 10, py - 10], [px0 + 17, py - 21], [px0 + 44, py - 21], [px0 + 52, py - 10]], [238, 236, 226]); poly([[px0 + 14, py - 10], [px0 + 19, py - 19], [px0 + 42, py - 19], [px0 + 47, py - 10]], [70, 96, 112]); rect(px0 + 22, py - 25, 16, 4, bl ? [240, 60, 44] : [140, 28, 28]); if (bl) glow(px0 + 30, py - 24, 60, [255, 60, 40], 0.5); oval(px0 + 13, py + 10, 6, 6, [20, 20, 26]); oval(px0 + 50, py + 10, 6, 6, [20, 20, 26]); oval(px0 + 13, py + 10, 2, 2, [160, 164, 168]); oval(px0 + 50, py + 10, 2, 2, [160, 164, 168]); }
  };
  // where the inn was, a month later. p.n: how many white cloths, p.mirror
  S.dig = function (p) {
    var t = p.t || 0, x, y, i; for (y = 0; y < 40; y++) for (x = 0; x < W; x++) px(x, y, mix([120, 138, 152], [196, 200, 196], y / 40)); for (x = 0; x < W; x++) { var h = 14 + Math.sin(x * 0.05) * 6; for (y = Math.round(40 - h); y < 46; y++) px(x, y, [104, 110, 104]); }
    for (y = 42; y < H; y++) for (x = 0; x < W; x++) px(x, y, mix([128, 104, 76], [72, 54, 42], clamp((y - 42) / 60 + rnd(x >> 1, y >> 1) * 0.35, 0, 1)));
    for (i = 0; i < 9; i++) { var bx = 8 + i * 21, by = 50 + (i * 7) % 12; line(bx, by, bx + 14, by - 6, [74, 50, 36], 3); line(bx, by - 1, bx + 14, by - 7, [140, 104, 72], 1); }
    if (p.mirror) { rect(128, 34, 40, 34, [122, 78, 42]); rect(131, 37, 34, 28, [160, 188, 198]); line(134, 60, 156, 38, [236, 246, 246], 2); line(142, 62, 162, 42, [210, 228, 232], 1); }
    var n = p.n || 0; for (i = 0; i < n; i++) { var cx = 18 + i * 30, w = i === 5 ? 7 : i === 4 ? 9 : 12, cy = 88; poly([[cx - w, cy - 6], [cx + w, cy - 6], [cx + w + 3, cy + 9], [cx - w - 3, cy + 9]], [232, 230, 222]); line(cx - w, cy - 6, cx + w, cy - 6, [250, 250, 244], 1); line(cx - w + 4, cy - 2, cx - w + 6, cy + 8, [196, 198, 196], 1); if (p.flower) { oval(cx, cy - 1, 3.4, 3, [250, 248, 236]); oval(cx, cy - 1, 1.2, 1, [214, 190, 96]); line(cx, cy + 2, cx + 1, cy + 6, [62, 104, 56], 1); } }
    vignette(96, 60, 130, 90, 0.55);
  };
  // the stone by the road: flowers. p.n
  S.stone = function (p) { sky(p.t); for (var y = 72; y < H; y++) for (var x = 0; x < W; x++) px(x, y, mix([110, 118, 72], [56, 70, 46], clamp((y - 72) / 40 + rnd(x >> 1, y) * 0.25, 0, 1))); poly([[78, 88], [80, 30], [86, 21], [97, 18], [108, 22], [113, 31], [114, 88]], null, 1, function (xx, yy) { var g = rnd(xx, yy) * 14; return xx < 91 ? [152 - g, 152 - g, 146 - g] : xx < 104 ? [132 - g, 132 - g, 128 - g] : [104 - g, 106 - g, 108 - g]; }); for (var i = 0; i < 3; i++) for (var j = 0; j < (i === 1 ? 7 : 5); j++) { var gx = 103 - i * 7, gy = 30 + j * 7 + (i === 1 ? 0 : 6), kk = i * 7 + j; line(gx - 2, gy, gx + 2, gy, [70, 72, 78], 1); if (kk % 3) line(gx - 2, gy + 2, gx + 2, gy + 2, [70, 72, 78], 1); line(gx, gy - 1, gx + (kk % 2 ? -2 : 0), gy + 4, [70, 72, 78], 1); if (kk % 2) px(gx + 2, gy + 4, [70, 72, 78]); } rect(62, 88, 70, 6, [120, 120, 116]); rect(62, 88, 70, 1, [170, 170, 164]); for (i = 0; i < (p.n || 0); i++) { var fx = 70 + i * 11, fy = 84 - (i % 2) * 4; line(fx, fy, fx + 1, 96, [62, 104, 56], 1); oval(fx, fy, 5, 4.4, null, function (nx, ny) { return (Math.floor((Math.atan2(ny, nx) + 3.2) * 4) % 2) ? [250, 248, 236] : [212, 216, 210]; }); oval(fx, fy, 1.5, 1.3, [214, 190, 96]); } glow(150, 50, 100, [255, 214, 140], 0.2); };
  // driving home, by day. p: {dist, blink, wave}
  S.home = function (p) {
    var t = p.t || 0, x, y, i; sky(t); for (y = 56; y < 92; y++) { var s = (y - 54) / 38, half = 76 * s + 1, z = 1 / s; for (x = 0; x < W; x++) { var e = (x - 98) / half; px(x, y, Math.abs(e) < 1 ? (Math.abs(e) < 0.03 ? [240, 190, 80] : Math.abs(Math.abs(e) - 0.93) < 0.03 ? [240, 238, 226] : [128, 130, 132]) : mix([112, 128, 70], [80, 104, 58], rnd(Math.floor((p.dist || 0) * 3 + z * 6) * 7 + (x >> 2), 9))); } }
    for (i = 0; i < 9; i++) { var zz = ((i * 1.3 - (p.dist || 0)) % 11.7 + 11.7) % 11.7 / 2 + 0.7, sc = 1 / zz; [[-1], [1]].forEach(function (q) { var tx = 98 + q[0] * (76 * sc) * (1.5 + rnd(i, 4) * 0.5), ty = 54 + sc * 38; line(tx, ty, tx, ty - 60 * sc, [110, 74, 48], Math.max(1, Math.round(5 * sc))); for (var j = 0; j < 5; j++) oval(tx, ty - (50 + j * 12) * sc, (16 - j * 2.4) * sc, 9 * sc, j % 2 ? [58, 98, 60] : [74, 114, 66]); }); }
    b.pillars(); b.mirrorEyes(44, 9, { blink: p.blink || 0, scar: true }); b.dash({ clock: '10:31', speed: 0.5, rev: 0.4 }); if (p.rice) { poly([[15, 90], [21, 90], [31, 107], [5, 107]], [246, 244, 234]); rect(12, 99, 13, 9, [28, 40, 36]); } b.wheelAndHands(0);
  };
  X.K = { BG: BG, shoji: shoji, floorBoards: floorBoards, folk: folk, folkFig: folkFig, kidFig: kidFig, manFig: manFig, small: small, vignette: vignette, withCast: withCast, YEL: YEL, sky: sky, tray: tray };
})(typeof window !== 'undefined' ? window : globalThis);
