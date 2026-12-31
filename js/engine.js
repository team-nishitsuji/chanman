/* チャンマンの謎 — game engine: input, dialogue, notebook, map, deduction, save. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('screen'); W.mount(cv);
  var G = window.G = { st: null, busy: 0, CHARS: {}, CLUES: {}, PEOPLE: {}, EP: null, spots: [] };
  function put(k, v) { return HIST.put(k, v); }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  // text goes through G.tr so an English table (window.I18N_EN) can be dropped in later
  G.lang = 'ja';
  try { G.lang = localStorage.getItem('chanman.lang') || 'ja'; } catch (e) { }
  G.tr = function (s) { if (s == null) return s; if (G.lang === 'en' && window.I18N_EN && I18N_EN[s] != null) return I18N_EN[s]; return s; };
  G.trf = function (s) { var a = arguments; return G.tr(s).replace(/\{(\d)\}/g, function (m, i) { return a[+i + 1]; }); };
  var T = G.tr;

  G.newState = function () { return { chapter: null, clues: [], newClues: {}, clueText: {}, people: {}, heard: [], papers: [], flags: {}, seen: {}, trust: 5, hints: 3, mistakes: 0, time: '', obj: '', lag: null }; };
  G.flag = function (k, v) { if (v === undefined) return !!G.st.flags[k]; G.st.flags[k] = v; };
  // ------------------------------------------------------------------ saves
  // The record is the state at the last moment of free walking (or the start of a scene). Three slots hold copies of it.
  var last0 = null; // the record as last written, for the slots
  G.save = function () {
    if (!G.ep || !G.st || !G.st.chapter) return;
    var p = W.actors.hero, l = p.path.length ? p.path[p.path.length - 1] : null;
    G.st.pos = l && l.area ? { area: l.area, x: Math.round(l.x) } : { area: p.area, x: Math.round(p.x) };
    G.st.hn = HIST.mark(); HIST.flush();
    last0 = JSON.stringify({ v: 2, ep: G.ep, at: Date.now(), st: G.st }); put('chanman.' + G.ep + '.auto.v2', last0);
  };
  function parse(t) { try { var o = JSON.parse(t || 'null'); return o && o.v === 2 && o.st && o.st.chapter ? o : null; } catch (e) { return null; } }
  G.load = function (ep) { return parse(get('chanman.' + ep + '.auto.v2')); };
  G.slot = function (i) { var o = parse(get('chanman.slot' + i + '.v2')); if (o) o.slot = i; return o; };
  G.writeSlot = function (i) { if (G.exploring && !G.busy) G.save(); if (!last0 || !put('chanman.slot' + i + '.v2', last0)) return false; HIST.toSlot(i, JSON.parse(last0).st.hn); return !!G.slot(i); };
  G.putAuto = function (o) { put('chanman.' + o.ep + '.auto.v2', JSON.stringify(o)); };
  G.setLast = function (o) { last0 = JSON.stringify(o); };
  G.lastRec = function () { return last0; };
  // the record at a fork: the player's own, else the one that comes with the game (for a story cleared before the forks were made)
  G.forkRec = function (id) { var o = parse(HIST.kept(id)) || parse(JSON.stringify((window.FORKREC || {})[id] || null)); if (o) o.at = Date.now(); return o; };
  G.clearSave = function (ep) { try { localStorage.removeItem('chanman.' + ep + '.auto.v2'); } catch (e) { } };
  var won = {}; // also kept here, for a browser that refuses to store anything
  G.cleared = function (ep) { return !!won[ep] || (get('chanman.cleared.v2') || '').split(' ').indexOf(ep) >= 0; };
  G.markCleared = function (ep) { if (!G.cleared(ep)) { won[ep] = 1; put('chanman.cleared.v2', ((get('chanman.cleared.v2') || '') + ' ' + ep).trim()); } };
  HIST.setup({ key: 'chanman', ends: [{ id: 'good', name: 'グッドエンド', title: '「ちゃんと、まんま食べて」' }, { id: 'bad1', name: 'バッドエンド1', title: '「山びこ」' }, { id: 'bad2', name: 'バッドエンド2', title: '「ひとつ余る膳」' }], done: function () { return G.cleared('ep3'); }, T: G.tr, fmt: function (t) { return fmt(t); }, color: function (n) { for (var c in G.CHARS) if (T(G.CHARS[c].name) === n) return G.CHARS[c].c ? 'rgb(' + G.CHARS[c].c + ')' : null; return null; }, blocked: function () { return G.stilling || G.holding || !$('modal').classList.contains('hidden'); }, sound: function () { SND.init(); SND.play('page'); }, right: 46, top: 4, h: 28 });
  document.addEventListener('visibilitychange', function () { if (document.hidden && G.exploring && !G.busy) G.save(); });

  // ------------------------------------------------------------------ loop
  var last = performance.now(), labelT = 0, lastArea = null;
  function roomName(t) { var e = $('roomname'); e.textContent = t; e.classList.remove('show'); void e.offsetWidth; e.classList.add('show'); }
  function frame(now) {
    requestAnimationFrame(frame);
    var dt = Math.min(0.06, (now - last) / 1000); last = now;
    keyMove();
    W.update(dt);
    W.markers = G.busy ? [] : markerList(); W.props = G.props();
    W.arrows = (G.busy || !G.exploring) ? [] : G.targets().filter(function (t) { return t.kind === 'stair'; });
    W.render();
    var pa = W.actors.hero.area;
    if (pa !== lastArea) { var ar = W.AREAS[pa]; if (lastArea && ar && G.exploring) roomName(T(ar.kind === 'room' ? ar.room.name : ar.kind === 'out' ? '前庭' : ar.name)); lastArea = pa; }
    updateLabels();
    if (now - labelT > 120) { labelT = now; updateAct(); drawMini(); $('hud-place').textContent = T(G.place || (G.ep ? W.where() : '')); }
  }
  requestAnimationFrame(frame);

  // ------------------------------------------------------------------ HUD
  G.setTime = function (t) { G.st.time = t; $('hud-time').textContent = t; };
  G.objective = function (t) { G.st.obj = t; $('obj-text').textContent = T(t) || ''; $('objective').classList.toggle('hidden', !t); if (t) { $('objective').classList.remove('pulse'); void $('objective').offsetWidth; $('objective').classList.add('pulse'); } };
  // misses put out candles. How far behind the mirrors run is a separate thing, and only ever grows
  G.drawTrust = function () {
    var s = ''; for (var i = 0; i < 5; i++) s += '<i class="' + (i < G.st.trust ? 'on' : '') + '"></i>';
    $('hud-trust').innerHTML = s; $('hint-count').textContent = G.st.hints;
  };
  G.setLag = function (t, sec) { G.st.lag = t ? [t, sec] : null; $('hud-lag').textContent = t ? T('鏡の遅れ：') + T(t) : ''; W.state.lag = t ? sec : 0.9; };
  G.showTrust = function (v) { $('hud-trust').classList.toggle('hidden', !v); };
  G.wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  G.flash = function (purple) { var f = $('flash'); f.className = ''; void f.offsetWidth; f.className = 'go' + (purple ? ' purple' : ''); };
  G.shake = function () { var s = $('stage'); s.classList.remove('shake'); void s.offsetWidth; s.classList.add('shake'); };
  G.toast = function (msg) { var t = $('toast'); t.textContent = T(msg); t.classList.remove('hidden'); t.style.animation = 'none'; void t.offsetWidth; t.style.animation = ''; clearTimeout(G._tt); G._tt = setTimeout(function () { t.classList.add('hidden'); }, 2400); };
  G.caption = async function (main, sub, ms) { if (G.ep) HIST.head((sub ? T(sub) + '　' : '') + T(main).replace(/\n/g, '　'));
    var c = $('caption'); c.innerHTML = (sub ? '<small>' + esc(T(sub)) + '</small>' : '') + esc(T(main)).replace(/\n/g, '<br>'); c.classList.remove('hidden');
    await G.wait(ms || 2200); c.classList.add('hidden');
  };
  G.tip = function (html, ms) { var t = $('tip'); t.innerHTML = html; t.classList.remove('hidden'); clearTimeout(G._tipT); if (ms) G._tipT = setTimeout(function () { t.classList.add('hidden'); }, ms); };
  G.hideTip = function () { $('tip').classList.add('hidden'); };

  // ------------------------------------------------------------------ minimap (always visible)
  var mini = $('mini'), mcx = mini.getContext('2d');
  function drawMini() {
    var w = mini.width, h = mini.height, sx = w / 600, fh = 10, gy = h - 5;
    mcx.fillStyle = '#0d0d10'; mcx.fillRect(0, 0, w, h);
    for (var f = 0; f < 3; f++) {
      var y = gy - (f + 1) * fh;
      W.ROOMS.forEach(function (r) {
        if (r.f !== f || r.annex) return;
        mcx.fillStyle = r.id === W.viewArea ? '#c6c6c9' : r.locked ? '#1f1f21' : r.lit ? '#4e4e52' : '#2b2b2e';
        mcx.fillRect(Math.round(r.fx0 * sx) + 1, y + 1, Math.round((r.fx1 - r.fx0) * sx) - 1, fh - 3);
      });
      mcx.fillStyle = W.viewArea === 'c' + f ? '#e8e8ea' : '#838387'; mcx.fillRect(Math.round(84 * sx), y + fh - 2, Math.round(484 * sx), W.viewArea === 'c' + f ? 2 : 1);
      mcx.fillStyle = '#2c2c34'; mcx.fillRect(Math.round(80 * sx), y, Math.round(56 * sx), fh - 1); mcx.fillRect(Math.round(516 * sx), y, Math.round(56 * sx), fh - 1);
    }
    mcx.fillStyle = '#202027'; mcx.fillRect(0, gy - 1, Math.round(80 * sx), 2);
    // view window
    mcx.strokeStyle = '#666670'; mcx.lineWidth = 1;
    var vy0 = gy - (300 - W.cam.y) / 80 * fh, vh = W.VH / 80 * fh;
    mcx.strokeRect(Math.round(W.cam.x * sx) + 0.5, Math.round(vy0) + 0.5, Math.round(W.VW * sx), Math.round(vh));
    // people
    Object.keys(W.actors).forEach(function (id) {
      var a = W.actors[id]; if (!a.visible || a.alpha === 0) return;
      var py = gy - (300 - a.y) / 80 * fh;
      if (id === 'hero') { mcx.fillStyle = (Math.floor(W.t * 3) % 2) ? '#ffffff' : '#c4c4cb'; mcx.fillRect(Math.round(a.x * sx) - 1, Math.round(py) - 3, 3, 3); }
      else if (a.spec.lying) return;
      else { mcx.fillStyle = '#82828c'; mcx.fillRect(Math.round(a.x * sx), Math.round(py) - 2, 1, 2); }
    });
  }
  mini.addEventListener('click', function () { if (!G.busy && G.exploring) G.runAction(function () { return G.mapModal(); }); });

  // ------------------------------------------------------------------ targets (things you can tap)
  G.props = function () { return (G.spots || []).filter(function (s) { return s.art && (!s.when || s.when()); }).map(function (s) { return { art: s.art, area: s.area, x: W.roomX(s.area, s.x), y: s.y }; }); };
  G.targets = function () {
    var out = [];
    (G.spots || []).forEach(function (s) {
      if (s.when && !s.when()) return;
      var ar = W.AREAS[s.area]; if (!ar) return;
      out.push({ id: s.id, kind: 'spot', area: s.area, x: W.roomX(s.area, s.x), bottom: s.y != null ? s.y : ar.y + 1, w: s.w || 10, h: s.h || 12, label: s.label, use: s.use, reach: s.reach, spot: s, fresh: !G.st.seen[s.id] && !s.noMark });
    });
    // stairs: an up and a down arrow at the foot of each open staircase on the heroine's floor
    var hp = W.actors.hero, har = W.AREAS[hp.area];
    if (G.exploring && har && har.kind === 'corr') {
      var hf = har.f, HB = W.base(hf);
      [['W', 128], ['E', 524]].forEach(function (stp) {
        [1, -1].forEach(function (dir) {
          var nf = hf + dir; if (nf < 0 || nf > 2) return;
          var portal = W.PORTALS.filter(function (pp) { return pp.id === stp[0] + Math.min(hf, nf); })[0];
          if (!portal || !W.portalOpen(portal)) return;
          var topF = hf === 2, sx = stp[0] === 'W' ? (dir > 0 || topF ? 104 : 114) : (dir > 0 || topF ? 548 : 538); // on the top floor the down arrow hangs over the stairwell
          out.push({ id: 'stair:' + stp[0] + dir, kind: 'stair', area: har.id, x: sx, bottom: dir > 0 ? HB - 20 : topF ? HB - 34 : HB - 3, w: 14, h: 13, reach: 30, dir: dir,
            label: G.trf(dir > 0 ? '▲ {0}階へ' : '▼ {0}階へ', nf + 1), to: 'c' + nf, toX: stp[1] });
        });
      });
    }
    if (har && har.kind === 'corr') {
      W.ROOMS.forEach(function (r) {
        if (r.f !== har.f) return;
        r.doors.forEach(function (d, i) {
          if (out.some(function (s) { return s.kind === 'spot' && s.area === har.id && Math.abs(s.x - d) < 5; })) return; // looking at the door comes before walking through it
          out.push({ id: 'door:' + r.id + i, kind: 'door', area: har.id, x: d, bottom: W.base(r.f) - 8, w: 14, h: 30, reach: 12, label: r.name, room: r, toX: r.inDoors[i] });
        });
      });
    }
    if (har && har.kind === 'room') {
      // the way out, at each door's sill
      har.room.inDoors.forEach(function (d, i) { out.push({ id: 'exit:' + har.id + i, kind: 'leave', area: har.id, x: d, bottom: W.base(har.f) - 6, w: 14, h: 6, reach: 10, label: '▼ 廊下へ', to: 'c' + har.f, toX: har.room.doors[i], noMark: true }); });
      if (har.id === 'chouba') out.push({ id: 'exit:out', kind: 'leave', area: 'chouba', x: W.roomX('chouba', 136) + 2, bottom: W.base(0) - 6, w: 12, h: 6, reach: 10, label: '◀ 外へ', to: 'out', toX: 60, noMark: true });
      W.BACK.forEach(function (d) { if (W.ROOM[d.id].locked) return; if (d.a === har.id) out.push({ id: 'exit:' + d.id, kind: 'leave', area: d.a, x: W.roomX(d.a, d.ax), bottom: W.base(0) - 6, w: 14, h: 30, reach: 10, label: d.al, to: d.b, toX: W.roomX(d.b, d.bx), noMark: true }); if (d.b === har.id) out.push({ id: 'exit:' + d.id + 'b', kind: 'leave', area: d.b, x: W.roomX(d.b, d.bx), bottom: W.base(0) - 6, w: 14, h: 30, reach: 10, label: d.bl, to: d.a, toX: W.roomX(d.a, d.ax), noMark: true }); });
    }
    if (har && har.kind === 'out') out.push({ id: 'enter:inn', kind: 'leave', area: 'out', x: 70, bottom: W.base(0) - 1, w: 12, h: 30, reach: 12, label: '玄関へ ▶', to: 'chouba', toX: W.roomX('chouba', 146) });
    Object.keys(W.actors).forEach(function (id) {
      var a = W.actors[id]; if (id === 'hero' || !a.visible || !a.talk || a.moving) return;
      out.push({ id: 'npc:' + id, kind: 'npc', actor: a, area: a.area, x: a.x, bottom: a.y + 1, w: 11, h: (W.personH ? W.personH(a) : a.spec.leg + a.spec.torso + 7) + 2, label: G.CHARS[id] ? G.CHARS[id].short || G.CHARS[id].name : id, use: a.talk, fresh: !!a.fresh });
    });
    return out;
  };
  function markerList() {
    var p = W.actors.hero, list = [];
    if (!G.exploring) return list;
    G.targets().forEach(function (t) { if (t.fresh && t.area === W.viewArea) list.push({ x: Math.round(t.x), y: Math.round(t.bottom - t.h - 4), c: t.kind === 'npc' ? '#c4c4cb' : '#e4e4e9' }); });
    if (G.dest && performance.now() - G.dest.t < 600 && p.path.length) list.push({ x: G.dest.x, y: G.dest.y - 2, c: '#82828c' });
    return list;
  }
  var mapWho = null; // the person a tap on the map walked up to
  function nearest() {
    var p = W.actors.hero; if (p.path.length) return null;
    var best = null, bd = 1e9;
    if (mapWho && mapWho.area === p.area && Math.abs(mapWho.x - p.x) < 2) { best = G.targets().filter(function (t) { return t.actor === mapWho.who && t.area === p.area; })[0]; if (best) return best; best = null; }
    G.targets().forEach(function (t) {
      if (t.area !== p.area) return;
      var d = Math.abs(t.x - p.x); if (d > (t.reach || 22)) return;
      d -= (t.fresh ? 8 : 0) + (t.kind === 'npc' ? 4 : 0); // someone to talk to, or something new, before what is already seen
      if (d < bd) { bd = d; best = t; }
    });
    return best;
  }
  var labelNodes = {};
  function updateLabels() {
    var box = $('labels'), keep = {};
    if (G.exploring && !G.busy) {
      var p = W.actors.hero, pf = W.AREAS[p.area] ? W.AREAS[p.area].f : -1;
      G.targets().forEach(function (t) {
        var ar = W.AREAS[t.area]; if (!ar || t.area !== W.viewArea) return;
        // same whole-pixel snapping as the canvas, so tags move with the people, not after them
        var s = { x: Math.round(t.x) - Math.round(W.cam.x), y: Math.round(t.bottom - t.h - (t.fresh ? 9 : 3)) - Math.round(W.cam.y) };
        if (s.x < 4 || s.x > W.VW - 4 || s.y < -6 || s.y > W.VH) return;
        s.y = Math.max(8, s.y); // never cut off by the top edge
        keep[t.id] = 1;
        var n = labelNodes[t.id]; if (!n) { n = document.createElement('span'); n.className = 'lbl'; box.appendChild(n); labelNodes[t.id] = n; }
        var cls = 'lbl' + (t.kind === 'npc' ? ' npc' : '') + (t.fresh ? ' fresh' : ''); if (W.state.flip) s.x = W.VW - s.x; var key = s.x + ',' + s.y;
        var lt = flipArrow(T(t.label)); if (n.textContent !== lt) n.textContent = lt;
        if (n.className !== cls) n.className = cls;
        if (n._k !== key) { n._k = key; n.style.left = (s.x / W.VW * 100) + '%'; n.style.top = (s.y / W.VH * 100) + '%'; }
      });
    }
    Object.keys(labelNodes).forEach(function (k) { if (!keep[k]) { labelNodes[k].remove(); delete labelNodes[k]; } });
  }
  var actTarget = null, act2Target = null;
  function updateAct() {
    var b = $('act');
    if (!G.exploring || G.busy) return;
    actTarget = nearest(); act2Target = null;
    var b2 = $('act2');
    if (actTarget && actTarget.kind === 'stair') {
      var p = W.actors.hero, st = G.targets().filter(function (t) { return t.kind === 'stair' && Math.abs(t.x - p.x) <= 30; }).sort(function (a, c) { return c.dir - a.dir; });
      actTarget = st[0]; act2Target = st[1] || null;
    }
    b2.classList.toggle('hidden', !act2Target);
    if (act2Target) b2.innerHTML = '<small>' + T('階段') + '</small>' + esc(flipArrow(T(act2Target.label)));
    if (actTarget) { b.disabled = false; b.innerHTML = '<small>' + T(actTarget.kind === 'npc' ? '話す' : actTarget.kind === 'stair' ? '階段' : actTarget.kind === 'door' ? '入る' : actTarget.kind === 'leave' ? '出る' : '調べる') + '</small>' + esc(flipArrow(T(actTarget.label))); }
    else { b.disabled = true; b.innerHTML = '<small>' + T('移動') + '</small>' + T('行きたい所をタップ'); }
  }
  function flipArrow(s) { return W.state.flip ? s.replace(/[◀▶]/g, function (c) { return c === '◀' ? '▶' : '◀'; }) : s; }
  $('act').addEventListener('click', function () { SND.init(); if (actTarget && !G.busy) G.interact(actTarget); });
  $('act2').addEventListener('click', function () { SND.init(); if (act2Target && !G.busy) G.interact(act2Target); });

  // ------------------------------------------------------------------ moving the heroine
  G.goTo = function (area, x, opts) {
    var p = W.actors.hero, path = W.route(p, area, x);
    if (!path) return false;
    p._keyWalk = false; p.path = path; p.run = W.pathLength(p, path) > 110 || (opts && opts.run); p.onArrive = opts && opts.then || null;
    G.dest = { x: Math.round(x), y: W.AREAS[area].y + 1, t: performance.now() };
    return true;
  };
  G.interact = function (t) {
    var p = W.actors.hero; mapWho = null;
    if (t.kind === 'stair' || t.kind === 'leave') { if (!G.goTo(t.to, t.toX)) G.toast(blockedMsg(t.to)); return; }
    if (t.kind === 'door') {
      if (t.room.locked) { G.goTo(t.area, t.x, { then: function () { G.toast(t.room.lockMsg || '鍵がかかっている'); } }); return; }
      if (!G.goTo(t.room.id, t.toX)) G.toast(blockedMsg(t.room.id)); return;
    }
    var stand = t.x + (p.x <= t.x ? -1 : 1) * (t.kind === 'npc' ? 17 : (t.spot && t.spot.stand) || 9);
    var ar = W.AREAS[t.area];
    if (stand < ar.x0 || stand > ar.x1) stand = t.x - (stand - t.x);
    stand = Math.max(ar.x0, Math.min(ar.x1, stand));
    var go = function () {
      p.facing = t.x >= p.x ? 1 : -1;
      if (t.kind === 'npc') t.actor.facing = p.x >= t.actor.x ? 1 : -1;
      G.st.seen[t.id] = true; if (t.actor) t.actor.fresh = false;
      G.runAction(t.use);
    };
    if (p.area === t.area && Math.abs(p.x - t.x) <= (t.reach || 22) && !p.path.length && !(t.kind === 'npc' && Math.abs(p.x - t.x) < 13)) { go(); return; } // never talk standing on top of someone
    if (!G.goTo(t.area, stand, { then: go })) G.toast(blockedMsg(t.area));
  };
  // a place to stop that is not on top of somebody
  function clearOf(area, x) {
    var ar = W.AREAS[area]; Object.keys(W.actors).forEach(function (id) { var a = W.actors[id]; if (id === 'hero' || !a.visible || a.area !== area || Math.abs(a.x - x) >= 17) return; var l = a.x - 19, r = a.x + 19; x = l >= ar.x0 + 4 ? l : r; });
    return Math.round(x);
  }
  // where a tap on the map stops: beside the person in that room, else in the middle
  var mapFace = null;
  function mapStop(area) {
    mapFace = null;
    var ar = W.AREAS[area], x = Math.round((ar.x0 + ar.x1) / 2), who = Object.keys(W.actors).map(function (id) { return W.actors[id]; }).filter(function (a) { return a !== W.actors.hero && a.visible && a.area === area; });
    who.sort(function (a, b) { return (b.fresh ? 1 : 0) - (a.fresh ? 1 : 0); });
    if (who[0]) x = who[0].x - 19 >= ar.x0 + 4 ? who[0].x - 19 : who[0].x + 19;
    else { // nobody there: by the first thing not looked at yet
      var s = G.targets().filter(function (t) { return t.kind === 'spot' && t.area === area && t.fresh; }).sort(function (a, b) { return a.x - b.x; })[0];
      if (s) { x = s.x - 9 >= ar.x0 + 4 ? s.x - 9 : s.x + 9; mapFace = s; }
    }
    x = clearOf(area, x); mapWho = who[0] ? { who: who[0], area: area, x: x } : null;
    return x;
  }
  function blockedMsg(area) { return (W.hooks.blocked && W.hooks.blocked(area)) || 'そこへは行けない'; }
  G.blockedMsg = blockedMsg;
  // the objective line follows what has been done so far
  G.newGoal = function () { var t = G.goalFn && G.goalFn(); if (t && t !== G.st.obj) G.objective(t); };
  G.runAction = async function (fn) {
    if (!fn) return;
    G.busy++; setMode();
    try { await fn(); } catch (e) { if (e && e.over) throw e; console.error(e); }
    finally { G.busy = Math.max(0, G.busy - 1); W.talker = null; if (!G.busy) W.focus = null; setMode(); if (G.exploring && !G.busy) { G.newGoal(); G.save(); } }
  };
  function setMode() {
    if (G.driving) return;
    var talking = G.busy > 0 || !G.exploring;
    $('actbar').classList.toggle('hidden', talking);
    $('app').classList.toggle('talking', talking);
    $('dialog').classList.toggle('hidden', !talking);
    if (!talking) G.hush();
    $('nav-deduce').classList.toggle('hidden', !(G.exploring && G.deduceReady && G.deduceReady()));
    $('note-new').classList.toggle('hidden', !Object.keys(G.st ? G.st.newClues : {}).length);
  }
  G.setMode = setMode;

  // ------------------------------------------------------------------ input: touch / mouse
  var down = null;
  function stagePoint(e) {
    var r = cv.getBoundingClientRect();
    return W.toWorld((e.clientX - r.left) / r.width * W.VW, (e.clientY - r.top) / r.height * W.VH);
  }
  function hitTarget(pt) {
    var best = null, bd = 1e9;
    G.targets().forEach(function (t) {
      if (t.area !== W.viewArea) return;
      var x0 = t.x - t.w / 2 - 4, x1 = t.x + t.w / 2 + 4, y0 = t.bottom - t.h - 6, y1 = t.bottom + 3;
      if (pt.x >= x0 && pt.x <= x1 && pt.y >= y0 && pt.y <= y1) { var d = Math.abs(pt.x - t.x) + Math.abs(pt.y - (t.bottom - t.h / 2)) * 0.5; if (d < bd) { bd = d; best = t; } }
    });
    return best;
  }
  function walkTap(pt) {
    var res = W.resolveTap(pt.x, pt.y); if (!res) return;
    var ok = G.goTo(res.area, res.x, { then: res.locked ? function () { G.toast(res.locked.lockMsg || '鍵がかかっている'); } : null });
    if (!ok) G.toast(blockedMsg(res.area));
  }
  cv.addEventListener('pointerdown', function (e) {
    SND.init(); SND.ambient(true);
    if (G.busy || !G.exploring) { advance(); return; }
    var pt = stagePoint(e), t = hitTarget(pt);
    down = { t: performance.now(), pt: pt, target: t, last: 0 };
    try { cv.setPointerCapture(e.pointerId); } catch (x) { }
    if (t) G.interact(t); else walkTap(pt);
  });
  cv.addEventListener('pointermove', function (e) {
    if (!down || down.target || G.busy || !G.exploring) return;
    var now = performance.now(); if (now - down.last < 90) return; down.last = now;
    walkTap(stagePoint(e));
  });
  function up() { down = null; }
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);

  // ------------------------------------------------------------------ input: keyboard
  var keys = {};
  document.addEventListener('keydown', function (e) {
    if (!$('modal').classList.contains('hidden')) { if (e.key === 'Escape') closeModal(null); return; }
    var k = e.key;
    if (/^[1-9]$/.test(k) && !$('choices').classList.contains('hidden')) { var cb = $('choices').querySelectorAll('button')[+k - 1]; if (cb) cb.click(); return; }
    if (k === ' ' || k === 'Enter') {
      e.preventDefault(); SND.init(); SND.ambient(true);
      if (G.busy || !G.exploring) { if (!$('choices').classList.contains('hidden')) { var bs = $('choices').querySelectorAll('button'), b = document.activeElement; if (bs.length === 1) bs[0].click(); else if (b && b.tagName === 'BUTTON' && $('choices').contains(b)) b.click(); else if (document.querySelector('#choices div button') && !bs[bs.length - 1].disabled) bs[bs.length - 1].click(); return; } advance(); return; }
      var n = nearest(); if (n) G.interact(n);
      return;
    }
    if (k === 'ArrowLeft' || k === 'ArrowRight' || k === 'a' || k === 'd') { e.preventDefault(); keys[k === 'a' ? 'ArrowLeft' : k === 'd' ? 'ArrowRight' : k] = true; }
    if ((k === 'ArrowUp' || k === 'ArrowDown' || k === 'w' || k === 's') && !G.busy && G.exploring) { e.preventDefault(); vertical(k === 'ArrowUp' || k === 'w' ? 1 : -1); }
  });
  document.addEventListener('keydown', function (e) { if (!$('modal').classList.contains('hidden') || G.busy || !G.exploring) return; if (e.key === 'm') G.runAction(function () { return G.mapModal(); }); if (e.key === 'n') G.runAction(function () { return G.notebook(); }); });
  document.addEventListener('keyup', function (e) {
    var k = e.key === 'a' ? 'ArrowLeft' : e.key === 'd' ? 'ArrowRight' : e.key;
    if (keys[k]) letGo(k);
  });
  function letGo(k) { keys[k] = false; var p = W.actors.hero; if (!keys.ArrowLeft && !keys.ArrowRight && p && p.path.length === 1 && p._keyWalk) { p.path = []; p._keyWalk = false; } }
  function keyMove() {
    if (G.busy || !G.exploring) return;
    var dir = (keys.ArrowRight ? 1 : 0) - (keys.ArrowLeft ? 1 : 0); if (!dir) return; if (W.state.flip) dir = -dir;
    var p = W.actors.hero, ar = W.AREAS[p.area]; if (!ar) return;
    if (p.path.length && !p._keyWalk) { if (p.path.length > 1 || !p.path[0].area) return; }
    var tx = Math.max(ar.x0, Math.min(ar.x1, p.x + dir * 14));
    if (Math.abs(tx - p.x) < 0.5) { p.path = []; return; }
    p.path = [{ x: tx, y: ar.y, area: ar.id }]; p.run = false; p._keyWalk = true; p.onArrive = null;
  }
  // up/down: go through the nearest door or stairs
  function vertical(dir) {
    var p = W.actors.hero, best = null, bd = 18;
    W.PORTALS.forEach(function (pt) {
      if (!W.portalOpen(pt)) return;
      var ends = [[pt.a, pt.ax, pt.b, pt.bx], [pt.b, pt.bx, pt.a, pt.ax]];
      ends.forEach(function (e) {
        if (e[0] !== p.area) return;
        var from = W.AREAS[e[0]], to = W.AREAS[e[2]];
        var goesUp = to.y < from.y - 0.5 || (pt.kind === 'exit' && to.id === 'chouba') ;
        if (pt.kind === 'inner') return;
        if ((dir > 0) !== goesUp) return;
        var d = Math.abs(e[1] - p.x); if (d < bd) { bd = d; best = e; }
      });
    });
    if (best) { G.goTo(best[2], best[3]); return; }
    // nothing within reach: stay put and say where up/down works
    var ar = W.AREAS[p.area];
    if (ar && ar.kind === 'corr') G.toast('階段か戸口の前で ↑↓');
    else if (ar && ar.kind === 'room' && dir < 0) G.toast('戸口の前で ↓ を押すと廊下へ');
  }

  // ------------------------------------------------------------------ dialogue
  function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }
  G.esc = esc;
  function fmt(s) { return esc(s).replace(/【(.*?)】/g, '<em>$1</em>').replace(/\{p\|(.*?)\}/g, '<span class="p">$1</span>').replace(/\{([^{}|]+)\|([^{}|]+)\}/g, '<ruby>$1<rt>$2</rt></ruby>').replace(/\n/g, '<br>'); }
  var tapResolver = null;
  function advance() { if (tapResolver) tapResolver(); }
  $('dialog').addEventListener('click', function () { SND.init(); advance(); });
  G.speed = 26;
  try { G.speed = +localStorage.getItem('chanman.speed') || 26; } catch (e) { }
  // a line that has never been read stays for about half its reading time, however fast the taps come
  var READ = {}; try { READ = JSON.parse(localStorage.getItem('chanman.read.v2') || '{}'); } catch (e) { }
  function markRead(t) { READ[t] = 1; try { localStorage.setItem('chanman.read.v2', JSON.stringify(READ)); } catch (e) { } }
  G.say = function (who, text, opt) {
    opt = opt || {}; if (G.FP && G.FP.on) G.FP.onSay(who, opt);
    hideChoices(); $('dialog').classList.remove('hidden'); $('actbar').classList.add('hidden'); $('panel').scrollTop = 0;
    var ch = who && G.CHARS[who], d = $('dialog');
    d.className = who === 'm' ? 'mono' : !who ? 'narr' : '';
    $('speaker').textContent = T(opt.label || (who === 'm' ? '' : ch ? ch.name : ''));
    text = T(text);
    W.talker = (who && W.actors[who] && who !== 'hero') ? who : null;
    if (W.talker) W.focus = who;
    if (!opt.nolog) { var hw = opt.label || (ch && who !== 'm' ? ch.name : ''); if (hw) HIST.line(T(hw), text); else if (who === 'm') HIST.inner(text); else HIST.narr(text); }
    if (opt.sfx) SND.play(opt.sfx);
    if (opt.shake) G.shake();
    if (opt.flash) G.flash(opt.flash === 'purple');
    var full = fmt(text), plain = text.replace(/\{p\|(.*?)\}/g, '$1').replace(/\{([^{}|]+)\|([^{}|]+)\}/g, '$1').replace(/【|】/g, ''), line = $('line'), next = $('next');
    next.classList.remove('show');
    return new Promise(function (resolve) {
      var n = 0, done = false, timer = null, t0 = performance.now(), hold = READ[text] ? 0 : Math.min(2600, 260 + plain.length * 52) * (G.pace == null ? 1 : G.pace);
      function left() { return hold - (performance.now() - t0); }
      function finish() { done = true; G.typing = false; clearInterval(timer); line.innerHTML = full; if (left() > 0) setTimeout(function () { if (tapResolver === tapped) next.classList.add('show'); }, left()); else next.classList.add('show'); }
      G.typing = true;
      if (opt.instant) finish();
      else {
        line.textContent = '';
        timer = setInterval(function () {
          n++; line.textContent = plain.slice(0, n);
          if (who && who !== 'm' && n % 2 === 0) SND.play(ch && ch.low ? 'low' : 'blip');
          if (n >= plain.length) finish();
        }, G.speed);
      }
      function tapped() { if (!done) { finish(); return; } if (left() > 0) return; markRead(text); tapResolver = null; next.classList.remove('show'); SND.play('tap'); resolve(); }
      tapResolver = tapped;
    });
  };
  G.advance = advance;
  G.n = function (t, o) { return G.say(null, t, o); };
  G.m = function (t, o) { return G.say('m', t, o); };
  function hideChoices() { $('choices').classList.add('hidden'); $('choices').innerHTML = ''; $('app').classList.remove('choosing'); }
  // the panel under the picture scrolls by itself, so nothing can slide under anything else.
  // when it is too short for everything, show the choices first; the question is one swipe up
  function revealChoices() {
    var go = function () {
      var p = $('panel'), box = $('choices'); if (!p || box.classList.contains('hidden')) return;
      var over = p.scrollHeight - p.clientHeight; if (!(over > 2)) return;
      p.scrollTop = Math.min(over, Math.max(0, box.offsetTop - p.offsetTop - 4));
    };
    go(); setTimeout(go, 60);
  }
  G.revealChoices = revealChoices;
  // a fork of the story: the ways part here, and the one not taken is remembered as not seen
  G.fork = async function (id, q, opts) {
    var s = HIST.seen(id), t = document.createElement('span'); t.className = 'forktag'; t.textContent = T('分かれ道'); SND.play('listen');
    var p = G.choose(opts.map(function (w, i) { return { text: w, cls: 'fork', tag: !s.length ? '' : s.indexOf(i) >= 0 ? '見た道' : 'まだ見ていない道' }; }), q, true);
    $('dialog').classList.remove('hidden'); $('speaker').textContent = ''; $('speaker').appendChild(t); var i = await p; HIST.fork(id, T(q || ''), i, opts.map(T)); return i;
  };
  G.choose = function (opts, q, quiet) {
    var box = $('choices'); box.innerHTML = ''; box.classList.remove('hidden');
    $('dialog').classList.toggle('hidden', !q && !$('line').textContent);
    if (q) { $('dialog').className = 'narr'; $('speaker').textContent = ''; $('line').innerHTML = fmt(T(q)); $('next').classList.remove('show'); $('dialog').classList.remove('hidden'); }
    return new Promise(function (resolve) {
      opts.forEach(function (o, i) {
        if (typeof o === 'string') o = { text: o };
        if (o.hidden) return;
        var b = document.createElement('button'); b.innerHTML = esc(T(o.text)) + (o.tag ? '<span class="tag">' + esc(T(o.tag)) + '</span>' : '');
        if (o.cls) b.className = o.cls;
        b.addEventListener('click', function () { SND.init(); SND.play('page'); hideChoices(); if (G.ep && !quiet && !/\bsub\b/.test(o.cls || '')) { if (q) HIST.narr(T(q)); if (!/^(ノートから選ぶ|手帳から選ぶ|見取り図で示す)$/.test(o.text)) HIST.chose(T(o.text)); } resolve(i); });
        box.appendChild(b);
      });
      $('app').classList.add('choosing');
      revealChoices();
    });
  };

  // ------------------------------------------------------------------ clues, people, timeline
  G.has = function (id) { return G.st.clues.indexOf(id) >= 0; };
  // only a new clue, or one whose text really changed, makes a sound and a notice; repeats stay silent
  G.clue = function (id, text) {
    var had = G.has(id);
    if (had && (!text || G.st.clueText[id] === text)) return;
    if (text) G.st.clueText[id] = text;
    if (!had) G.st.clues.push(id);
    G.st.newClues[id] = true; SND.play('clue');
    G.toast(T(had ? 'ノートを更新：' : 'ノートに記録：') + T(G.CLUES[id].name)); setMode(); G.save();
  };
  G.clueDesc = function (id) { return T(G.st.clueText[id] || G.CLUES[id].desc); };
  G.person = function (id, line) { var a = G.st.people[id] = G.st.people[id] || []; if (line && a.indexOf(line) < 0) a.push(line); };
  // words somebody really said while he was there to hear them
  G.heard = function (id, who, text, where) { if (G.st.heard.some(function (h) { return h.id === id; })) return; G.st.heard.push({ id: id, who: who, text: text, where: where || '' }); };
  G.didHear = function (id) { return G.st.heard.some(function (h) { return h.id === id; }); };

  // ------------------------------------------------------------------ modal
  var modalResolve = null;
  function openModal(title, tabs, build, foot, startTab) {
    $('modal-title').textContent = T(title); $('modal').classList.remove('hidden');
    var tb = $('modal-tabs'), cur = startTab || 0;
    function draw() {
      tb.innerHTML = '';
      (tabs || []).forEach(function (t, i) { var b = document.createElement('button'); b.textContent = T(t); if (i === cur) b.className = 'on'; b.onclick = function () { cur = i; draw(); }; tb.appendChild(b); });
      $('modal-body').innerHTML = ''; build($('modal-body'), cur); $('modal-body').scrollTop = 0;
    }
    draw(); $('modal-foot').innerHTML = ''; if (foot) foot($('modal-foot'));
  }
  function closeModal(v) { $('modal').classList.add('hidden'); var r = modalResolve; modalResolve = null; if (r) r(v === undefined ? null : v); }
  G.closeModal = closeModal;
  $('modal-close').addEventListener('click', function () { closeModal(null); });
  $('modal').addEventListener('click', function (e) { if (e.target === $('modal')) closeModal(null); });

  function card(html, cls) { var c = document.createElement('div'); c.className = 'card' + (cls ? ' ' + cls : ''); c.innerHTML = html; return c; }
  G.notebook = function (opts) {
    opts = opts || {};
    return new Promise(function (resolve) {
      modalResolve = resolve;
      var pick = opts.mode === 'pick', tabs = opts.only ? null : ['手がかり', '聞いた言葉', '新聞', '人'];
      function clueCard(id) {
        var cl = G.CLUES[id], c = card('<h4><span>' + esc(T(cl.name)) + (G.st.newClues[id] && !pick ? '<b class="new">NEW</b>' : '') + '</span></h4><p>' + fmt(G.clueDesc(id)) + '</p>', pick ? 'pick' : '');
        if (pick) c.addEventListener('click', function () { SND.play('page'); closeModal(id); }); return c;
      }
      openModal(opts.title || (pick ? 'どの手がかりを使う？' : 'ノート'), tabs, function (body, tab) {
        var none = function (t) { body.appendChild(card('<p class="dim">' + T(t) + '</p>')); };
        if (opts.prompt) body.appendChild(card('<p>' + fmt(T(opts.prompt)) + '</p>', 'q'));
        if (tab === 0) { var list = opts.only ? opts.only.filter(G.has) : G.st.clues; if (!list.length) none('まだ何もない'); var nt = null; list = list.slice().sort(function (x, y) { return (G.CLUES[y].n || 1) - (G.CLUES[x].n || 1); }); list.forEach(function (id) { var k = G.CLUES[id].n || 1; if (k !== nt && !pick) { nt = k; var h = document.createElement('div'); h.className = 'night'; h.textContent = T('第' + k + '夜'); body.appendChild(h); } body.appendChild(clueCard(id)); }); }
        else if (tab === 1) { if (!G.st.heard.length) none('まだ何もない'); G.st.heard.forEach(function (h) { body.appendChild(card('<h4><span>' + esc(T(h.who)) + '</span><small>' + esc(T(h.where)) + '</small></h4><p>「' + fmt(T(h.text)) + '」</p>')); }); }
        else if (tab === 2) { if (!G.st.papers.length) none('まだ何も見つけていない'); G.st.papers.forEach(function (id) { var P = G.PAPERS[id], c = card('<h4><span>' + esc(T(P.date)) + '</span><small>' + T('読む') + '</small></h4><p>' + esc(T(P.head)) + '</p>', 'pick'); c.addEventListener('click', function () { if (pick) { closeModal(id); return; } SND.play('page'); body.innerHTML = ''; body.appendChild(G.paperNode(id)); var b = document.createElement('button'); b.className = 'btn'; b.textContent = T('◀ 新聞の一覧'); b.onclick = function () { closeModal(null); setTimeout(function () { G.runAction(function () { return G.notebook({ tab: 2 }); }); }, 20); }; body.appendChild(b); }); body.appendChild(c); }); }
        else { var any = 0; Object.keys(G.PEOPLE).forEach(function (k) { if (!G.st.people[k]) return; any = 1; var P = G.PEOPLE[k]; body.appendChild(card('<h4><span>' + (P.ruby || esc(T(P.name))) + '</span><small>' + esc(T(P.role)) + '</small></h4><p>' + fmt(T(P.desc)) + (G.st.people[k].length ? '<br><span class="dim">・' + G.st.people[k].map(function (x) { return esc(T(x)); }).join('<br>・') + '</span>' : '') + '</p>')); }); if (!any) none('まだ何もない'); }
      }, pick ? function (f) { var b = document.createElement('button'); b.className = 'btn'; b.textContent = T('やめる'); b.onclick = function () { closeModal(null); }; f.appendChild(b); } : null, opts.tab);
      if (!pick) setTimeout(function () { G.st.newClues = {}; setMode(); }, 60);
    });
  };
  // the clue picked in the notebook goes into the kept text
  var nb0 = G.notebook; G.notebook = function (opts) { return Promise.resolve(nb0(opts)).then(function (id) { if (opts && opts.mode === 'pick' && id && G.CLUES[id]) HIST.chose('手がかり「' + G.CLUES[id].name + '」'); return id; }); };

  // big map: tap a room to walk there. mode 'pick' returns a choice id
  G.mapModal = function (opts) {
    opts = opts || {};
    return new Promise(function (resolve) {
      modalResolve = resolve;
      openModal(opts.title || '旅館の見取り図', null, function (body) {
        if (opts.prompt) body.appendChild(card('<p>' + fmt(T(opts.prompt)) + '</p>', 'q'));
        var m = document.createElement('div'); m.className = 'map';
        var p = W.actors.hero, yard = null; if (W.state.flip) m.className += ' flip';
        for (var f = 2; f >= 0; f--) {
          var row = document.createElement('div'), row0 = row; row.className = 'floor';
          row.innerHTML = '<span class="fl">' + (f + 1) + 'F</span>';
          var mk = function (label, x0, x1, cls, onpick, who) {
            var b = document.createElement('button'); b.className = 'cell ' + (cls || '');
            b.style.left = ((x0 - 0) / 600 * 100) + '%'; b.style.width = ((x1 - x0) / 600 * 100) + '%';
            b.innerHTML = '<span>' + esc(T(label)) + '</span>' + (who ? '<i>' + esc(who) + '</i>' : '');
            if (onpick) b.onclick = onpick; else b.disabled = true;
            row.appendChild(b); return b;
          };
          (function (f) {
            var stairPick = function (s) { return opts.mode === 'pick' ? function () { closeModal(s); } : function () { closeModal(null); G.goTo('c' + f, s === 'W' ? 128 : 524); }; };
            mk('表階段', 80, 136, 'stairs' + (opts.mode === 'pick' && opts.choices && opts.choices.indexOf('W') < 0 ? ' off' : ''), stairPick('W'));
            mk('裏階段', 516, 572, 'stairs', stairPick('E'));
            W.ROOMS.forEach(function (r) {
              if (r.f !== f || (r.annex && r.locked)) return;
              var who = Object.keys(W.actors).filter(function (id) { var a = W.actors[id]; return a.visible && a.area === r.id && id !== 'hero' && !a.spec.lying && (G.st.people[id] || !/^n1[ab]$/.test(G.st.chapter)); }).map(function (id) { return T(G.CHARS[id].short || G.CHARS[id].name); }).join('・');
              var here = p.area === r.id;
              var fn = opts.mode === 'pick' ? null : function () {
                closeModal(null);
                if (r.locked) { G.goTo('c' + r.f, r.doors[0], { then: function () { G.toast(r.lockMsg || '鍵がかかっている'); } }); return; }
                var mx = mapStop(r.id), mw = mapWho || (mapFace && { who: mapFace }); if (!G.goTo(r.id, mx, { then: function () { if (mw) W.actors.hero.facing = mw.who.x >= W.actors.hero.x ? 1 : -1; } })) G.toast(blockedMsg(r.id));
              };
              if (r.annex) { if (!yard) { yard = document.createElement('div'); yard.className = 'floor yard'; yard.innerHTML = '<span class="fl">裏</span>'; } row = yard; }
              mk(r.name, r.annex ? (r.id === 'ura' ? 80 : 330) : r.fx0, r.annex ? (r.id === 'ura' ? 326 : 572) : r.fx1, (r.locked ? 'locked ' : '') + (here ? 'here' : '') + (r.lit ? '' : ' dark'), fn, who);
            });
            row = row0; if (f === 0) mk('前庭', 0, 76, 'out' + (p.area === 'out' ? ' here' : ''), opts.mode === 'pick' ? null : function () { closeModal(null); if (!G.goTo('out', 40)) G.toast(blockedMsg('out')); }, Object.keys(W.actors).filter(function (id) { return W.actors[id].visible && W.actors[id].area === 'out' && id !== 'hero'; }).map(function (id) { return T(G.CHARS[id].short); }).join('・'));
            var corr = W.AREAS['c' + f];
            if (p.area === corr.id) { var dot = document.createElement('b'); dot.className = 'me'; dot.style.left = (p.x / 600 * 100) + '%'; row.appendChild(dot); }
          })(f);
          m.appendChild(row);
        }
        if (yard) m.appendChild(yard);
        body.appendChild(m);
        if (opts.mode !== 'pick') body.appendChild(card('<p class="dim">' + T('部屋をタップすると、そこまで歩きます。白い枠が今いる場所。') + '</p>'));
      }, opts.mode === 'pick' ? function (f) { var b = document.createElement('button'); b.className = 'btn'; b.textContent = T('やめる'); b.onclick = function () { closeModal(null); }; f.appendChild(b); } : null);
    });
  };
  G._ui = { openModal: openModal, card: card, fmt: fmt, wait: function (r) { modalResolve = r; } };
  G.log = function () { return new Promise(function (r) { HIST.onclose = r; if (!HIST.open()) r(); }); };
  // put words in the box without waiting for a tap
  // empty the box before a change of picture, so the last line does not stay under the next one
  G.hush = function () { $('speaker').textContent = ''; $('line').innerHTML = ''; $('next').classList.remove('show'); };
  G.show = function (text, cls) { hideChoices(); var d = $('dialog'); d.classList.remove('hidden'); d.className = cls || 'mono'; $('speaker').textContent = ''; $('line').innerHTML = fmt(T(text)); $('next').classList.remove('show'); };
  // hold still: the screen must not be touched for ms. tick(progress) draws the other one. Resolves true if nothing moved
  G.still = function (ms, tick) {
    return new Promise(function (resolve) {
      var t0 = performance.now(), over = false; G.stilling = true;
      function end(ok) { if (over) return; over = true; G.stilling = false; clearInterval(iv); ['pointerdown', 'keydown'].forEach(function (e) { document.removeEventListener(e, moved, true); }); resolve(ok); }
      function moved(e) { if (performance.now() - t0 < 500) return; if (e && e.stopPropagation) e.stopPropagation(); end(false); } // the tap that chose this does not count
      ['pointerdown', 'keydown'].forEach(function (e) { document.addEventListener(e, moved, true); });
      var iv = setInterval(function () { var k = (performance.now() - t0) / ms; if (k >= 1) { end(true); return; } if (tick) tick(k); }, 50);
    });
  };
  // credits and rights (the name lives in one place: G.COPYRIGHT)
  G.COPYRIGHT = { year: 2026, name: 'Team Nishitsuji' };
  G.copyrightLine = function () { return '© ' + G.COPYRIGHT.year + ' ' + G.COPYRIGHT.name + '. All rights reserved.'; };
  G.about = function () {
    return new Promise(function (resolve) {
      modalResolve = resolve;
      openModal('クレジット・権利表記', null, function (body) {
        body.appendChild(card('<h4><span>' + esc(T(G.TITLE || '')) + '</span></h4><p>' + fmt(T('企画・制作：{0}').replace('{0}', G.COPYRIGHT.name)) + '<br>' + fmt(T('絵・音・文章はすべてこの作品のために作ったオリジナルです。')) + '</p>'));
        body.appendChild(card('<p>' + esc(G.copyrightLine()) + '<br><br>' + fmt(T('このゲームの文章・絵・音・プログラムの無断転載、再配布、改変しての配布は禁止です。\nゲーム実況、配信、スクリーンショットの投稿は歓迎します（作品名を添えてください）。')) + '</p>'));
      });
    });
  };
  $('menu-btn').addEventListener('click', function () { SND.init(); if (G.stilling || !$('modal').classList.contains('hidden')) return; var idle = !G.busy && G.exploring; G.busy ? G.menu(false) : G.runAction(function () { return G.menu(idle); }); });

  // nav buttons
  Array.prototype.forEach.call(document.querySelectorAll('#nav button'), function (b) {
    b.addEventListener('click', function () {
      SND.init(); if (G.busy || !G.exploring) return;
      var t = b.getAttribute('data-nav'); W.halt(W.actors.hero);
      if (t === 'note') G.runAction(function () { return G.notebook(); });
      if (t === 'map') G.runAction(function () { return G.mapModal(); });
      if (t === 'hint') G.runAction(G.useHint);
      if (t === 'deduce') G.runAction(G.EP.deduce);
    });
  });

  // ------------------------------------------------------------------ hints
  G.useHint = async function () {
    if (G.st.hints <= 0) { await G.m('……ひらめきは、もう使い切った。自分の頭で考えよう。'); return; }
    var h = G.hintFn ? G.hintFn() : null;
    if (!h) { await G.m('今は、ひらめきに頼るほどのことはなさそうだ。'); return; }
    var c = await G.choose([G.trf('ひらめきを使う（残り{0}回）', G.st.hints), 'やめておく'], '考えが行き詰まったら……');
    if (c) return;
    G.st.hints--; G.drawTrust(); SND.play('pick');
    await G.say(null, h, { label: 'ひらめき' });
  };

  // ------------------------------------------------------------------ explore loop
  var exploreResolve = null;
  G.explore = function () { G.hush();
    G.exploring = true; W.focus = null; setMode(); G.save();
    return new Promise(function (r) { exploreResolve = r; });
  };
  G.endExplore = function (v) { G.exploring = false; W.actors.hero.path = []; setMode(); var r = exploreResolve; exploreResolve = null; if (r) r(v); };

  // ------------------------------------------------------------------ deduction
  function GameOver() { this.over = true; }
  G.damage = async function (who, line) {
    G.st.trust--; G.st.mistakes++; G.drawTrust();
    SND.play('wrong'); G.shake(); $('hud-trust').classList.remove('hit'); void $('hud-trust').offsetWidth; $('hud-trust').classList.add('hit');
    if (line) await G.say(who, line);
    if (G.st.trust <= 0) throw new GameOver();
  };
  G.phase = async function (fn) {
    for (;;) {
      try { await fn(); return; } catch (e) {
        if (!e || !e.over) throw e;
        SND.play('sting'); G.flash(); await G.caption('考えがまとまらない', '', 1500);
        await G.m('（ろうそくが、ぜんぶ消えた。……落ち着いて、もう一度、始めから考えよう）');
        G.st.trust = 5; G.drawTrust();
      }
    }
  };
  // one question. spec: {q, kind:'clue'|'choice'|'map', answer, options, hint, who, wrong, wrongFor:{id:line}}
  G.ask = async function (spec) {
    for (;;) {
      var opts;
      if (spec.kind === 'choice') opts = spec.options.slice();
      else opts = [spec.kind === 'map' ? '見取り図で示す' : 'ノートから選ぶ'];
      opts.push({ text: G.trf('ひらめき（残り{0}）', G.st.hints), cls: 'sub' });
      var c = await G.choose(opts, spec.q);
      if (c === opts.length - 1) {
        if (G.st.hints <= 0) { await G.m('ひらめきは、もう残っていない。'); continue; }
        G.st.hints--; G.drawTrust(); SND.play('pick'); await G.say(null, spec.hint || 'ノートをよく見直そう。', { label: 'ひらめき' }); continue;
      }
      var pick;
      if (spec.kind === 'choice') pick = c;
      else if (spec.kind === 'map') { pick = await G.mapModal({ mode: 'pick', title: '見取り図で示す', prompt: spec.q }); if (pick == null) continue; }
      else { pick = await G.notebook({ mode: 'pick', prompt: spec.q, only: spec.pool }); if (pick == null) continue; }
      var ans = [].concat(spec.answer);
      if (ans.indexOf(pick) >= 0) { SND.play('right'); return pick; }
      var line = (spec.wrongFor && spec.wrongFor[pick]) || spec.wrong || 'それでは説明がつかない。';
      await G.damage(spec.who || 'm', line);
    }
  };
  // ------------------------------------------------------------------ arrows on the screen
  Array.prototype.forEach.call(document.querySelectorAll('#pad button'), function (b) {
    var d = b.getAttribute('data-dir'), k = d === 'left' ? 'ArrowLeft' : d === 'right' ? 'ArrowRight' : null;
    b.addEventListener('pointerdown', function (e) { e.preventDefault(); SND.init(); SND.ambient(true); if (G.busy || !G.exploring) return; if (k) { keys[k] = true; b.classList.add('on'); } else vertical(d === 'up' ? 1 : -1); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (n) { b.addEventListener(n, function () { if (!k) return; b.classList.remove('on'); if (keys[k]) letGo(k); }); });
    b.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  });
  window.addEventListener('blur', function () { letGo('ArrowLeft'); letGo('ArrowRight'); });
})();
