/* チャンマンの謎 — the inn, shown one room (or one floor's corridor) at a time: doors and stairs fade to black and change the screen. Mirrors, people, movement. */
(function () {
  'use strict';
  var VW = 144, VH = 84, WW = 608, WH = 320, TOP = 82, TOP_OUT = 76; // a floor's screen runs from TOP above its floor line
  var GR = ['#060607', '#0c0c0d', '#151516', '#1f1f21', '#2b2b2e', '#3a3a3d', '#4e4e52', '#66666a', '#838387', '#a3a3a7', '#c6c6c9', '#e8e8ea'];
  function base(f) { return 300 - 80 * f; }

  var W = window.W = { VW: VW, VH: VH, GR: GR, base: base, t: 0, flashV: 0, state: { lag: 0.9 } };

  // ------------------------------------------------------------------ map
  // Each room has two lives. Its facade: where its door sits along the floor's corridor (doors, fx0..fx1).
  // Its interior: a wider space of its own (x0..x1), shown alone on its own screen. Story and spot positions are
  // written in "design" coordinates (the facade's x range); W.roomX maps them into the wide interior.
  var ROOMS = [
    { id: 'chouba', f: 0, x0: 136, x1: 226, name: '玄関・帳場', doors: [160], din: [212], w: 200 },
    { id: 'hiroma', f: 0, x0: 226, x1: 346, name: '広間', doors: [262], din: [240], w: 220 },
    { id: 'furo', f: 0, x0: 346, x1: 436, name: '浴場', doors: [372], din: [360], w: 190 },
    { id: 'chubo', f: 0, x0: 436, x1: 516, name: '台所', doors: [480], din: [500], w: 180 },
    { id: 'senmen', f: 1, x0: 136, x1: 186, name: '洗面所', doors: [156], din: [176], w: 150 },
    { id: 'kikyo', f: 1, x0: 186, x1: 286, name: 'ききょうの間', doors: [228], din: [200], w: 200 },
    { id: 'kaede', f: 1, x0: 286, x1: 396, name: 'かえでの間', doors: [330], din: [300], w: 210 },
    { id: 'hiiragi', f: 1, x0: 396, x1: 516, name: 'ひいらぎの間', doors: [446], din: [410], w: 220 },
    { id: 'monooki', f: 2, x0: 136, x1: 226, name: '物置', doors: [170], din: [212], w: 190 },
    { id: 'kagami', f: 2, x0: 226, x1: 376, name: '鏡の間', doors: [300], din: [300], w: 240 },
    { id: 'butsuma', f: 2, x0: 376, x1: 516, name: '仏間', doors: [430], din: [390], w: 230 },
    // out at the back, reached through the kitchen: no door on any corridor, on the map only when open
    { id: 'ura', f: 0, x0: 516, x1: 616, name: '裏庭', doors: [], din: [], w: 200, annex: 1 },
    { id: 'kura', f: 0, x0: 616, x1: 716, name: '蔵', doors: [], din: [], w: 196, annex: 1 }
  ];
  var FLOORNAME = ['1F', '2F', '3F'];
  var ROOM = {}, slot = [640, 640, 640];
  ROOMS.forEach(function (r) {
    ROOM[r.id] = r; r.lit = true; r.locked = false;
    r.fx0 = r.x0; r.fx1 = r.x1; r.s = r.w / (r.x1 - r.x0); r.ox0 = r.x0;
    r.x0 = slot[r.f]; r.x1 = r.x0 + r.w; slot[r.f] = r.x1 + 24;
  });
  WW = Math.max(slot[0], slot[1], slot[2]) + 16;
  function mapX(r, x) { return r.x0 + Math.round((x - r.ox0) * r.s); }
  ROOMS.forEach(function (r) { r.inDoors = r.din.map(function (d) { return mapX(r, d); }); });
  W.roomX = function (area, x) { var r = ROOM[area]; return r ? mapX(r, x) : x; };
  var AREAS = {};
  for (var f = 0; f < 3; f++) AREAS['c' + f] = { id: 'c' + f, f: f, y: base(f) - 1, x0: 86, x1: 566, kind: 'corr', name: FLOORNAME[f] + ' 廊下' };
  AREAS.out = { id: 'out', f: 0, y: 299, x0: 10, x1: 70, kind: 'out', name: '前庭' };
  ROOMS.forEach(function (r) { AREAS[r.id] = { id: r.id, f: r.f, y: base(r.f) - 11, x0: r.x0 + 7, x1: r.x1 - 7, kind: 'room', room: r, name: (r.annex ? '' : FLOORNAME[r.f] + ' ') + r.name }; });
  var PORTALS = [];
  ROOMS.forEach(function (r) { r.doors.forEach(function (d, i) { PORTALS.push({ id: r.id + ':d' + i, kind: 'door', room: r.id, a: 'c' + r.f, ax: d, b: r.id, bx: r.inDoors[i], pts: [] }); }); });
  // the front door opens from the yard straight into the entrance hall
  PORTALS.push({ id: 'exit', kind: 'exit', a: 'out', ax: 70, b: 'chouba', bx: mapX(ROOM.chouba, 140), pts: [] });
  PORTALS.push({ id: 'inner:furo', kind: 'inner', a: 'chubo', ax: mapX(ROOM.chubo, 444), b: 'furo', bx: mapX(ROOM.furo, 428), pts: [] });
  // the back doors. W.BACK: both ends of each, for the signs over them
  var BACK = W.BACK = [{ id: 'ura', a: 'chubo', ax: 508, al: '裏庭へ ▶', b: 'ura', bx: 526, bl: '◀ 台所へ' }, { id: 'kura', a: 'ura', ax: 600, al: '蔵へ ▶', b: 'kura', bx: 626, bl: '◀ 裏庭へ' }];
  BACK.forEach(function (d) { PORTALS.push({ id: 'back:' + d.id, kind: 'back', room: d.id, a: d.a, ax: mapX(ROOM[d.a], d.ax), b: d.b, bx: mapX(ROOM[d.b], d.bx), pts: [] }); });
  for (f = 0; f < 2; f++) {
    PORTALS.push({ id: 'W' + f, kind: 'stairs', stair: 'W', f: f, a: 'c' + f, ax: 128, b: 'c' + (f + 1), bx: 128, pts: [{ x: 92, y: base(f) - 41 }] });
    PORTALS.push({ id: 'E' + f, kind: 'stairs', stair: 'E', f: f, a: 'c' + f, ax: 524, b: 'c' + (f + 1), bx: 524, pts: [{ x: 560, y: base(f) - 41 }] });
  }
  PORTALS.forEach(function (p) {
    if (p.kind !== 'stairs') { p.len = 20; return; } // doorways are a step, however far apart their two sides are drawn
    var pts = [{ x: p.ax, y: AREAS[p.a].y }].concat(p.pts, [{ x: p.bx, y: AREAS[p.b].y }]), L = 0;
    for (var i = 1; i < pts.length; i++) L += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    p.len = L;
  });
  W.ROOMS = ROOMS; W.ROOM = ROOM; W.AREAS = AREAS; W.PORTALS = PORTALS;
  W.STAIRNAME = { W: '表階段', E: '裏階段' };

  // mirrors on the back walls (design coords, mapped into each wide room). A covered mirror shows a cloth.
  var MIRRORS = W.MIRRORS = [
    { id: 'senmen', room: 'senmen', x0: 150, x1: 168, top: base(1) - 54, bot: base(1) - 30 },
    { id: 'kikyo', room: 'kikyo', x0: 262, x1: 272, top: base(1) - 40, bot: base(1) - 27, small: 1 },
    { id: 'hiiragi', room: 'hiiragi', x0: 472, x1: 488, top: base(1) - 58, bot: base(1) - 16 },
    { id: 'furo', room: 'furo', x0: 372, x1: 392, top: base(0) - 54, bot: base(0) - 34 },
    { id: 'kagami1', room: 'kagami', x0: 248, x1: 262, top: base(2) - 58, bot: base(2) - 16 },
    { id: 'kagami2', room: 'kagami', x0: 286, x1: 314, top: base(2) - 66, bot: base(2) - 16, big: 1 },
    { id: 'kagami3', room: 'kagami', x0: 338, x1: 352, top: base(2) - 58, bot: base(2) - 16 }
  ];
  MIRRORS.forEach(function (m) { var w = m.x1 - m.x0, c = mapX(ROOM[m.room], (m.x0 + m.x1) / 2); m.x0 = Math.round(c - w / 2); m.x1 = m.x0 + w; m.covered = false; m.mc = (m.x0 + m.x1) / 2; });

  W.hooks = { portal: null, blocked: null, enter: null, roomDraw: null, reflect: null, stairStep: null };
  function portalOpen(p) {
    if (p.room && ROOM[p.room].locked) return false;
    if (p.kind === 'inner' && (ROOM[p.a] && ROOM[p.a].locked || ROOM[p.b] && ROOM[p.b].locked)) return false;
    var h = W.hooks.portal; return h ? h(p) !== false : true;
  }
  W.portalOpen = portalOpen;

  // Dijkstra over portal endpoints
  function findPath(from, to) {
    if (from.area === to.area) return [{ x: to.x, y: AREAS[to.area].y, area: to.area }];
    var nodes = [{ area: from.area, x: from.x }], ps = PORTALS.filter(portalOpen);
    ps.forEach(function (p) { nodes.push({ area: p.a, x: p.ax, p: p, end: 'a' }); nodes.push({ area: p.b, x: p.bx, p: p, end: 'b' }); });
    nodes.push({ area: to.area, x: to.x }); var goal = nodes.length - 1, n = nodes.length;
    var dist = [], prev = [], done = [];
    for (var i = 0; i < n; i++) { dist[i] = Infinity; prev[i] = -1; }
    dist[0] = 0;
    for (;;) {
      var u = -1, best = Infinity;
      for (i = 0; i < n; i++) if (!done[i] && dist[i] < best) { best = dist[i]; u = i; }
      if (u < 0 || u === goal) break;
      done[u] = true;
      for (var v = 0; v < n; v++) {
        if (done[v]) continue; var c = Infinity, A = nodes[u], B = nodes[v];
        if (A.area === B.area) c = Math.abs(A.x - B.x);
        if (A.p && A.p === B.p && A.end !== B.end) c = A.p.len;
        if (dist[u] + c < dist[v]) { dist[v] = dist[u] + c; prev[v] = u; }
      }
    }
    if (dist[goal] === Infinity) return null;
    var chain = [], k = goal; while (k >= 0) { chain.unshift(k); k = prev[k]; }
    var out = [];
    for (i = 1; i < chain.length; i++) {
      var a = nodes[chain[i - 1]], b = nodes[chain[i]];
      var cross = a.p && a.p === b.p && a.end !== b.end, mid = cross ? a.p.pts.slice() : []; if (cross && a.end === 'b') mid.reverse();
      if (cross && a.p.kind === 'stairs') { // a flight of stairs is one piece, always walked to one of its two ends (see W.route)
        out = out.concat(segment([{ x: a.x, y: AREAS[a.area].y, area: a.area }].concat(mid, [{ x: b.x, y: AREAS[b.area].y, area: b.area }]), 1, a.p.stair)); continue;
      }
      mid.forEach(function (m) { out.push({ x: m.x, y: m.y }); });
      out.push({ x: b.x, y: AREAS[b.area].y, area: b.area, jump: !!cross });
    }
    return out;
  }
  W.findPath = findPath;
  function segment(pts, from, stair) { var o = []; for (var i = from; i < pts.length; i++) { var q = { x: pts[i].x, y: pts[i].y, seg: pts, i: i, stair: stair }; if (pts[i].area) q.area = pts[i].area; o.push(q); } return o; }
  // on the stairs there are only two ways: on to the end, or back to the start
  function ways(a) {
    var w = a.path[0]; if (!w || !w.seg) return null;
    var back = w.seg.map(function (q) { return { x: q.x, y: q.y, area: q.area }; }).reverse();
    return [segment(w.seg, w.i, w.stair), segment(back, back.length - w.i, w.stair)];
  }
  W.onStairs = function (a) { return !!(a.path[0] && a.path[0].seg) && Math.abs(a.y - AREAS[a.area].y) > 0.5; };
  // the way to a new place from wherever someone is, also half way up the stairs. Every new destination goes through here
  W.route = function (a, area, x) {
    var ws = W.onStairs(a) ? ways(a) : null, best = null, bl = Infinity;
    if (!ws) return findPath({ area: a.area, x: a.x }, { area: area, x: x });
    ws.forEach(function (w) { var e = w[w.length - 1], r = findPath({ area: e.area, x: e.x }, { area: area, x: x }); if (!r) return; var p = w.concat(r), l = W.pathLength(a, p); if (l < bl) { bl = l; best = p; } });
    return best;
  };
  // give up the destination: stop on the floor at once, or walk off the stairs first
  W.halt = function (a) { var ws = W.onStairs(a) ? ways(a) : null; a.onArrive = null; a._keyWalk = false; a.path = ws ? (W.pathLength(a, ws[0]) <= W.pathLength(a, ws[1]) ? ws[0] : ws[1]) : []; };
  W.pathLength = function (a, p) { var L = 0, x = a.x, y = a.y; (p || []).forEach(function (w) { L += Math.hypot(w.x - x, w.y - y); x = w.x; y = w.y; }); return L; };

  // ------------------------------------------------------------------ actors
  var actors = W.actors = {};
  W.addActor = function (id, spec) { actors[id] = { id: id, spec: spec, area: 'c0', x: 100, y: base(0) - 1, facing: 1, path: [], moving: false, dist: 0, visible: false, speed: 70, idle: Math.random() * 6, hist: [] }; return actors[id]; };
  W.place = function (id, area, x, facing) {
    x = W.roomX(area, x);
    var a = actors[id]; a.area = area; a.x = x; a.y = AREAS[area].y; a.path = []; a.moving = false; a.visible = true; a.hist = []; a.onArrive = null;
    if (facing) a.facing = facing;
  };
  W.hide = function (id) { actors[id].visible = false; actors[id].path = []; actors[id].onArrive = null; };
  W.walk = function (id, area, x, opts) {
    var a = actors[id]; opts = opts || {};
    var p = W.route(a, area, W.roomX(area, x));
    return new Promise(function (resolve) {
      if (!p) { resolve(false); return; }
      a.path = p; a.moving = true; a.visible = true; a.run = !!opts.run; a.onArrive = function () { resolve(true); };
    });
  };

  // ------------------------------------------------------------------ camera
  var cam = W.cam = { x: 40, y: 140, follow: 'hero', tx: null, ty: null };
  // the screen shows one place: the room, the floor's corridor, or the yard the followed person is in
  W.viewFloor = 0; W.viewArea = 'out';
  function floorOf(a) { var ar = AREAS[a.area]; return ar ? ar.f : 0; }
  W.viewBounds = function (id) { // world x range the screen may show for a place
    var ar = AREAS[id];
    if (!ar) return [0, WW];
    if (ar.kind === 'room') return [ar.room.x0 - 2, ar.room.x1 + 2];
    if (ar.kind === 'corr') return [76, 576];
    return [0, VW];
  };
  function camTarget() {
    var a = cam.follow && actors[cam.follow];
    if (W.forceView) W.viewArea = W.forceView; else if (a) W.viewArea = a.area;
    var va = AREAS[W.viewArea] || AREAS.out; W.viewFloor = va.f;
    var b = W.viewBounds(W.viewArea), tx;
    if (b[1] - b[0] <= VW) tx = Math.round((b[0] + b[1]) / 2 - VW / 2);
    else { tx = cam.tx != null ? cam.tx : (a ? Math.round(a.x) - VW / 2 : cam.x); tx = Math.max(b[0], Math.min(b[1] - VW, tx)); }
    // whoever is speaking stays in the picture, even in a wide room
    var fc = W.focus && actors[W.focus];
    if (fc && a && fc !== a && fc.visible && fc.area === W.viewArea && b[1] - b[0] > VW && (fc.x < tx + 14 || fc.x > tx + VW - 14)) {
      tx = Math.abs(fc.x - a.x) <= VW - 34 ? Math.round((fc.x + a.x) / 2 - VW / 2) : Math.round(fc.x - VW / 2);
      tx = Math.max(b[0], Math.min(b[1] - VW, tx));
    }
    var ty = base(W.viewFloor) - (va.kind === 'out' ? TOP_OUT : TOP);
    return { x: Math.round(Math.max(0, Math.min(WW - VW, tx))), y: Math.round(Math.max(0, Math.min(WH - VH, ty))) };
  }
  W.snapCam = function () { var t = camTarget(); cam.x = t.x; cam.y = t.y; };
  W.lookAt = function (x, y) { cam.tx = x - VW / 2; cam.ty = y - TOP; };
  W.follow = function (id) { cam.follow = id; cam.tx = cam.ty = null; };

  // ------------------------------------------------------------------ drawing
  var cv, cx, main, bgC, ovC, bg, ov;
  function layer() { var c = document.createElement('canvas'); c.width = VW; c.height = VH; return c; }
  W.mount = function (canvas) {
    cv = canvas; main = cv.getContext('2d');
    bgC = layer(); ovC = layer(); bg = bgC.getContext('2d'); ov = ovC.getContext('2d');
    cx = bg;
  };
  // the camera is snapped to whole pixels once per frame; walls, people and name tags all use the same snap
  var CX = 0, CY = 0;
  function R(x, y, w, h, c) { if (!c) return; cx.fillStyle = c; cx.fillRect(Math.round(x) - CX, Math.round(y) - CY, w, h); }
  W.R = R;
  // palette for a room: lit -> as is; dark -> crushed. A flicker drops the light for a moment
  function pal(lit) {
    if (lit && !W.dimV) return function (i) { return GR[i]; };
    if (lit) return function (i) { return GR[Math.max(1, i - 3)]; };
    return function (i) { return GR[i < 4 ? 1 : i < 8 ? 2 : 3]; };
  }
  W.pal = pal;

  // drifting mist outdoors
  function mist(x, y, w, h) {
    var t = W.t;
    for (var i = 0; i < 9; i++) {
      var mx = x + ((i * 71 + Math.floor(t * (4 + i % 3))) % (w + 40)) - 20, my = y + (i * 37) % h, mw = Math.min(14 + (i % 4) * 6, 76 - mx);
      if (mw > 0) R(mx, my, mw, 1, i % 2 ? GR[3] : GR[4]);
    }
  }
  function win(x, y, w, h, P, lit) {
    R(x, y, w, h, P(6)); R(x + 1, y + 1, w - 2, h - 2, GR[1]);
    for (var i = x + 1 + 4; i < x + w - 1; i += 5) R(i, y + 1, 1, h - 2, lit ? P(5) : P(4));
    for (var j = y + 1 + 5; j < y + h - 1; j += 6) R(x + 1, j, w - 2, 1, lit ? P(5) : P(4));
  }
  function lamp(x, y, lit) { R(x + 4, y, 6, 1, GR[4]); R(x + 3, y + 1, 8, 3, lit && !W.dimV ? GR[11] : GR[3]); if (lit && !W.dimV) R(x + 1, y + 4, 12, 1, GR[7]); }

  // ---------- furnishings
  function zabuton(x, y, P) { R(x, y - 2, 8, 2, P(7)); R(x, y - 3, 8, 1, P(9)); }
  function zen(x, y, P) { R(x, y - 6, 14, 2, P(4)); R(x + 1, y - 4, 1, 4, P(3)); R(x + 12, y - 4, 1, 4, P(3)); R(x + 2, y - 7, 3, 1, P(10)); R(x + 7, y - 8, 4, 2, P(9)); }
  function scroll(x, y, P) { R(x, y, 8, 22, P(9)); R(x + 1, y + 2, 6, 18, P(10)); R(x - 1, y, 10, 1, P(3)); R(x - 1, y + 22, 10, 1, P(3)); [[3, 6, 2, 1], [2, 7, 1, 3], [5, 7, 1, 3], [3, 10, 2, 1]].forEach(function (q) { R(x + q[0], y + q[1], q[2], q[3], P(3)); }); }
  function futonPile(x, y, P) { for (var i = 0; i < 3; i++) { R(x, y - 4 - i * 4, 20, 4, P(i % 2 ? 9 : 8)); R(x, y - 4 - i * 4, 20, 1, P(10)); } }
  function tokonoma(x, y, P, off) { R(x, y - 50, 28, 42, P(4)); R(x, y - 10, 28, 2, P(3)); scroll(x + 10 + (off || 0), y - 46, P); }
  function frameMirror(m, P) {
    var x0 = m.x0, x1 = m.x1, w = x1 - x0, h = m.bot - m.top;
    R(x0 - 2, m.top - 2, w + 4, h + 4, P(4)); R(x0 - 1, m.top - 1, w + 2, h + 2, P(6));
    R(x0, m.top, w, h, GR[2]);
    if (m.room === 'senmen') { R(x0 - 4, m.bot + 4, w + 8, 3, P(9)); R(x0 + 2, m.bot + 7, w - 4, 8, P(7)); R(x0 + w / 2 - 1, m.bot + 2, 2, 2, P(8)); }
    if (m.small) { R(x0 - 4, m.bot + 2, w + 8, 12, P(4)); R(x0 - 3, m.bot + 4, w + 6, 1, P(6)); R(x0 - 3, m.bot + 8, w + 6, 1, P(6)); }
    if (!m.small && m.room !== 'senmen' && m.room !== 'furo') R(x0 - 3, m.bot + 2, w + 6, 3, P(4));
  }
  function glass(m) {
    var w = m.x1 - m.x0, h = m.bot - m.top;
    for (var i = 0; i < Math.min(w, h); i++) if (i % 9 < 2) R(m.x0 + i, m.top + h - 1 - i, 1, 1, 'rgba(232,232,234,0.16)');
    R(m.x0, m.top, w, 1, 'rgba(232,232,234,0.18)');
  }
  function cloth(m, P) {
    var w = m.x1 - m.x0, h = m.bot - m.top;
    R(m.x0 - 2, m.top - 3, w + 4, h + 3, P(8)); R(m.x0 - 2, m.top - 3, w + 4, 1, P(9));
    for (var i = m.x0; i < m.x1 + 2; i += 4) R(i, m.top - 2, 1, h + 2, P(7));
    R(m.x0 - 3, m.top + h - 1, w + 6, 2, P(7));
  }

  // furniture is placed at design offsets k (from the facade's left edge), spread out over the wide interior
  function A(r, k) { return r.x0 + Math.round(k * r.s); }
  var DRAW = {
    chouba: function (r, P, lit, B) {
      var x;
      R(r.x0, B - 16, 30, 8, P(3)); R(r.x0, B - 16, 30, 1, P(5)); // dirt-floor step by the door
      R(r.x0 + 2, B - 70, 3, 56, P(3)); R(r.x0 + 5, B - 66, 14, 50, P(2)); for (var i = 0; i < 4; i++) R(r.x0 + 6, B - 62 + i * 12, 12, 1, P(4)); // front door, lattice
      x = A(r, 19); R(x - 7, B - 40, 14, 28, P(4)); for (i = 0; i < 4; i++) R(x - 6, B - 38 + i * 6, 12, 1, P(6)); R(x - 1, B - 36, 2, 1, P(8)); if (!W.state.flip) { R(x - 5, B - 17, 2, 3, P(10)); R(x - 5, B - 14, 3, 1, P(10)); R(x - 2, B - 17, 2, 3, P(10)); R(x - 2, B - 14, 3, 1, P(10)); } // shoe cabinet, with a very small pair of boots at the bottom
      x = A(r, 26); R(x - 2, B - 70, 4, 56, P(4)); R(x - 2, B - 70, 1, 56, P(6)); // the pillar where a wet coat can hang
      x = A(r, 70); R(x - 5, B - 53, 10, 15, P(9)); R(x - 5, B - 53, 10, 3, P(5)); R(x - 2, B - 48, 1, 6, P(3)); R(x + 1, B - 48, 1, 6, P(3)); // tear-off calendar
      x = A(r, 40); R(x - 22, B - 68, 44, 24, P(3)); // photo wall
      for (i = 0; i < 16; i++) { var px = x - 20 + (i % 8) * 5, py = B - 66 + Math.floor(i / 8) * 11; R(px, py, 4, 7, P(9)); R(px + 1, py + 1, 2, 4, P(i % 3 === 0 ? 4 : 6)); }
      var c0 = A(r, 44), c1 = A(r, 72) + 6; R(c0, B - 26, c1 - c0, 4, P(6)); R(c0, B - 26, c1 - c0, 1, P(8)); R(c0 + 2, B - 22, c1 - c0 - 4, 10, P(4)); // counter
      x = A(r, 48); R(x - 4, B - 28, 8, 2, P(10)); // register book
      x = A(r, 70); R(x - 2, B - 30, 5, 4, P(1)); R(x - 1, B - 31, 3, 1, P(3)); // black phone
      x = A(r, 84); R(x - 5, B - 64, 10, 30, P(3)); R(x - 4, B - 63, 8, 8, P(9)); R(x - 1, B - 59, 1, 3, P(1)); R(x - 1, B - 59, 3, 1, P(1)); // clock
      var sw = Math.round(Math.sin(W.t * 3.1) * 2); R(x - 1 + sw, B - 52, 1, 12, P(8)); R(x - 2 + sw, B - 41, 3, 3, P(10));
      x = A(r, 58); R(x - 7, B - 70, 14, 2, P(6)); for (i = 0; i < 4; i++) R(x - 6 + i * 3, B - 68, 1, 3, P(10)); // key board
    },
    hiroma: function (r, P, lit, B) {
      win(A(r, 8), B - 64, 30, 26, P, lit); win(A(r, 82), B - 64, 30, 26, P, lit);
      tokonoma(A(r, 60) - 14, B, P);
      if (W.state.dinner) { [6, 20, 34, 48, 62, 78, 94].forEach(function (k) { zen(A(r, k), B - 10, P); }); }
      for (var i = 0; i < 4; i++) zabuton(A(r, 14 + i * 26), B - 9, P);
    },
    furo: function (r, P, lit, B) {
      for (var y = B - 70; y < B - 16; y += 6) R(r.x0 + 4, y, r.x1 - r.x0 - 8, 1, P(4));
      for (var x = r.x0 + 6; x < r.x1 - 4; x += 8) R(x, B - 70, 1, 54, P(4));
      x = A(r, 62) - 18; R(x, B - 26, 36, 14, P(4)); R(x + 1, B - 25, 34, 2, P(8)); R(x + 2, B - 23, 32, 1, P(6)); // tub
      for (var i = 0; i < 4; i++) { var sx = x + 6 + i * 8, sy = B - 32 - ((W.t * 6 + i * 5) % 14); R(sx + Math.round(Math.sin(W.t + i) * 2), sy, 2, 1, 'rgba(232,232,234,0.22)'); }
      x = A(r, 10); R(x, B - 20, 8, 6, P(7)); R(x + 1, B - 21, 6, 1, P(9)); // pail
      x = A(r, 36) - 10; R(x, B - 32, 2, 6, P(7)); R(x - 1, B - 33, 4, 1, P(8)); // tap
    },
    chubo: function (r, P, lit, B) {
      var x = A(r, 20) - 15; R(x, B - 28, 30, 16, P(6)); R(x, B - 28, 30, 1, P(9)); R(x + 4, B - 31, 8, 3, P(3)); R(x + 16, B - 32, 10, 4, P(4)); // stove + pots
      if (lit) for (var i = 0; i < 3; i++) R(x + 18 + i * 3, B - 36 - ((W.t * 5 + i * 3) % 8), 1, 1, 'rgba(232,232,234,0.3)');
      R(x, B - 62, 30, 1, P(7)); for (i = 0; i < 5; i++) R(x + 2 + i * 6, B - 61, 1, 7, P(9)); // knives
      x = A(r, 48) - 11; R(x, B - 66, 22, 30, P(3)); for (i = 0; i < 3; i++) R(x + 1, B - 60 + i * 9, 20, 1, P(6)); // shelf
      R(x + 2, B - 22, 14, 10, P(5)); R(x + 2, B - 22, 14, 1, P(8)); // chopping board
      x = A(r, 72) - 9; R(x - 1, B - 56, 19, 44, P(8)); R(x + 1, B - 54, 15, 42, P(4)); R(x + 3, B - 51, 11, 13, P(1)); R(x + 8, B - 51, 1, 13, P(7)); R(x + 3, B - 45, 11, 1, P(7)); R(x + 13, B - 32, 2, 3, P(10)); // back door, with a small dark window
    },
    senmen: function (r, P, lit, B) {
      for (var y = B - 70; y < B - 16; y += 7) R(r.x0 + 2, y, r.x1 - r.x0 - 4, 1, P(4));
      var x = A(r, 14); R(x - 10, B - 46, 20, 24, P(2)); R(x - 9, B - 45, 18, 22, P(5)); R(x - 9, B - 45, 18, 1, P(8)); R(x, B - 45, 1, 22, P(3)); R(x - 3, B - 35, 1, 3, P(9)); R(x + 3, B - 35, 1, 3, P(9)); // towel cupboard
    },
    kikyo: function (r, P, lit, B) {
      win(A(r, 6), B - 64, 24, 26, P, lit); futonPile(A(r, 6), B - 10, P);
      tokonoma(A(r, 52) - 14, B, P);
      var x = A(r, 34) + 14; R(x, B - 14, 18, 3, P(4)); R(x + 1, B - 17, 4, 3, P(9)); // low table + teacup
    },
    kaede: function (r, P, lit, B) {
      win(A(r, 8), B - 64, 24, 26, P, lit); win(A(r, 84), B - 64, 24, 26, P, lit); tokonoma(A(r, 54) - 14, B, P, 8);
      var x = A(r, 36) - 7; R(x, B - 20, 14, 10, P(3)); R(x + 2, B - 24, 10, 4, P(4)); R(x + 5, B - 26, 4, 2, P(3)); // backpack
      x = A(r, 90); R(x, B - 14, 18, 3, P(4)); R(x + 4, B - 17, 4, 3, P(9));
      x = A(r, 10); R(x - 11, B - 34, 22, 24, P(2)); R(x - 10, B - 33, 20, 22, P(7)); R(x, B - 33, 1, 22, P(3)); R(x - 3, B - 23, 1, 3, P(3)); R(x + 3, B - 23, 1, 3, P(3)); // low closet
    },
    hiiragi: function (r, P, lit, B) {
      win(A(r, 8), B - 64, 24, 26, P, lit); tokonoma(A(r, 44) - 14, B, P);
      var x = A(r, 104) - 22; R(x, B - 22, 44, 4, P(6)); R(x, B - 22, 44, 1, P(9)); R(x + 2, B - 18, 40, 8, P(1)); R(x + 2, B - 18, 3, 8, P(5)); R(x + 39, B - 18, 3, 8, P(5)); // desk
      var q = Math.round(mapX(r, 458)); R(q - 15, B - 54, 30, 42, P(2)); R(q - 14, B - 53, 28, 40, P(6)); R(q - 14, B - 53, 28, 1, P(8)); R(q, B - 53, 1, 40, P(3)); R(q - 4, B - 33, 2, 3, P(3)); R(q + 3, B - 33, 2, 3, P(3)); // bedding closet
      if (!window.G || G.ep === 'ep1') for (var i = 0; i < 5; i++) R(x + 14 + i * 4, B - 26 - (i % 2) * 2, 3, 4 + (i % 2) * 2, P(i % 2 ? 9 : 7)); // books
    },
    monooki: function (r, P, lit, B) {
      for (var i = 0; i < 2; i++) R(A(r, 6 + i * 12), B - 22 - (i % 2) * 8, 14, 10 + (i % 2) * 8, P(3 + (i % 2)));
      var x = A(r, 33) - 13; R(x, B - 26, 26, 14, P(6)); R(x, B - 26, 26, 4, P(7)); R(x + 1, B - 26, 24, 1, P(9)); R(x, B - 22, 26, 1, P(3)); R(x + 12, B - 23, 3, 4, P(9)); R(x + 3, B - 21, 1, 9, P(4)); R(x + 22, B - 21, 1, 9, P(4)); // the long chest for bedding
      R(A(r, 4), B - 60, 40, 1, P(6)); for (i = 0; i < 6; i++) R(A(r, 4) + 2 + i * 6, B - 59, 4, 8, P(i % 2 ? 7 : 5)); // toys
      x = A(r, 67) - 11; R(x, B - 62, 22, 16, P(10)); R(x + 2, B - 60, 18, 12, P(9)); // a child's drawing
      for (i = 0; i < 2; i++) { R(x + 5 + i * 8, B - 56, 3, 7, P(3)); R(x + 5 + i * 8, B - 58, 3, 2, P(3)); }
      x = A(r, 84) - 10; R(x, B - 26, 18, 14, P(4)); R(x + 1, B - 25, 16, 1, P(6)); // crates
    },
    kagami: function (r, P, lit, B) {
      for (var i = r.x0 + 4; i < r.x1 - 4; i += 6) R(i, B - 70, 1, 50, P(4));
      R(r.x0 + 4, B - 70, r.x1 - r.x0 - 8, 2, P(6));
      var x = A(r, 104) - 10; R(x, B - 14, 20, 3, P(6)); R(x + 2, B - 16, 2, 2, P(9)); R(x + 16, B - 16, 2, 2, P(9)); // offering stand
    },
    butsuma: function (r, P, lit, B) {
      var x = A(r, 60) - 20;
      R(x, B - 64, 40, 50, P(2)); R(x + 2, B - 62, 36, 46, P(3)); R(x + 4, B - 60, 32, 2, P(7));
      R(x + 12, B - 50, 16, 20, P(6)); R(x + 14, B - 48, 12, 14, P(9)); R(x + 17, B - 46, 6, 6, P(4)); R(x + 16, B - 40, 8, 4, P(5));
      R(x + 8, B - 26, 2, 8, P(10)); R(x + 30, B - 26, 2, 8, P(10)); R(x + 8, B - 28, 2, 2, lit ? GR[11] : P(5)); R(x + 30, B - 28, 2, 2, lit ? GR[11] : P(5));
      R(x + 18, B - 22, 4, 4, P(8));
      win(A(r, 108), B - 64, 24, 26, P, lit);
      var q = A(r, 90); R(q - 4, B - 72, 8, 60, P(5)); R(q - 4, B - 72, 1, 60, P(7)); [48, 44, 41, 36].forEach(function (h) { R(q - 2, B - h, 4, 1, P(9)); }); // the pillar with heights scratched on it
      zabuton(x + 16, B - 9, P);
    },
    // the storehouse: beams, shelves of things left behind, trunks, an old mirror under straw matting
    kura: function (r, P, lit, B) {
      var x, i; for (i = 0; i < 3; i++) R(r.x0, B - 66 + i * 3, r.x1 - r.x0, 1, P(2)); for (x = r.x0 + 20; x < r.x1; x += 44) R(x, B - 72, 5, 60, P(3));
      x = A(r, 10); R(x - 8, B - 50, 16, 38, P(2)); R(x - 6, B - 48, 12, 36, P(6)); R(x, B - 48, 1, 36, P(3));
      x = A(r, 38) - 26; for (i = 0; i < 3; i++) { R(x, B - 54 + i * 13, 52, 2, P(7)); for (var j = 0; j < 7; j++) { var h = 4 + (i * 3 + j * 5) % 6; R(x + 3 + j * 7, B - 54 + i * 13 - h, 5, h, P(4 + (i + j * 2) % 5)); } } R(x, B - 56, 2, 44, P(5)); R(x + 50, B - 56, 2, 44, P(5));
      x = A(r, 64); R(x - 13, B - 24, 26, 12, P(4)); R(x - 13, B - 24, 26, 1, P(7)); R(x - 10, B - 34, 20, 10, P(5)); R(x - 10, B - 34, 20, 1, P(8)); R(x - 2, B - 20, 4, 3, P(9));
      x = A(r, 88); R(x - 13, B - 62, 26, 48, P(3)); if (W.state.oldMirror) { R(x - 11, B - 60, 22, 44, P(6)); R(x - 9, B - 58, 18, 40, P(1)); R(x - 6, B - 52, 1, 6, P(5)); R(x - 5, B - 56, 1, 6, P(5)); } else { R(x - 12, B - 61, 24, 46, P(7)); for (i = 0; i < 11; i++) R(x - 12, B - 60 + i * 4, 24, 1, P(5)); R(x - 12, B - 40, 24, 1, P(9)); }
    }
  };

  function drawStairs(sx, dir, f) {
    var B = base(f), top = B - 80;
    var x0 = dir > 0 ? sx : sx - 56;
    R(x0, top + 8, 56, 72, dir < 0 ? GR[2] : GR[3]);
    for (var i = 0; i < 9; i++) {
      var bx = dir > 0 ? 92 + i * 4 : 560 - i * 4 - 4; R(bx, B - 41 - i * 4.4 - 2, 4, 2, GR[5]); R(bx, B - 41 - i * 4.4, 4, 2, GR[4]);
    }
    R(dir > 0 ? 84 : 552, B - 41, 16, 2, GR[6]);
    for (i = 0; i < 9; i++) { var fx = dir > 0 ? 128 - i * 4 - 4 : 524 + i * 4; R(fx, B - 4 - i * 4.4, 4, 2, i === 4 && dir < 0 ? GR[5] : GR[7]); R(fx, B - 2 - i * 4.4, 4, 2 + i * 4.4, GR[5]); }
    R(dir > 0 ? 96 : 552, B - 50, 1, 9, GR[7]);
    if (dir < 0) R(556, B - 74, 6, 4, W.dimV ? GR[3] : GR[8]); // bare bulb on the back stairs
  }

  // the top floor: nothing goes up from here. The wall runs on to the end of the corridor, and at its foot is a well with the steps going down into the dark
  function stairwell(dir) {
    var B = base(2), i; function Q(x, y, w, h, c) { R(dir > 0 ? x : 652 - x - w, y, w, h, c); }
    Q(80, B - 72, 56, 64, GR[5]); Q(80, B - 72, 56, 2, GR[3]); Q(80, B - 38, 56, 30, GR[4]); Q(80, B - 38, 56, 1, GR[6]);
    Q(100, B - 63, 16, 13, GR[2]); Q(101, B - 62, 14, 11, GR[1]); Q(107, B - 62, 1, 11, GR[3]); Q(101, B - 57, 14, 1, GR[3]); Q(99, B - 50, 18, 1, GR[7]); // a window on the night
    Q(86, B - 23, 41, 1, GR[7]); Q(86, B - 22, 41, 14, GR[0]);
    for (i = 0; i < 6; i++) { var x = 120 - i * 6, y = B - 21 + i * 2; Q(x, y, 6, 1, GR[Math.max(3, 9 - i)]); Q(x, y + 1, 6, 2, GR[Math.max(1, 5 - i)]); if (i < 5) Q(x, y + 3, 6, Math.max(1, 11 - i * 2), GR[Math.max(1, 3 - i)]); }
    for (i = 0; i < 34; i++) { Q(125 - i, B - 37 + Math.round(i * 0.36), 1, 2, GR[8]); if (i % 7 === 5) Q(125 - i, B - 35 + Math.round(i * 0.36), 1, 14, GR[6]); }
    Q(126, B - 41, 3, 33, GR[7]); Q(125, B - 43, 5, 2, GR[9]); Q(126, B - 41, 1, 33, GR[8]);
    if (dir < 0) R(556, B - 74, 6, 4, W.dimV ? GR[3] : GR[8]); // bare bulb on the back stairs
  }

  function drawOutside() {
    cx.fillStyle = GR[1]; cx.fillRect(0, 0, VW, VH);
    for (var i = 0; i < 14; i++) { var sx = (i * 47) % WW, sy = 196 + (i * 29) % 30; R(sx, sy, 1, 1, (Math.floor(W.t * 0.7 + i) % 5) ? GR[4] : GR[6]); }
    for (var x = 0; x < WW; x += 4) { var hgt = 18 + Math.round(Math.sin(x * 0.03) * 8 + Math.sin(x * 0.07) * 4); R(x, 262 - hgt, 4, hgt + 60, GR[2]); }
    for (x = 0; x < 90; x += 9) { var th = 30 + (x * 7) % 18; for (var k = 0; k < th; k += 3) R(x + 4 - Math.floor(k / 6), 300 - th + k, 1 + Math.floor(k / 3), 3, GR[3]); }
    R(0, 300, WW, 20, GR[2]); R(0, 300, 80, 1, GR[4]);
    for (i = 0; i < 6; i++) R(14 + i * 9, 302, 6, 1, GR[3]);
    // the big cedar, and the car that ran into it (nose to the left)
    for (k = 0; k < 90; k++) { var fl = k > 78 ? Math.round((k - 78) * 0.5) : 0; R(0 - fl, 212 + k, 13 + fl * 2, 1, GR[4]); if (k % 7 < 5) R(3, 212 + k, 1, 1, GR[2]); if (k % 9 < 6) R(8, 212 + k, 1, 1, GR[2]); if (k % 5 < 4) R(11, 212 + k, 1, 1, GR[6]); }
    for (k = 0; k < 7; k++) { R(-14 + k * 2, 212 + k * 3, 44 - k * 5, 3, GR[3]); R(-10 + k * 2, 215 + k * 3, 34 - k * 5, 1, GR[2]); }
    var c0 = 11;
    R(c0 + 4, 290, 34, 7, GR[6]); R(c0 + 12, 283, 20, 7, GR[6]); R(c0 + 14, 285, 7, 4, GR[2]); R(c0 + 23, 285, 7, 4, GR[2]); R(c0 + 12, 283, 20, 1, GR[8]); R(c0 + 32, 290, 6, 1, GR[8]);
    R(c0 + 2, 288, 5, 3, GR[7]); R(c0 + 6, 286, 5, 3, GR[7]); R(c0 + 1, 291, 4, 6, GR[5]); R(c0 + 7, 289, 1, 6, GR[2]); // the bent bonnet
    R(c0 + 7, 295, 6, 5, GR[1]); R(c0 + 9, 296, 2, 2, GR[4]); R(c0 + 28, 295, 6, 5, GR[1]); R(c0 + 30, 296, 2, 2, GR[4]); R(c0 + 37, 291, 2, 2, GR[4]);
    R(c0 + 1, 292, 2, 2, GR[11]); for (k = 0; k < 9; k++) { var sk = (W.t * 0.35 + k / 9) % 1; R(c0 + 3 + Math.round(Math.sin(k * 2 + W.t) * 2 + sk * 5), 286 - Math.round(sk * 22), 2, 2, 'rgba(198,198,201,' + (0.34 * (1 - sk)).toFixed(3) + ')'); }
    R(60, 286, 8, 2, GR[6]); R(61, 288, 6, 4, GR[4]); R(62, 289, 4, 2, GR[10]); R(63, 292, 2, 8, GR[5]); R(60, 299, 8, 1, GR[5]);
    for (k = 0; k < 8; k++) R(64 - k, 291 + k, 1 + k * 2, 1, 'rgba(232,232,234,0.04)');
    // the inn from outside: dark boards, eaves, lit paper windows, the entrance with a short curtain
    R(76, 222, 200, 80, GR[3]); for (x = 80; x < 276; x += 6) R(x, 222, 1, 78, GR[2]);
    R(70, 218, 210, 3, GR[4]); R(72, 221, 206, 2, GR[2]); for (x = 70; x < 280; x += 4) R(x, 215, 2, 3, GR[3]);
    [[112, 236], [150, 236], [204, 236], [242, 236]].forEach(function (w) { R(w[0], w[1], 22, 20, GR[2]); R(w[0] + 1, w[1] + 1, 20, 18, W.dimV ? GR[5] : GR[8]); for (var j = 1; j < 20; j += 5) R(w[0] + j, w[1] + 1, 1, 18, GR[6]); R(w[0] + 1, w[1] + 10, 20, 1, GR[6]); });
    R(76, 264, 18, 36, GR[2]); R(78, 266, 14, 34, W.dimV ? GR[4] : GR[7]); R(76, 264, 18, 8, GR[1]); R(80, 266, 3, 5, GR[9]); R(86, 266, 3, 5, GR[9]);
  }
  // the yard behind the kitchen: the well, a little shrine, the thick white wall of the storehouse, the rain
  function drawYard(r) {
    var B = base(0), x0 = r.x0, x1 = r.x1, x, i, k, P = pal(true);
    R(x0, B - 80, x1 - x0, 72, GR[1]); for (x = x0; x < x1; x += 4) { var h = 34 + Math.round(Math.sin(x * 0.05) * 7 + Math.sin(x * 0.13) * 4); R(x, B - 16 - h, 4, h, GR[2]); }
    for (x = x0 + 4; x < x1; x += 11) { var th = 26 + (x * 7) % 16; for (k = 0; k < th; k += 3) R(x - Math.floor(k / 6), B - 16 - th + k, 1 + Math.floor(k / 3), 3, GR[3]); }
    R(x0, B - 16, x1 - x0, 24, GR[2]); R(x0, B - 16, x1 - x0, 1, GR[4]); for (i = 0; i < 12; i++) R(x0 + 6 + i * 17, B - 6 + (i * 5) % 7, 8, 1, GR[3]);
    R(x0, B - 78, 34, 64, P(3)); for (i = 0; i < 6; i++) R(x0 + i * 6, B - 78, 1, 64, P(2)); R(x0, B - 80, 40, 3, P(5)); x = A(r, 10); R(x - 8, B - 52, 16, 40, P(8)); R(x - 6, B - 50, 12, 38, P(9)); for (i = 0; i < 3; i++) R(x - 6 + i * 4, B - 50, 1, 38, P(6)); // the lit back door of the kitchen
    x = A(r, 34); R(x - 15, B - 58, 2, 46, P(6)); R(x + 13, B - 58, 2, 46, P(6)); R(x - 18, B - 61, 36, 3, P(7)); R(x - 16, B - 63, 32, 2, P(5)); R(x - 1, B - 58, 3, 4, P(9)); R(x, B - 54, 1, 26, P(6)); R(x - 14, B - 26, 28, 14, P(5)); R(x - 14, B - 26, 28, 2, P(8)); for (i = 0; i < 4; i++) R(x - 14 + (i % 2) * 4 + 3, B - 22 + i * 3, 8, 1, P(3)); R(x - 11, B - 25, 22, 1, P(1)); // the well under its small roof
    x = A(r, 60); R(x - 9, B - 20, 18, 8, P(5)); R(x - 7, B - 40, 14, 20, P(4)); R(x - 10, B - 43, 20, 3, P(7)); R(x - 6, B - 45, 12, 2, P(6)); R(x - 4, B - 36, 8, 14, P(1)); R(x - 1, B - 30, 3, 6, P(8)); R(x - 1, B - 33, 3, 3, P(9)); // a stone shrine with one small figure
    x = A(r, 78); R(x - 9, B - 74, x1 - x + 9, 62, P(8)); R(x - 13, B - 78, x1 - x + 13, 5, P(4)); R(x - 9, B - 30, x1 - x + 9, 1, P(5)); for (i = 0; i < 7; i++) R(x - 9, B - 28 + i * 2, x1 - x + 9, 1, i % 2 ? P(4) : P(5)); x = A(r, 84); R(x - 9, B - 48, 19, 36, P(3)); R(x - 7, B - 46, 15, 34, P(5)); R(x, B - 46, 1, 34, P(2)); if (r.kuraLock !== false) { R(x - 3, B - 32, 7, 5, P(9)); R(x - 1, B - 30, 3, 2, P(2)); } // the storehouse and its iron-bound door
  }
  function drawRoom(r) {
    if (r.id === 'ura') { drawYard(r); return; }
    var B = base(r.f), lit = r.lit, P = pal(lit), top = B - 72;
    var rw = r.x1 - r.x0, mid = r.x0 + rw / 2;
    var tile = r.id === 'furo' || r.id === 'chubo' || r.id === 'senmen';
    R(r.x0, top, rw, 60, P(r.id === 'kagami' ? 3 : 5));
    R(r.x0, top + 8, rw, 1, P(4)); R(r.x0, B - 32, rw, 16, P(tile ? 6 : 4)); R(r.x0, B - 32, rw, 1, P(tile ? 8 : 6));
    R(r.x0, B - 16, rw, 8, P(tile ? 5 : 7)); R(r.x0, B - 16, rw, 1, P(3)); R(r.x0, B - 9, rw, 1, P(9));
    if (!tile && r.id !== 'monooki' && r.id !== 'chouba' && r.id !== 'kura') {
      for (var bx = r.x0 + 12; bx < r.x1 - 4; bx += 24) { var tx = bx + (mid - bx) * 0.3; for (var j = 1; j < 7; j++) R(Math.round(bx + (tx - bx) * j / 7), B - 9 - j, 1, 1, P(5)); }
      R(r.x0, B - 13, rw, 1, P(6));
    } else for (bx = r.x0 + 5; bx < r.x1; bx += 10) R(bx, B - 15, 1, 6, P(4));
    R(r.x0, top, rw, 3, P(3));
    for (var i2 = 0; i2 < 6; i2++) { var h0 = top + i2, h1 = B - 8 - Math.round(i2 * 1.4); R(r.x0 + i2, h0, 1, h1 - h0, P(i2 < 5 ? 3 : 2)); R(r.x1 - 1 - i2, h0, 1, h1 - h0, P(i2 < 5 ? 3 : 2)); }
    (DRAW[r.id] || function () { })(r, P, lit, B);
    MIRRORS.forEach(function (m) { if (m.room === r.id) frameMirror(m, P); });
    if (W.hooks.roomDraw) W.hooks.roomDraw(r, P, lit, B);
    lamp(r.x0 + Math.floor(rw / 2) - 7, top + 3, lit);
    // the way back out: the doorway's sill, at the front, under each door
    r.inDoors.forEach(function (d) { R(d - 6, B - 9, 13, 2, GR[2]); R(d - 5, B - 8, 11, 1, P(8)); });
    if (!lit) { cx.fillStyle = 'rgba(6,6,7,0.55)'; cx.fillRect(r.x0 - CX, top - CY, r.x1 - r.x0, 64); }
    R(r.x0 - 2, top - 2, rw + 4, 2, GR[3]); R(r.x0 - 2, top, 2, 66, GR[3]); R(r.x1, top, 2, 66, GR[3]); R(r.x0 - 2, B - 8, rw + 4, 2, GR[3]);
  }
  // a floor's corridor: a wall of sliding doors, one per room, each with its name plate
  function drawCorridor(f) {
    var B = base(f);
    cx.fillStyle = GR[0]; cx.fillRect(0, 0, VW, VH);
    R(80, B - 80, 492, 72, GR[4]);
    R(82, B - 80, 488, 4, GR[2]);
    if (f === 2) { stairwell(1); stairwell(-1); } else { drawStairs(80, 1, f); drawStairs(572, -1, f); }
    R(136, B - 72, 380, 64, GR[5]); R(136, B - 72, 380, 2, GR[3]); R(136, B - 38, 380, 30, GR[4]); R(136, B - 38, 380, 1, GR[6]);
    ROOMS.forEach(function (r) {
      if (r.f !== f || r.annex) return;
      R(r.fx0 - 2, B - 72, 4, 64, GR[3]); R(r.fx0 - 2, B - 72, 1, 64, GR[6]); R(r.fx1 - 2, B - 72, 4, 64, GR[3]);
      var glow = r.lit && !W.dimV;
      r.doors.forEach(function (d) {
        R(d - 8, B - 40, 17, 32, GR[2]);
        if (r.locked) { R(d - 7, B - 39, 15, 31, GR[3]); for (var k = 0; k < 4; k++) R(d - 7, B - 32 + k * 6, 15, 1, GR[2]); R(d - 1, B - 24, 3, 4, GR[1]); R(d, B - 25, 1, 1, GR[7]); }
        else {
          R(d - 7, B - 39, 15, 31, glow ? GR[9] : GR[4]);
          for (var gx = d - 7 + 3; gx < d + 8; gx += 4) R(gx, B - 39, 1, 31, glow ? GR[7] : GR[3]);
          for (var gy = B - 39 + 5; gy < B - 8; gy += 6) R(d - 7, gy, 15, 1, glow ? GR[7] : GR[3]);
          R(d, B - 39, 1, 31, GR[3]);
        }
        R(d - 5, B - 49, 11, 6, GR[8]); R(d - 4, B - 48, 9, 4, GR[10]); R(d - 2, B - 47, 5, 2, GR[5]);
      });
      // a small window up high between doors, and a lamp
      var wx = r.doors[0] + 16 < r.fx1 - 12 ? r.doors[0] + 16 : r.fx0 + 8; R(wx, B - 66, 10, 6, GR[3]); R(wx + 1, B - 65, 8, 4, glow ? GR[7] : GR[2]);
    });
    for (var x = 160; x < 520; x += 80) lamp(x, B - 78, true);
    R(76, B - 80, 6, 88, GR[3]); R(570, B - 80, 6, 88, GR[3]);
    if (f === 0) { R(84, B - 36, 4, 28, GR[2]); } // the side of the entrance hall
    // the floorboards: people walk on them, so they are drawn behind everyone
    R(82, B - 8, 488, 8, GR[6]); R(82, B - 8, 488, 1, GR[8]); R(82, B - 1, 488, 1, GR[5]);
    for (x = 90; x < 568; x += 22) R(x, B - 7, 1, 6, GR[5]);
    R(76, B, 500, 10, GR[1]);
  }
  // night: light falls off from each lamp in a coarse dither. Drawn on the walls only, never over people
  var BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], gloomC = {};
  function gloom() {
    var va = AREAS[W.viewArea], lv = W.state.dark || 0; if (!va || !lv || va.kind === 'out') return;
    var room = va.room; if (room && !room.lit) return;
    var key = va.id + lv, g = gloomC[key], bo = W.viewBounds(va.id), x0 = Math.round(bo[0]), w = Math.round(bo[1] - bo[0]), y0 = base(va.f) - TOP;
    if (!g) {
      g = gloomC[key] = document.createElement('canvas'); g.width = w; g.height = VH; g.keep = true;
      var c = g.getContext('2d'), lamps = room ? [(room.x0 + room.x1) / 2] : (lv > 1 ? [160, 320, 480] : [160, 240, 320, 400, 480]);
      var reach = room ? (lv > 1 ? 78 : 104) : (lv > 1 ? 58 : 66);
      for (var y = 0; y < VH; y++) for (var x = 0; x < w; x++) {
        var d = 9; lamps.forEach(function (l) { d = Math.min(d, Math.hypot(x0 + x - l, (y - 10) * 0.55) / reach); });
        if (!room) d = Math.min(d, Math.hypot(x0 + x - 556, y - 10) / 60);
        var v = (d - 0.55) / 0.75, th = (BAYER[(y % 4) * 4 + x % 4] + 0.5) / 16;
        if (v > th) { c.fillStyle = v - 0.7 > th ? 'rgba(6,6,7,0.8)' : 'rgba(6,6,7,0.5)'; c.fillRect(x, y, 1, 1); }
      }
    }
    cx.drawImage(g, x0 - CX, y0 - CY);
  }
  function drawBuilding() {
    var va = AREAS[W.viewArea] || AREAS.out;
    if (va.kind === 'out') { drawOutside(); return; }
    cx.fillStyle = GR[0]; cx.fillRect(0, 0, VW, VH);
    if (va.kind === 'room') drawRoom(va.room); else drawCorridor(va.f);
  }
  function marker(x, y, c) { y += Math.floor(W.t * 3) % 2; R(x - 3, y - 4, 7, 2, GR[1]); R(x - 3, y - 3, 7, 1, c); R(x - 2, y - 2, 5, 1, c); R(x - 1, y - 1, 3, 1, c); R(x, y, 1, 1, c); R(x - 4, y - 4, 1, 2, GR[1]); R(x + 4, y - 4, 1, 2, GR[1]); }

  // ------------------------------------------------------------------ mirrors: reflections run late
  function stateAt(a, t) {
    var h = a.hist; if (!h.length) return { x: a.x, facing: a.facing, moving: a.moving, dist: a.dist, area: a.area };
    for (var i = h.length - 1; i >= 0; i--) if (h[i].t <= t) return h[i];
    return h[0];
  }
  W.stateAt = stateAt;
  function drawReflections(g, S) {
    MIRRORS.forEach(function (m) {
      var r = ROOM[m.room];
      if (m.covered) return;
      if (r.id !== W.viewArea) return;
      var sx = (m.x0 - CX) * S, sy = (m.top - CY) * S, sw = (m.x1 - m.x0) * S, sh = (m.bot - m.top) * S;
      if (sx > cv.width || sx + sw < 0) return;
      g.save(); g.beginPath(); g.rect(sx, sy, sw, sh); g.clip();
      var dim = !r.lit || W.dimV;
      g.fillStyle = dim ? '#0c0c0d' : '#1b1b1d'; g.fillRect(sx, sy, sw, sh);
      Object.keys(actors).forEach(function (id) {
        var a = actors[id]; if (!a.visible || a.spec.lying || a.spec.noReflect) return;
        var custom = W.hooks.reflect ? W.hooks.reflect(a, m) : null;
        if (a.area !== m.room && !(custom && custom.force)) return;
        var lag = custom && custom.lag != null ? custom.lag : (a.spec.hero ? W.state.lag : 0); if (lag > 11 && !(custom && custom.state)) return;
        var st = custom && custom.state ? custom.state : stateAt(a, W.t - lag);
        if (Math.abs(st.x - m.mc) > 50) return;
        var ghost = { id: a.id, spec: a.spec, x: m.mc + (st.x - m.mc) * 0.3, y: base(r.f) - 11, facing: -st.facing, moving: st.moving, dist: st.dist, area: a.area, dark: dim };
        if (custom && custom.facing) ghost.facing = custom.facing;
        if (custom && custom.x != null) ghost.x = custom.x;
        W.drawPerson5(g, ghost, CX, CY, S, true);
      });
      g.fillStyle = 'rgba(14,14,16,0.42)'; g.fillRect(sx, sy, sw, sh);
      g.restore();
    });
  }
  function drawGlass() { MIRRORS.forEach(function (m) { var r = ROOM[m.room]; if (r.id !== W.viewArea) return; if (m.covered) cloth(m, pal(r.lit)); else glass(m); }); }

  // ------------------------------------------------------------------ update + render
  W.update = function (dt) {
    W.t += dt;
    if (W.state.flicker) {
      if (!W.nextFlick) W.nextFlick = W.t + 6 + Math.random() * 10;
      if (W.t > W.nextFlick) { W.flick = W.t; W.nextFlick = W.t + Math.max(5, 16 - W.state.flicker * 4) + Math.random() * 10; if (window.SND) SND.play('buzz'); }
    }
    var ft = W.t - (W.flick || -9);
    W.dimV = (W.forceDim || ft < 0.07 || (ft > 0.14 && ft < 0.22) || (ft > 0.4 && ft < 0.46)) ? 1 : 0;
    Object.keys(actors).forEach(function (id) {
      var a = actors[id];
      if (!a.path.length) { if (a.moving) a.moving = false; if (a.onArrive) { var cb = a.onArrive; a.onArrive = null; cb(); } }
      else {
        a.moving = true;
        var wp = a.path[0], dx = wp.x - a.x, dy = wp.y - a.y, dd = Math.hypot(dx, dy);
        var sp = a.speed * (a.run ? 1.7 : 1), st = sp * dt;
        // through a doorway: a short pause in the dark, then you are on the other side
        if (wp.jump) { a._jt = (a._jt || 0) + dt; if (a._jt < 0.24) { st = 0; dx = 0; } else { a._jt = 0; st = dd + 1; } }
        if (Math.abs(dx) > 0.3) a.facing = dx > 0 ? 1 : -1;
        var onStairs = Math.abs(dy) > 0.5 && !wp.jump ? (wp.stair || (a.x > 300 ? 'E' : 'W')) : null;
        if (dd <= st) { a.x = wp.x; a.y = wp.y; if (wp.area) { var prev = a.area; a.area = wp.area; if (id === 'hero' && prev !== a.area && W.hooks.enter) W.hooks.enter(a.area, prev); } a.path.shift(); a.dist += dd; }
        else { a.x += dx / dd * st; a.y += dy / dd * st; a.dist += st; }
        if (id === 'hero') {
          var beat = Math.floor(a.dist / (a.run ? 36 : 27)); // the sprite steps every 9px; the ear wants about 3 or 4 steps a second
          if (beat !== a._st) {
            a._st = beat;
            if (window.SND) SND.play(onStairs ? 'stair' : 'step');
            if (onStairs && W.hooks.stairStep) W.hooks.stairStep(onStairs, a);
          }
        }
      }
      a.hist.push({ t: W.t, x: a.x, facing: a.facing, moving: a.moving, dist: a.dist, area: a.area });
      while (a.hist.length > 2 && a.hist[0].t < W.t - (id === 'hero' ? 12 : 2)) a.hist.shift();
    });
    // crossing a doorway or taking the stairs: the screen goes dark, then the next place appears
    var fa = cam.follow && actors[cam.follow], wp0 = fa && fa.path[0];
    var crossing = !!(wp0 && (!wp0.area || wp0.area !== fa.area));
    W.fade = W.fade || 0;
    W.fade += ((crossing ? 1 : 0) - W.fade) * Math.min(1, dt * (crossing ? 12 : 6));
    var va0 = W.viewArea;
    var tg = camTarget(), k = Math.min(1, dt * 5);
    if (W.viewArea !== va0) { cam.x = tg.x; cam.y = tg.y; if (W.hooks.view) W.hooks.view(W.viewArea, va0); }
    cam.x += (tg.x - cam.x) * k; cam.y += (tg.y - cam.y) * k;
    if (Math.abs(tg.x - cam.x) < 3) cam.x = tg.x; if (Math.abs(tg.y - cam.y) < 3) cam.y = tg.y;
  };

  // small things that are only there on some nights: the spots that carry an `art` name
  var ART = {
    camera: function (x, y) { R(x - 8, y - 5, 9, 6, GR[2]); R(x - 7, y - 4, 7, 4, GR[7]); R(x - 5, y - 6, 3, 1, GR[8]); R(x - 5, y - 4, 3, 3, GR[1]); R(x - 4, y - 3, 1, 1, GR[11]); R(x + 3, y - 1, 7, 2, GR[11]); R(x + 4, y - 1, 3, 1, GR[7]); },
    bag: function (x, y) { R(x - 7, y - 7, 14, 9, GR[2]); R(x - 6, y - 6, 12, 7, GR[6]); R(x - 6, y - 6, 12, 1, GR[8]); R(x - 6, y - 3, 12, 1, GR[4]); R(x - 1, y - 4, 2, 3, GR[10]); R(x - 3, y - 10, 1, 3, GR[7]); R(x + 2, y - 10, 1, 3, GR[7]); R(x - 3, y - 10, 6, 1, GR[7]); },
    plate: function (x, y) { R(x - 7, y - 1, 14, 2, GR[10]); R(x - 5, y + 1, 10, 1, GR[6]); R(x - 5, y - 2, 10, 1, GR[8]); },
    onetray: function (x, y) { R(x - 11, y - 4, 22, 2, GR[7]); R(x - 9, y - 2, 2, 4, GR[4]); R(x + 7, y - 2, 2, 4, GR[4]); R(x - 6, y - 8, 6, 4, GR[10]); R(x - 5, y - 10, 4, 2, GR[11]); R(x + 3, y - 7, 5, 3, GR[5]); for (var i = 0; i < 3; i++) R(x - 5 + i * 2, y - 13 - Math.floor((W.t * 5 + i * 3) % 6), 1, 1, 'rgba(232,232,234,0.4)'); },
    lamp: function (x, y) { R(x - 3, y - 1, 7, 2, GR[6]); R(x, y - 7, 1, 6, GR[8]); R(x - 5, y - 12, 11, 5, GR[11]); R(x - 3, y - 14, 7, 2, GR[9]); for (var i = 0; i < 26; i++) { var a = i * 2.4, r = 5 + i * 0.7; R(x + Math.cos(a) * r, y - 6 + Math.sin(a) * r * 0.7, 1, 1, 'rgba(232,232,234,0.35)'); } },
    crayon: function (x, y) { for (var i = 0; i < 150; i++) R(x - 150 + i * 2, y + Math.round(Math.sin(i * 0.37) * 1.4 + Math.sin(i * 0.11) * 1.6), 2, 1, GR[10]); },
    tally: function (x, y) { for (var j = 0; j < 4; j++) for (var i = 0; i < 9; i++) { var a = x - 31 + i * 7 + (j * 3 + i) % 2, b = y - 13 + j * 7 + (i * 5 + j) % 2, k = GR[7 + (i * 3 + j * 5) % 3 - (i === 0 || i === 8 ? 2 : 0)], z = i * 9 + j * 7 === 100; R(a, b, 5, 1, k); R(a + 2, b + 1, 1, 3, k); if (z) continue; R(a + 3, b + 2, 1, 1, k); R(a, b + 2, 1, 2, k); R(a, b + 4, 5, 1, k); } },
    frames: function (x, y) { for (var i = 0; i < 4; i++) { var a = x - 19 + i * 10; R(a, y - 12, 8, 10, GR[1]); R(a + 1, y - 11, 6, 8, GR[7]); R(a + 2, y - 10, 4, 3, GR[4]); R(a + 3, y - 9, 2, 2, GR[10]); R(a + 2, y - 6, 4, 3, GR[5]); } },
    radio: function (x, y) { R(x - 9, y, 18, 2, GR[7]); R(x - 8, y - 9, 16, 9, GR[5]); R(x - 8, y - 9, 16, 1, GR[8]); R(x - 6, y - 7, 6, 5, GR[3]); R(x + 2, y - 6, 4, 1, GR[9]); R(x + 3, y - 3, 2, 2, GR[9]); R(x + 6, y - 14, 1, 5, GR[8]); },
    coat: function (x, y) { R(x - 1, y - 18, 2, 2, GR[9]); R(x - 5, y - 16, 10, 3, GR[8]); R(x - 6, y - 14, 2, 10, GR[6]); R(x + 4, y - 14, 2, 10, GR[6]); R(x - 4, y - 13, 8, 13, GR[7]); R(x, y - 13, 1, 13, GR[4]); },
    rice: function (x, y) { R(x - 3, y - 1, 2, 1, GR[11]); R(x, y - 2, 1, 2, GR[11]); R(x + 2, y - 1, 2, 1, GR[10]); R(x - 1, y, 1, 1, GR[10]); },
    mail: function (x, y) { R(x - 5, y - 10, 11, 9, GR[5]); R(x - 5, y - 10, 11, 1, GR[8]); R(x - 3, y - 8, 7, 1, GR[1]); R(x - 2, y - 14, 5, 7, GR[11]); R(x - 1, y - 12, 3, 1, GR[6]); },
    letter: function (x, y) { R(x - 13, y - 8, 26, 2, GR[8]); R(x - 13, y - 6, 26, 1, GR[3]); R(x - 11, y - 5, 2, 7, GR[5]); R(x + 9, y - 5, 2, 7, GR[5]); R(x - 5, y - 11, 10, 3, GR[11]); R(x - 3, y - 10, 6, 1, GR[7]); }, // on a low writing desk
    wrap: function (x, y) { R(x - 6, y - 3, 12, 3, GR[10]); R(x - 4, y - 2, 3, 1, GR[6]); R(x + 1, y - 2, 3, 1, GR[6]); },
    bolt: function (x, y) { R(x - 10, y, 20, 4, GR[2]); R(x - 9, y + 1, 18, 2, GR[9]); R(x - 5, y - 1, 2, 6, GR[6]); R(x + 4, y - 1, 2, 6, GR[6]); }, // a heavy bar across the front door
    lean: function (x, y) { R(x - 12, y - 50, 24, 50, GR[2]); R(x - 11, y - 49, 22, 48, GR[8]); R(x - 9, y - 47, 18, 44, GR[1]); R(x - 6, y - 40, 1, 5, GR[6]); R(x - 5, y - 44, 1, 5, GR[6]); R(x + 4, y - 20, 1, 6, GR[5]); if (W.state && W.state.leanKid) { R(x - 3, y - 22, 6, 6, GR[6]); R(x - 2, y - 23, 4, 1, GR[6]); R(x - 4, y - 16, 8, 6, GR[6]); R(x - 5, y - 11, 10, 3, GR[6]); R(x + 1, y - 22, 2, 14, GR[5]); R(x - 3, y - 8, 2, 4, GR[4]); R(x + 1, y - 8, 2, 4, GR[4]); } }, // a tall mirror leaning on the post
    glasses: function (x, y) { R(x - 17, y + 2, 15, 3, GR[8]); R(x - 14, y + 1, 9, 1, GR[9]); R(x - 16, y + 4, 13, 1, GR[5]); R(x + 1, y + 2, 3, 3, GR[11]); R(x + 2, y + 3, 1, 1, GR[4]); R(x + 4, y + 3, 1, 1, GR[10]); R(x + 5, y + 2, 3, 3, GR[11]); R(x + 6, y + 3, 1, 1, GR[4]); }, // the cloth off the mirror, and a pair of glasses
    memo: function (x, y) { R(x - 7, y - 2, 6, 2, GR[11]); R(x, y - 2, 6, 2, GR[11]); R(x - 1, y - 1, 1, 1, GR[6]); R(x - 5, y - 1, 3, 1, GR[7]); R(x + 2, y - 1, 3, 1, GR[7]); },
    tape: function (x, y) { R(x - 7, y - 9, 14, 9, GR[6]); R(x - 7, y - 9, 14, 1, GR[9]); R(x - 5, y - 7, 4, 4, GR[10]); R(x + 1, y - 7, 4, 4, GR[10]); R(x - 4, y - 6, 2, 2, GR[2]); R(x + 2, y - 6, 2, 2, GR[2]); R(x - 5, y - 2, 6, 1, GR[9]); R(x + 4, y - 2, 1, 1, GR[11]); },
    half: function (x, y) { R(x - 9, y - 3, 18, 3, GR[5]); R(x - 9, y - 3, 18, 1, GR[7]); R(x - 4, y - 4, 8, 1, GR[9]); R(x - 2, y - 7, 5, 3, GR[11]); R(x - 1, y - 5, 2, 1, GR[2]); }, // a cushion nobody sits on, with half a rice ball
    onigiri: function (x, y) { R(x - 7, y - 1, 14, 1, GR[9]); R(x - 5, y - 5, 4, 4, GR[11]); R(x + 1, y - 5, 4, 4, GR[11]); R(x - 4, y - 2, 2, 1, GR[2]); R(x + 2, y - 2, 2, 1, GR[2]); }
  };
  function drawProps() { (W.props || []).forEach(function (p) { if (p.area === W.viewArea && ART[p.art]) ART[p.art](Math.round(p.x), Math.round(p.y)); }); }
  W.render = function () {
    CX = Math.round(cam.x); CY = Math.round(cam.y);
    cx = bg; drawBuilding(); gloom();
    var S = cv.width / VW;
    main.imageSmoothingEnabled = false;
    main.drawImage(bgC, 0, 0, cv.width, cv.height);
    drawReflections(main, S);
    ov.clearRect(0, 0, VW, VH); cx = ov; drawGlass(); drawProps(); main.drawImage(ovC, 0, 0, cv.width, cv.height);
    var list = Object.keys(actors).map(function (k) { return actors[k]; }).filter(function (a) { return a.visible && a.area === W.viewArea; });
    list.forEach(function (a) { var ar = AREAS[a.area]; a.dark = !!(ar && ar.room && (!ar.room.lit || W.dimV)); });
    function person(a) {
      if (a.spec.lying || a.alpha === 0) return;
      main.fillStyle = 'rgba(0,0,0,0.45)'; main.fillRect((Math.round(a.x) - CX) * S - 5 * S + S / 2, (Math.round(a.y) - CY) * S + S - 2, 10 * S, Math.max(2, S - 1));
      if (a.alpha != null) main.globalAlpha = a.alpha;
      W.drawPerson5(main, a, CX, CY, S);
      main.globalAlpha = 1;
    }
    list.sort(function (a, b) { return a.y - b.y; }).forEach(person);
        ov.clearRect(0, 0, VW, VH); cx = ov;
    if (W.viewArea === 'out') mist(0, 254, 76, 44);
    if (W.markers) W.markers.forEach(function (m) { marker(m.x, m.y, m.c || GR[11]); });
    if (W.arrows) W.arrows.forEach(function (a) {
      var x = Math.round(a.x), y = Math.round(a.bottom - 6) - (Math.floor(W.t * 3) % 2) * a.dir, c = GR[11];
      R(x - 6, y - 6, 13, 12, 'rgba(6,6,7,0.75)');
      for (var i = 0; i < 5; i++) { var yy = a.dir > 0 ? y - 5 + i : y + 4 - i; R(x - i, yy, i * 2 + 1, 1, c); }
      var sy = a.dir > 0 ? y : y - 4; R(x - 1, sy, 3, 5, c);
    });
    if (W.talker && actors[W.talker] && actors[W.talker].visible) {
      var ta = actors[W.talker], by = Math.round(ta.y - W.personH(ta) - 5 + (Math.floor(W.t * 3) % 2));
      marker(Math.round(ta.x), by + 2, GR[11]);
    }
    if (W.overlay) W.overlay(cx);
    main.drawImage(ovC, 0, 0, cv.width, cv.height);
    if (W.dimV) { main.fillStyle = 'rgba(0,0,0,0.35)'; main.fillRect(0, 0, cv.width, cv.height); }
    if (W.fade > 0.01) { main.fillStyle = 'rgba(0,0,0,' + Math.min(1, W.fade).toFixed(3) + ')'; main.fillRect(0, 0, cv.width, cv.height); }
    cx = bg;
  };

  W.toWorld = function (sx, sy) { if (W.state.flip) sx = VW - sx; return { x: sx + cam.x, y: sy + cam.y }; };

  W.resolveTap = function (x, y) {
    var va = AREAS[W.viewArea] || AREAS.out;
    if (va.kind === 'out') { if (x >= 76) return { area: 'chouba', x: mapX(ROOM.chouba, 140) }; return { area: 'out', x: Math.max(10, Math.min(70, x)) }; }
    if (va.kind === 'room') {
      var r = va.room, B = base(r.f);
      if (x >= r.x0 + 4 && x <= r.x1 - 4 && y < B - 6) return { area: r.id, x: Math.max(va.x0, Math.min(va.x1, x)) };
      if (r.id === 'chouba' && x < r.x0 + 4) return { area: 'out', x: 60 };
      if (!r.inDoors.length) return { area: r.id, x: Math.max(va.x0, Math.min(va.x1, x)) };
      var bi = 0; r.inDoors.forEach(function (d, i) { if (Math.abs(d - x) < Math.abs(r.inDoors[bi] - x)) bi = i; });
      return { area: 'c' + r.f, x: r.doors[bi] };
    }
    var f = va.f, B2 = base(f);
    if (y < B2 - 9) {
      for (var i = 0; i < ROOMS.length; i++) {
        var rr = ROOMS[i]; if (rr.f !== f) continue;
        for (var k = 0; k < rr.doors.length; k++) if (Math.abs(x - rr.doors[k]) <= 9) {
          if (rr.locked) return { area: 'c' + f, x: rr.doors[k], locked: rr };
          return { area: rr.id, x: rr.inDoors[k] };
        }
      }
    }
    var c = AREAS['c' + f];
    if (x < 84) return { area: 'c' + f, x: 128, stair: 'W' };
    if (x > 568) return { area: 'c' + f, x: 524, stair: 'E' };
    return { area: c.id, x: Math.max(c.x0, Math.min(c.x1, x)) };
  };
  W.where = function (a) {
    a = a || actors.hero; var ar = AREAS[a.area];
    if (ar && ar.kind !== 'out' && a.path.length && a.path[0] && !a.path[0].area) return a.x > 300 ? '裏階段' : '表階段';
    return ar ? ar.name : '';
  };
})();
