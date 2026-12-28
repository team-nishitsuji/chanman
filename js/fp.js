/* チャンマンの謎 — first-person colour shots. A tiny software painter: 192x112 pixels, a fixed set of colours, no image files.
   Every shot is a pure function of its parameters, so it can be drawn (and checked) outside a browser too. */
(function (root) {
  'use strict';
  var W = 192, H = 112, N = W * H;
  var R = new Float32Array(N), G = new Float32Array(N), B = new Float32Array(N);

  // ------------------------------------------------------------------ the colours
  var PAL = ('05060a 0a0d14 10151f 18202e 222d40 304058 456078 6b8aa0 9fb8c4 d4e2e2 ' + // night and rain
    '14100e 231a15 38281d 523a26 72522f 96703c ' +                                        // wood, bark
    '0c1512 14241c 1f3827 305036 4d6e42 7d9455 ' +                                        // cedar, moss
    '6e3f10 a35f14 d68a22 f5b83c ffdc78 fff4c8 ' +                                        // lamp light
    '7a4634 a86a4c cf9470 e8bb92 f8dcb8 ' +                                                // skin
    '141a3a 1e2a58 2c3e7c 4a62a4 ' +                                                       // indigo
    '4a0f14 8c1c1e cc3a2c ' +                                                              // red
    '2a2a30 45454c 68686e 94948f c4c2b6 f0ece0 ' +                                         // neutral
    '1c5a4a 3fb890 a8f0c8 b89018 8a7a48 5c5232 1f3f42 356468 5f9490 a2c8bc c08a58 e0b070').split(' ').map(function (h) { return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; });
  var GREY = ['060607', '0c0c0d', '151516', '1f1f21', '2b2b2e', '3a3a3d', '4e4e52', '66666a', '838387', 'a3a3a7', 'c6c6c9', 'e8e8ea'].map(function (h) { return parseInt(h.slice(0, 2), 16); });
  var LUT = new Uint8Array(32768);
  (function () {
    for (var i = 0; i < 32768; i++) {
      var r = (i >> 10) * 8 + 4, g = (i >> 5 & 31) * 8 + 4, b = (i & 31) * 8 + 4, best = 0, bd = 1e9;
      for (var k = 0; k < PAL.length; k++) { var p = PAL[k], dr = r - p[0], dg = g - p[1], db = b - p[2], rm = (r + p[0]) / 512, d = (2 + rm) * dr * dr + 4 * dg * dg + (3 - rm) * db * db; if (d < bd) { bd = d; best = k; } }
      LUT[i] = best;
    }
  })();
  var BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(function (v) { return v / 16 - 0.47; });

  // ------------------------------------------------------------------ brushes
  function c3(h) { return typeof h === 'string' ? [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)] : h; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function mix(a, b, k) { return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]; }
  function rnd(i, k) { var v = Math.sin(i * 127.1 + (k || 0) * 311.7) * 43758.5453; return v - Math.floor(v); }
  function px(x, y, c, a) {
    x |= 0; y |= 0; if (x < 0 || y < 0 || x >= W || y >= H) return; var i = y * W + x;
    if (a == null || a >= 1) { R[i] = c[0]; G[i] = c[1]; B[i] = c[2]; return; }
    R[i] += (c[0] - R[i]) * a; G[i] += (c[1] - G[i]) * a; B[i] += (c[2] - B[i]) * a;
  }
  function add(x, y, c, a) { x |= 0; y |= 0; if (x < 0 || y < 0 || x >= W || y >= H) return; var i = y * W + x; R[i] += c[0] * a; G[i] += c[1] * a; B[i] += c[2] * a; }
  function mul(x, y, k) { x |= 0; y |= 0; if (x < 0 || y < 0 || x >= W || y >= H) return; var i = y * W + x; R[i] *= k; G[i] *= k; B[i] *= k; }
  function rect(x, y, w, h, c, a) { c = c3(c); for (var j = Math.max(0, Math.round(y)), y1 = Math.min(H, Math.round(y + h)); j < y1; j++) for (var i = Math.max(0, Math.round(x)), x1 = Math.min(W, Math.round(x + w)); i < x1; i++) px(i, j, c, a); }
  function line(x0, y0, x1, y1, c, t, a) {
    c = c3(c); t = t || 1; var n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))) || 1, o = (t - 1) / 2;
    for (var i = 0; i <= n; i++) { var x = x0 + (x1 - x0) * i / n, y = y0 + (y1 - y0) * i / n; for (var q = 0; q < t; q++) for (var p = 0; p < t; p++) px(Math.round(x - o + p), Math.round(y - o + q), c, a); }
  }
  // ellipse. f(nx, ny, x, y) may give a colour for each pixel, or null to leave it
  function oval(cx, cy, rx, ry, c, f) {
    c = c && c3(c);
    for (var y = Math.floor(cy - ry); y <= cy + ry; y++) for (var x = Math.floor(cx - rx); x <= cx + rx; x++) {
      var nx = (x - cx) / rx, ny = (y - cy) / ry; if (nx * nx + ny * ny > 1) continue;
      var cc = f ? f(nx, ny, x, y) : c; if (cc) px(x, y, c3(cc));
    }
  }
  function poly(pts, c, a, f) {
    c = c && c3(c); var y0 = 1e9, y1 = -1e9; pts.forEach(function (p) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); });
    for (var y = Math.max(0, Math.floor(y0)); y <= Math.min(H - 1, y1); y++) {
      var xs = [];
      for (var i = 0; i < pts.length; i++) { var p = pts[i], q = pts[(i + 1) % pts.length], yy = y + 0.5; if ((p[1] <= yy) !== (q[1] <= yy)) xs.push(p[0] + (yy - p[1]) / (q[1] - p[1]) * (q[0] - p[0])); }
      xs.sort(function (m, n) { return m - n; });
      for (i = 0; i + 1 < xs.length; i += 2) for (var x = Math.max(0, Math.round(xs[i])); x < Math.min(W, Math.round(xs[i + 1])); x++) px(x, y, f ? c3(f(x, y)) : c, a);
    }
  }
  function sprite(x, y, rows, key) { rows.forEach(function (r, j) { for (var i = 0; i < r.length; i++) { var c = key[r[i]]; if (c) px(x + i, y + j, c3(c)); } }); }
  function clear(c) { c = c3(c); R.fill(c[0]); G.fill(c[1]); B.fill(c[2]); }
  function glow(cx, cy, r, c, a, y0, y1) { c = c3(c); for (var y = Math.max(y0 || 0, Math.floor(cy - r)); y < Math.min(y1 || H, cy + r); y++) for (var x = Math.max(0, Math.floor(cx - r)); x < Math.min(W, cx + r); x++) { var d = Math.hypot(x - cx, y - cy) / r; if (d < 1) add(x, y, c, a * (1 - d) * (1 - d)); } }
  var DIG = { 0: '757', 1: '262', 2: '717' };
  var FONT = { '0': ['###', '#.#', '#.#', '#.#', '###'], '1': ['.#.', '##.', '.#.', '.#.', '###'], '2': ['###', '..#', '###', '#..', '###'], '3': ['###', '..#', '###', '..#', '###'], '9': ['###', '#.#', '###', '..#', '###'], '8': ['###', '#.#', '###', '#.#', '###'], ':': ['.', '#', '.', '#', '.'] };
  function digits(x, y, s, c) { for (var i = 0; i < s.length; i++) { var f = FONT[s[i]]; if (!f) continue; sprite(x, y, f, { '#': c }); x += f[0].length + 1; } }

  // ------------------------------------------------------------------ the road at night
  var HY = 43, NEAR = 86;
  var LAMP = [255, 226, 160];
  function road(p) {
    var hy = HY + (p.bump || 0), t = p.t, dist = p.dist, curve = p.curve || 0, lat = p.lat || 0, yaw = p.yaw || 0;
    function cxAt(s) { return 98 - lat * 74 * s + curve * 78 * Math.pow(1 - s, 2.4) - yaw * 60 * (1 - s * 0.55); }
    function light(x, s) { // what the two headlamps reach
      var z = 1 / s, w = 1 - Math.pow(Math.abs(x - 98) / (26 + 96 * s), 2.2); if (w <= 0) return 0;
      return w * clamp((z - 0.9) * 0.9, 0.2, 1) * clamp(1.25 - z / 13, 0, 1);
    }
    // sky, and the ridge
    for (var y = 0; y < hy + 2; y++) for (var x = 0; x < W; x++) px(x, y, mix([9, 13, 22], [26, 36, 52], y / hy));
    if (p.lightning) for (y = 0; y < hy + 2; y++) for (x = 0; x < W; x++) add(x, y, [120, 140, 190], p.lightning * (0.4 + 0.6 * y / hy));
    var sh = (p.heading || 0) * 60 + curve * 40 - yaw * 60;
    for (x = 0; x < W; x++) {
      var u = x - sh, h1 = 17 + Math.sin(u * 0.021) * 9 + Math.sin(u * 0.053 + 1) * 4; for (y = Math.round(hy - h1); y < hy + 2; y++) px(x, y, [16, 23, 34]);
      var saw = ((u % 9) + 9) % 9, id = Math.floor(u / 9), top = 8 + rnd(id, 3) * 12 - Math.abs(saw - 4.5) * 1.9; for (y = Math.round(hy - top); y < hy + 2; y++) px(x, y, [11, 19, 22]);
    }
    // ground, line by line
    for (y = Math.ceil(hy + 1); y < 92; y++) {
      var s = (y - hy) / (NEAR - hy), z = 1 / s, cx = cxAt(s), half = 74 * s + 1, d = dist + z * 2.2;
      for (x = 0; x < W; x++) {
        var e = (x - cx) / half, ae = Math.abs(e), L = light(x, s), c, fog = clamp((z - 4) / 9, 0, 1);
        if (ae < 1) {
          var wet = rnd(Math.floor(d * 5) * 7 + Math.floor((e + 2) * 9), 5);
          c = [30 + wet * 9, 33 + wet * 9, 42 + wet * 10];
          c = mix(c, [130 + wet * 46, 120 + wet * 42, 100 + wet * 32], L * 0.62);
          if (Math.abs(ae - 0.42) < 0.1) c = mix(c, [150, 160, 170], 0.10 + L * 0.16); // water in the wheel tracks
          if (ae > 0.9 && ae < 0.955) c = mix([90, 96, 100], [246, 242, 226], L);
          if (Math.abs(e) < 0.022 + 0.004 / s) c = mix([112, 76, 24], [255, 188, 60], L);
        } else {
          var g = rnd(Math.floor(d * 3) * 13 + Math.floor(x / 2), 9);
          c = mix([12 + g * 8, 20 + g * 12, 19 + g * 7], [66 + g * 46, 80 + g * 50, 38 + g * 18], L * 0.8 * (ae < 2.4 ? 1 : 0.6));
        }
        px(x, y, mix(c, [44, 54, 68], fog * 0.55));
      }
    }
    // what stands beside the road, far to near
    var list = [], SP = 3.1, first = Math.floor(dist / SP);
    for (var i = first; i < first + 13; i++) [-1, 1].forEach(function (sd) {
      var z2 = (i * SP + (sd > 0 ? 1.4 : 0) - dist) / 2.2; if (z2 < 0.72 || z2 > 16) return;
      list.push({ z: z2, k: 'tree', sd: sd, off: 1.55 + rnd(i, sd + 2) * 0.9, w: 0.85 + rnd(i, sd + 4) * 0.5, id: i * 2 + sd });
    });
    for (i = Math.floor(dist / 5.2); i < dist / 5.2 + 7; i++) { var zp = (i * 5.2 - dist) / 2.2; if (zp > 0.7 && zp < 16) list.push({ z: zp, k: 'post', sd: 1 }); }
    if (p.sign != null) { var zs = (p.sign - dist) / 2.2; if (zs > 0.75 && zs < 16) list.push({ z: zs, k: 'sign', sd: -1 }); }
    list.sort(function (a, b) { return b.z - a.z; });
    // guard rail on the valley side
    for (var zz = 15; zz > 0.86; zz *= 0.992) { var sr = 1 / zz, yr = hy + sr * (NEAR - hy), xr = cxAt(sr) + (74 * sr + 1) * 1.14; if (xr > W + 4) continue; var Lr = light(xr - 10 * sr, sr); for (var q = 0; q < Math.max(1, 6 * sr); q++) px(Math.round(xr), Math.round(yr - 15 * sr + q), mix(mix([46, 54, 66], [236, 232, 214], Lr), [50, 60, 74], clamp((zz - 5) / 14, 0, 0.7))); }
    list.forEach(function (o) {
      var s = 1 / o.z, y0 = hy + s * (NEAR - hy), half = 74 * s + 1, cx = cxAt(s), fog = clamp((o.z - 4) / 12, 0, 0.8), x, y;
      if (o.k === 'tree') {
        var tx = cx + o.sd * half * o.off, tw = Math.max(1, 15 * s * o.w), th = 190 * s, Lt = light(tx - o.sd * tw, s) * 1.1;
        for (x = Math.round(tx - tw / 2); x < tx + tw / 2; x++) {
          var u2 = (x - tx) / tw + 0.5, side = o.sd < 0 ? u2 : 1 - u2;
          for (y = Math.max(0, Math.round(y0 - th)); y < y0; y++) {
            var gr = rnd(Math.floor(u2 * 7) * 3 + Math.floor((y0 - y) / (9 * s + 1)) * 0.0 + o.id, 7), up = clamp(1.25 - (y0 - y) / (120 * s), 0.12, 1);
            var c = mix([18, 17, 20], [156, 108, 62], Lt * up * (0.35 + 0.65 * side)); if (gr > 0.62) c = mix(c, [8, 9, 12], 0.4);
            px(x, y, mix(c, [36, 46, 60], fog));
          }
        }
        // hanging boughs
        var by = y0 - 74 * s; for (var b = 0; b < 9; b++) { var bw = (10 + rnd(o.id, b) * 16) * s * 1.6, bx = tx + (rnd(o.id, b + 20) - 0.5) * 22 * s, yy = by - b * 11 * s; if (yy < -8) break; for (var r2 = 0; r2 < Math.max(1, 9 * s); r2++) { var ww = bw * (0.35 + r2 / Math.max(1, 9 * s)); for (x = Math.round(bx - ww); x < bx + ww; x++) if (rnd(x * 3 + r2, o.id) > 0.2) px(x, Math.round(yy + r2), mix(mix([12, 24, 22], [48, 78, 44], Lt * 0.6 * clamp(1 - b / 5, 0, 1)), [30, 42, 52], fog)); } }
      } else if (o.k === 'post') {
        var xx = cx + half * 1.09, w = Math.max(1, 2.6 * s), Lp = light(xx - 10, s); rect(xx, y0 - 19 * s, w, 19 * s, mix([60, 66, 74], [226, 224, 210], Lp)); rect(xx, y0 - 18 * s, w, Math.max(1, 3 * s), mix([110, 60, 16], [255, 170, 50], clamp(Lp * 1.6, 0, 1)));
      } else {
        var sx = cx - half * 1.26, sz = 13 * s, Ls = clamp(light(sx + 14, s) * 1.7, 0.2, 1); rect(sx - Math.max(1, s), y0 - 36 * s, Math.max(1, 2 * s), 36 * s, mix([40, 44, 50], [180, 180, 172], Ls));
        poly([[sx, y0 - 36 * s - sz], [sx + sz, y0 - 36 * s], [sx, y0 - 36 * s + sz], [sx - sz, y0 - 36 * s]], mix([92, 70, 16], [255, 204, 50], Ls));
        if (sz > 3) { var kc = [16, 16, 18]; line(sx + sz * 0.3, y0 - 36 * s + sz * 0.45, sx + sz * 0.3, y0 - 36 * s - sz * 0.1, kc, Math.max(1, Math.round(1.6 * s))); line(sx + sz * 0.3, y0 - 36 * s - sz * 0.1, sx - sz * 0.35, y0 - 36 * s - sz * 0.1, kc, Math.max(1, Math.round(1.6 * s))); line(sx - sz * 0.45, y0 - 36 * s - sz * 0.1, sx - sz * 0.05, y0 - 36 * s - sz * 0.42, kc, 1); line(sx - sz * 0.45, y0 - 36 * s - sz * 0.1, sx - sz * 0.05, y0 - 36 * s + sz * 0.22, kc, 1); }
      }
    });
    // spray standing in the beams
    for (y = Math.round(hy - 9); y < 74; y++) for (x = 0; x < W; x++) { var dx = (x - 98) / 62, dy = (y - hy - 7) / 17, f = 1 - dx * dx - dy * dy; if (f > 0) add(x, y, [92, 88, 70], f * 0.42); }
    return { hy: hy };
  }
  function rainAhead(p, amount) {
    var hy = HY - 6, t = p.t, n = Math.round(150 * amount);
    for (var i = 0; i < n; i++) {
      var sp = 1.5 + rnd(i, 1) * 1.6, k = t * sp + rnd(i, 2), cyc = Math.floor(k), r = k - cyc, an = rnd(i, 3 + cyc % 17) * 6.283; r = r * r;
      var ca = Math.cos(an), sa = Math.sin(an) * 0.8 + 0.18, d = 6 + r * 118, L = 1.5 + r * 11;
      var x = 98 + ca * d, y = hy + sa * d; if (y > 90) continue;
      var lit = clamp(1 - Math.abs(ca) * 0.55, 0.2, 1) * (y > hy - 20 ? 1 : 0.55);
      line(x, y, x + ca * L, y + sa * L + 1, mix([80, 100, 122], [226, 232, 226], lit), 1, 0.28 + r * 0.42);
    }
  }
  // drops on the glass, until the blade comes past. blade angles run 0..1 across the sweep and back
  var WP = 1.05;
  function wiperAt(t) { var k = (t / WP) % 1; return k < 0 ? 0 : 0.5 - 0.5 * Math.cos(k * 6.2832); }
  var PIV = [[62, 92], [136, 92]], A0 = 3.32, A1 = 5.35; // both blades lie to the left at rest and sweep up and over to the right
  function drops(t, amount, still) {
    for (var i = 0; i < 170 * amount; i++) {
      var cell = still ? 0 : Math.floor(t / WP * 2), x = rnd(i, 11) * W, y = rnd(i, 12) * 88, age = 9;
      if (!still) {
        PIV.forEach(function (pv) { // time since the nearest blade wiped this spot
          var dx = x - pv[0], dy = y - pv[1], rr = Math.hypot(dx, dy); if (rr > 72 || rr < 8) return; var a = Math.atan2(dy, dx); if (a < 0) a += 6.2832; var u = (a - A0) / (A1 - A0); if (u < 0 || u > 1) return;
          var ph = Math.acos(1 - 2 * u) / 6.2832, k = (t / WP) % 1, a1 = k - ph, a2 = k - (1 - ph); if (a1 < 0) a1 += 1; if (a2 < 0) a2 += 1; age = Math.min(age, Math.min(a1, a2) * WP);
        });
      }
      if (rnd(i, 13) * 0.62 > age) continue;
      var big = rnd(i, 14) > 0.72, run = still ? (t * (4 + rnd(i, 15) * 16)) % 60 * (big ? 1 : 0) : 0; y = (y + run) % 88;
      var ix = y * W | 0;
      px(x, y, [206, 220, 222], 0.6); px(x, y + 1, [60, 78, 96], 0.55); if (big) { px(x + 1, y, [150, 172, 184], 0.6); px(x + 1, y + 1, [44, 58, 76], 0.6); if (still) for (var q = 1; q < 9; q++) px(x, y - q, [120, 144, 160], 0.32 * (1 - q / 9)); }
    }
  }
  function blades(u) { PIV.forEach(function (pv) { var a = A0 + (A1 - A0) * u, x1 = pv[0] + Math.cos(a) * 70, y1 = pv[1] + Math.sin(a) * 70, xm = pv[0] + Math.cos(a) * 22, ym = pv[1] + Math.sin(a) * 22; line(pv[0], pv[1], x1, y1, [9, 10, 14], 2); line(xm, ym - 1, x1, y1 - 1, [44, 50, 60], 1); }); }

  // ------------------------------------------------------------------ inside the car
  var SKIN = [[122, 70, 52], [168, 106, 76], [207, 148, 112], [232, 187, 146], [248, 220, 184]];
  function mirrorEyes(x, y, m) { // the strip of face in the rear-view mirror. m: {blink 0..1, look -1..1, tilt}
    var w = 52, h = 17, t = m.tilt || 0, i, j;
    line(x + w / 2 + 3, 0, x + w / 2, y, [16, 17, 22], 3);
    for (j = -2; j < h + 2; j++) for (i = -2; i < w + 2; i++) { var yy = y + j + Math.round((i - w / 2) * t); if ((i === -2 || i === w + 1) && (j < 1 || j > h - 2)) continue; var edge = i < 0 || j < 0 || i >= w || j >= h; px(x + i, yy, edge ? (j === -2 ? [122, 130, 140] : j === -1 || i < 0 ? [74, 80, 92] : [40, 43, 52]) : [24, 30, 42]); }
    function P(i, j, c, a) { if (i < 0 || j < 0 || i >= w || j >= h) return; px(x + i, y + j + Math.round((i - w / 2) * t), c3(c), a); }
    // the back window behind him, with rain
    for (i = 0; i < w; i++) for (j = 0; j < h; j++) { var f = Math.abs(i - 26) / 24; if (f < 1) { var c = SKIN[3]; if (j < 3 || f > 0.9) c = SKIN[2]; if (f > 0.96) c = SKIN[1]; if (j > 9 && Math.abs(i - 26) < 3) c = i > 26 ? SKIN[2] : SKIN[3]; if (j > 11 && f > 0.7) c = SKIN[2]; P(i, j, mix(c, [70, 60, 70], 0.2)); } else P(i, j, rnd(i, j) > 0.9 ? [70, 88, 106] : [22, 30, 44]); }
    for (i = 1; i < 52; i++) { var hh = 2 + Math.round(rnd(i, 31) * 2 + (Math.abs(i - 22) > 15 ? 2 : 0)); for (j = 0; j < hh; j++) P(i, j, i % 5 === 0 ? [56, 42, 38] : [34, 26, 26]); }
    [[15, -1], [37, 1]].forEach(function (e) {
      var ex = e[0], lk = Math.round((m.look || 0) * 2), bl = m.blink || 0, sd = e[1];
      for (i = -5; i <= 5; i++) P(ex + i, 5 + (Math.abs(i) > 3 ? 1 : 0) - (i * sd < -3 ? 0 : 0), [44, 32, 30]); for (i = -4; i <= 4; i++) P(ex + i, 6, [70, 50, 44]);
      if (bl > 0.6) { for (i = -5; i <= 5; i++) P(ex + i, 11 + (Math.abs(i) > 3 ? -1 : 0), [58, 34, 32]); return; }
      for (i = -5; i <= 5; i++) P(ex + i, 8 + (Math.abs(i) > 3 ? 1 : 0), [40, 26, 28]);
      for (j = 9; j < 12; j++) for (i = -4; i <= 4; i++) if (!(j === 11 && Math.abs(i) > 3)) { if (j < 9 + bl * 3) P(ex + i, j, SKIN[2]); else P(ex + i, j, Math.abs(i - lk) < 2 ? (i - lk === 0 ? [12, 10, 14] : [66, 44, 34]) : [226, 222, 210]); }
      if (bl < 0.3) P(ex + lk - 1, 9, [255, 255, 250]);
      for (i = -4; i <= 4; i++) P(ex + i, 12, SKIN[2]);
    });
    if (m.scar !== false) [[19, 3], [18, 4], [18, 5], [17, 6], [17, 7], [16, 8]].forEach(function (q) { P(q[0], q[1], [255, 236, 214]); P(q[0] + 1, q[1], [168, 90, 72]); }); // through his left brow (a mirror keeps left on the left)
    if (m.yellow) for (j = 7; j < h; j++) for (i = 46; i < w; i++) if (i - 46 >= (12 - j) * 0.8) P(i, j, (i + j) % 5 === 0 ? [160, 112, 30] : [214, 160, 44], 0.9 * m.yellow);
    for (i = 0; i < 14; i++) P(i + 34 - 0, Math.max(0, 3 - (i >> 2)), [150, 170, 184], 0.18);
  }
  function dash(p) {
    var y0 = 84; // the padded top, then the dark face of it
    for (var y = y0 - 3; y < H; y++) for (var x = 0; x < W; x++) { var top = y0 - 2 + Math.pow((x - 104) / 104, 2) * 4 - (x > 72 && x < 138 ? 4 * (1 - Math.pow((x - 105) / 33, 4)) : 0); if (y < top) continue; px(x, y, y < top + 1 ? [66, 74, 86] : y < top + 7 ? [30, 32, 40] : [17, 18, 24]); }
    // the clock, and the heater dials
    rect(36, 95, 29, 11, [8, 12, 14]); rect(37, 96, 27, 9, [10, 30, 28]); digits(41, 98, p.clock || '21:09', [150, 244, 196]); glow(51, 100, 20, [30, 130, 100], 0.3, 86);
    rect(36, 108, 29, 4, [26, 28, 34]); [41, 50, 59].forEach(function (x) { rect(x - 2, 108, 4, 3, [54, 58, 66]); px(x, 108, [214, 150, 60]); });
    // needles behind the wheel
    [[90, 1], [119, 0.8]].forEach(function (g, i) { oval(g[0], 97, 12, 10, [10, 11, 15]); for (var a = 0; a < 9; a++) { var an = 2.6 + a * 0.5; px(Math.round(g[0] + Math.cos(an) * 10), Math.round(97 + Math.sin(an) * 8), a > 6 && i ? [204, 58, 44] : [214, 168, 80]); } var v = 2.7 + (i ? (p.rev || 0.4) : (p.speed || 0) * 0.55) * 4; line(g[0], 98, g[0] + Math.cos(v) * 8, 98 + Math.sin(v) * 7, [245, 96, 50], 1); });
    if (p.warn) { rect(103, 91, 3, 3, [230, 50, 36]); glow(104, 92, 10, [200, 30, 20], 0.5, 84); }
  }
  function bouquet(x, y, fallen) { // a white paper cone on the seat beside him
    var P1 = [226, 224, 214], P2 = [176, 180, 182], P3 = [120, 130, 140];
    if (fallen) { poly([[x - 4, y + 20], [x + 26, y + 6], [x + 34, y + 16], [x - 2, y + 26]], P1); for (var k = 0; k < 7; k++) { oval(x + 30 + rnd(k, 1) * 9, y + 6 + rnd(k, 2) * 10, 3, 2.6, k % 2 ? [240, 238, 226] : [206, 208, 204]); } return; }
    poly([[x, y + 4], [x + 27, y], [x + 17, y + 34], [x + 4, y + 34]], P2); poly([[x, y + 4], [x + 13, y + 9], [x + 11, y + 34], [x + 4, y + 34]], P1); poly([[x + 27, y], [x + 18, y + 8], [x + 13, y + 34], [x + 17, y + 34]], P1);
    line(x + 13, y + 9, x + 11, y + 34, P3); line(x + 18, y + 8, x + 13, y + 34, P3);
    for (var i = 0; i < 8; i++) { var fx = x + 5 + i * 2.7, fy = y + 2 - Math.sin(i / 7 * 3.14) * 4 + (i % 2) * 2; oval(fx, fy, 2.7, 2.3, i % 3 === 1 ? [205, 210, 206] : [244, 242, 230]); px(fx, fy, [214, 190, 96]); }
    for (i = 0; i < 4; i++) line(x + 5 + i * 6, y + 5, x + 9 + i * 3, y + 10, [46, 84, 52]);
    rect(x + 5, y + 21, 11, 2, [90, 100, 116]);
  }
  function wheelAndHands(a, grip) {
    var cx = 105, cy = 123, r = 37, i;
    for (i = 0; i < 260; i++) { var an = i / 260 * 6.2832; for (var q = 0; q < 5; q++) px(Math.round(cx + Math.cos(an) * (r - q)), Math.round(cy + Math.sin(an) * (r - q) * 0.98), q === 0 ? [78, 84, 96] : q === 4 ? [8, 9, 12] : [32, 34, 42]); }
    [-0.12, 3.26, 1.571].forEach(function (s) { var an = s + a; line(cx + Math.cos(an) * 8, cy + Math.sin(an) * 8, cx + Math.cos(an) * 33, cy + Math.sin(an) * 33, [30, 32, 40], 4); });
    oval(cx, cy, 13, 11, [36, 38, 47]); oval(cx, cy, 5, 4, [70, 74, 84]);
    if (grip === false) return;
    // hands ride the rim with it
    [[-2.62, -1], [-0.52, 1]].forEach(function (h) {
      var an = h[0] + clamp(a, -0.75, 0.75), hx = cx + Math.cos(an) * (r - 2), hy = cy + Math.sin(an) * (r - 2), sd = h[1], ex = cx + sd * 64, ey = 122;
      // sleeve: a pale shirt cuff, then the arm
      poly([[hx + sd * 4, hy - 2], [hx - sd * 1, hy + 9], [ex - sd * 14, ey + 6], [ex, ey - 8]], null, 1, function (x, y) { var k = (x * sd - hx * sd) / 60, n = ((x + y * 2) % 13 + 13) % 13; return n < 2 ? [146, 150, 148] : y < hy + 4 + k * 26 ? [214, 212, 198] : [172, 174, 168]; });
      line(hx + sd * 6, hy - 1, hx + sd * 1, hy + 10, [120, 126, 128], 2);
      oval(hx, hy + 2, 6.5, 6, null, function (nx, ny) { return ny > 0.45 ? SKIN[1] : nx * sd > 0.4 ? SKIN[2] : SKIN[3]; });
      for (var f = 0; f < 4; f++) { var fa = an + sd * (-0.17 + f * 0.092), fx = cx + Math.cos(fa) * (r - 1), fy = cy + Math.sin(fa) * (r - 1); line(fx, fy, cx + Math.cos(fa) * (r - 7), cy + Math.sin(fa) * (r - 7), SKIN[3], 2); px(Math.round(fx), Math.round(fy), SKIN[4]); px(Math.round(cx + Math.cos(fa + 0.05) * (r - 4)), Math.round(cy + Math.sin(fa + 0.05) * (r - 4)), SKIN[1]); }
    });
  }
  function pillars() {
    for (var y = 0; y < 90; y++) { var a = 181 + (90 - y) * 0.16 - 6, l = 3 - y * 0.05; for (var x = Math.round(a); x < W; x++) px(x, y, x < a + 1 ? [58, 64, 74] : [18, 19, 25]); for (x = 0; x < l; x++) px(x, y, [18, 19, 25]); }
    for (x = 0; x < W; x++) { var h = 3 + Math.pow((x - 96) / 96, 2) * 3; for (y = 0; y < h; y++) px(x, y, y > h - 1.4 ? [48, 53, 62] : [20, 21, 27]); }
    rect(118, 3, 34, 4, [28, 30, 38]); rect(118, 7, 34, 1, [54, 58, 68]); // sun visor
  }
  function cracks(cx, cy, k, n) {
    for (var i = 0; i < n; i++) {
      var an = i / n * 6.2832 + rnd(i, 41) * 0.4, x = cx, y = cy, L = (26 + rnd(i, 42) * 62) * k, seg = 5;
      for (var j = 0; j < seg; j++) { var x2 = x + Math.cos(an) * L / seg, y2 = y + Math.sin(an) * L / seg; if (y2 > 86) break; line(x, y, x2, y2, [214, 226, 226], 1, 0.75 - j * 0.1); line(x + 1, y + 1, x2 + 1, y2 + 1, [14, 18, 26], 1, 0.5); if (j === 1 || j === 2) { var a3 = an + 6.2832 / n; line(x2, y2, cx + Math.cos(a3) * L * (j + 1) / seg, Math.min(86, cy + Math.sin(a3) * L * (j + 1) / seg), [170, 188, 194], 1, 0.4); } x = x2; y = y2; an += (rnd(i * 7 + j, 43) - 0.5) * 0.5; }
    }
  }
  function bark(x0, x1, y0, y1, lx, ly, lr, base) { // a big trunk, lit from one spot
    for (var x = Math.max(0, Math.floor(x0)); x < Math.min(W, x1); x++) for (var y = Math.max(0, y0); y < Math.min(H, y1); y++) {
      var u = (x - x0) / (x1 - x0), wv = Math.sin(y * 0.11 + Math.floor(u * 11)) * 1.2, g = rnd(Math.floor(u * 26 + wv), 7), rd = Math.sin(u * 3.1416), L = clamp(1 - Math.hypot(x - lx, (y - ly) * 0.8) / lr, 0, 1);
      var c = mix([15, 14, 19], [196, 138, 78], (base || 0.05) + L * 0.72 * (0.3 + 0.7 * rd)); if (g > 0.68) c = mix(c, [10, 9, 12], 0.55); else if (g < 0.16) c = mix(c, [90, 112, 60], 0.3 * L + 0.05); px(x, y, c);
    }
  }

  var SHOT = {
    // p: {t, dist, curve, lat, yaw, wheel, heading, speed, sign, clock, mirror, tree 0..1, bump, lightning}
    drive: function (p) {
      road(p);
      if (p.tree > 0) { var k = p.tree * p.tree, w = 9 + k * 120, x = 60 + k * 34, bot = 58 + k * 60; bark(x - w / 2, x + w / 2, 0, bot, x + 6, 46 + k * 10, 30 + w, 0.12); }
      rainAhead(p, 1); drops(p.t, 1); blades(wiperAt(p.t)); pillars();
      mirrorEyes(44, 9, p.mirror || {});
      dash(p); bouquet(2, 78); wheelAndHands(p.wheel || 0);
    },
    // after the crash. p: {t, clock, look, blink, noMirror}
    wake: function (p) {
      var t = p.t, x, y, i;
      for (y = 0; y < 92; y++) for (x = 0; x < W; x++) px(x, y, mix([8, 12, 21], [24, 34, 50], y / 80));
      for (x = 0; x < W; x++) { var saw = ((x % 13) + 13) % 13, top = 30 + rnd(Math.floor(x / 13), 3) * 22 - Math.abs(saw - 6.5) * 2.6; for (y = Math.round(64 - top); y < 92; y++) px(x, y, [10, 18, 22]); }
      for (y = 62; y < 92; y++) for (x = 0; x < W; x++) px(x, y, mix([13, 20, 22], [26, 34, 34], rnd(x * 3, y) * 0.8));
      // the inn, through the rain: eaves, paper windows, a lantern by the door
      var ix = 122; poly([[ix - 6, 40], [ix + 6, 31], [W, 29], [W, 41]], [21, 25, 34]); rect(ix, 41, W - ix, 25, [28, 22, 22]); line(ix - 6, 40, W, 41, [44, 50, 62], 1);
      [[ix + 23, 45], [ix + 40, 45]].forEach(function (w) { rect(w[0], w[1], 13, 13, [206, 128, 40]); rect(w[0] + 1, w[1] + 1, 11, 11, [246, 190, 86]); for (var j = 3; j < 13; j += 4) line(w[0] + j, w[1], w[0] + j, w[1] + 12, [96, 56, 26]); line(w[0], w[1] + 6, w[0] + 12, w[1] + 6, [96, 56, 26]); });
      rect(ix + 7, 46, 11, 20, [120, 70, 26]); rect(ix + 8, 47, 9, 19, [226, 152, 60]); rect(ix + 7, 46, 11, 5, [30, 40, 78]); for (i = 0; i < 3; i++) rect(ix + 10 + i * 3, 46, 1, 5, [16, 20, 40]);
      var lx = ix + 2, ly = 52 + Math.round(Math.sin(t * 1.3)); oval(lx, ly, 3, 4, [255, 214, 116]); rect(lx - 2, ly - 5, 4, 1, [40, 24, 18]); rect(lx - 2, ly + 4, 4, 1, [40, 24, 18]);
      glow(lx, ly, 30, [255, 150, 50], 0.5, 0, 92); glow(ix + 30, 52, 44, [220, 120, 40], 0.24, 0, 92);
      for (y = 66; y < 88; y++) for (x = ix - 6; x < W; x++) { var rf = rnd(x, 5) * 0.7 + rnd(x >> 1, (y >> 1) + Math.floor(t * 4)) * 0.5; if (rf > 0.55) add(x, y, [226, 140, 54], 0.5 * (1 - (y - 66) / 22) * (Math.abs(x - ix - 12) < 9 || x > ix + 22 ? 1 : 0.35)); }
      // the cedar he hit
      var fl = 0.92 + 0.08 * Math.sin(t * 9) * (rnd(Math.floor(t * 5), 1) > 0.7 ? 1 : 0);
      bark(18, 84, 0, 84, 62, 66, 66 * fl, 0.07); glow(66, 72, 34, [255, 214, 140], 0.32 * fl, 40, 88);
      // the bonnet, bent up against it, and its steam
      poly([[28, 86], [40, 70], [64, 63], [84, 68], [116, 78], [150, 86], [150, 92], [28, 92]], null, 1, function (xx, yy) { var e = yy < 74 - Math.abs(xx - 66) * 0.02; return ((xx + yy * 2) % 23 < 2) ? [31, 63, 66] : e ? [95, 148, 144] : [53, 100, 104]; });
      line(40, 70, 64, 63, [162, 200, 188], 1); line(64, 63, 84, 68, [162, 200, 188], 1); line(66, 64, 74, 86, [24, 44, 48], 2); line(84, 68, 116, 78, [95, 148, 144], 1);
      for (i = 0; i < 26; i++) { var sk = (t * 0.22 + rnd(i, 51)) % 1, sx = 62 + rnd(i, 52) * 24 + Math.sin(t + i) * 3 + sk * 14, sy = 68 - sk * 46, sr = 3 + sk * 7; for (var a = 0; a < 14; a++) add(sx + (rnd(i * 20 + a, 53) - 0.5) * sr * 2, sy + (rnd(i * 20 + a, 54) - 0.5) * sr * 1.4, [120, 130, 134], 0.2 * (1 - sk)); }
      for (i = 0; i < 90; i++) { var rx = rnd(i, 61) * 200, rk = (t * (2 + rnd(i, 62)) + rnd(i, 63)) % 1, ry = rk * 100 - 6; line(rx - rk * 5, ry, rx - rk * 5 - 1, ry + 6, [96, 118, 138], 1, 0.4); }
      drops(t, 1.1, true); cracks(66, 46, 1, 11); blades(0.62); pillars();
      if (!p.noMirror) mirrorEyes(60, 10, { blink: p.blink || 0, look: p.look || 0, tilt: 0.16 });
      dash({ clock: p.clock || '21:10', warn: Math.floor(t * 1.6) % 2 === 0, speed: 0, rev: 0 }); bouquet(-2, 82, true); wheelAndHands(0.34, false);
    },
    // his own two hands
    hands: function (p) {
      SHOT.wake({ t: p.t, noMirror: true }); for (var i = 0; i < N; i++) { R[i] *= 0.26; G[i] *= 0.28; B[i] *= 0.36; }
      [[62, -1], [130, 1]].forEach(function (h) {
        var x = h[0], sd = h[1], y = 72 + Math.round(Math.sin(p.t * 7 + sd) * 0.6), f;
        poly([[x - 12, y + 16], [x + 12, y + 16], [x + 18 + sd * 9, H + 2], [x - 18 + sd * 9, H + 2]], null, 1, function (xx, yy) { return ((xx * 2 + yy) % 17 < 2) ? [150, 152, 148] : (xx - x) * sd > 4 ? [176, 176, 168] : [220, 218, 204]; }); line(x - 13, y + 17, x + 13, y + 17, [130, 134, 134], 2);
        for (f = 0; f < 4; f++) { var fx = x - 10 + f * 6.4, top = y - 30 - [3, 7, 6, 1][sd < 0 ? f : 3 - f]; rect(fx - 1, top - 1, 7, 34, [66, 36, 32]); rect(fx, top, 5, 33, SKIN[3]); rect(fx + (sd > 0 ? 4 : 0), top, 1, 32, SKIN[2]); rect(fx + 1, top, 2, 5, SKIN[4]); rect(fx, top + 11, 5, 1, SKIN[2]); rect(fx, top + 20, 5, 1, SKIN[2]); }
        poly([[x - 13, y - 5], [x + 13, y - 5], [x + 12, y + 16], [x - 12, y + 16]], SKIN[3]); poly([[x - sd * 12, y + 14], [x - sd * 26, y - 6], [x - sd * 21, y - 11], [x - sd * 8, y + 2]], SKIN[3]); line(x - sd * 24, y - 8, x - sd * 12, y + 12, SKIN[1], 1);
        line(x - 9, y + 1, x + 8, y - 1, SKIN[1], 1); line(x - 8, y + 6, x + 5, y + 8, SKIN[2], 1); line(x - sd * 6, y - 1, x - sd * 5, y + 13, SKIN[2], 1); oval(x + sd * 5, y + 8, 5, 5, null, function (nx, ny) { return ny > 0 ? SKIN[2] : null; });
        for (f = 0; f < 5; f++) px(x - 8 + rnd(f, 71) * 18, y - 24 + rnd(f, 72) * 34, [206, 224, 226]);
      });
    },
    // the okami at the front door. p: {t, blink, talk, smile, bow, pause}
    okami: function (p) {
      var t = p.t, x, y, i, fl = 1 + Math.sin(t * 2.3) * 0.03 + Math.sin(t * 7.1) * 0.02, bow = p.bow || 0, dy = Math.round(bow * 9 + Math.sin(t * 1.5) * 0.6);
      // the hall: dark boards, a lattice of paper, a pillar
      for (y = 0; y < H; y++) for (x = 0; x < W; x++) { var d = Math.hypot((x - 40) / 120, (y - 54) / 92); px(x, y, mix([92, 58, 32], [18, 14, 18], clamp(d, 0, 1))); }
      for (x = 0; x < W; x += 24) line(x + 4, 0, x + 4, 84, [26, 18, 18], 1);
      rect(120, 8, 72, 70, [40, 26, 22]); for (i = 0; i < 4; i++) for (var j = 0; j < 4; j++) { var gx = 123 + i * 17, gy = 11 + j * 16.5; for (y = gy; y < gy + 14; y++) for (x = gx; x < gx + 15; x++) px(x, Math.round(y), mix([224, 160, 80], [58, 38, 30], clamp((x - 118) / 74 + rnd(i * 4 + j, 81) * 0.1, 0, 1))); }
      rect(0, 78, W, 3, [54, 34, 24]); for (y = 81; y < H; y++) for (x = 0; x < W; x++) px(x, y, mix([98, 60, 32], [24, 17, 18], clamp(Math.abs(x - 50) / 120 + (y - 81) / 90, 0, 1)));
      rect(0, 0, 13, H, [34, 23, 21]); rect(12, 0, 1, H, [82, 52, 32]);
      // the paper lantern she holds up
      var lx = 40, ly = 58 + dy * 0.4; 
      // kimono
      var K1 = [28, 40, 86], K2 = [44, 62, 124], K3 = [18, 24, 56], cx = 104, sy = 63 + dy;
      poly([[cx - 11, sy], [cx + 11, sy], [cx + 33, sy + 9], [cx + 42, H + 2], [cx - 42, H + 2], [cx - 33, sy + 9]], null, 1, function (xx, yy) { var s = (xx - cx) / 42, k = clamp(0.55 - s * 0.75, 0, 1); var c = mix(K3, K2, k); if (((xx + yy) % 11 === 0) && ((xx - yy + 220) % 11 === 0)) c = mix(c, [150, 168, 206], 0.55); return c; });
      // left sleeve reaching for the lantern
      poly([[cx - 30, sy + 10], [cx - 20, sy + 30], [lx + 17, ly + 40], [lx + 9, ly + 26], [lx + 12, ly + 6]], null, 1, function (xx, yy) { return mix(K2, K1, clamp((xx - 50) / 34, 0, 1)); }); line(cx - 31, sy + 11, lx + 12, ly + 7, [96, 118, 176], 1); line(cx - 20, sy + 30, lx + 18, ly + 40, K3, 1);
      rect(lx + 10, ly + 6, 4, 20, [230, 226, 214]);
      // collar and sash
      poly([[cx - 11, sy], [cx - 6, sy - 2], [cx + 7, sy + 22], [cx + 2, sy + 28]], [236, 232, 218]); poly([[cx + 11, sy], [cx + 6, sy - 2], [cx - 8, sy + 24], [cx - 2, sy + 29]], [214, 210, 198]);
      poly([[cx - 16, sy + 1], [cx - 10, sy], [cx + 4, sy + 28], [cx - 4, sy + 30]], K2); poly([[cx + 16, sy + 1], [cx + 10, sy], [cx - 6, sy + 30], [cx + 4, sy + 30]], K1); line(cx + 10, sy, cx - 5, sy + 29, K3, 1); line(cx - 10, sy, cx - 1, sy + 18, [98, 120, 178], 1);
      for (y = sy + 30; y < H + 1; y++) for (x = cx - 27; x < cx + 28; x++) { var ob = mix([196, 144, 62], [104, 66, 34], clamp((x - cx + 27) / 54, 0, 1)); if ((x + y * 3) % 12 < 2) ob = mix(ob, [240, 206, 130], 0.4); px(x, y, ob); } rect(cx - 27, sy + 37, 55, 2, [150, 44, 40]);
      // neck, head
      poly([[cx - 6, sy - 8], [cx + 6, sy - 8], [cx + 8, sy + 2], [cx, sy + 13], [cx - 8, sy + 2]], null, 1, function (xx) { return xx > cx + 1 ? SKIN[1] : SKIN[2]; });
      var hy = 40 + dy, HR = [38, 32, 36], HS = [84, 74, 78];
      oval(cx + 1, hy - 21, 11, 8, null, function (nx, ny) { return ny < -0.3 && nx < 0.1 ? HS : HR; }); oval(cx, hy - 5, 20.5, 20, HR);
      oval(cx, hy + 2, 15.5, 20, null, function (nx, ny, xx) { var k = nx * 0.8 + 0.5 + ny * 0.12; return ny > 0.95 ? SKIN[2] : k < 0.5 ? mix(SKIN[4], SKIN[3], clamp(k * 1.6, 0, 1)) : mix(SKIN[3], SKIN[2], clamp((k - 0.5) * 1.5, 0, 1)); });
      // hair drawn up from the forehead, a few grey strands, a comb
      for (y = hy - 25; y < hy - 1; y++) for (x = cx - 21; x < cx + 22; x++) { var nx = (x - cx) / 20.5, ny = (y - hy + 5) / 20; if (nx * nx + ny * ny > 1) continue; var brow = hy - 11 + Math.pow(Math.abs(x - cx) / 14, 3) * 11; if (y < brow) px(x, y, (Math.abs((x - cx) * 0.9 + (y - hy) * 0.35 * (x < cx ? 1 : -1)) % 5 < 1 && y > hy - 23) ? (x < cx ? [122, 112, 114] : HS) : HR); }
      oval(cx - 19, hy + 2, 3, 6, HR); oval(cx + 19, hy + 2, 3, 6, HR); oval(cx - 16.5, hy + 5, 2.4, 4, SKIN[3]); oval(cx + 16.5, hy + 5, 2.4, 4, SKIN[1]);
      line(cx + 8, hy - 22, cx + 17, hy - 27, [196, 144, 62], 2); oval(cx + 18, hy - 28, 2.4, 2.4, [204, 58, 44]);
      // face
      var bl = p.blink || 0, sm = p.smile == null ? 1 : p.smile;
      [[-7, -1], [7, 1]].forEach(function (e) {
        var ex = cx + e[0], ey = hy + 2; for (var b2 = -4; b2 <= 4; b2++) px(ex + b2, hy - 5 + (Math.abs(b2) > 2 ? 1 : 0), [112, 78, 66]);
        if (bl > 0.5 || bow > 0.5) { for (var q = -3; q <= 3; q++) px(ex + q, ey + 1 + (Math.abs(q) > 2 ? -1 : 0), [66, 38, 36]); }
        else { for (q = -4; q <= 4; q++) px(ex + q, ey - 1 + (Math.abs(q) > 2 ? 1 : 0), [48, 28, 28]); for (q = -3; q <= 3; q++) { px(ex + q, ey, Math.abs(q) < 2 ? [34, 22, 24] : [238, 230, 216]); if (Math.abs(q) < 3) px(ex + q, ey + 1, Math.abs(q) < 2 ? [58, 38, 34] : [224, 212, 198]); } px(ex - 1, ey, [255, 246, 220]); }
        line(ex - 2, ey + 4, ex + 2, ey + 4, SKIN[2], 1, 0.6); // the years
      });
      line(cx + 1, hy + 3, cx + 2, hy + 8, SKIN[2], 1); px(cx - 1, hy + 9, SKIN[1]); px(cx + 2, hy + 9, SKIN[1]);
      oval(cx - 10, hy + 9, 3.4, 2, null, function () { return [236, 176, 142]; });
      var mo = p.talk ? talkOf(t) : 0; mouthAt(cx, hy + 14, sm > 0.4 ? 'smile' : 'flat', mo, [150, 74, 62], SKIN[1]); if (!mo) line(cx - 2, hy + 15, cx + 2, hy + 15, [206, 134, 104], 1);
      line(cx - 3, hy + 18, cx + 3, hy + 18, SKIN[2], 1);
      // lantern on top of everything, and its light
      rect(lx + 1, ly - 24, 1, 10, [60, 38, 26]); line(lx + 1, ly - 24, lx + 14, ly - 20, [96, 62, 34], 2); line(lx + 14, ly - 20, lx + 14, ly + 6, [96, 62, 34], 2);
      oval(lx + 1, ly, 13, 15, null, function (nx, ny, xx, yy) { var rib = (yy - ly + 60) % 4 < 1, k = clamp(1.12 - Math.hypot(nx, ny * 0.8), 0, 1); return rib ? mix([176, 96, 28], [246, 190, 90], k) : mix([222, 140, 44], [255, 246, 206], k * 1.2); });
      rect(lx - 6, ly - 16, 15, 3, [36, 22, 20]); rect(lx - 6, ly + 13, 15, 3, [36, 22, 20]);
      sprite(lx - 5, ly - 4, ['...###.###...', '..#...#...#..', '.#...#.#...#.', '.#..#...#..#.', '.#..#...#..#.', '.#...#.#...#.', '..#...#...#..', '...###.###...'], { '#': [130, 44, 28] }); // the house mark: two rings, one laid over the other
      oval(lx + 14, ly + 7, 4, 5, null, function (nx) { return nx > 0.2 ? SKIN[2] : SKIN[4]; }); for (i = 0; i < 3; i++) line(lx + 11, ly + 5 + i * 2, lx + 15, ly + 5 + i * 2, SKIN[1], 1, 0.6);
      glow(lx + 1, ly, 70 * fl, [255, 166, 70], 0.34); glow(lx + 1, ly, 128, [220, 120, 50], 0.13);
      for (i = 0; i < N; i++) { var vx = (i % W - 84) / 118, vy = ((i / W | 0) - 56) / 84, v = clamp(1.32 - (vx * vx + vy * vy), 0.45, 1); R[i] *= v; G[i] *= v; B[i] *= v; }
    },
    black: function () { clear([4, 5, 8]); }
  };

  // ------------------------------------------------------------------ finishing: blur, eyelids, white-out, then the fixed colours
  // o: {mosaic px, lids 0 open..1 shut, white, dark, hue 0 grey..1 colour, from:[x,y] the point colour spreads from}
  function finish(out, o) {
    o = o || {}; var x, y, i, m = o.mosaic | 0;
    if (m > 1) for (y = 0; y < H; y += m) for (x = 0; x < W; x += m) { var r = 0, g = 0, b = 0, n = 0; for (var j = y; j < Math.min(H, y + m); j++) for (var k = x; k < Math.min(W, x + m); k++) { i = j * W + k; r += R[i]; g += G[i]; b += B[i]; n++; } r /= n; g /= n; b /= n; for (j = y; j < Math.min(H, y + m); j++) for (k = x; k < Math.min(W, x + m); k++) { i = j * W + k; R[i] = r; G[i] = g; B[i] = b; } }
    var lids = o.lids || 0, hue = o.hue == null ? 1 : o.hue, fr = o.from || [96, 56], reach = hue * 178, sx = o.sx || 0, sy = o.sy || 0;
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
      var qx = clamp(x + sx, 0, W - 1), qy = clamp(y + sy, 0, H - 1); i = (qy | 0) * W + (qx | 0);
      var rr = R[i], gg = G[i], bb = B[i];
      if (lids > 0) { var c = (1 - lids) * 74, e = c * (1 - Math.pow((x - 96) / 128, 2) * 0.8), q = Math.abs(y - 57) - e; if (q > 0) { rr = 12; gg = 6; bb = 8; } else if (q > -7) { var kk = -q / 7; rr = rr * kk + 26 * (1 - kk); gg = gg * kk + 10 * (1 - kk); bb = bb * kk + 12 * (1 - kk); } }
      if (o.dark) { rr *= 1 - o.dark; gg *= 1 - o.dark; bb *= 1 - o.dark; } if (o.white) { rr += (255 - rr) * o.white; gg += (252 - gg) * o.white; bb += (240 - bb) * o.white; }
      var by = BAYER[(y & 3) * 4 + (x & 3)], oi = (y * W + x) * 4, inCol = hue >= 1 || (hue > 0 && Math.hypot(x - fr[0], y - fr[1]) + by * 22 < reach);
      if (inCol) { var d = by * 11, p = PAL[LUT[(clamp(rr + d, 0, 255) >> 3) << 10 | (clamp(gg + d, 0, 255) >> 3) << 5 | clamp(bb + d, 0, 255) >> 3]]; out[oi] = p[0]; out[oi + 1] = p[1]; out[oi + 2] = p[2]; }
      else { var l = rr * 0.33 + gg * 0.55 + bb * 0.17 + by * 10, bi = 0, bd = 999; for (k = 0; k < 12; k++) { var dd = Math.abs(GREY[k] - l); if (dd < bd) { bd = dd; bi = k; } } out[oi] = GREY[bi]; out[oi + 1] = GREY[bi]; out[oi + 2] = GREY[bi] + 2; }
      out[oi + 3] = 255;
    }
  }
  // ------------------------------------------------------------------ mouths, for everyone. The opening always stays inside the lips, lip corner to lip corner, and is
  // nearly black with a row of teeth above it: a narrow dark red block that comes and goes under the lips reads as a tongue.
  // mt: flat|smile|sad|open. mo: 0 closed, 1 half open, 2 open
  var TALK = [1, 2, 1, 0, 1, 2, 0, 1, 1, 0, 2, 1, 0];
  function talkOf(t) { return TALK[Math.floor((t || 0) * 6.5) % TALK.length]; }
  function mouthAt(cx, my, mt, mo, lip, shade) {
    var IN = [38, 18, 22], TE = [236, 226, 208], i; cx = Math.round(cx); my = Math.round(my);
    function row(y, w, c) { for (i = -w; i <= w; i++) px(cx + i, y, c); }
    if (mt === 'open') { var h = mo === 1 ? 2 : 3; row(my - 1, 2, lip); row(my, 3, IN); for (var k = 1; k < h; k++) row(my + k, k === h - 1 ? 2 : 3, IN); px(cx - 4, my, lip); px(cx + 4, my, lip); row(my + h, 2, shade); return; }
    if (mt === 'smile') {
      px(cx - 5, my - 1, lip); px(cx + 5, my - 1, lip);
      if (!mo) { row(my, 4, lip); return; }
      row(my, 4, IN); row(my, 3, TE); if (mo === 1) { row(my + 1, 3, lip); return; }
      px(cx - 4, my, lip); px(cx + 4, my, lip); row(my + 1, 3, IN); row(my + 2, 2, lip); return;
    }
    if (mt === 'sad') { px(cx - 4, my + 1, lip); px(cx + 4, my + 1, lip); }
    row(my, 3, lip); if (!mo) return;
    if (mo === 1) { row(my, 3, IN); row(my + 1, 2, shade); return; }
    row(my - 1, 2, lip); row(my, 3, IN); row(my + 1, 2, IN); row(my + 2, 2, shade);
  }
  root.FPX = { W: W, H: H, draw: function (name, p, out, o) { SHOT[name](p || {}); finish(out, o); }, wiperPeriod: WP, SHOT: SHOT,
    b: { px: px, add: add, mul: mul, rect: rect, line: line, oval: oval, poly: poly, sprite: sprite, clear: clear, glow: glow, mix: mix, clamp: clamp, rnd: rnd, SKIN: SKIN, mouthAt: mouthAt, talkOf: talkOf, bark: bark, digits: digits, mirrorEyes: mirrorEyes, bouquet: bouquet, dash: dash, wheelAndHands: wheelAndHands, pillars: pillars, scale: function (kr, kg, kb) { for (var i = 0; i < N; i++) { R[i] *= kr; G[i] *= kg; B[i] *= kb; } } } };
})(typeof window !== 'undefined' ? window : globalThis);
