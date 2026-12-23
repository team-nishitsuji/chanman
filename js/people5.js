/* チャンマンの謎 — people as chunky pixel sprites, one sprite pixel per building pixel.
   Heads are hand-placed pixel templates; bodies are assembled from flat-coloured parts,
   each with its own dark outline, so arms and legs stay readable over the torso.
   All characters are original designs for this game. */
(function () {
  'use strict';
  var GR = W.GR, cache = {};
  var DARK = [1, 1, 2, 2, 2, 3, 3, 3, 4, 4, 4, 5];
  function cl(i) { return Math.max(0, Math.min(11, i)); }

  // ---- heads: 3 columns of back hair, then a 10-11 column skull facing right.
  // o outline  h hair  H hair shine  s skin  S skin shade/ear  e eye  m mouth  w white (glasses glare)  k cap  K cap shade
  var HEADS = {
    hood: [
      '....ooooooo..',
      '...ohhhhhhho.',
      '..ohhHHHhhhho',
      '..ohhhhooooho',
      '..ohhhoSsssoo',
      '..ohhhoSssseo',
      '..ohhhosssseo',
      '..ohhhossssso',
      '...ohhhosmoo.',
      '....oooooo...'],
    bob: [
      '.....oooooo..',
      '....ohhhhhho.',
      '...ohhHHhhhho',
      '...ohhhhsshho',
      '...ohhhssseso',
      '...ohhSssseso',
      '...ohhhssssso',
      '...ohhhhssmo.',
      '....ohhhoooo.',
      '.....ooo.....'],
    pony: [
      '.....oooooo..',
      '....ohhhhhho.',
      '.ooohhHHhhhho',
      'ohhohhhhsshho',
      'ohhohhSssseso',
      '.ohohhsssseso',
      '.ohohhsssssso',
      '..o.ohssssmo.',
      '.....oooooo..'],
    twin: [
      '.....oooooo..',
      '....ohhhhhho.',
      '...ohhHHhhhho',
      '.ooohhhhsshho',
      'ohhohhSssseso',
      'ohhohhsssseso',
      'ohhohhhssssso',
      'ohh.ohhsssmo.',
      '.oh..oooooo..',
      '..o..........'],
    slick: [
      '.....oooooo..',
      '....ohhhhhHo.',
      '...ohhhhhhHHo',
      '...ohhhhsssso',
      '...ohhSssssso',
      '...ohhssowwwo',
      '...ohhsssssso',
      '....ohssssmo.',
      '.....oooooo..'],
    messy: [
      '....o.oo.o...',
      '...ohohhohoo.',
      '...ohhhhhhhho',
      '...ohhHhhhhho',
      '...ohhhhshsso',
      '...ohhSssseso',
      '...ohhsssseso',
      '...ohhsssssso',
      '....ohsssmoo.',
      '.....oooooo..'],
    bun: [
      '.oo..oooooo..',
      'ohhoohhhhhho.',
      'ohHohhhhhhhho',
      '.ooohhhhhssso',
      '...ohhSssssso',
      '...ohhsssseso',
      '...ohhsssssso',
      '....ohssssmo.',
      '.....oooooo..'],
    cap: [
      '.....oooooo...',
      '....okkkkkko..',
      '...okkkKkkkko.',
      '...ohhoooooooo',
      '...ohSsssssso.',
      '...ohssssseso.',
      '...ohhsssssso.',
      '....ohssssmo..',
      '.....oooooo...']
  };

  // body sizes in building pixels: shoulder row, torso rows, leg rows
  function body(spec) {
    var d = spec.d2 || {};
    if (d.adult) return { tor: 11, leg: 11, hw: 4 };
    if ((spec.leg || 6) <= 5) return { tor: 7, leg: 8, hw: 4 };
    return { tor: 8, leg: 9, hw: 4 };
  }
  var SH = 8, MT = 9; // shoulders start on the chin row; MT rows of room above the head for props
  W.personH = function (a) { var b = body(a.spec); return SH + b.tor + b.leg + 1; };

  // walk: [front foot dx, front lift, back foot dx, back lift, body bob]
  var STEPS = [[4, 0, -4, 0, 0], [2, 0, -2, 2, 1], [0, 0, 1, 1, 0], [-4, 0, 4, 0, 0], [-2, 2, 2, 0, 1], [1, 1, 0, 0, 0], [1, 0, -1, 0, 0], [1, 0, -1, 0, 0]];

  function build(spec, frame, out) {
    var d = spec.d2 || {}, b = body(spec), girl = !!spec.girl, acc = spec.acc || [];
    var st = STEPS[frame], bob = st[4];
    var GW = 33, OX = 16, total = SH + b.tor + b.leg + 1, GH = MT + total + 1;
    var grid = new Int8Array(GW * GH).fill(-1);
    // flat retro palette: nothing but the outline goes darker than 3, so shapes never melt into the outline
    var lift = function (c) { return c < 5 ? 5 : c; };
    var top = lift(d.top != null ? d.top : 3), bot = lift(d.bottom != null ? d.bottom : 2), hairC = Math.max(5, d.hair != null ? d.hair : 5);
    var lean = spec.stoop ? 1 : 0;
    var y0 = MT - bob, sh = y0 + SH, hip = sh + b.tor, foot = MT + total - 1;
    function key(x, y) { return y * GW + x + OX; }
    function inG(x, y) { return x + OX >= 0 && x + OX < GW && y >= 0 && y < GH; }
    // a part is a map of pixel -> colour; draw its outline first, then its fill
    function part(px) {
      var ks = Object.keys(px);
      ks.forEach(function (k) {
        k = +k; var x = k % GW - OX, y = Math.floor(k / GW);
        [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (o) { var xx = x + o[0], yy = y + o[1]; if (!inG(xx, yy)) return; var kk = key(xx, yy); if (px[kk] == null) grid[kk] = 0; });
      });
      ks.forEach(function (k) { grid[+k] = px[k]; });
    }
    function put(o, x, y, c) { x = Math.round(x); y = Math.round(y); if (inG(x, y)) o[key(x, y)] = c; }
    function line2(o, x0, ya, x1, yb, colAt) { // two pixels wide, top to bottom
      for (var y = ya; y <= yb; y++) { var t = yb > ya ? (y - ya) / (yb - ya) : 0, x = Math.round(x0 + (x1 - x0) * t); put(o, x, y, colAt(y, 0, t)); put(o, x + 1, y, colAt(y, 1, t)); }
    }
    var shade = function (c) { return c <= 6 ? 4 : cl(c - 2); }, lite = function (c) { return c <= 6 ? cl(c + 2) : c; };

    // ---- arms (back arm first)
    var armL = b.tor - 1, swing = [0, 0.6, 0.3, -1, -0.6, -0.3, 0, 0][frame] * (frame < 6 ? 1 : 0);
    if (frame < 6) swing = -st[0] / 4 * 3; // arms swing against the front foot
    function arm(back) {
      var o = {}, ax = back ? -2 + lean : -1 + lean, dx = Math.round(back ? -swing : swing), sleeve = d.sleeve != null ? lift(d.sleeve) : top;
      line2(o, ax, sh + 1, ax + dx, sh + armL, function (y, i, t) {
        if (y >= sh + armL - 1) return back ? 9 : 10;                   // hand
        var c = back ? shade(sleeve) : sleeve; if (!back && i === 1 && sleeve <= 6) c = lite(sleeve);
        if (!back && acc.indexOf('band') >= 0 && y === sh + 2) c = 4;
        return c;
      });
      return { o: o, hand: [ax + dx + 1, sh + armL] };
    }
    // ---- legs
    function leg(back) {
      var o = {}, hx = back ? -2 : 0, fdx = back ? st[2] : st[0], lift = back ? st[3] : st[1];
      var fy = foot - lift, fx = hx + fdx, len = fy - hip;
      line2(o, hx, hip, fx, fy - 1, function (y, i, t) {
        var c;
        if (girl) c = t > 0.45 ? (d.sock != null ? d.sock : 11) : 10;
        else c = bot;
        if (d.boots && t > 0.5) c = 4;
        if (back) c = shade(c); else if (i === 1 && c <= 6) c = cl(c + 1);
        return c;
      });
      for (var i = 0; i < 3; i++) put(o, fx + i, fy, back ? 3 : 4); // shoe, toe forward
      return o;
    }
    var bA = arm(true); part(bA.o);
    part(leg(true));
    part(leg(false));

    // ---- torso (+ skirt or coat)
    var t = {};
    var tw = b.hw;
    for (var y = sh; y < hip; y++) {
      var l = y < sh + 3 && lean ? lean : 0;
      for (var x = -tw; x < tw; x++) {
        var c = top;
        if (x <= -tw + 1) c = shade(top);
        else if (x === tw - 1) c = lite(top);
        if (y === sh && (x === -tw || x === tw - 1)) continue; // round shoulders
        put(t, x + l, y, c);
      }
    }
    if (girl && !d.coat) for (y = hip - 1; y <= hip + 2; y++) for (x = -tw - (y > hip ? 1 : 0); x < tw + (y > hip ? 1 : 0); x++) put(t, x, y, (x + 20) % 2 ? bot : shade(bot));
    if (!girl && !d.coat) for (x = -tw; x < tw; x++) put(t, x, hip, bot);
    if (d.long) { for (y = hip - 1; y < foot; y++) for (x = -tw - (y > hip + 3 ? 1 : 0); x < tw; x++) put(t, x, y, x <= -tw + 1 ? shade(top) : (x === 1 && y > hip ? shade(top) : top)); }
    if (d.obi != null) for (y = hip - 3; y <= hip - 1; y++) for (x = -tw; x < tw; x++) put(t, x, y, y === hip - 2 ? cl(d.obi + 2) : d.obi);
    if (d.coat) for (y = hip; y <= hip + 4; y++) for (x = -tw - (y > hip + 2 ? 1 : 0); x < tw + (y > hip + 1 ? 1 : 0); x++) put(t, x, y, x <= -tw + 1 ? shade(top) : (x === 1 ? shade(top) : top));
    // collar, ribbon, V-neck, tie, apron, badge
    var nx = lean;
    if (d.collar) { put(t, nx, sh, 11); put(t, nx + 1, sh, 11); put(t, nx + 2, sh, 11); put(t, nx + 1, sh + 1, 11); if (d.ribbon != null) { put(t, nx + 1, sh + 2, d.ribbon); put(t, nx + 2, sh + 2, d.ribbon); } }
    if (d.vneck) { put(t, nx, sh, 11); put(t, nx + 1, sh, 11); put(t, nx + 2, sh, 11); put(t, nx + 1, sh + 1, 11); if (d.tie) for (y = sh + 1; y < sh + 6; y++) put(t, nx + 1, y, y === sh + 1 ? 4 : 3); }
    if (d.apron) for (y = sh + 2; y <= hip + 2; y++) for (x = nx; x < nx + 3; x++) put(t, x, y, x === nx + 2 ? 9 : 8);
    if (d.cross) put(t, nx + 2, sh + 2, 5);
    part(t);

    // ---- scarf (under the chin, tails behind)
    if (acc.indexOf('scarf') >= 0) {
      var s = {}, fl = frame < 6 ? frame % 2 : 0;
      for (x = -3; x <= 3; x++) { put(s, x, sh, x < -1 ? 10 : 11); put(s, x, sh + 1, x < -1 ? 9 : 10); }
      put(s, -4, sh + 1, 10); put(s, -5 - fl, sh + 2, 11); put(s, -4 - fl, sh + 2, 10); put(s, -5 - fl, sh + 3, 10); put(s, -6 - fl, sh + 3 + fl, 11);
      part(s);
    }

    // ---- umbrella (outdoors): drawn before the head so its handle passes behind
    if (acc.indexOf('umbrella') >= 0 && out) {
      var u = {}, uy = y0 - 3;
      for (y = uy + 1; y <= sh + b.tor - 2; y++) put(u, 2, y, 8);
      part(u); u = {};
      for (x = -8; x <= 8; x++) { var hgt = Math.round(4 * Math.sqrt(Math.max(0, 1 - x * x / 81))); for (y = uy - hgt; y <= uy; y++) put(u, x + 1, y, (x + 40) % 4 === 0 ? 5 : 6); }
      part(u);
    }
    // ---- head
    var tpl = HEADS[d.style || spec.hair] || HEADS.bob, h = {}, hx0 = -7 + lean, eyes = [];
    var CMAP = { h: hairC, H: cl(hairC + 3), s: 10, S: 8, e: 0, m: 7, w: 11, k: d.capC != null ? d.capC : 6, K: d.capC != null ? cl(d.capC - 2) : 8 };
    tpl.forEach(function (row, r) {
      for (var cI = 0; cI < row.length; cI++) {
        var ch = row[cI]; if (ch === '.') continue;
        var gx = hx0 + cI, gy = y0 + r;
        if (ch === 'o') { if (inG(gx, gy)) grid[key(gx, gy)] = 0; continue; }
        put(h, gx, gy, CMAP[ch]);
      }
    });
    // the template carries its own outline; fill it
    Object.keys(h).forEach(function (k) { grid[+k] = h[k]; });
    if (d.adult) { // adults: one-pixel eyes, so lift the upper eye pixel back to skin
      tpl.forEach(function (row, r) { if (r === 4 && row.indexOf('e') >= 0) { var cI = row.indexOf('e'); var k = key(hx0 + cI, y0 + r); if (grid[k] === 0) grid[k] = 10; } });
    }

    // ---- props held at the chest
    if (acc.indexOf('camera') >= 0) { var cm = {}; for (x = 1; x <= 3; x++) for (y = sh + 2; y <= sh + 3; y++) put(cm, x + lean, y, 3); put(cm, 3 + lean, sh + 2, 9); part(cm); }
    // ---- front arm
    var fA = arm(false); part(fA.o);
    if (acc.indexOf('mop') >= 0) {
      var mp = {}, hx = fA.hand[0], hy = fA.hand[1] - 1;
      for (y = hy - 3; y <= foot - 1; y++) put(mp, hx + Math.round((y - hy + 3) * 0.35), y, 7);
      for (x = -1; x <= 3; x++) put(mp, hx + Math.round((foot - 1 - hy + 3) * 0.35) + x, foot, 8);
      part(mp);
    }
    return { grid: grid, w: GW, h: GH, ox: OX, foot: foot };
  }

  // scale to screen pixels and add a thin light rim so people read against dark walls
  function sprite(a, frame, dark, out, Z) {
    var key = a.id + '|' + frame + '|' + (dark ? 1 : 0) + '|' + (out ? 1 : 0) + '|' + Z;
    if (cache[key]) return cache[key];
    var bld = build(a.spec, frame, out), w = bld.w, h = bld.h, g = bld.grid, PAD = 2;
    var cw = w * Z + PAD * 2, ch = h * Z + PAD * 2, mask = new Uint8Array(cw * ch);
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) if (g[y * w + x] >= 0) for (var j = 0; j < Z; j++) for (var i = 0; i < Z; i++) mask[(y * Z + j + PAD) * cw + x * Z + i + PAD] = 1;
    var rimC = dark ? 4 : (a.spec.hero ? 11 : 8), rim = [];
    var cur = mask;
    for (var pass = 0; pass < PAD; pass++) {
      var nxt = new Uint8Array(cur);
      for (y = 0; y < ch; y++) for (x = 0; x < cw; x++) {
        var k = y * cw + x; if (cur[k]) continue;
        if ((x > 0 && cur[k - 1]) || (x < cw - 1 && cur[k + 1]) || (y > 0 && cur[k - cw]) || (y < ch - 1 && cur[k + cw])) { nxt[k] = 1; rim.push(k); }
      }
      cur = nxt;
    }
    function make(fc) {
      var c = document.createElement('canvas'); c.width = cw; c.height = ch;
      var x2 = c.getContext('2d');
      x2.fillStyle = GR[rimC];
      rim.forEach(function (k) { var xx = k % cw, yy = (k - xx) / cw; x2.fillRect(fc > 0 ? xx : cw - 1 - xx, yy, 1, 1); });
      for (var y = 0; y < h; y++) {
        var x = 0;
        while (x < w) {
          var v = g[y * w + x]; if (v < 0) { x++; continue; }
          var x1 = x; while (x1 + 1 < w && g[y * w + x1 + 1] === v) x1++;
          x2.fillStyle = GR[dark ? DARK[v] : v];
          var px = fc > 0 ? x * Z + PAD : cw - PAD - (x1 + 1) * Z;
          x2.fillRect(px, y * Z + PAD, (x1 - x + 1) * Z, Z);
          x = x1 + 1;
        }
      }
      return c;
    }
    // origin: the left edge of the centre column, and the bottom of the foot row
    cache[key] = { r: make(1), l: make(-1), axR: bld.ox * Z + PAD, axL: cw - PAD - (bld.ox + 1) * Z, foot: (bld.foot + 1) * Z + PAD };
    return cache[key];
  }

  W.drawPerson5 = function (g, a, CX, CY, S) {
    var frame = a.moving ? Math.floor(a.dist / 2.6) % 6 : 6;
    var sp = sprite(a, frame, a.dark, a.area === 'out', S);
    var right = (a.facing || 1) > 0;
    var x = (Math.round(a.x) - CX) * S - (right ? sp.axR : sp.axL), y = (Math.round(a.y) - CY + 1) * S - sp.foot;
    g.drawImage(right ? sp.r : sp.l, x, y);
  };
  W.clearPeopleCache = function () { cache = {}; };
})();
