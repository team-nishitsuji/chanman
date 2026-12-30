/* チャンマンの謎 — papers to read, the boards the player thinks with, the menu and the kept places. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var esc = G.esc, T = G.tr, U = G._ui;
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.innerHTML = U.fmt(T(text)); return e; }
  function btn(text, cls, fn) { var b = el('button', cls || 'btn', text); b.onclick = fn; return b; }

  // ------------------------------------------------------------------ newspapers, set in columns from right to left
  G.paperNode = function (id, pick) {
    var P = G.PAPERS[id], box = el('div', 'paper' + (P.kind ? ' ' + P.kind : '')), top = el('div', 'ptop');
    top.appendChild(el('b', '', P.name || 'きりおい新報')); top.appendChild(el('span', '', P.date)); box.appendChild(top);
    var b = el('div', 'pbody'); b.appendChild(el('h3', '', P.head));
    (P.body || []).forEach(function (t, i) { var q = el('p', P.wet && P.wet.indexOf(i) >= 0 ? 'wet' : '', t); if (pick) { q.classList.add('sel'); q.onclick = function () { pick(i, q); }; } b.appendChild(q); });
    box.appendChild(b); if (P.note) box.appendChild(el('div', 'pnote', P.note)); return box;
  };
  // show it once in full, and keep it in the notebook. A paper only enters the notebook here
  G.readPaper = async function (id) {
    var had = G.st.papers.indexOf(id) >= 0; SND.play('page');
    await new Promise(function (r) { U.wait(r); U.openModal(G.PAPERS[id].kind === 'letter' ? '手紙' : '新聞', null, function (body) { body.appendChild(G.paperNode(id)); var tip = el('p', 'dim small', '横にずらすと、続きが読めます。右から左へ読みます。'); body.appendChild(tip); setTimeout(function () { var b = body.querySelector('.pbody'); if (b && b.clientWidth && b.scrollWidth <= b.clientWidth + 4) tip.remove(); }, 60); }, function (f) { var ok = btn('読んだ', 'btn', function () { G.closeModal(1); }); f.appendChild(ok); setTimeout(function () { ok.focus({ preventScroll: true }); }, 250); }); });
    if (!had) { G.st.papers.push(id); SND.play('clue'); G.toast(G.PAPERS[id].kind === 'letter' ? 'ノートに、手紙を残した' : 'ノートの「新聞」に残した'); G.save(); }
  };
  G.hasPaper = function (id) { return G.st.papers.indexOf(id) >= 0; };

  // ------------------------------------------------------------------ a board: something to arrange, then decide
  // spec: {title, q, draw(body, st, redraw), check(st) -> true | line, ready(st), hint, st, leave}
  G.board = async function (spec) {
    var st = spec.st || {}, scroll = 0;
    for (;;) {
      var r = await new Promise(function (res) {
        U.wait(res);
        U.openModal(spec.title, null, function (body) {
          function redraw() { var y = body.scrollTop; body.innerHTML = ''; if (spec.q) body.appendChild(U.card('<p>' + U.fmt(T(spec.q)) + '</p>', 'q')); spec.draw(body, st, function () { SND.play('tap'); redraw(); }); body.scrollTop = y; var ok = $('board-ok'); if (ok) ok.disabled = !!(spec.ready && !spec.ready(st)); }
          redraw(); setTimeout(function () { body.scrollTop = scroll; }, 0);
        }, function (f) {
          f.appendChild(btn(G.trf('ひらめき（残り{0}）', G.st.hints), 'btn sub', function () { scroll = $('modal-body').scrollTop; G.closeModal('hint'); }));
          var ok = btn(spec.ok || 'これで決める', 'btn main', function () { scroll = $('modal-body').scrollTop; G.closeModal('ok'); }); ok.id = 'board-ok'; ok.disabled = !!(spec.ready && !spec.ready(st)); f.appendChild(ok);
        });
      });
      if (r === 'hint') { if (G.st.hints <= 0) await G.m('（ひらめきは、もう残っていない）'); else { G.st.hints--; G.drawTrust(); SND.play('pick'); await G.say(null, spec.hint, { label: 'ひらめき' }); } continue; }
      if (r !== 'ok') { var c = await G.choose(['考えを、つづける', 'ノートを見る', { text: 'いったん、やめておく', hidden: !spec.leave }]); if (c === 1) await G.notebook(); if (c === 2) return null; continue; }
      var v = spec.check(st); if (v === true) { SND.play('right'); return st; }
      if (typeof v === 'object') { await G.say(v.who || 'm', v.line); continue; } // not a miss, only a remark
      await G.damage('m', v);
    }
  };
  // rows to fill, each from the same small pile of things he has found
  G.formBoard = function (spec) {
    var st = { v: {}, open: spec.rows[0].id };
    return G.board({ title: spec.title, q: spec.q, hint: spec.hint, st: st, leave: spec.leave, ready: function (s) { return spec.rows.every(function (r) { return r.fixed || s.v[r.id]; }); },
      check: spec.check, draw: function (body, s, re) {
        spec.rows.forEach(function (r) {
          var row = el('div', 'frow' + (s.open === r.id ? ' on' : '') + (r.fixed ? ' fixed' : '')); var h = el('button', 'fhead'); h.innerHTML = '<small>' + esc(T(r.label)) + '</small><span>' + (r.fixed ? esc(T(r.fixed)) : s.v[r.id] ? esc(T(spec.items[s.v[r.id]])) : '<i>' + T('えらぶ') + '</i>') + '</span>';
          if (!r.fixed) h.onclick = function () { s.open = s.open === r.id ? null : r.id; re(); }; row.appendChild(h);
          if (s.open === r.id && !r.fixed) { var c = el('div', 'fopts'); Object.keys(spec.items).forEach(function (k) { var b = btn(spec.items[k], 'chip' + (s.v[r.id] === k ? ' on' : ''), function () { s.v[r.id] = k; var nx = spec.rows.filter(function (q) { return !q.fixed && !s.v[q.id]; })[0]; s.open = nx ? nx.id : null; re(); }); c.appendChild(b); }); row.appendChild(c); }
          body.appendChild(row);
        });
      } });
  };
  // ways out: cross off each one with something found; what cannot be crossed off is the answer
  G.eliminate = async function (spec) {
    var off = spec.off = spec.off || {}; // what is crossed off stays crossed off, also after the candles go out
    for (;;) {
      var left = spec.ways.filter(function (w) { return !off[w.id]; });
      var pick = await new Promise(function (res) {
        U.wait(res); U.openModal(spec.title, null, function (body) {
          body.appendChild(U.card('<p>' + U.fmt(T(spec.q)) + '</p>', 'q'));
          spec.ways.forEach(function (w) { var b = el('button', 'way' + (off[w.id] ? ' off' : '')); b.innerHTML = '<b>' + esc(T(w.name)) + '</b><small>' + esc(T(off[w.id] ? '✕ ' + off[w.id] : 'まだ、消せない')) + '</small>'; b.disabled = !!off[w.id]; b.onclick = function () { G.closeModal(w.id); }; body.appendChild(b); });
        }, function (f) { f.appendChild(btn(G.trf('ひらめき（残り{0}）', G.st.hints), 'btn sub', function () { G.closeModal('hint'); })); });
      });
      if (pick === 'hint') { if (G.st.hints <= 0) await G.m('（ひらめきは、もう残っていない）'); else { G.st.hints--; G.drawTrust(); await G.say(null, spec.hint, { label: 'ひらめき' }); } continue; }
      if (!pick) { var c0 = await G.choose(['考えを、つづける', 'まだ調べることがある']); if (c0 === 1) return false; continue; }
      var w = spec.ways.filter(function (x) { return x.id === pick; })[0];
      var c = await G.choose(['手がかりで、ここを消す', '先生は、ここから行った', 'もどる'], '【' + w.name + '】');
      if (c === 2) continue;
      if (c === 1) { if (w.answer && left.length === 1) { SND.play('right'); return true; } if (w.answer) { await G.m('（そうかもしれない。……でも、ほかを全部消してからだ）'); continue; } await G.damage('m', w.no); continue; }
      if (w.answer) { await G.m('（ここだけは、消す手がかりが見つからない）'); continue; }
      var id = await G.notebook({ mode: 'pick', prompt: '「' + w.name + '」を消せる手がかりは？', only: spec.pool }); if (!id) continue;
      if (w.by[id]) { off[w.id] = w.by[id]; SND.play('right'); await G.m(w.yes[id] || w.yes); } else await G.damage('m', spec.wrong || '（それでは、消せない）');
    }
  };
  // whose words were they first? pick from the words really heard tonight
  G.linkWords = async function (spec) {
    var done = spec.done = spec.done || [];
    while (done.length < spec.lines.length) {
      var L = spec.lines[done.length];
      var r = await new Promise(function (res) {
        U.wait(res); U.openModal(spec.title, null, function (body) {
          done.forEach(function (d) { body.appendChild(U.card('<p class="dim">「' + esc(T(d[0])) + '」<br>↳ ' + esc(T(d[1])) + '</p>', 'log')); });
          body.appendChild(U.card('<h4><span>' + esc(T(spec.who)) + '</span></h4><p class="big">「' + U.fmt(T(L.text)) + '」</p>', 'q')); body.appendChild(el('p', 'small', spec.q));
          G.st.heard.filter(function (h) { return !h.skip && !/^copy/.test(h.id) && !spec.lines.slice(0, done.length).some(function (l) { return l.from === h.id; }); }).forEach(function (h) { var c = U.card('<h4><span>' + esc(T(h.who)) + '</span><small>' + esc(T(h.where)) + '</small></h4><p>「' + U.fmt(T(h.text)) + '」</p>', 'pick'); c.onclick = function () { G.closeModal(h); }; body.appendChild(c); });
        }, function (f) { f.appendChild(btn(G.trf('ひらめき（残り{0}）', G.st.hints), 'btn sub', function () { G.closeModal('hint'); })); });
      });
      if (r === 'hint') { if (G.st.hints <= 0) await G.m('（ひらめきは、もう残っていない）'); else { G.st.hints--; G.drawTrust(); await G.say(null, L.hint, { label: 'ひらめき' }); } continue; }
      if (!r) { await G.m('（もう少しで、わかりそうだ）'); continue; }
      if (r.id === L.from) { SND.play('right'); done.push([L.text, r.who]); if (L.yes) await G.m(L.yes); } else await G.damage('m', '（ちがう。……まったく同じ言葉を、先に言った人がいるはずだ）');
    }
  };
  // two dials beside each thing to see: which mirror, about when
  G.planBoard = function (spec) {
    return G.board({ title: spec.title, q: spec.q, hint: spec.hint, leave: spec.leave, st: { v: {} }, ready: function (s) { return spec.rows.every(function (r) { return s.v[r.id + '0'] != null && s.v[r.id + '1'] != null; }); }, check: spec.check, draw: function (body, s, re) {
      spec.rows.forEach(function (r) {
        var c = U.card('<h4><span>' + esc(T(r.label)) + '</span></h4>', 'plan');
        spec.dials.forEach(function (d, j) { var k = r.id + j, i = s.v[k], line = el('div', 'dial'); line.appendChild(el('small', '', d.name)); var a = btn('◀', 'arrow', function () { s.v[k] = i == null ? d.list.length - 1 : (i + d.list.length - 1) % d.list.length; re(); }), b = btn('▶', 'arrow', function () { s.v[k] = i == null ? 0 : (i + 1) % d.list.length; re(); }); a.setAttribute('aria-label', '前'); b.setAttribute('aria-label', '次'); line.appendChild(a); line.appendChild(el('span', i == null ? 'dim' : '', i == null ? '？' : d.list[i])); line.appendChild(b); c.appendChild(line); });
        body.appendChild(c);
      });
    } });
  };
  // seats at the table: pick up a name, put it down on a seat
  G.seatBoard = function (spec) {
    return G.board({ title: spec.title, q: spec.q, hint: spec.hint, st: { v: {}, hold: null }, ready: function (s) { return spec.seats.every(function (x) { return s.v[x.id]; }); }, check: spec.check, draw: function (body, s, re) {
      var tags = el('div', 'tags'), used = {}; Object.keys(s.v).forEach(function (k) { if (s.v[k]) used[s.v[k]] = 1; });
      spec.names.forEach(function (n) { tags.appendChild(btn(n.name, 'chip' + (s.hold === n.id ? ' on' : '') + (used[n.id] ? ' used' : ''), function () { s.hold = s.hold === n.id ? null : n.id; re(); })); }); body.appendChild(tags);
      spec.seats.forEach(function (x) { var b = el('button', 'seat' + (s.v[x.id] ? ' set' : '')); b.innerHTML = '<i class="tray' + (x.small ? ' small' : '') + '"></i><span><small>' + esc(T(x.label)) + '</small>' + (s.v[x.id] ? esc(T(spec.names.filter(function (n) { return n.id === s.v[x.id]; })[0].name)) : '<em>' + T(s.hold ? 'ここへ置く' : '——') + '</em>') + '</span>'; b.onclick = function () { if (s.hold) { Object.keys(s.v).forEach(function (k) { if (s.v[k] === s.hold) s.v[k] = null; }); s.v[x.id] = s.hold; s.hold = null; } else if (s.v[x.id]) { s.hold = s.v[x.id]; s.v[x.id] = null; } re(); }; body.appendChild(b); });
    } });
  };
  // two papers that cannot both be true: put them side by side and touch the line in each
  G.pairBoard = function (spec) {
    var ids = spec.papers;
    return G.board({ title: spec.title, q: spec.q, hint: spec.hint, st: { two: [], line: {} }, ready: function (s) { return s.two.length === 2 && s.two.every(function (k) { return s.line[k] != null; }); }, check: spec.check, draw: function (body, s, re) {
      var row = el('div', 'tags'); ids.forEach(function (k) { row.appendChild(btn(G.PAPERS[k].short || G.PAPERS[k].date, 'chip' + (s.two.indexOf(k) >= 0 ? ' on' : ''), function () { var i = s.two.indexOf(k); if (i >= 0) { s.two.splice(i, 1); delete s.line[k]; } else { if (s.two.length === 2) { delete s.line[s.two[0]]; s.two.shift(); } s.two.push(k); } re(); })); }); body.appendChild(row);
      s.two.forEach(function (k) { var P = G.PAPERS[k], c = U.card('<h4><span>' + esc(T(P.short || P.date)) + '</span><small>' + T('合わない行をタップ') + '</small></h4>'); P.body.forEach(function (t, i) { c.appendChild(btn(t, 'pline' + (s.line[k] === i ? ' on' : ''), function () { s.line[k] = i; re(); })); }); body.appendChild(c); });
    } });
  };

  // ------------------------------------------------------------------ words to put together, spoken aloud (stays under the picture)
  // spec: {q, cols:[{name,list}], say}  -> [i, j, k]
  G.compose = function (spec) {
    var v = spec.cols.map(function () { return null; }), box = $('choices');
    return new Promise(function (res) {
      function draw() {
        $('dialog').className = 'narr'; $('dialog').classList.remove('hidden'); $('speaker').textContent = ''; $('next').classList.remove('show'); $('line').innerHTML = U.fmt(T(spec.q)) + '<br><span class="made">「' + spec.cols.map(function (c, i) { return v[i] == null ? '＿＿' : esc(T(c.list[v[i]])); }).join(spec.sep == null ? ' ' : spec.sep) + '」</span>';
        box.innerHTML = ''; box.classList.remove('hidden'); $('app').classList.add('choosing');
        spec.cols.forEach(function (c, i) { var r = el('div', 'cols'); c.list.forEach(function (w, j) { r.appendChild(btn(w, 'chip' + (v[i] === j ? ' on' : ''), function () { v[i] = j; SND.play('tap'); draw(); })); }); box.appendChild(r); });
        var ok = btn(spec.ok || 'そう、言ってみる', 'btn main', function () { box.innerHTML = ''; box.classList.add('hidden'); $('app').classList.remove('choosing'); SND.play('page'); res(v); }); ok.disabled = v.some(function (x) { return x == null; }); box.appendChild(ok);
        G.revealChoices();
      }
      draw(); G.composeSet = function (a) { v = a.slice(); draw(); };
    });
  };

  // ------------------------------------------------------------------ kept places, the menu
  var EPN = G.EPN = { ep1: '第1夜', ep2: '第2夜', ep3: '第3夜' };
  function when(o) { var d = new Date(o.at); return (d.getMonth() + 1) + '月' + d.getDate() + '日 ' + d.getHours() + ':' + ('0' + d.getMinutes()).slice(-2); }
  G.saveLabel = function (o) { return o ? EPN[o.ep] + '　' + ((EPS[o.ep].chapters[o.st.chapter] || {}).label || '') : 'まだ、何もない'; };
  // mode 'save' | 'load'. Resolves the record chosen (load), or true (save)
  G.slots = function (mode) {
    return new Promise(function (resolve) {
      U.wait(resolve); U.openModal(mode === 'save' ? 'ここまでを、残す' : '残した場所から', null, function (body) {
        if (mode === 'save') body.appendChild(U.card('<p class="dim">' + T('自動の記録とは別に、3つまで残せます。書きかえると、前のものは消えます。') + '</p>'));
        [1, 2, 3].forEach(function (i) {
          var o = G.slot(i), c = U.card('<h4><span>' + i + '　' + esc(T(G.saveLabel(o))) + '</span><small>' + (o ? when(o) : '') + '</small></h4>', mode === 'save' || o ? 'pick' : ''), ask = false;
          c.onclick = function () { if (mode === 'load') { if (o) G.closeModal(o); return; } if (o && !ask) { ask = true; c.querySelector('h4 span').textContent = T('もう一度タップすると、書きかえます'); return; } var ok = G.writeSlot(i); G.closeModal(true); G.toast(ok ? '残しました' : 'この端末では、残せませんでした'); };
          body.appendChild(c);
        });
      });
    });
  };
  // the page of one cleared story: from the first line, from a fork, or only to read. Resolves a record, 'new' or null
  G.again = async function (ep) {
    for (;;) {
      var got = G.load(ep), F = EPS[ep].forks || [], list = [], act = [];
      if (got) { list.push('つづきから'); act.push('go'); }
      list.push('はじめから'); act.push('new');
      F.forEach(function (f) { if (!G.forkRec(f.id)) return; var n = HIST.seen(f.id).length; list.push({ text: '分かれ道から　' + f.name, cls: 'fork', tag: n >= f.ways ? 'どちらの道も見た' : 'まだ見ていない道があります' }); act.push(f); });
      if (HIST.has(ep)) { list.push({ text: '前に読んだ文章を読み返す', cls: 'sub' }); act.push('read'); }
      list.push({ text: 'もどる', cls: 'sub' }); act.push(null);
      var a = act[await G.choose(list, EPN[ep] + '「' + EPS[ep].title + '」' + (got ? '\nとちゅうの記録があります。はじめから、または分かれ道から遊ぶと、書きかわります。' : ''))];
      if (a === 'read') { await new Promise(function (r) { HIST.onclose = r; if (!HIST.open(ep)) r(); }); continue; }
      if (a === 'go') return got; if (a && a.id) return G.forkRec(a.id); return a;
    }
  };
  G.menu = function (idle) {
    return new Promise(function (resolve) {
      function done() { resolve(); }
      U.wait(function (v) { if (v === 'save') { setTimeout(function () { G.slots('save').then(done); }, 10); return; } if (v === 'log') { setTimeout(function () { G.log().then(done); }, 10); return; } if (v === 'about') { setTimeout(function () { G.about().then(done); }, 10); return; } done(); });
      U.openModal('メニュー', null, function (body) {
        if (G.st && G.st.chapter) body.appendChild(btn('ここまでを、残す', 'btn wide', function () { G.closeModal('save'); }));
        if (G.st && G.st.chapter && !idle) body.appendChild(el('p', 'dim small', '話や推理のとちゅうで残すと、その場面の少し前から始まります。'));
        body.appendChild(btn('これまでの文章を読み返す', 'btn wide', function () { G.closeModal('log'); }));
        var s = btn('', 'btn wide', function () { SND.setOn(!SND.isOn()); lab(); }); function lab() { s.textContent = T('音：') + T(SND.isOn() ? 'あり' : 'なし'); } lab(); body.appendChild(s);
        var sp = [['ゆっくり', 40], ['ふつう', 26], ['はやい', 12]], t = btn('', 'btn wide', function () { var i = sp.map(function (x) { return x[1]; }).indexOf(G.speed); G.speed = sp[(i + 1) % 3][1]; try { localStorage.setItem('chanman.speed', G.speed); } catch (e) { } lab2(); }); function lab2() { t.textContent = T('文字の速さ：') + T((sp.filter(function (x) { return x[1] === G.speed; })[0] || sp[1])[0]); } lab2(); body.appendChild(t);
        body.appendChild(btn('クレジット・権利表記', 'btn wide', function () { G.closeModal('about'); }));
        if (G.st && G.st.chapter) { var q = btn('タイトルへ、もどる', 'btn wide', function () { if (!q._a) { q._a = 1; q.textContent = T('もう一度タップすると、もどります（自動の記録は残ります）'); return; } if (G.exploring && !G.busy) G.save(); location.reload(); }); body.appendChild(q); }
      });
    });
  };
})();
