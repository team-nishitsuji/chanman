/* チャンマンの謎 第3夜「さきに うごけば」と結末 */
(function () {
  'use strict';
  var S = G.S, A = S.A, ST = S.ST, ROOM = S.ROOM, MIR = S.MIR, F = S.F, chap = S.chap, inCh = S.inCh, FP = G.FP;
  var m = G.m, n = G.n, say = G.say, heard = G.heard;
  var E = EPS.ep3 = { no: 3, title: 'さきに　うごけば', first: 'n3a', spots: [], hooks: {}, chapters: {} }, SP = E.spots, CH = E.chapters;
  function spot(o) { SP.push(o); }
  function C(id, name, desc) { G.CLUES[id] = { name: name, desc: desc, n: 3 }; }

  C('e_soichi', '宗一さんの話', '宗一さんは、毎年同じ三日間をくり返していると、気づいていた。「十二時の鐘を、聞いた覚えがない」。');
  C('e_rice', '米つぶ', '台所の握り飯がひとつ減っていた。階段に、点々と、米つぶが落ちている。');
  C('e_suzu', '鈴ちゃんの話', '「鏡の子は、あたしじゃないよ。あの子の番が、まだ おわってないの」。あの子は、じゃんけんを【右手】でする。名前は、忘れてしまったという。');
  C('e_register', '宿帳の空いた行', '忘れられた人の名前は、白く消える。ミナと僕のあいだの一行は、【第1夜から】、ずっと空いていた。');
  C('e_post', '柱の背くらべ', '仏間の柱。「すず」の印にまじって、黄色い印がひとつ。横の名前だけが、白く消えて【読めない】。');
  C('e_boots', '黄色い長ぐつ', '下駄箱のいちばん下の、小さな長ぐつ。名前を書くところが、白く消えている。はいてきた子は、まだ、この宿を【出ていない】。');
  C('e_scar', '弟の傷', 'ミナははっきり覚えていた。弟の傷は、【右】のまゆ。僕の傷は、左のまゆにある。');

  G.PAPERS.p_s9 = { date: '昭和9年10月', short: '昭和9年10月の新聞', name: '桐生谷新聞', head: 'また山崩れ　子だけ助かる', body: [
    'きりおい谷でまた山が崩れ、親子四人のうち、六つの子どもだけが助かった。',
    'かけつけた人の話では、母親は子どもを外へ押し出し、「ちゃんと、まん……」と言いかけて、見えなくなったという。',
    '明治のころにも、同じように助かった子が、「ちゃん、まん」とくり返していたと伝えられている。'] };
  G.PAPERS.p_s53b = { date: '昭和53年11月', short: '昭和53年11月の新聞', head: '助かった弟　言葉もどらず', body: [
    '先月の山崩れで、ただひとり助かった男の子（7）は、いまも、人の言葉を、少し遅れてくり返すばかりだ。',
    '見つかったとき、雨の中を、はだしで立っていた。長ぐつは、見つかっていない。',
    '引きとった親せきは、「右ききだった子が、左手で字を書くようになった」と、首をかしげている。'] };
  G.PAPERS.p1122 = { date: '平成10年11月22日', short: '平成10年11月22日の新聞', head: '旅館の跡から　六人の骨', body: [
    '21日、きりおい峠で二十年前に埋まった旅館「かさね屋」の跡から、【六人】の骨が見つかった。',
    '六人のうち、ふたりは子ども。ひとりは九つくらい、もうひとりは七つくらいだという。',
    '場所を教えたのは、先月この峠で見つかった、東京都の男性である。'] };
  G.PAPERS.p_aunt2 = { kind: 'letter', name: '叔母さんの手紙', date: '二枚目', short: '叔母さんの手紙 二枚目', head: 'ずっと言えなかったこと', body: [
    'あなたを引きとった日、おかしいと思ったのです。お姉さんの手紙には「弟は、右のまゆにけがをした」と書いてあったのに、あなたの傷は、左でした。',
    'お箸も、えんぴつも、左手。わたしの言葉を、少し遅れて、くり返して。鏡を見ると、泣きました。',
    'でも、いいのです。あなたがだれでも。二十年、いっしょにごはんを食べて、大きくなったのは、あなたです。',
    'あなたは、わたしの、だいじな甥です。それだけは、忘れないでください。'] };

  // ------------------------------------------------------------------ the search for Suzu
  function hide(id, area, x, y, w, h, label, line, sound) { spot({ id: id, area: area, x: x, y: y, w: w, h: h, label: label, when: inCh('n3b'), use: async function () { await m(line); SND.play('chime'); await S.dots(800); await m(sound); } }); }
  hide('e3tub', 'furo', 398, 290, 24, 14, '湯ぶね', '（湯ぶねのふたを、そっと開ける。……いない）', '（ちりん。……鈴の音だ。ずっと、上のほうから聞こえる）');
  hide('e3closet', 'kikyo', 196, 206, 18, 16, 'ふとんの山', '（ふとんの山を、めくってみる。……いない）', '（ちりん。……上だ。天井の、もっと上）');
  hide('e3closet2', 'kaede', 296, 206, 18, 16, '押し入れ', '（押し入れの中は、ざぶとんだけ。……いない）', '（ちりん。……三階のほうから聞こえた）');
  hide('e3altarback', 'butsuma', 470, 128, 16, 20, '仏壇のうしろ', '（仏壇のうしろをのぞく。……いない）', '（ちりん。……近い。この階の、反対のはしのほうだ）');
  spot({ id: 'e3onigiri', art: 'onigiri', area: 'chubo', x: 487, y: 281, h: 6, w: 14, label: '握り飯の皿', when: inCh('n3b'), use: async function () { if (G.has('e_rice')) { await m('（握り飯は、ふたつ。ひとつぶんの場所が、空いている）'); return; } await m('（握り飯が、ひとつ減っている。……皿のふちに、小さな指のあと）'); await m('（裏階段のほうへ、米つぶが、点々と落ちている）'); G.clue('e_rice'); } });
  spot({ id: 'e3rice0', art: 'rice', area: 'chubo', x: 502, y: 289, h: 5, w: 6, label: '米つぶ', when: function () { return chap() === 'n3b' && G.has('e_rice'); }, use: async function () { await m('（米つぶが、戸の外へ続いている。……裏階段のほうだ）'); } });
  spot({ id: 'e3rice00', art: 'rice', area: 'c0', x: 512, y: 298, h: 5, w: 6, label: '米つぶ', when: function () { return chap() === 'n3b' && G.has('e_rice'); }, use: async function () { await m('（裏階段の下にも、米つぶ。……上へ、のぼっていったらしい）'); } });
  spot({ id: 'e3rice1', art: 'rice', area: 'c1', x: 506, y: 218, h: 5, w: 6, label: '米つぶ', when: function () { return chap() === 'n3b' && G.has('e_rice'); }, use: async function () { await m('（二階にも、米つぶ。……まだ、上へ続いている）'); } });
  spot({ id: 'e3rice2', art: 'rice', area: 'c2', x: 182, y: 138, h: 5, w: 6, label: '米つぶ', when: function () { return chap() === 'n3b' && G.has('e_rice'); }, use: async function () { await m('（三階の、物置の前。米つぶは、ここで終わっている）'); } });
  spot({ id: 'e3chest', area: 'monooki', x: 169, y: 128, h: 14, w: 24, label: '古い長持ち', when: inCh('n3b'), use: async function () { await suzuScene(); } });

  // ------------------------------------------------------------------ the forgotten child
  spot({ id: 'e3register', area: 'chouba', x: 184, y: 272, h: 5, w: 10, label: '宿帳', use: async function () { await n('\n三浦ミナ\n\nユウ', { label: '宿帳' }); await m('（一行目は、古川先生。忘れられて、白くなった）'); await m('（……じゃあ、ミナと僕のあいだの、この空いた一行は？　はじめの夜から、ずっと空いていた）'); if (!G.has('e_register')) { SND.play('heart'); await m('（ここにも、だれかの名前が、あったんだ）'); G.clue('e_register'); ready(); } } });
  spot({ id: 'e3boots', area: 'chouba', x: 155, y: 288, h: 24, w: 12, label: '黄色い長ぐつ', when: inCh('n3a', 'n3b', 'n3c'), use: async function () { await m('（いちばん下の段の、小さな黄色い長ぐつ。内側に、名前を書くところがある。……白く消えて、読めない）'); if (!G.has('e_boots')) { await m('（はいてきた子が、いる。……そして、まだ、この宿を出ていない）'); G.clue('e_boots'); ready(); } } });
  spot({ id: 'e3mail', art: 'mail', area: 'chouba', x: 141, y: 276, h: 14, w: 9, label: '新聞受け', when: inCh('n3c'), use: async function () { if (G.hasPaper('p1122')) { await m('（新聞受けは、空っぽだ。……雨の音だけが聞こえる）'); return; } await m('（ことん、と音がした。新聞受けに、新しい新聞が入っている。……ひと月も、先の）'); await G.readPaper('p1122'); SND.play('heart'); await m('（六人。……いなくなったのは、五人のはずだ）'); ready(); } });
  spot({ id: 'e3wrap', art: 'wrap', area: 'chubo', x: 487, y: 281, h: 6, w: 14, label: '包み紙', when: inCh('n3c'), use: async function () { if (G.hasPaper('p_s53b')) { await m('（広げた包み紙。……握り飯は、もう、ひとつも残っていない）'); return; } await m('（握り飯を包んであった、古い新聞紙。……昭和53年の、11月）'); await G.readPaper('p_s53b'); await m('（はだしで。……長ぐつは、見つかっていない）'); ready(); } });
  spot({ id: 'e3letter', art: 'letter', area: 'kikyo', x: 240, y: 208, h: 6, w: 16, label: '手紙の二枚目', when: inCh('n3c'), use: async function () { if (!G.hasPaper('p_aunt2')) { await m('（机の上で乾かしておいた、叔母さんの手紙。二枚目が、はがせそうだ）'); await G.readPaper('p_aunt2'); await S.dots(1200); await m('（……右のまゆ。左の、傷。……どういうことだ）'); ready(); return; } await m('（叔母さんの手紙。……二枚目の字は、ところどころ、にじんでいた）'); } });
  spot({ id: 'e3altar', area: 'butsuma', x: 436, y: 110, h: 24, w: 18, label: '仏壇の引き出し', when: inCh('n3c'), use: async function () { if (G.hasPaper('p_s9')) { await m('（引き出しの中には、お線香と、古いろうそく）'); return; } await m('（引き出しに、茶色い新聞が敷いてある。……昭和9年）'); await G.readPaper('p_s9'); await m('（「ちゃんと、まん……」。女将さんが、いつも言う、あの言葉に似ている）'); ready(); } });
  spot({ id: 'e3post', area: 'butsuma', x: 466, y: 126, h: 40, w: 8, label: '柱', when: inCh('n3c'), use: async function () { if (G.has('e_post')) { await m('（背くらべの柱。……黄色い印の子は、鈴ちゃんより、少し低い）'); return; } await S.colour('post', {}, null, async function () { await m('（柱に、背くらべの印。「すず」「すず」「すず」……毎年ひとつずつ、上がっていく）'); await m('（その中に、黄色いクレヨンの印が、ひとつ。横に、名前が書いてあったはずだ。……そこだけ、白く消えている）'); await m('（この家の子じゃない。泊まりに来た、鈴ちゃんより少し小さい子）'); }); G.clue('e_post'); ready(); } });
  spot({ id: 'e3drawing', area: 'monooki', x: 203, y: 94, h: 16, w: 22, label: '子どもの絵', when: inCh('n3b', 'n3c'), use: async function () { await S.cu('drawing'); await m('（クレヨンの絵。子どもがふたり、並んでいる。片手の上げかたまで、ふたりとも、まったく同じだ）'); G.cuHide(); await m('（「チャンマン」をして、遊んでいるところだ。……どちらが、まねをしているんだろう）'); } });
  spot({ id: 'e3wash', area: 'senmen', x: 159, y: 190, h: 22, w: 14, stand: 12, label: '鏡', use: async function () { await m(chap() === 'n3a' ? '（鏡の中を、知らないお客が通りすぎた。……一年前の、だれかだ）' : '（鏡の中の洗面所は、真っ暗だ。……十年前。ここには、もう、何もなかったんだ）'); } });
  spot({ id: 'e3tallm', area: 'hiiragi', x: 480, y: 204, h: 42, w: 16, stand: 13, label: '姿見', use: async function () { await m('（姿見の奥は、土の色をしている。……見ていると、息が苦しくなる）'); } });
  spot({ id: 'e3calendar', area: 'chouba', x: 206, y: 262, h: 14, w: 8, label: '日めくり', use: async function () { await n('25日\n水曜日', { label: '日めくり' }); await m('（10月25日。……二十年前、山が崩れた日だ）'); } });
  spot({ id: 'e3door', area: 'chouba', x: 132, y: 288, h: 20, w: 8, label: '玄関の戸', when: inCh('n3a', 'n3b', 'n3c'), use: async function () { await m('（戸は、開かない。……外から、重いものが押しているみたいに）'); } });
  function okD() { return G.hasPaper('p1122') && G.hasPaper('p_s53b') && G.hasPaper('p_aunt2') && G.hasPaper('p_s9') && G.has('e_scar') && G.has('e_boots') && G.has('e_lips') && G.hasPaper('p_ato') && (G.has('e_post') || G.has('e_register')); }
  function ready() { if (chap() === 'n3c' && okD() && !F('rdy')) { F('rdy', true); G.toast('「推理する」が押せるようになった'); G.setMode(); } }

  E.ready = ready;
  // ------------------------------------------------------------------ people
  async function soichiScene() {
    await S.colour('talk', { who: 'soichi', bg: 'kitchen' }, { soichi: { bg: 'kitchen' } }, async function () {
      await say('soichi', '……座りな。あんたに、話がある。'); await say('soichi', '毎年、同じ魚を焼いてる気がするんだ。こげる所まで、同じだ。'); await say('hero', '……気づいてたんですか。'); await say('soichi', '新聞も、読んだ。のばしてりゃ、いやでも目に入る。……二十年前、だってな。'); await S.dots(1200); await say('soichi', '驚きゃしねえよ。ああ、やっぱりな、と思っただけだ。');
      var q = [
        { t: 'こわくは、ないんですか', f: async function () { await say('soichi', 'こわいのは、おふくろが知ったときだ。鈴が見つかるまで、あの人は、眠れねえ。'); await say('soichi', '毎晩、鈴の膳を出して、待ってる。……二十年もな。'); } },
        { t: 'どうして、終わらないんでしょう', f: async function () { await say('soichi', 'だれかが、まだ足りねえんだ。宿ってのはな、客が全部発つまで、閉められねえ。'); await say('soichi', '膳が、ひとつ余る。……ひとり、まだ、食ってねえやつがいるってことだ。'); } },
        { t: '今夜は、どうなるんですか', f: async function () { await say('soichi', '井戸が、まっ茶色だ。山も鳴ってる。……今夜なんだろうよ。'); await say('soichi', '毎年な、十二時の鐘を、聞いた覚えがねえ。その前に、終わっちまうんだ。'); SND.play('rumble'); G.shake(); await m('（足の下で、低い音がした）'); } }
      ];
      while (q.length) { var i = await G.choose(q.map(function (x) { return x.t; }), '何を聞く？'); await q.splice(i, 1)[0].f(); }
      await say('soichi', '鈴を、さがしてやってくれ。あんたになら、見つかる気がする。……おふくろには、言うなよ。'); G.clue('e_soichi'); G.person('soichi', '自分たちのことに、気づいている');
    });
    G.endExplore('n3b');
  }
  async function suzuScene() {
    A.hero.facing = W.roomX('monooki', 169) < A.hero.x ? -1 : 1; await m('（長持ちのふたに、米つぶがひとつ。……中から、くすくす、笑い声がする）'); await say('hero', '……鈴ちゃん、みいつけた。'); SND.play('chime');
    await S.colour('talk', { who: 'suzu', bg: 'dark', eyes: 'smile', mouth: 'smile' }, { suzu: { bg: 'dark', mouth: 'smile' } }, async function () {
      await say('suzu', 'あーあ、みつかっちゃった！　お兄ちゃん、じょうずだね。', { face: { eyes: 'smile' } }); await say('hero', 'ずっと、ここにいたの？'); await say('suzu', 'うん。ずーっと。だって、やくそくしたもん。あの子がみつかるまで、あたしも出ないって。', { face: { eyes: 'open' } });
      await say('hero', '鏡の中にいるのは、きみじゃないの？'); await say('suzu', 'ちがうよ。あたしじゃないよ。', { face: { mouth: 'flat' } }); await say('suzu', 'あの子の番が、まだ、おわってないの。');
      var q = [
        { t: 'あの子って、だれ？', f: async function () { await say('suzu', '泊まりにきた子。いっしょに、チャンマンして、あそんだの。'); await say('suzu', 'さびしくないように、あたしの鈴、ひとつ、かしてあげたの。……ちりん、って、鳴るでしょ？'); await say('suzu', '……名前、わすれちゃった。みんな、わすれちゃったの。だから、だれも、よんであげられない。', { face: { brow: 'sad' } }); } },
        { t: 'どんな子だった？', f: async function () { await say('suzu', 'あたしより、ちっちゃいよ。せくらべしたもん。お仏壇のとこの、柱！'); await say('suzu', 'それでね、じゃんけん、よわいの。右手で、いっつもグーをだすの。'); await m('（右手。……右ききの、子）'); } },
        { t: 'チャンマンって、何？', f: async function () { await say('suzu', 'まねっこのあそび。おばあちゃんの、おばあちゃんのころからあるんだって。'); await say('suzu', '「さきに　うごけば　おまえが　かえれ」。さきに動いた子が、おうちに帰るの。'); await m('（……「負け」とは、言わなかった。「帰る」と言った）'); heard('h_kaere', '鈴ちゃん', 'さきに動いた子が、おうちに帰るの', '物置で'); } }
      ];
      while (q.length) { var i = await G.choose(q.map(function (x) { return x.t; }), '鈴ちゃんに聞く'); await q.splice(i, 1)[0].f(); }
      await E.mimic(); await E.song(); await say('suzu', 'お兄ちゃん。あの子を、みつけてあげて。……そしたら、あたしも、出る。', { face: { brow: 'none', mouth: 'smile' } });
    });
    G.person('suzu', '物置で見つけた。「あの子」が見つかるまで、出ないと約束している'); G.clue('e_suzu'); SND.play('rumble'); await m('（山が、また鳴った。……忘れられた子を、さがそう。名前も、姿も、どこかに残っているはずだ）'); G.endExplore('n3c');
  }

  // ------------------------------------------------------------------ who was the sixth?
  async function sixth() {
    await G.phase(async function () {
      await G.pairBoard({ title: '合わない、ふたつの新聞', q: '新聞をふたつえらんで、【合わない行】を、それぞれタップする。', papers: G.st.papers.filter(function (p) { return ['p_s53a', 'p_s53b', 'p1122', 'p1027', 'p_s9'].indexOf(p) >= 0; }), hint: 'いなくなった人の数と、見つかった骨の数。子どもは、何人だった？',
        check: function (s) { var t = s.two.slice().sort().join(' '); if (t !== 'p1122 p_s53a') return t === 'p_s53a p_s53b' ? '（ふたつとも、同じ子のことだ。食いちがってはいない）' : '（このふたつは、食いちがっていない）'; var a = s.line.p_s53a, b = s.line.p1122; if (a === 0 || b === 2) return { line: '（新聞は、このふたつで合っている。……合わないのは、その行だろうか）' }; return true; } });
      await m('（いなくなったのは、五人。子どもは、鈴ちゃんひとり。……なのに、骨は六人。子どもは、ふたり）'); SND.play('heart');
      await G.ask({ kind: 'choice', q: '七つくらいの、もうひとりの子どもは？', options: ['鈴ちゃんの友だちの、村の子', '助かったはずの、ミナの弟', '古川先生がつれてきた子'], answer: 1, hint: '泊まりに来た子。黄色い長ぐつ。右のまゆの傷。', wrongFor: { 0: '（村の子なら、いなくなったことが新聞にのるはずだ）', 2: '（新聞にあった大学の先生は、ひとりで泊まっていた）' } });
    });
    await E.notMe(); await m('（ミナの弟、ユウ。……宿を、出ていなかった）'); await m('（傷は、右のまゆ。右きき。長ぐつを残したまま。……それが、本物の、ユウだ）'); await S.dots(1400); SND.play('heart'); await m('（じゃあ。……はだしで、手鏡をにぎって、杉の木の下に立っていた子は。左ききで、左のまゆに傷のある、僕は）'); await m('（……僕は、だれだ）');
    W.place('okami', A.hero.area, 0); var ar = W.AREAS[A.hero.area], free = function (x) { return x > ar.x0 + 4 && x < ar.x1 - 4 && !['soichi', 'mina'].some(function (k) { return A[k].visible && A[k].area === A.hero.area && Math.abs(A[k].x - x) < 15; }); }, lf = free(A.hero.x + 20) || !free(A.hero.x - 20); A.okami.fresh = false; A.okami.x = A.hero.x + (lf ? 20 : -20); A.okami.facing = lf ? -1 : 1; W.fade = 1; SND.play('door'); await G.wait(500); await m('（すっと、戸の開く音がした）'); A.hero.facing = -A.okami.facing;
    await say('okami', 'ユウさま。鏡の間の鍵を、お持ちくださいまし。……どうしてでしょう。お渡ししなければ、と思いまして。', { label: '女将さん' }); SND.play('pick'); G.endExplore('n3r');
  }

  // ------------------------------------------------------------------ the room of mirrors
  async function mirrorRoom() {
    W.place('hero', 'kagami', 262, 1); W.snapCam(); G.setTime('夜 十一時ごろ'); await m('（戸をくぐると、右と左が、もとにもどっていた。……鏡の間。まん中の、いちばん大きな鏡に、二十年前の夜が、映っている）');
    await S.colour('glassboy', { turn: 1 }, null, async function () {
      await m('（黄色いかっぱの子が、立っていた。ゆうべは、七つのころの僕だと思った。……もう一度、よく見よう）'); await m('（左手を、上げてみる）'); FP.p.hand = 1; SND.play('mirror'); await m('（……鏡の子も、手を上げた）');
      await G.look({ shot: 'glassboy', p: { turn: 1, hand: 1 }, need: ['scar', 'hand', 'feet'], leave: 'もう、わかった', enough: '……わかった', notyet: '（まだ、よく見ていないところがある）', q: '鏡の子を、よく見る。気になるところを【タップ】。', spots: [
        { id: 'scar', x: 84, y: 48, w: 24, h: 22, use: async function () { await m('（まゆの傷。僕の、左のまゆと同じ側に見える。……鏡だと、思えば）'); await m('（でも、鏡じゃなくて、向かいあって立っている「人」だと思えば。……あれは、【右】のまゆだ）'); } },
        { id: 'hand', x: 72, y: 38, w: 13, h: 36, use: async function () { await m('（僕は左手を上げた。この子が上げたのは、向かいあった人なら、【右手】だ）'); FP.p.hand = 0; await G.wait(500); await m('（……それに、いま、僕より先に、手を下ろした）'); } },
        { id: 'feet', x: 82, y: 86, w: 30, h: 22, use: async function () { await m('（足もとは、くつ下だけ。……長ぐつは、下駄箱にある。この子は、自分でぬいで、上がったんだ）'); } }
      ] });
      SND.play('heart'); await m('（これは、鏡に映った僕じゃない。……鏡の中に【いる】、だれかだ）'); await m('（鏡の中では、先に言ってもらった言葉しか、話せない。……先生は言っていた。「本当のことを、先に、言ってあげなさい」）'); await m('（なら、僕が言おう。本当のことなら、この子は、くり返してくれるはずだ）');
      var T = { 'きみが ここに 残った': 'stay', '僕が 鏡から 出た': 'out', 'きみが 車を 止めた': 'car' }, got = {}, miss = 0, c0 = ['きみが', '僕が', '鈴ちゃんが'], c1 = ['ここに', '鏡から', '車を'], c2 = ['残った', '出た', '止めた', 'こわした'];
      FP.show('talk', { who: 'boy', bg: 'mirror' }); FP.faces = { boy: { bg: 'mirror' } };
      while (Object.keys(got).length < 3) {
        var v = await G.compose({ q: '言葉を組みあわせて、鏡の子に言う。（あと' + (3 - Object.keys(got).length) + 'つ）' + (miss >= 3 ? '\nひらめき：だれが残って、だれが出たのか。車を止めたのは、だれか。' : ''), cols: [{ list: c0 }, { list: c1 }, { list: c2 }] }), t = c0[v[0]] + ' ' + c1[v[1]] + ' ' + c2[v[2]], k = T[t];
        await say('hero', c0[v[0]] + '、' + c1[v[1]] + '、' + c2[v[2]] + '。'); await S.dots(1100);
        if (!k) { miss++; FP.p.eyes = 'down'; await m(miss % 2 ? '（鏡の子は、だまって、首を横にふった）' : '（くり返してくれない。……ちがうんだ）'); FP.p.eyes = 'open'; continue; }
        if (got[k]) { await say('boy', '……うん。'); continue; } got[k] = 1; SND.play('mirror');
        if (k === 'stay') { await say('boy', 'ここに、残った。'); await m('（この子は、ずっと、ここにいた。二十年、だれにも知られずに）'); }
        if (k === 'car') { await say('boy', '車を、止めた。'); await m('（僕に、気づいてほしかったんだ。毎年、花だけ置いて、帰ってしまう僕に。……花は、いつも、五本しかなかった）'); }
        if (k === 'out') { FP.p.eyes = 'wide'; await say('boy', '鏡から、出た。'); SND.play('heart'); G.shake(); await m('（……ああ）'); await m('（言ってしまった。自分の口で）'); }
      }
      FP.faces = null; await FP.cut('glassboy', { turn: 1 }, 400); SND.play('rumble'); await m('（思い出した。二十年前の、この部屋。山が鳴って、戸がゆがんで、開かなくなった）'); await m('（外へ出られるのは、あの小さな窓を通る、手鏡ひとつだけだった）'); await m('（この子は、手鏡を窓から投げて……大きな鏡の前に立った。そして、鏡に映った自分に、こう言った）'); FP.p.talk = 1; await say(null, 'さきに、いって。', { label: '二十年前の声' }); FP.p.talk = 0; heard('h_saki', '二十年前のユウ', 'さきに、いって', '鏡の間');
      await m('（それから、じっと、動かなかった。……さきに動いたのは、鏡に映っていた、ほう）'); FP.p.talk = 1; await say(null, 'ちゃんと、まんま――', { label: '二十年前の声' }); FP.p.talk = 0; SND.play('fall'); heard('h_manma3', '二十年前のユウ', 'ちゃんと、まんま――', '鏡の間'); await FP.to('dark', 1, 500); await m('（山の音で、続きは、聞こえなかった）'); await m('（杉の木の下で見つかった子は、ユウじゃない）'); FP.o.dark = 0; FP.show('black'); SND.play('heart'); await m('（【鏡に映っていた、僕】だ）');
      await say('hero', '……まってくれ。僕は……僕は……！'); await m('（気がつくと、走りだしていた）');
    });
  }
  async function flight() {
    G.busy++; G.setMode(); FP.o = { hue: 1, lids: 0, mosaic: 0, white: 0, dark: 0 }; FP.t = 0; FP.show('run', { d: 0 }); var spd = 1, bt = 0; FP.tick = function (dt) { if (FP.p.stop) return; FP.p.d += dt * 2.6 * spd; if (!FP.calm) { FP.p.sway = Math.sin(FP.t * 5.2) * 0.35; FP.p.bob = Math.abs(Math.sin(FP.t * 5.2)) * 2 - 1; } bt += dt; if (bt > 0.3) { bt = 0; SND.play('step'); } };
    var T = ['（二十年、僕は、あの子の名前で生きてきた）', '（誕生日も、叔母さんのごはんも。全部、あの子がもらうはずだったものだ）', '（あの子が、残った。僕が、出た。……僕が、取ったんだ）', '（どこへ走っても、同じ廊下だ。……逃げきれるはずがない。追ってくるのは、僕の名前なんだから）'], V = ['まって。', '……まって。', 'まって、くれ。', '……まって。'];
    for (var i = 0; ; i++) {
      await S.dots(1500); await m(T[Math.min(i, 3)]); SND.play('echo'); await say(null, V[Math.min(i, 3)], { label: 'うしろの声' }); var o = i >= 2 ? ['右へ曲がる ▶', '【立ち止まって、振り向く】'.replace(/【|】/g, '')] : ['まっすぐ、走る ▲', '右へ曲がる ▶', '立ち止まって、振り向く'];
      var c = await G.choose(o, i >= 1 ? '（さっきと同じ、廊下。同じ、明かり）' : '（長い廊下。うしろから、小さな足音がついてくる）'); if (c === o.length - 1) break; SND.play('door'); await FP.to('dark', 1, 200); FP.p.d = 0; await FP.to('dark', 0, 250);
    }
    FP.p.stop = 1; FP.p.sway = 0; FP.p.bob = 0; await m('（……足を、止めた）'); await m('（こわかったのは、あの子じゃない。本当のことを、知るのがこわかったんだ）'); await FP.to('dark', 1, 250); FP.show('run', { d: 0.4, stop: 1, chaser: 0.3, kid: 1, face: 1, stand: 1 }); await FP.to('dark', 0, 400); SND.play('chime'); await m('（廊下の先に、黄色いかっぱの子が、立っていた。息をきらして）'); await FP.move('chaser', 0.72, 2200); await say(null, 'まって。……まって、くれ。', { label: '鏡の子' }); await m('（僕の言葉を、くり返しているだけだ。でも、この子は、ずっと、これが言いたかったんだ）');
    FP.tick = null; await FP.close(); G.busy--; G.setMode();
  }
  async function giveBack() {
    W.place('hero', 'kagami', 284, 1); W.snapCam(); await m('（鏡の間へ、もどってきた。自分の足で）'); await m('（はじめの夜、僕が鏡へ帰した、ミナの姿をしたもの。……あれも、ただ、外へ出たかっただけなんだ。僕と、同じように）');
    await S.colour('glassboy', { turn: 1 }, null, async function () {
      SND.tension(true); await G.phase(async function () { await G.ask({ kind: 'choice', q: '鏡の子に、何を言う？', options: ['「ゆるしてください」', '「きみが、ユウだ」', '「僕が、ユウだ」', '「もう、消えてくれ」'], answer: 1, hint: 'だれにも呼んでもらえなくなったもの。「かえして」と書いたもの。', wrongFor: { 0: '（「ゆるしてください」。……鏡の子は、かなしそうにくり返した。あやまってほしいんじゃ、ないんだ）', 2: '（鏡の子は、だまって、下を向いた。……それは、僕が、二十年言ってきた言葉だ）', 3: '（そんなこと、言えるはずがない。……口が、動かなかった）' } }); });
      SND.tension(false); await say('hero', 'きみが、ユウだ。……名前を、返しに来たよ。'); await S.dots(1600); FP.p.eyes = 'shut'; await m('（鏡の子は、くり返さなかった）'); await m('（あの夜、この子は、じっと動かずに、僕を先に行かせてくれた。……こんどは、僕の番だ）'); await G.ask({ kind: 'choice', q: 'どうする？', options: ['手を引いて、つれだす', '動かずに、待つ', '先に、部屋を出る'], answer: 1, hint: 'さきに　うごけば　おまえが　かえれ。……先に動いた子が、帰れる。', who: 'm', wrongFor: { 0: '（のばした手は、つめたいガラスに、当たった）', 2: '（だめだ。また、僕が先に動いてしまう）' } });
      for (var t = 0; ; t++) {
        G.show('動かずに、待つ。画面にも、さわらないで。'); FP.show('glassboy', { turn: 1, eyes: 'open' }); var hb = -1, ok = await G.still(t ? 6000 : 8500, function (k) { var b = Math.floor(k * 7); if (b !== hb) { hb = b; SND.play(b % 2 ? 'floor' : 'tick'); } FP.p.step = k > 0.45 && k < 0.95 && !FP.calm ? Math.sin(k * 40) * 0.6 : 0; FP.p.k = k < 0.45 ? 0 : Math.min(1, (k - 0.45) / 0.5); });
        if (ok) break; await m('（……先に、動いてしまった。鏡の子が、足を引っこめる。だいじょうぶ。もう一度、待とう）');
      }
      FP.p.k = 1; FP.p.step = 0; SND.play('chime'); await m('（かたほうの足が、そっと、前へ出た。……僕より、先に）'); await m('（こわいうただと、思っていた。「さきに　うごけば　おまえが　かえれ」。……あれは、負けた子を追い出すうたじゃない）'); await m('（先に動いた子は、【おうちに、帰っていい】。……そういう、うただったんだ）'); FP.p.mouth = 'smile'; await S.dots(1200); await say(null, '……おなか、すいた。', { label: 'ユウ' }); await m('（はじめて聞く、この子の、自分の言葉だった）'); await G.wait(400); await E.boyTalk();
    });
    S.lag('なし', 0); W.state.lag = 0;
  }

  // ------------------------------------------------------------------ the last supper
  async function supper() {
    var ALL = ['soichi', 'okami', 'furukawa', 'mina', 'boy', 'suzu']; function table(p) { var q = { at: ALL }; for (var k in p) q[k] = p[k]; FP.show('dinner', q); FP.living = false; }
    var fc = { mina: { bg: 'room' }, soichi: { bg: 'room', brow: 'none' }, furukawa: { bg: 'room' }, suzu: { bg: 'room', mouth: 'smile' }, boy: { bg: 'room' } };
    await S.colour('dinner', { at: ['soichi', 'okami', 'mina'] }, fc, async function () {
      await m('（広間には、膳が七つ、並んでいた。女将さんが、顔を上げる）'); await say('okami', '……まあ。', { stay: 1 }); await say('hero', '女将さん。もうひとつの膳の子を、つれてきました。'); await m('（黄色いかっぱの子が、僕のうしろから、そっと顔を出した）'); FP.show('dinner', { at: ['soichi', 'okami', 'mina', 'boy'] }); await S.dots(1100); await say('mina', '……ユウ？', { face: { eyes: 'wide', mouth: 'open' } }); await say('mina', 'ユウ。ユウだ。ほら、右のまゆ。わたしのうしろで、ころんだときの……！', { face: { tears: 1, mouth: 'smile' } }); await say('boy', 'ねえちゃん、おそい。', { label: 'ユウ', face: { mouth: 'flat' } });
      SND.play('chime'); await say('suzu', 'もう、いーい？', { face: { eyes: 'smile' } }); await say('okami', '……鈴。', { stay: 1 }); await say('okami', 'みいつけた。……やっと、みつけた。', { stay: 1 }); FP.show('dinner', { at: ['soichi', 'okami', 'mina', 'boy', 'suzu'], hug: 1 }); await m('（女将さんは、鈴ちゃんを抱きしめて、長いこと、はなさなかった）');
      table({}); await say('hero', '古川先生！'); await say('furukawa', 'やあ。……約束どおり、迎えに来てくれましたな。おかげで、また、自分の言葉で話せます。'); await say('furukawa', '二十年前、わたしは気づいていながら、この子を助けられなかった。こんどは、ひとりにしたくなかったのです。'); G.person('furukawa', '鏡の中で、ずっとユウのそばにいてくれた');
      table({ eat: { boy: 1 } }); await say('okami', 'さ、ユウちゃん。お待たせしましたね。ずっと、ご用意してありましたのよ。', { stay: 1 }); await m('（小さな茶わんの膳に、はじめて、座る子がいた）'); await say('hero', 'いただきます。'); await S.dots(900); await say('boy', '……いただきます！', { label: 'ユウ', face: { mouth: 'open', eyes: 'smile' } }); await say('boy', '……おいしい。', { label: 'ユウ', face: { mouth: 'smile', eyes: 'smile' } }); table({ eat: { boy: 1 } }); await m('（みそ汁を、ひと口飲んだ。……熱い。ちゃんと、熱かった）');
      table({ eat: { boy: 1 }, laugh: { suzu: 1, soichi: 1, furukawa: 1, mina: 1, okami: 1, boy: 1 } }); SND.play('pick'); await m('（みんなが、笑った。ひとりも、遅れずに）'); await G.wait(500);
      await E.farewell(table); SND.play('rumble'); G.shake(); table({ dim: 0.35 }); await G.wait(900); await m('（明かりが、ゆれた。山が、鳴っている）'); await say('soichi', '……来たな。あんたは、行け。まだ、生きてるんだからよ。');
      await say('hero', 'でも、僕は……。人間ですら、ない。鏡に映ってただけの……。'); await S.dots(1200); await say('mina', 'ばか。', { face: { mouth: 'flat', brow: 'stern' } }); await say('mina', '二十年、毎年、花を持ってきてくれたの、だれ？　切符をさがして、わたしに弟を思い出させてくれたの、だれ？', { face: { brow: 'sad', tears: 1 } }); await say('boy', 'きみも、ユウだよ。ぼくが「いって」って言って、いってくれた、ユウ。', { label: 'ユウ', face: { mouth: 'smile', eyes: 'open' } }); table({ dim: 0.35 }); FP.o.mosaic = 3; await m('（……何も、言えなかった。涙で、膳が、にじんで見えた）'); FP.o.mosaic = 0; await say('boy', 'はんぶんこ、しよ。名前。', { label: 'ユウ', face: { eyes: 'smile', mouth: 'smile' } });
    });
  }
  // a fork: the last thing asked of him before he goes
  async function beforeRun() {
    var ALL = ['soichi', 'okami', 'furukawa', 'mina', 'boy', 'suzu']; function table(p) { var q = { at: ALL }; for (var k in p) q[k] = p[k]; FP.show('dinner', q); FP.living = false; }
    var U = function (f) { return { label: 'ユウ', face: f }; };
    await S.colour('dinner', { at: ALL, dim: 0.35 }, { mina: { bg: 'room' }, soichi: { bg: 'room', brow: 'none' }, furukawa: { bg: 'room' }, suzu: { bg: 'room', mouth: 'smile' }, boy: { bg: 'room' } }, async function () {
      await m('（はんぶんこの、名前。……それをもらったら、僕は、行かなければならない）'); SND.play('rumble'); G.shake(); var c = await G.fork('cm3', 'また、山が鳴った。', ['「行かない。……ここに、いる」', '「行くよ。……でも、忘れないように、何かひとつ」']); F('cm3', c + 1);
      if (c === 0) {
        await say('hero', '行かない。……ここに、いる。ここが、僕の家だ。'); await say('soichi', 'ばか言え。', { face: { brow: 'stern' } }); table({ dim: 0.4 }); await S.dots(1400); await m('（だれも、動かない。山だけが、鳴っている）'); await say('boy', '……じゃあさ。チャンマン、しよ。', U({ eyes: 'open', mouth: 'smile' })); await say('boy', 'いっかいだけ。きみが、まえの子。ぼくが、まねっこ。', U({ eyes: 'smile', mouth: 'smile' }));
        await m('（膳のあいだの、せまい所で、向かいあって立つ。……左手を上げようとして、やめた。わかっている。先に動いた子は、帰らなければならない）'); await S.dots(1500); await m('（ユウは、じっと立っている。……あの夜と、同じだ）'); await say('boy', 'うごかないよ。ぼく、じょうずだもん。二十年、まってたんだから。', U({ eyes: 'open', mouth: 'flat' })); await m('（すまして言うものだから、笑ってしまった。……笑ったら、肩が、動いた）'); SND.play('chime'); await say('suzu', 'あ！　お兄ちゃん、うごいた！', { face: { eyes: 'smile', mouth: 'open' } });
        await say('boy', 'さきに　うごいた　おまえが　かえれ。', U({ eyes: 'smile', mouth: 'smile' })); SND.play('pick'); await m('（ぱちん。……小さな手が、僕の手に、合わさった）'); await m('（負けたんじゃ、ない。帰っていいと、言ってもらったんだ）');
      } else {
        await say('hero', '行くよ。……でも、忘れないように、何かひとつ、持っていって、いいかな。'); await say('boy', 'んー……。', U({ eyes: 'down', mouth: 'flat' })); await m('（ユウは、ポケットをさぐって、黄色いボタンをひとつ、つまみ出した）'); await say('boy', 'これ、あげる。', U({ eyes: 'open', mouth: 'smile' })); await say('hero', 'いいの？　やっと、もどってきたのに。'); await say('boy', 'いいの。ぼくは、もう、みつけてもらったもん。', U({ eyes: 'smile', mouth: 'smile' })); SND.play('pick'); await m('（てのひらの上で、ボタンは、あたたかかった。井戸の底にあった物なのに）');
        await say('suzu', 'じゃあ、あたしの鈴も、あげる！', { face: { eyes: 'smile', mouth: 'open' } }); await say('boy', 'それは、ぼくが、かりたやつ！', U({ eyes: 'open', mouth: 'open' })); table({ dim: 0.35, laugh: { suzu: 1, soichi: 1, furukawa: 1, mina: 1, okami: 1, boy: 1 } }); await m('（山が、鳴っているのに。……みんなが、笑った）');
      }
      SND.play('fall'); G.shake(); table({ dim: 0.7 }); await G.wait(600); await say('soichi', '走れ！');
    });
  }
  async function escape() {
    G.place = '1F 廊下'; G.setMode(); FP.o = { hue: 1, lids: 0, mosaic: 0, white: 0, dark: 0 }; FP.show('run', { d: 0, crack: 0.2, fall: 1 }); await m('（みんなの声が聞こえる。……よく聞いて、走れ）');
    await G.chase({ echo: false, caught: '（ミナの手が、引きもどしてくれた。「こっちじゃない！」）', slow: '（天井が、落ちてくる。……立ち止まっている場合じゃない）', nodes: [
      { text: '宗一さん「柱は、俺が持ってる。……下を、くぐれ！」', p: { crack: 0.4, fall: 1, beam: 1 }, options: [{ text: '柱の下を、くぐる ▲', ok: 1, after: '「……うまかったか、山女魚」「はい」「なら、いい」' }, { text: '引き返す ▼', bad: '（うしろの廊下は、もう、土の中だった）' }] },
      { text: '（まっ暗だ。左の奥に、小さな明かり。右は、何も見えない）\n古川先生「こちらです。足もとに、気をつけて」', p: { dim: 0.45, crack: 0.6, fall: 1, lamp: -1 }, options: [{ text: '◀ 明かりのほうへ', ok: 1, after: '「言い伝えの続きは、きみが書いてください」' }, { text: '暗いほうへ ▶', bad: '（つめたい泥に、足がしずんだ）' }] },
      { text: '（ほこりで、何も見えない。……ちりん。右から、鈴の音）', sfx: 'chime', p: { crack: 0.8, fall: 1, dim: 0.5, fork: 1, bell: 1 }, options: [{ text: '◀ 左へ', bad: '（左の戸の向こうで、天井が落ちた）' }, { text: '鈴の音のほうへ ▶', ok: 1, after: '「お兄ちゃん、またね！」' }] },
      { text: '（玄関が、見えた。戸が、開いている。……女将さんとミナが、両側から、押さえていた）', p: { crack: 1, fall: 1, genkan: 'open' }, options: [{ text: '戸口まで、走る ▲', ok: 1 }] }
    ] });
    if (S.way('cm1') === 2) await m('（戸には、かんぬきも、鍵も、かかっていない。……「全部閉めちまったら、入れねえだろう」。出ていく者のためにも、開けておいてくれたんだ）');
    FP.bg = 'dark'; FP.faces = { mina: { bg: 'dark' }, boy: { bg: 'dark' } }; FP.face('mina', { bg: 'dark', tears: 1, mouth: 'smile' }); SND.play('rumble'); await say('mina', '大きくなったね、ユウ。', { face: { tears: 1, mouth: 'smile' } }); await say('hero', '姉さんも、いっしょに……！'); await say('mina', 'ふりむかないで。……花、六本にしてね。', { face: { eyes: 'smile', tears: 1, mouth: 'smile' } }); await say('boy', 'さきに、いって。', { label: 'ユウ', face: { mouth: 'smile', eyes: 'open' } }); heard('h_ike', 'ユウ', 'さきに、いって', '玄関で');
    FP.faces = null; FP.show('okami', { smile: 1 }); SND.play('fall'); G.shake(); await say('okami', 'ちゃんと、まんま――', { stay: 1 }); SND.play('rumble'); await say('okami', '――いきなさい。', { stay: 1 }); heard('h_iki', '女将さん', '……いきなさい', '玄関で'); await m('（あいだの言葉は、山の音で、聞こえなかった）'); await m('（背中を押す手は、いくつもあった。どれも、あたたかかった）'); SND.play('crash'); FP.o.white = 0; await FP.to('white', 1, 500); SND.level('none'); FP.show('black'); FP.o.white = 0; FP.o.dark = 0; await G.wait(2200);
  }

  // ------------------------------------------------------------------ the morning, and after
  async function morning() {
    FP.faces = null; FP.o = { hue: 1, lids: 1, mosaic: 0, white: 0, dark: 0 }; FP.show('dawn', {}); SND.level('wind'); G.place = 'きりおい峠'; G.setTime('26日の朝'); await m('（……音が、しない）'); SND.play('bird'); await FP.to('lids', 0, 1800); await m('（雨が、あがっていた。朝の空。草のにおい）'); await m('（振り向くと、宿は、なかった）'); await m('（草の生えた斜面と、大きな杉の木と、つぶれた僕の車。……それだけだった）'); await S.dots(1600);
    await m('（どれくらい、立っていたんだろう。……遠くから、サイレンが近づいてきた）'); FP.p.patrol = 0.01; await FP.move('patrol', 1, 2600); await m('（パトカーが、とまった）');
    FP.show('talk', { who: 'police', bg: 'dawn' }); FP.faces = { police: { bg: 'dawn' } }; await say('police', '大丈夫ですか！　……相沢ユウさん、ですね？'); await S.dots(900); await say('hero', '……はい。相沢、ユウです。'); await m('（はんぶんこの、名前だ）'); await say('police', '三日も、どこにいたんですか。さがしましたよ。'); await say('hero', 'この、宿に。'); await say('police', '宿？　……ここには、二十年前から、何もありませんよ。', { face: { brow: 'sad' } }); await m('（肩に、毛布がかけられた。……にぎりしめた手の中に、あの手鏡があった）');
    await say('hero', 'お願いがあります。……ここを、掘ってください。六人、いるんです。'); FP.faces = null; await FP.to('dark', 1, 900);
  }
  async function month() {
    FP.o = { hue: 1, lids: 0, mosaic: 0, white: 0, dark: 1 }; FP.show('dig', { n: 0, mirror: 1 }); G.setTime('11月21日'); G.place = 'きりおい峠'; await FP.to('dark', 0, 900); await m('（ひと月後。土の下から、宿の柱と、瓦と……大きな鏡が出てきた。鏡は、割れていなかった）'); for (var i = 1; i <= 6; i++) { FP.p.n = i; SND.play('tick'); await G.wait(650); } await m('（六人、見つかった。白い布が、六枚、並んだ）'); await m('（いちばん小さな骨は、鏡の前にあったという。……ずっと、動かずに、待っていたんだ）'); FP.p.mirror = 1; FP.p.flower = 1; await m('（ひとりずつに、花をおいた。六本目は、いちばん小さな布の上に）'); await say('hero', 'おまたせ、ユウ。'); await S.dots(1200); await FP.to('dark', 1, 700);
    await E.aunt(); FP.show('stone', { n: 5 }); G.place = '石の前'; G.setTime('数日後'); SND.level('wind'); await FP.to('dark', 0, 900); await m('（道のそばの、古い石。五人の名前の横に、もうひとつ、新しい名前が、きざまれることになった）'); await m('（……あと、ひとつだけ。先生に、たのまれた宿題がある）'); await m('（「チャンマン」とは、何だったのか）'); await word();
  }
  async function word() {
    var L = []; if (G.hasPaper('p_meiji')) L.push('明治の子「ちゃん、まん」'); if (G.hasPaper('p_s9')) L.push('昭和9年の母親「ちゃんと、まん……」'); if (G.hasPaper('p_ato')) L.push('助かった子「あたたかいごはんを前にすると、涙が出る」'); if (G.has('e_lips')) L.push('母親の、口の形「あ・ん・お」「あ・ん・あ」「あ・え・え」'); L.push('二十年前のユウ「ちゃんと、まんま――」'); L.push('女将さん「……いきなさい」'); await n(L.join('\n'), { label: '集めた、言葉のかけら' }); await m('（山が崩れるたびに、子どもがひとり、帰ってきた。その子たちは、別れぎわに聞いた言葉を、くり返した）'); await m('（意味のわからない村の人が、それを、鬼の名前にした。……鬼なんて、いなかったんだ）');
    var a = ['チャンマン、', 'ちゃんと、', 'まって、'], b = ['まねして、', 'まんまるの、', 'まんま食べて、'], c = ['かえしなさい', '行きなさい', '生きなさい'], miss = 0;
    for (;;) {
      var v = await G.compose({ q: '残された子に、最後に、伝えたかった言葉は？' + (miss >= 2 ? '\nひらめき：女将さんが、毎晩言っていたこと。その先に、つづく言葉。' : ''), sep: '', ok: 'これだ', cols: [{ list: a }, { list: b }, { list: c }] });
      if (v[0] === 1 && v[1] === 2 && v[2] === 2) break; miss++; if (v[0] === 1 && v[1] === 2 && v[2] === 1) await m('（「行きなさい」。……僕も、そう聞こえた。でも、もう二度と会えない子に、いちばん言いたいのは。「行く」より、もっと……）'); else await m('（……かけらと、合わない。もう一度、声を思い出そう）');
    }
    SND.play('chime'); await FP.to('white', 0.25, 500); await FP.to('white', 0, 900); await n('ちゃんと、まんま食べて、生きなさい。'); await S.dots(1800); await m('（ちゃんと、まんま。……ちゃん、まん）'); await m('（【チャンマン】は、鬼の名前じゃなかった）'); await m('（この谷で、残される子に、だれかが、いつも言ってきた。……いちばん最後の、「だいすき」だったんだ）'); FP.p.n = 6; SND.play('bird'); await m('（石の前に、白い菊を、六本）'); if (S.way('cm3') === 1) await m('（しばらく、じっと立ってみた。……先に動いたのは、今度も、僕だった。だから、帰れる）'); await FP.to('dark', 1, 900);
  }
  async function homeward() {
    FP.show('home', { dist: 0, rice: 1 }); G.place = '帰り道'; G.setTime('朝'); FP.tick = function (dt) { FP.p.dist += dt * 3; }; await FP.to('dark', 0, 900); await m('（叔母さんが持たせてくれた、大きな握り飯。……助手席で、まだ、あたたかい）'); if (S.way('cm1') === 1) await m('（はんぶんに割って、大きいほうを、となりの席に、もどしておいた。……こまったときも、そうでないときも、はんぶんこだ）'); if (S.way('cm3') === 2) await m('（上着の内側に、黄色いボタンがひとつ。叔母さんが、黄色い糸をさがして、ぬいつけてくれた）'); await m('（バックミラーを見る。左のまゆに、傷のある顔）'); await S.dots(900);
    var c = await G.choose(['まばたきを、してみる']); void c; FP.blink(); FP.p.blink = 1; await G.wait(170); FP.p.blink = 0; await G.wait(900); await m('（鏡の中の僕も、まばたきをした。……【同時に】）'); await m('（鏡は、もう、遅れない）'); SND.play('chime'); await G.wait(800); await m('（うしろの窓の、ずっと遠く。杉の木の下で、六人が、手をふっていた気がした）'); await say('hero', '……いただきます。'); await S.dots(1400); await FP.to('dark', 1, 1500); FP.tick = null;
    FP.show('black'); FP.o.dark = 0; G.show(''); await G.caption('ちゃんと、まんま食べて、\n生きなさい。', '', 4200); await G.caption('チャンマンの謎\n企画・制作　Team Nishitsuji', '', 3200);
  }

  E.flight = flight; E.giveBack = giveBack; E.supper = supper;
  // ------------------------------------------------------------------ gates and chapters
  E.hooks.portal = function (p) { var c = chap(); if (p.kind === 'exit' || p.kind === 'inner') return false; if (p.stair && p.f === 1) return c === 'n3b' || c === 'n3c' || c === 'n3r'; return true; };
  E.hooks.enter = function (area) { E.enterR(area); };
  E.hooks.blocked = function (area) { var ar = W.AREAS[area]; if (ar && ar.f === 2) return '三階への階段には、つなが張ってある'; if (area === 'out') return '戸が、開かない。外から、重いものが押しているみたいだ'; return 'いまは、行けない'; };
  function mina3() { return S.talk('mina', [
    { id: 'a', first: 1, f: async function () { await say('hero', 'ミナさん。……夢の話を、聞いてもいいかな。大きくなった弟の、傷のこと。'); await say('mina', 'あ、それ！　夢の中で、何か、へんだなって思ったの。弟の傷は、右なのに、って。'); await say('mina', 'うん。右のまゆ。まちがえっこないよ。わたしのうしろで、ころんだんだもん。毎日、薬をぬったの、わたしだし。'); await say('mina', '……ユウさんの傷は、左だね。へんなの。鏡みたい。'); SND.play('heart'); G.clue('e_scar'); ready(); }, when: function () { return chap() === 'n3c'; } },
    { id: 'b', q: '弟のこと', when: function () { return chap() === 'n3c'; }, f: async function () { await say('mina', '右手でね、わたしの左手を、ぎゅーってにぎるの。いたいくらい。'); await say('mina', '好きなものは、おにぎり。……ふふ。おなかすくと、すぐ泣くんだよ。'); } }
  ], async function () { await say('mina', 'ねえ。……もし、弟に会えたら、おそくなってごめんねって、言わなきゃ。'); }); }
  function okami3() { return S.talk('okami', [
    { id: 'key', first: 1, when: function () { return chap() === 'n3b'; }, f: async function () { await E.comb(); } },
    { id: 'post', q: '泊まりに来た子どものこと', when: function () { return chap() === 'n3c'; }, f: async function () { await say('okami', '小さなお客さま……。ええ、いらした気がいたします。黄色い、かっぱの。'); await say('okami', 'わたくし、その方のお膳を、いつも……。ああ。それで、手が、勝手に。'); } }
  ], async function () { await say('okami', '今夜も、ちゃんと、まんま食べてくださいましね。どなたも、おなかをすかせたままでは、いけません。'); heard('h_manma4', '女将さん', 'ちゃんと、まんま食べてくださいましね', '三日めの夜'); }); }
  function folk() { S.npc('okami', 'chouba', 196, -1, okami3(), true); S.npc('soichi', 'chubo', 466, -1, async function () { await say('soichi', chap() === 'n3b' ? '鈴は、ひとつの所に、じっとしてる子だ。……握り飯は、もう見たか。' : G.has('e_lips') ? '……たのんだぞ。もう、あんまり時間がねえ。' : '古い話なら、蔵の鏡だ。さわるなと言ったが……もう、いいだろう。なわを、ほどいてみな。鍵は、開けてある。'); }); S.npc('mina', 'kaede', 340, -1, mina3(), chap() === 'n3c'); }
  CH.n3a = { label: '宗一さんの話', setup: function () { S.clear(1); W.place('hero', 'chouba', 158, 1); G.showTrust(false); S.lag('1年', 3.15e7); folk(); A.okami.talk = async function () { await say('okami', 'お目覚めですか。玄関で、眠っていらしたので、おどろきました。……宗一が、さがしておりましたよ。'); }; A.mina.talk = async function () { if (!F('again')) { F('again', true); A.mina.fresh = false; await E.again(); return; } await say('mina', 'カレー、つくってくれないかなあ、宗一さん。'); }; A.soichi.talk = soichiScene; A.soichi.fresh = true; A.mina.fresh = !F('again'); }, run: async function () {
    if (!F('up')) { F('up', true); FP.show('black'); await G.caption('第3夜\nさきに　うごけば', '', 2600); FP.hide(); W.fade = 1; G.setTime('夕方'); await m('（目が覚めると、玄関の柱に、もたれていた。大きな鏡は、どこにもない）'); await m('（宿の人たちは、何もなかったみたいに、夕食の支度をしている。……ゆうべのことを、忘れてしまったのか）'); SND.play('rumble'); await m('（遠くで、山が鳴った。きょうは、10月25日。……二十年前の、あの日だ）'); }
    return S.walkabout('一階の台所の、宗一さんと話す', '夕方');
  } };
  CH.n3b = { label: 'かくれんぼ', setup: function () { S.clear(1); W.place('hero', 'chubo', 480, 1); G.showTrust(false); S.lag('1年', 3.15e7); folk(); }, run: async function () { return S.walkabout('かくれている、鈴ちゃんを見つける', '夜 八時ごろ'); } };
  CH.n3c = { label: '忘れられた子', setup: function () { S.clear(2); W.place('hero', 'monooki', 196, 1); G.showTrust(true); S.lag('10年', 3.15e8); folk(); ROOM.ura.locked = ROOM.kura.locked = false; ST.oldMirror = !!F('oldm'); }, run: async function () { return S.walkabout('忘れられた子の、手がかりと新聞をさがす', '夜 十時ごろ'); } };
  CH.n3d = { label: '鏡の間', walk: false, setup: function () { S.clear(2); ROOM.kagami.locked = false; ROOM.kagami.lit = true; MIR.kagami1.covered = true; MIR.kagami3.covered = true; W.place('hero', 'kagami', 262, 1); G.showTrust(true); G.objective(''); S.lag('20年', 6.3e8); }, run: async function () { await mirrorRoom(); return 'n3e'; } };
  CH.n3e = { label: '逃げる', walk: false, setup: function () { CH.n3d.setup(); }, run: async function () { G.setTime('夜 十一時すぎ'); await flight(); await giveBack(); return 'n3f'; } };
  CH.n3f = { label: '最後の夕食', walk: false, setup: function () { S.clear(1); ST.dinner = true; W.place('hero', 'hiroma', 250, 1); G.showTrust(false); G.objective(''); S.lag('なし', 0); W.state.lag = 0; }, run: async function () { G.setTime('夜 十二時まえ'); await supper(); return 'n3x'; } };
  E.forks = [{ id: 'cm3', ch: 'n3x', name: '最後の夕食、山が鳴ったとき', ways: 2 }];
  CH.n3x = { label: '山が鳴る', fork: 'cm3', walk: false, setup: function () { CH.n3f.setup(); }, run: async function () { G.setTime('夜 十二時まえ'); await beforeRun(); return 'n3g'; } };
  CH.n3g = { label: '山が崩れる', walk: false, setup: function () { CH.n3f.setup(); }, run: async function () { G.setTime('夜 十二時まえ'); await escape(); return 'n3h'; } };
  CH.n3h = { label: '朝', walk: false, setup: function () { S.clear(0); G.showTrust(false); G.setLag(null); G.objective(''); W.place('hero', 'out', 54, 1); W.fade = 1; }, run: async function () { G.setMode(); $('objective').classList.add('hidden'); await morning(); await month(); await homeward(); FP.hide(); G.place = '　'; G.setTime(''); return null; } };
  function $(id) { return document.getElementById(id); }

  E.deduceReady = function () { return chap() === 'n3c' && okD(); };
  E.deduce = sixth;
  E.goal = function () {
    var c = chap(); if (c === 'n3b' && G.has('e_rice')) return '米つぶのあとを追って、鈴ちゃんを見つける';
    if (c === 'n3r') return F('rprof') ? '三階の「鏡の間」の戸へもどる' : '左右が逆の宿で、古川先生をさがす';
    if (c === 'n3c') return S.left('忘れられた子の、手がかりをさがす', [G.has('e_lips'), G.hasPaper('p_ato'), G.has('e_scar'), G.hasPaper('p1122'), G.hasPaper('p_aunt2'), G.hasPaper('p_s53b'), G.hasPaper('p_s9'), G.has('e_boots'), G.has('e_post') || G.has('e_register')]) || '忘れられた子が、だれなのか考える（推理する）';
    return null;
  };
  E.hint = function () {
    var c = chap(); if (c === 'n3a') return '宗一さんは、台所で待っている。'; if (c === 'n3r') return F('rprof') ? '三階の「鏡の間」の戸から、もどれそうだ。' : '先生の部屋は、二階の「ひいらぎの間」。姿見を見てみよう。右と左が、逆なのを忘れずに。'; if (c === 'n3b') return G.has('e_rice') ? '米つぶは、裏階段から、三階へ続いているようだ。' : '食いしんぼうの鈴ちゃん。台所の握り飯を見てみよう。';
    if (c === 'n3c') { if (!G.has('e_scar')) return '「かえでの間」のミナに、弟の傷のことを聞いてみよう。'; if (!G.hasPaper('p1122')) return '玄関の新聞受けに、何か届いたようだ。'; if (!G.hasPaper('p_aunt2')) return '「ききょうの間」の机で、手紙を乾かしていた。'; if (!G.hasPaper('p_s53b')) return '台所の、握り飯の包み紙も見てみよう。'; if (!G.hasPaper('p_s9')) return '三階の仏間。仏壇の引き出し。'; if (!G.hasPaper('p_ato')) return '三階の仏間。額の写真のうしろに、何かはさまっている。'; if (!G.has('e_lips')) return '裏庭の、蔵の奥。なわで巻かれた、古い鏡。'; if (!G.has('e_boots')) return '玄関の下駄箱。いちばん下の段に、だれかの長ぐつがある。'; if (!okD()) return '宿帳か、三階の仏間の柱。あの子の名前のあとが、残っていないだろうか。'; return '新聞を、くらべてみよう。「推理する」。'; } return null;
  };
  E.must = { clues: [], papers: [] };
  E.start = function (st) { S.from(st, 'ep2', { clues: EPS.ep1.must.clues.concat(EPS.ep2.must.clues), papers: EPS.ep1.must.papers.concat(EPS.ep2.must.papers) }); return st; };
})();
