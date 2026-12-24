/* チャンマンの謎 — close-up shots drawn as big pixel art over the stage (mirror scenes, the rear-view mirror). */
(function () {
  'use strict';
  var GR = W.GR, CW = 96, CH = 88;
  var cv = document.createElement('canvas'); cv.width = CW; cv.height = CH; cv.id = 'close'; cv.className = 'hidden';
  document.getElementById('stage').appendChild(cv);
  var g = cv.getContext('2d');
  function R(x, y, w, h, c) { g.fillStyle = typeof c === 'number' ? GR[c] : c; g.fillRect(x, y, w, h); }
  function disc(cx, cy, r, c, filter) {
    for (var y = -r; y <= r; y++) for (var x = -r; x <= r; x++) if (x * x + y * y <= r * r + r * 0.6 && (!filter || filter(x, y))) R(cx + x, cy + y, 1, 1, c);
  }
  // a head and shoulders, seen in a mirror. view: back | side | front. o: {hair:'short'|'pony', eyes:'open'|'shut'|'blank', smile, dark}
  function bust(cx, cy, view, o) {
    o = o || {};
    var skin = o.dark ? 6 : 9, skinS = o.dark ? 5 : 8, hair = o.dark ? 2 : 3, hairH = o.dark ? 3 : 5, shirt = o.shirt != null ? o.shirt : 7;
    // shoulders
    for (var y = 0; y < 32; y++) { var w = Math.min(31, 13 + y * 2); R(cx - w, cy + 13 + y, w * 2, 1, 0); }
    for (y = 0; y < 30; y++) { var w2 = Math.min(30, 12 + y * 2); R(cx - w2 + 1, cy + 15 + y, w2 * 2 - 2, 1, (y + 3) % 9 === 0 ? shirt - 2 : shirt); R(cx - w2 + 1, cy + 15 + y, 3, 1, shirt - 2); }
    R(cx - 5, cy + 15, 10, 2, shirt + 1 > 11 ? 11 : shirt + 1);
    R(cx - 4, cy + 10, 8, 6, 0); R(cx - 3, cy + 10, 6, 6, skinS);
    disc(cx, cy, 14, 0);
    if (view === 'back') {
      disc(cx, cy, 13, hair); disc(cx - 4, cy - 6, 5, hairH, function (x, y) { return (x + y) % 3 === 0; });
      if (o.hair === 'pony') { disc(cx, cy + 4, 5, 0); disc(cx, cy + 4, 4, hair); R(cx - 2, cy + 8, 4, 10, hair); }
      return;
    }
    if (view === 'side') {
      disc(cx, cy, 13, skin, function (x) { return x > -2; });
      disc(cx, cy, 13, hair, function (x, y) { return x <= -2 || y < -6; });
      R(cx + 8, cy - 1, 2, 3, 0); R(cx + 12, cy + 2, 2, 2, skinS); R(cx + 7, cy + 7, 4, 1, skinS);
      disc(cx - 2, cy + 1, 3, skinS); // ear
      return;
    }
    disc(cx, cy, 13, skin);
    disc(cx, cy, 13, hair, function (x, y) { return y < -5 + Math.abs(x) * 0.15 || (Math.abs(x) > 10 && y < 4); });
    disc(cx - 5, cy - 9, 4, hairH, function (x, y) { return (x + y) % 3 === 0; });
    if (o.hair === 'pony') { R(cx + 11, cy - 11, 7, 5, 0); R(cx + 12, cy - 10, 5, 3, hair); R(cx + 14, cy - 8, 6, 20, 0); R(cx + 15, cy - 8, 4, 18, hair); R(cx + 16, cy - 6, 1, 12, hairH); }
    disc(cx, cy + 3, 10, skinS, function (x, y) { return y > 8; });
    var ey = cy + 1;
    if (o.eyes === 'shut') { R(cx - 7, ey + 1, 4, 1, 0); R(cx + 3, ey + 1, 4, 1, 0); }
    else if (o.eyes === 'blank') { R(cx - 7, ey - 1, 4, 3, 11); R(cx + 3, ey - 1, 4, 3, 11); R(cx - 7, ey - 1, 4, 1, 0); R(cx + 3, ey - 1, 4, 1, 0); }
    else { R(cx - 7, ey - 1, 4, 3, 0); R(cx + 3, ey - 1, 4, 3, 0); R(cx - 6, ey - 1, 1, 1, 11); R(cx + 4, ey - 1, 1, 1, 11); }
    R(cx - 7, ey - 3, 4, 1, hair); R(cx + 3, ey - 3, 4, 1, hair);
    if (o.hair === 'short') { R(cx - 5, ey - 4, 1, 1, 11); R(cx - 6, ey - 3, 1, 1, 11); } // the old scar through his brow
    if (o.smile) { // too wide, and nothing shines in the eyes
      R(cx - 6, ey - 1, 1, 1, 0); R(cx + 4, ey - 1, 1, 1, 0);
      R(cx - 8, cy + 5, 1, 1, 0); R(cx - 7, cy + 6, 1, 1, 0); R(cx - 6, cy + 7, 12, 1, 0); R(cx + 6, cy + 6, 1, 1, 0); R(cx + 7, cy + 5, 1, 1, 0);
      R(cx - 5, cy + 8, 10, 1, 11); R(cx - 4, cy + 9, 8, 1, 0); for (var tt = -3; tt < 5; tt += 2) R(cx + tt, cy + 8, 1, 1, skinS);
    }
    else R(cx - 2, cy + 8, 4, 1, skinS - 2);
  }
  function hand(x, y, c) { R(x, y + 4, 9, 9, 0); R(x + 1, y + 5, 7, 7, c); for (var i = 0; i < 4; i++) { R(x + i * 2, y - 2, 3, 7, 0); R(x + 1 + i * 2, y - 1, 1, 6, c); } R(x + 8, y + 5, 4, 3, 0); R(x + 9, y + 6, 2, 1, c); }

  // a framed mirror filling the view, with what it shows drawn inside
  function mirror(inner) {
    R(0, 0, CW, CH, 1);
    for (var x = 2; x < CW; x += 7) R(x, 0, 1, CH, 2); // dark wall
    R(18, 2, 60, 86, 0); R(20, 4, 56, 84, 4); R(22, 6, 52, 82, 5);
    g.save(); g.beginPath(); g.rect(24, 8, 48, 80); g.clip();
    R(24, 8, 48, 80, 2);
    for (x = 28; x < 72; x += 8) R(x, 8, 1, 50, 3); R(24, 30, 48, 1, 3); // the room behind, shoji
    inner();
    for (var i = 0; i < 40; i++) if (i % 11 < 3) R(70 - i, 10 + i, 1, 1, 'rgba(232,232,234,0.25)');
    g.restore();
  }

  // somebody small in a hooded raincoat; the hood keeps the face dark
  function smallHood(cx, cy) {
    for (var y = 0; y < 32; y++) { var w = Math.min(13, 7 + Math.round(y * 0.4)); R(cx - w - 1, cy + 8 + y, w * 2 + 2, 1, 0); R(cx - w, cy + 8 + y, w * 2, 1, 9); R(cx - w, cy + 8 + y, 3, 1, 7); }
    R(cx, cy + 9, 1, 30, 6); disc(cx, cy, 11, 0); disc(cx, cy, 10, 10); disc(cx + 3, cy - 3, 5, 9); disc(cx, cy + 2, 7, 1);
  }
  // finger-drawn kana for the fogged glass, written the right way round from inside, so they read backwards out here
  var KANA = {
    'か': ['...#......', '...#...#..', '#######.#.', '...#..#..#', '...#..#..#', '..#...#...', '..#...#...', '.#...##...', '#....#....'],
    'え': ['...###....', '..........', '.#######..', '......#...', '.....#....', '....##....', '...#..#...', '..#...#...', '.#.....###'],
    'し': ['..#.......', '..#.......', '..#.......', '..#.......', '..#.......', '..#.....#.', '..#....#..', '...#..#...', '....##....'],
    'な': ['..#.......', '#####..#..', '.#......#.', '.#........', '#.....#...', '......#...', '...####...', '..#...###.', '...###...#'],
    'ま': ['....#.....', '.#######..', '....#.....', '.#######..', '....#.....', '....#.....', '..#####...', '.#..#..##.', '..##.....#'],
    'て': ['#########.', '.....#....', '....#.....', '...#......', '...#......', '...#......', '...#......', '....#.....', '.....###..']
  };
  function fogKana(ch, x, y, c) { KANA[ch].forEach(function (row, r) { for (var i = 0; i < 10; i++) if (row[i] === '#') R(x + (9 - i) * 2, y + r * 2, 2, 2, c); }); }

  var SCENES = {
    // POV: you turned to the mirror; the reflection is still turning
    turn: function (p) { mirror(function () { bust(48, 44, p.view, { hair: p.hair, eyes: p.eyes, smile: p.smile, shirt: p.shirt }); if (p.hand) { R(58, 62, 11, 30, 0); R(59, 62, 9, 30, 9); hand(58, 46, 9); } }); },
    // someone else's reflection, palm pressed on the glass from the inside
    palm: function (p) { mirror(function () { bust(48, 46, 'front', { hair: 'pony', eyes: p.eyes || 'open', shirt: 7 }); hand(28, 40, 9); if (p.both) hand(58, 40, 9); }); },
    // dawn, in the car: the rear-view mirror
    rear: function (p) {
      for (var y = 0; y < CH; y++) R(0, y, CW, 1, y < 40 ? (y < 14 ? 4 : y < 26 ? 5 : 6) : 1);
      for (var x = 0; x < CW; x += 5) { var h = 6 + ((x * 7) % 9); R(x, 40 - h, 5, h, 2); }
      R(0, 40, CW, 48, 1); R(0, 54, CW, 2, 3);
      R(47, 0, 2, 22, 0);
      R(18, 20, 60, 18, 0); R(19, 21, 58, 16, 3); R(20, 22, 56, 14, 7);
      // eyes in the strip of mirror
      R(20, 22, 56, 14, 7); R(20, 22, 56, 3, 4);
      var shut = p.blink;
      [[33, 28], [55, 28]].forEach(function (e) {
        if (shut) { R(e[0], e[1] + 1, 8, 1, 0); }
        else { R(e[0], e[1] - 1, 8, 4, 11); R(e[0] + 2, e[1] - 1, 4, 4, 0); R(e[0] + 3, e[1] - 1, 1, 1, 11); R(e[0] - 1, e[1] - 2, 10, 1, 1); }
      });
      R(36, 21, 4, 1, 4); R(56, 21, 4, 1, 4);
      R(10, 70, 76, 18, 2); R(36, 62, 24, 26, 0); R(38, 64, 20, 4, 3); // wheel
    },
    // driving into the fog, seconds before the puncture. p.t: how far down the road; p.bell: something small lies ahead
    road: function (p) {
      for (var y = 0; y < CH; y++) R(0, y, CW, 1, y < 34 ? 2 : 1);
      for (y = 34; y < 74; y++) { var w = 5 + (y - 34) * 1.25; R(48 - w, y, w * 2, 1, y < 44 ? 5 : y < 58 ? 4 : 3); R(48 - w, y, 1, 1, 7); R(48 + w, y, 1, 1, 7); if (((y + (p.t || 0) * 5) % 14) < 6 && y > 38) R(47, y, 2, 1, 8); }
      for (var i = 0; i < 9; i++) { var tx = i < 5 ? i * 9 - 4 : 60 + (i - 5) * 11, th = 26 + (i * 7) % 12; for (var k = 0; k < th; k += 2) R(tx + 6 - Math.floor(k / 5), 42 - th + k, 1 + Math.floor(k / 2.5), 2, 1); }
      for (i = 0; i < 16; i++) { var mw = 12 + (i % 5) * 7; R((i * 31 + (p.t || 0) * 7) % (CW + 20) - 20, 22 + (i * 13) % 34, mw, 1, i % 2 ? 5 : 6); }
      if (p.bell) { R(53, 57, 3, 2, 0); R(54, 57, 1, 1, 11); R(52, 56, 1, 1, 9); R(55, 55, 1, 1, 9); }
      R(0, 74, CW, 14, 0); R(0, 74, CW, 1, 4); disc(40, 92, 22, 5, function (x, y) { return x * x + y * y > 340; }); // wheel
      R(64, 78, 14, 6, 3); R(66, 80, 5, 2, 10); // the clock on the dash
    },
    // the back stairs. view 'up' or 'down'; n: which step the foot is on; swing: the bare bulb
    stairs: function (p) {
      R(0, 0, CW, CH, 0); var i, y, w;
      if (p.view === 'down') {
        for (i = 0; i < 9; i++) { y = 84 - i * 8; w = 44 - i * 3.6; R(48 - w, y - 7, w * 2, 7, Math.max(1, 5 - Math.floor(i / 2))); R(48 - w, y - 7, w * 2, 1, Math.max(1, 8 - i)); }
        var bx = 48 + (p.swing || 0); R(48, 0, 1, 4, 5); R(bx - 1, 4, 3, 3, 10); R(bx - 4, 3, 1, 5, 4); R(bx + 5, 3, 1, 5, 4);
        R(8, 10, 2, 78, 6); R(86, 10, 2, 78, 6); // rails
        return;
      }
      var b = (p.n || 0) % 2;
      for (i = 0; i < 10; i++) { y = 88 - i * 8 + b * 3; w = 46 - i * 3.2; R(48 - w, y - 8, w * 2, 8, Math.max(1, 4 - Math.floor(i / 3))); R(48 - w, y - 8, w * 2, 2, i === (p.hot || -1) ? 11 : Math.max(2, 8 - i)); }
      R(47, 0, 1, 6, 5); R(46 + b, 5, 3, 4, 11); R(43, 7, 1, 1, 7); R(51, 7, 1, 1, 7);
      for (i = 0; i < 12; i++) { R(4 + i * 1.6, 82 - i * 7, 2, 6, 6); R(90 - i * 1.6, 82 - i * 7, 2, 6, 6); }
    },
    // someone stands outside the paper door. p.near 0..1; p.arm: it lifts a hand; p.x: slides away
    shoji: function (p) {
      R(0, 0, CW, CH, 1); R(8, 2, 80, 86, 3); R(10, 4, 76, 84, 8);
      if (p.near) {
        var x = 48 + (p.x || 0), c = p.near < 0.7 ? 6 : 3;
        g.save(); g.beginPath(); g.rect(10, 4, 76, 84); g.clip();
        disc(x, 30, 11, c); if (p.pony) { disc(x + 11, 24, 4, c); for (var pq = 0; pq < 26; pq++) R(x + 11 + Math.round(pq * 0.12), 25 + pq, 5, 1, c); } else [[-9, -11], [-3, -13], [4, -12], [9, -9]].forEach(function (t) { R(x + t[0], 30 + t[1], 2, 5, c); });
        R(x - 4, 40, 8, 6, c); for (var y = 0; y < 44; y++) { var w = Math.min(17, 9 + y); R(x - w, 45 + y, w * 2, 1, c); }
        if (p.arm) { var ax = p.pony ? x - 20 : x + 15; R(ax, 22, 5, 28, c); R(ax - 1, 17, 7, 7, c); } // on the side away from the tied hair, so it reads as an arm
        g.restore();
      }
      for (var i = 0; i < 6; i++) R(10 + i * 15, 4, 1, 84, 4); for (i = 0; i < 6; i++) R(10, 4 + i * 16, 76, 1, 4);
      R(46, 4, 4, 84, 3); R(47, 4, 1, 84, 1);
    },
    // the fogged bathroom mirror. n: how many letters show; wiped: a clear patch with a face; girl: she stands behind
    fog: function (p) {
      mirror(function () {
        R(24, 8, 48, 80, 6);
        for (var i = 0; i < 90; i++) R(24 + (i * 29) % 48, 8 + (i * 53) % 80, 2, 1, i % 2 ? 7 : 5);
        if (p.wiped) {
          g.save(); g.beginPath(); g.rect(26, 50, 45, 38); g.clip(); R(26, 50, 45, 38, 2); R(26, 62, 45, 1, 3);
          if (p.kid) smallHood(p.alone ? 48 : 39, 62);
          if (!p.alone) bust(65, 74, 'front', { hair: 'short', shirt: 9 });
          g.restore(); R(26, 50, 45, 1, 8);
        }
        var list = p.list || ['か', 'え', 'し', 'て'];
        for (i = 0; i < (p.n || 0); i++) { var x = i % 2 ? 26 : 49, y = i < 2 ? 10 : 30; fogKana(list[i], x, y, 1); if (!p.wiped) R(x + 6, y + 18, 1, 4 + (i * 5) % 7, 2); } // the letters run right to left, and drip
      });
    },
    // she stands in front of you and copies. p.hand: up; p.smile; p.shake: a tremor
    copy: function (p) {
      R(0, 0, CW, CH, 1); for (var x = 2; x < CW; x += 7) R(x, 0, 1, CH, 2);
      var dx = p.shake || 0; bust(46 + dx, 46, 'front', { hair: 'pony', shirt: 7, smile: p.smile, eyes: p.eyes || 'open' });
      if (p.hand) { R(74 + dx, 48, 9, 40, 0); R(75 + dx, 49, 7, 39, 7); hand(73 + dx, 34, 9); }
      else if (p.half) { R(74 + dx, 74, 9, 14, 0); R(75 + dx, 75, 7, 13, 7); hand(73 + dx, 62, 9); }
    },
    // the warabe-uta drawing in the attic
    drawing: function () {
      R(0, 0, CW, CH, 2); R(8, 6, 80, 76, 9); R(10, 8, 76, 72, 10);
      // two stick children in a line, the one behind copying the one in front
      [[34, 0], [58, 1]].forEach(function (c, i) {
        var x = c[0], y = 52; R(x - 4, y - 24, 9, 9, 3); R(x - 3, y - 23, 7, 7, 10); R(x - 1, y - 20, 1, 1, 0); R(x + 2, y - 20, 1, 1, 0);
        R(x, y - 15, 1, 12, 3); R(x - 6, y - 13, 13, 1, 3); R(x - 6, y - 16, 1, 3, 3); R(x - 3, y - 4, 7, 1, 3); R(x - 3, y - 3, 1, 8, 3); R(x + 3, y - 3, 1, 8, 3);
        if (i === 1) { R(x - 4, y - 28, 9, 4, 3); }
      });
      R(20, 66, 56, 1, 6); R(20, 70, 40, 1, 6); R(14, 12, 30, 1, 6);
    },
    // my own back an hour ago, and somebody small standing behind it. p.kid
    behind: function (p) { mirror(function () { if (p.kid) smallHood(34, 40); bust(54, 50, p.view || 'back', { hair: 'short', shirt: 9 }); }); }
  };
  var shown = false;
  G.cu = function (name, p) { cv.classList.remove('hidden'); shown = true; SCENES[name](p || {}); };
  G.cuHide = function () { cv.classList.add('hidden'); shown = false; };
  G.cuShown = function () { return shown; };
})();
