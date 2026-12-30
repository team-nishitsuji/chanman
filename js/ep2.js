/* チャンマンの謎 第2夜「だれも座らない席」 */
(function () {
  'use strict';
  var S = G.S, A = S.A, ST = S.ST, ROOM = S.ROOM, MIR = S.MIR, F = S.F, chap = S.chap, inCh = S.inCh, FP = G.FP;
  var m = G.m, n = G.n, say = G.say, heard = G.heard;
  var E = EPS.ep2 = { no: 2, title: 'だれも座らない席', first: 'n2a', spots: [], hooks: {}, chapters: {} }, SP = E.spots, CH = E.chapters;
  function spot(o) { SP.push(o); }
  function C(id, name, desc) { G.CLUES[id] = { name: name, desc: desc, n: 2 }; }

  C('d_forgot', '忘れられた先生', '宿の人もミナも、古川先生を【覚えていない】。宿帳の名前も、消えている。覚えているのは、僕だけだ。');
  C('d_room', '空き部屋', '「ひいらぎの間」は、だれも泊まっていない部屋になっていた。先生が消えたのは、ゆうべ、【十一時の鐘】のすぐあとだ。');
  C('d_trays', '七つの膳', '今夜、食べるのは四人。なのに、膳は【七つ】並んでいる。先生の膳も、体が覚えていて、並べてしまうらしい。');
  C('d_nolag', '宗一さんの鏡', '宗一さんが言った。「俺のは、遅れないがな」。鏡に映るのが遅いのは、【僕だけ】らしい。');
  C('d_handmirror', '小さな手鏡', '車のトランクの、木の小箱に入っていた。古くて、ふちに泥のあとがある。');
  C('d_letter', '叔母さんの手紙', '「ことしで、二十年」。僕は、石のところへ【花を供えに】来たらしい。花は、名前のぶんだけ、五本。二枚目は、ぬれて、くっついている。');
  C('d_day', '一日遅れの鏡', '洗面所の鏡に、ゆうべの古川先生が映った。鏡には、ちょうど【きのうの、同じころ】が映っている。');
  C('d_rear', 'バックミラーのうしろの席', '事故の前、うしろの席に【黄色いかっぱの子】がいた。両手で、ハンドルを左へ回すしぐさをした。');
  C('d_tall', '先生の行き先', '先生は、つれていかれたのではない。自分から眼鏡を置き、小さな手をとって、鏡へ入った。');
  C('d_ticket', 'バスの切符', 'ミナのリュックに入っていた二枚。【大人】一枚と、【小人（こども）】一枚。');
  C('d_brother', 'ミナの弟', 'ミナには、七つの弟がいた。名前は、【ユウ】。');
  C('d_boy', '鏡の中の七つの子', '鏡の中で振り向いたのは、黄色いかっぱの、七つくらいの男の子。まゆの傷が、僕と【同じ側に見えた】。');

  G.PAPERS.p_aunt1 = { kind: 'letter', name: '叔母さんの手紙', date: '一枚目', short: '叔母さんの手紙', head: 'ユウへ', body: [
    'ことしで、二十年になりますね。毎年いっしょに行っていたのに、わたしが足を悪くして、ひとりで行かせてしまって、ごめんなさい。',
    'お花は、五本にしておきました。石にきざんである、お名前のぶんです。',
    'それから。ずっと言えなかったことがあります。二枚目に書きました。',
    '（二枚目は、ぬれて、ぴったりくっついている。いまはがすと、やぶれてしまいそうだ）'], wet: [] };
  G.PAPERS.p_s53a = { date: '昭和53年10月26日', short: '昭和53年10月26日の新聞', head: '峠で山崩れ　旅館が埋まる', body: [
    '25日の夜おそく、きりおい峠で山が崩れ、旅館「かさね屋」が土砂に埋まった。',
    '行方がわからないのは、旅館のおかみ、板前をしている長男、小学生の長女、泊まっていた大学の先生と、女子大学生の【五人】。',
    '女子大学生の弟（7）だけが、けさ、旅館の前の杉の木の下で見つかった。手鏡をにぎって、立っていたという。'], note: '写真は、水でにじんで、よく見えない。' };
  G.PAPERS.p1027 = { date: '平成10年10月27日', short: '平成10年10月27日の新聞', head: '峠の男性　三日ぶりに見つかる', body: [
    '26日の朝、きりおい峠の旧道で、行方がわからなくなっていた東京都の相沢ユウさん（27）が見つかった。けがはなかった。',
    '「ずっと、宿にいた」と話しているが、近くに旅館はない。',
    '見つかったとき、相沢さんは、ひとりだったという。'] };

  // ------------------------------------------------------------------ spots
  spot({ id: 'e2register', area: 'chouba', x: 184, y: 272, h: 5, w: 10, label: '宿帳', use: async function () { await n('\n三浦ミナ\n\nユウ', { label: '宿帳' }); if (!F('reg')) { F('reg', true); await m('（一行目が、まるごと空いている。……ゆうべ、ここには「古川」と書いてあった）'); await m('（消したあともない。はじめから、だれも書かなかったみたいに、白い）'); await m('（忘れられた人の名前は、こうやって、消えるのか）'); } } });
  spot({ id: 'e2shoes', area: 'chouba', x: 155, y: 288, h: 24, w: 12, label: '下駄箱', use: async function () { await m('（白い運動靴、僕の靴。……先生の靴は、どこにもない）'); await m('（いちばん下の段に、小さな黄色い長ぐつが一足。ずっと、ここにある）'); } });
  spot({ id: 'e2calendar', area: 'chouba', x: 206, y: 262, h: 14, w: 8, label: '日めくり', use: async function () { await n('24日\n火曜日', { label: '日めくり' }); await m('（領収書には「10月23日（金）」とあった。なのに、ここでは、きょうが火曜日だ）'); } });
  spot({ id: 'e2trays', area: 'hiroma', x: 300, y: 292, h: 10, w: 60, stand: 20, label: '膳', when: function () { return ST.dinner; }, use: async function () { await m('（夕食の膳が、もう並んでいる。……七つ）'); if (!G.has('d_trays')) { await m('（女将さん、宗一さん、ミナ、僕。食べるのは、四人なのに）'); await m('（ひとつは、鈴ちゃん。ひとつは、先生。……もうひとつは、小さな茶わんの、あの膳だ）'); await m('（先生のことを忘れているのに、膳だけは並べてしまうのか。……じゃあ、ゆうべから余っている、あの小さな膳は？）'); G.clue('d_trays'); await done2a(); } } });
  spot({ id: 'e2room', area: 'hiiragi', x: 504, y: 198, h: 8, w: 20, label: '机', when: inCh('n2a'), use: async function () { if (G.has('d_room')) { await m('（ほこりが、うっすら積もっている）'); return; } await m('（机の上には、何もない。ノートも、録音機も。……ほこりが、うっすら積もっている）'); await m('（ふとんも、しいていない。何日も、だれも泊まっていない部屋だ）'); await m('（でも、僕は覚えている。ゆうべ、十一時の鐘が鳴ったすぐあと、ここで、ガラスが鳴った）'); G.clue('d_room'); await done2a(); } });
  spot({ id: 'e2tall', area: 'hiiragi', x: 480, y: 204, h: 42, w: 16, stand: 13, label: '姿見', use: async function () {
    if (chap() === 'n2c' && F('planned') && F('bath2') && !F('tall')) { await tallScene(); return; }
    await m(chap() === 'n2c' && F('washed') ? '（姿見に、机に向かう先生の背中が映っている。……まだ、「そのとき」じゃない）' : '（姿見には、だれも映っていない。僕も、映っていない）');
  } });
  spot({ id: 'e2wash', area: 'senmen', x: 159, y: 190, h: 22, w: 14, stand: 12, label: '鏡', use: async function () { if (chap() === 'n2c' && !F('washed')) { await washScene(); return; } await m('（鏡には、だれもいない洗面所が映っている。……僕がいるのに）'); } });
  spot({ id: 'e2dresser', area: 'kikyo', x: 267, y: 193, h: 14, w: 12, stand: 12, label: '鏡台', use: async function () { await m('（布をかけ直した鏡台。……今夜は、見る気になれない）'); } });
  spot({ id: 'e2bath', area: 'furo', x: 382, y: 266, h: 20, w: 20, stand: 12, label: '鏡', use: async function () { if (chap() === 'n2c' && F('rear') && !F('bath2')) { await E.bathAgain(); return; } await m('（曇った鏡。……いまは、何も書いていない）'); } });
  spot({ id: 'e2car', area: 'out', x: 28, w: 30, h: 16, label: '車', use: async function () { if (chap() === 'n2c' && F('planned') && !F('rear')) { await rearScene(); return; } await m('（つぶれた車。雨が、屋根をたたいている）'); } });
  spot({ id: 'e2cedar', area: 'out', x: 12, w: 14, h: 40, label: '杉の木', use: async function () { await m(G.hasPaper('p_s53a') ? '（大きな杉の木。……この下に、助かった子が、立っていた）' : '（大きな杉の木。僕の車がぶつかっても、びくともしていない）'); } });
  spot({ id: 'e2snack', art: 'onigiri', area: 'chubo', x: 487, y: 281, h: 6, w: 14, label: '握り飯の包み', when: inCh('n2d'), use: async function () { if (G.hasPaper('p1027')) { await m('（握り飯を、ひとつもらった。……冷たくも、あたたかくもない）'); return; } await m('（夜食の握り飯。包み紙は……また、新聞だ。三日も先の）'); await G.readPaper('p1027'); await m('（見つかった。……僕は、26日の朝に、見つかるんだ）'); await m('（「近くに旅館はない」。……じゃあ、ここは、何なんだ）'); ready(); } });
  spot({ id: 'e2half', art: 'half', area: 'kaede', x: 341, y: 212, h: 8, w: 14, label: 'ざぶとん', when: function () { return chap() === 'n2d' && F('halfput'); }, use: async function () { await m('（だれのためなのか、ミナにも、わからない。……はんぶんの握り飯）'); } });
  spot({ id: 'e2pack', area: 'kaede', x: 322, h: 12, w: 14, label: 'ミナのリュック', when: inCh('n2a', 'n2c', 'n2d'), use: async function () {
    if (chap() !== 'n2d') { await m('（ミナのリュック。人の荷物を、勝手に開けるわけにはいかない）'); return; } if (G.has('d_ticket')) { await m('（切符は、大人と小人が一枚ずつ）'); return; }
    if (!F('mayI')) { await m('（勝手に開けるわけにはいかない。ミナに、聞いてみよう）'); return; }
    await m('（ミナが「見ていいよ」と言ってくれた、横のポケット。バスの切符が、入っている）'); await n('きりおい口 → かさね屋前\n大人　1枚\n小人　1枚', { label: 'バスの切符' }); SND.play('heart'); await m('（「小人」……子どもの切符だ。ミナは、ひとりで来たんじゃない）'); G.clue('d_ticket'); A.mina.fresh = true; ready();
  } });
  function ready() { if (E.deduceReady() && !F('rdy' + chap())) { F('rdy' + chap(), true); G.toast('「推理する」が押せるようになった'); G.setMode(); } }

  // ------------------------------------------------------------------ night two begins: nobody remembers
  function all2a() { return F('askO') && F('askS') && F('askM') && G.has('d_room') && G.has('d_trays'); }
  async function done2a() {
    if (chap() !== 'n2a' || !all2a()) return; G.clue('d_forgot'); await m('（先生は、本当に、みんなの中から消えてしまった。……夕食の席で、先生が言っていたとおりに）');
    if (A.soichi.area !== A.hero.area) { SND.play('step'); await m('（廊下を、重い足音が、近づいてきた）'); }
    await S.comes('soichi'); await say('soichi', 'お客さん。……あんたの車、うしろがつぶれて、開かねえんだろ。'); await say('soichi', '荷物が、入ってるんじゃねえのか。暗くなる前に、こじ開けてやる。'); await say('hero', 'お願いします。'); F('here', A.hero.area === 'chouba'); if (!F('here')) await say('soichi', '玄関だ。ついてきな。'); G.endExplore('n2b');
  }
  // out through the front door and across to the car, so that the car is somewhere he walked to
  async function toCar() {
    W.fade = 1; await G.wait(300); await m(F('here') ? '（宗一さんは、土間のすみから長い鉄の棒を取って、肩にかついだ）' : '（玄関へ行くと、宗一さんは、長い鉄の棒を、肩にかついでいた）'); await say('okami', 'まあ、この雨の中を。……お足もとに、お気をつけて。'); await say('soichi', 'すべるぞ。ゆっくり来い。'); SND.play('slide');
    var a = W.walk('soichi', 'out', 50); await G.wait(700); await Promise.all([a, W.walk('hero', 'out', 65)]); A.soichi.facing = -1; A.hero.facing = -1; await m('（雨が、肩をたたく。……杉の木にぶつかったままの、僕の車。うしろの荷台は、ふたが曲がって、かたく閉じている）');
  }
  var talkO = S.talk('okami', [
    { id: 'a', first: 1, f: async function () { await say('hero', '女将さん。古川先生は、見つかりましたか。'); await S.dots(900); await say('okami', '……ふるかわ、さま？　どなたでしょう。'); await say('hero', 'ゆうべ、いっしょに夕食を食べた……丸い眼鏡の、先生です。'); await say('okami', 'お客さまは、ユウさまと、ミナさんの、おふたりだけでございますよ。'); SND.play('heart'); await m('（とぼけているんじゃない。本当に、知らない顔だ）'); F('askO', true); await done2a(); } },
    { id: 'b', q: '膳のこと', when: function () { return G.has('d_trays'); }, f: async function () { await say('okami', '七つ？　……あら、本当に。いやですねえ、手が、勝手に並べてしまうんです。'); await say('okami', 'どなたかが、まだ、召しあがっていない気がして。'); } }
  ], async function () { await say('okami', '今夜のお食事も、ちゃんと、まんま食べてくださいましね。'); heard('h_manma2', '女将さん', 'ちゃんと、まんま食べてくださいましね', '二日めの夕方'); }, true);
  var talkS = S.talk('soichi', [
    { id: 'a', first: 1, f: async function () { await say('hero', '宗一さん。ゆうべ、先生をさがしてくれましたよね。'); await say('soichi', '先生？　……いや。俺がさがしたのは……。'); await S.dots(1100); await say('soichi', '……何か、さがしてたな。何だったか、出てこねえ。'); F('askS', true); await done2a(); } },
    { id: 'b', q: '遅れる鏡のこと', f: async function () { await say('hero', 'ここの鏡は、映るのが遅いですよね。僕なんて、もう、映りもしない。'); await say('soichi', '鏡？　……俺のは、遅れないがな。おふくろのも、あの娘のも。'); await m('（……え？）'); await say('soichi', '遅いのは、あんただけだ。'); SND.play('heart'); await m('（ずっと、鏡が遅いのだと思っていた。……遅れているのは、僕のほう、なのか？）'); G.clue('d_nolag'); } }
  ], async function () { await say('soichi', '沢の音が、変わった。……よくねえな。'); }, true);
  var talkM = S.talk('mina', [
    { id: 'a', first: 1, f: async function () { await say('hero', 'ミナさんなら、覚えてるよね。古川先生のこと。'); await say('mina', 'ふるかわ先生？　だれだっけ。……学校の人？'); await say('hero', 'きみが鏡から出てきたとき、先生は、鏡の中に……。'); await say('mina', '鏡から……。あれ？　わたし、ゆうべ、こわい目にあった気がする。でも、何だったかな。'); await m('（ミナまで、忘れはじめている）'); F('askM', true); await done2a(); } },
    { id: 'b', q: 'ミナさんのこと', f: async function () { await say('mina', '大学の三年だよ。秋の休みに、ひとりで山の宿！　……ひとりで、だったかな。'); await say('mina', 'なんだろ。ここに来てから、ときどき、右手がさびしいの。だれかと、手をつないでたみたいに。'); } }
  ], async function () { await say('mina', '道、いつあくのかなあ。ユウさんも、早く帰りたいよね。'); }, true);

  // ------------------------------------------------------------------ the boot of the car
  async function trunkScene() {
    await toCar(); await say('soichi', '下がってな。……ふんっ。'); SND.play('bang'); G.shake(); await G.wait(500); var o = {};
    await S.colour('trunk', { open: o }, { soichi: { bg: 'rain' } }, async function () {
      await m('（つぶれたトランクが、開いた。荷物は、三つ）');
      await G.look({ shot: 'trunk', p: { open: o }, need: ['box', 'paper', 'letter'], leave: 'もう、いいだろうか', enough: '宿へもどる', q: '気になる物を【タップ】。', spots: [
        { id: 'box', x: 98, y: 56, w: 46, h: 32, use: async function () { if (o.box) { await m('（箱は、もう空だ。手鏡は、上着のポケットに入れた）'); return; } o.box = 1; SND.play('door'); await m('（木の小箱。中には、赤いふちの、小さな手鏡がひとつ）'); await m('（……にぎると、手が覚えている。ずっと昔に、これを、強くにぎっていた）'); o.box = 2; FP.show('trunk', { open: o }); G.clue('d_handmirror'); } },
        { id: 'paper', x: 146, y: 56, w: 30, h: 24, use: async function () { await m('（古い新聞の切りぬき。ぬれて、まっ黒だ。日付だけ、かすかに読める。……昭和、五十三年）'); if (!F('dry')) { F('dry', true); o.paper = 1; await say('soichi', '貸しな。かまどのそばで、乾かしといてやる。'); FP.show('trunk', { open: o }); } } },
        { id: 'letter', x: 42, y: 64, w: 38, h: 24, use: async function () { if (!G.hasPaper('p_aunt1')) { await m('（封筒。「ユウへ」と書いてある。……叔母さんの字だ）'); await G.readPaper('p_aunt1'); await m('（僕は、花を供えに来たんだ。毎年、二十年も。……「お名前のぶん」。だれの、名前？）'); G.clue('d_letter'); o.letter = 1; } else await m('（二枚目は、まだ、はがせそうにない）'); } }
      ] });
      FP.show('trunk', { open: o }); await m('（運転席の時計が、窓ごしに見えた。21:10で、止まったままだ）'); G.clue('c_carclock'); await say('soichi', '荷物は、これだけか。……中へ入んな。風邪ひくぞ。');
    });
    F('trunk', true); var b = W.walk('soichi', 'chouba', 176); await G.wait(500); await Promise.all([b, W.walk('hero', 'chouba', 150)]); // back inside, behind him
  }
  async function washScene() {
    F('washed', true); await m('（蛇口をひねって、手を洗う。……鏡には、やっぱり僕は映らない）'); await m('（……かわりに）'); SND.play('mirror');
    await S.colour('talk', { who: 'furukawa', bg: 'mirror', brush: 1 }, null, async function () { FP.living = false; await m('（鏡の中で、古川先生が、歯をみがいていた）'); await say('hero', '先生！'); await S.dots(1100); FP.p.brush = 0; await m('（聞こえていない。……先生は、口をゆすいで、にっこりした）'); FP.p.gone = 1; await m('（そして、出ていった。鏡の中は、からっぽになった）'); });
    await m('（振り返っても、だれもいない。……あれは、ゆうべの先生だ。僕がこの宿に着く前、ここで歯をみがいていたんだ）'); await m('（鏡の遅れが、とうとう、一日になった。いま鏡に映るのは、【ちょうど、きのうの、同じころ】）'); G.clue('d_day'); S.lag('1日', 86400);
    await m('（それなら……見たいときと、同じころに、その場にあった鏡の前に立てばいい）'); G.objective('見たいことを、どの鏡で、いつごろ見るか考える（推理する）'); ready();
  }
  async function planPuzzle() {
    var MR = ['洗面所の鏡', 'ききょうの間の鏡台', 'ひいらぎの間の姿見', '浴場の鏡', '車のバックミラー'], TM = ['夕方 六時ごろ', '夜 九時ごろ', '夜 十時半ごろ', '夜 十一時ごろ', '真夜中'], r = null;
    await G.phase(async function () { r = await G.planBoard({ title: '一日遅れの鏡', leave: true, q: 'きのうのことを、もう一度見る。どの鏡の前に、いつごろ立てばいい？', hint: '鏡は、自分の前で起きたことしか映さない。車の時計と、ゆうべの柱時計の鐘を思い出そう。',
      rows: [{ id: 'p', label: '先生が、消えたとき' }, { id: 'c', label: '車が、木にぶつかる前' }, { id: 'b', label: '「かえして」と、書いたとき' }], dials: [{ name: 'どの鏡', list: MR }, { name: 'いつごろ', list: TM }],
      check: function (s) { var v = s.v; if (v.p0 !== 2) return '（先生が消えたのは、ひいらぎの間だ。その部屋にあった鏡じゃないと、映らない）'; if (v.p1 !== 3) return '（ゆうべ、先生の部屋でガラスが鳴る前に、柱時計が鐘を打った。何時の鐘だった？）'; if (v.c0 !== 4) return '（車の中で起きたことを、宿の鏡は知らない）'; if (v.c1 !== 1) return '（車の時計は、21:10で止まっていた）'; if (v.b0 !== 3) return '（「かえして」は、おふろのあと、曇った鏡に書かれた）'; if (v.b1 !== 2) return '（おふろに入ったのは、先生が消える、少し前だった。九時には、まだ車の中。十一時には、もう部屋にいた）'; return true; } }); });
    if (!r) return; F('planned', true); await m('（はじめは、九時ごろの、車。次が、十時半ごろの、浴場の鏡。最後が、十一時ごろの、姿見）'); await supper(); G.objective('前庭の車へ行き、バックミラーを見る');
  }
  async function supper() {
    var back = { area: A.hero.area, x: A.hero.x }; W.fade = 1; W.place('hero', 'hiroma', 250, 1); W.place('okami', 'hiroma', 268, -1); W.place('mina', 'hiroma', 300, -1); W.place('soichi', 'hiroma', 322, -1); ST.dinner = true; W.snapCam(); G.setTime('夜 八時ごろ'); await G.wait(500);
    function table(p) { var q = { at: ['soichi', 'okami', 'mina'], gone: 1 }; for (var k in p) q[k] = p[k]; FP.show('dinner', q); FP.living = false; }
    await S.colour('dinner', { at: ['soichi', 'okami', 'mina'], gone: 1 }, { mina: { bg: 'room' }, soichi: { bg: 'room' } }, async function () {
      await m('（二日めの夕食。先生の座っていた所が、ぽっかり空いている。……膳だけが、きちんと置いてある）'); await say('mina', 'ユウさん、お魚、貸して。骨、取ってあげる。'); await S.dots(700); await m('（ミナは、なれた手つきで、骨をよりわけて、小さくほぐしてくれた。……小さい子に、するみたいに）'); await say('mina', '……あれ？　わたし、なんで、こんなことしてるんだろ。', { face: { brow: 'sad', mouth: 'flat' } });
      var c = await G.choose(['ありがとう、と言う', 'だれかに、よくしてあげてた？']); if (c === 0) await say('mina', 'ううん。なんか、こうしないと、落ちつかなくて。'); else { await say('mina', 'だれかに……。うん。たぶん、毎日。', { face: { brow: 'sad', mouth: 'flat' } }); await m('（ミナの目が、いちばん小さな膳のほうへ、動いた）'); }
      await E.table(table); await E.kagezen(); table({}); await say('soichi', '山女魚だ。……きのうも、これだったか？　沢は、使えねえはずなんだがな。'); table({}); await E.photo(table); await say('okami', 'のこさずにね。ちゃんと、まんま食べてくださいましね。', { stay: 1 }); heard('h_manma2', '女将さん', 'ちゃんと、まんま食べてくださいましね', '二日めの夕食で'); await m('（みそ汁は、今夜も、湯気が立っているのに、熱くない）');
    }); ['okami', 'soichi', 'mina'].forEach(function (k) { W.hide(k); }); folk(); W.place('hero', 'chouba', 184, 1); void back; W.snapCam(); W.fade = 1; ST.dinner = false; G.setTime('夜 九時まえ'); await m('（柱時計をにらんで、待った。……もうすぐ、九時だ）');
  }
  async function rearScene() {
    G.setTime('夜 九時ごろ'); await m('（運転席にすわる。バックミラーを、そっと、こちらへ向けた）');
    await S.colour('rear', { kid: 0 }, null, async function () {
      SND.level('car'); await m('（きのうの夜の、僕が映っている。前を見て、ハンドルをにぎっている）'); FP.p.blink = 1; await G.wait(180); FP.p.blink = 0; FP.p.talk = 1; await m('（口が、動いている。……だれかに話しかけるみたいに。「もうすぐ、着くよ」）'); FP.p.talk = 0; await S.dots(1200); SND.play('chime'); await G.wait(500); await FP.move('kid', 1, 2200); SND.play('heart'); await m('（……うしろの席に、だれか、いる）');
      FP.p.hands = 1; FP.move('turnw', 1, 1800); await m('（黄色いかっぱの、小さな子。両手を前に出して、そうっと、左へ回した。……ハンドルを、回すみたいに）'); FP.p.look = -1; FP.p.talk = 1; SND.play('skid'); await G.wait(900); await m('（鏡の中の僕が、さけぶ。……そこで、鏡は、暗くなった）'); await FP.to('dark', 1, 400); FP.o.dark = 0; FP.show('rear', { kid: 0, look: 0 }); FP.o.dark = 1; await FP.to('dark', 0, 300);
      await m('（事故を起こしたのは、あの子だ。……でも、どうして。僕を、止めたかったのか？）'); G.clue('d_rear');
    }); SND.level('out'); F('rear', true); G.setTime('夜 十時すぎ'); await m('（体が、冷えきってしまった。……次は、十時半ごろ。浴場の、鏡だ）'); G.objective('一階の浴場の鏡を見る');
  }
  async function tallScene() {
    SND.play('clock'); G.setTime('夜 十一時ごろ'); await S.dots(2300); await m('（十一時の鐘。……鏡の中の部屋に、明かりがともった）');
    await S.colour('tall', { k: 0, noGlasses: 1, turn: 1 }, { furukawa: { bg: 'dark' } }, async function () {
      await m('（ゆうべの先生が、立っている。戸口のほうを見て、おどろいた顔をした。……ミナの姿をした、あれが入ってきたんだ）'); FP.move('low', 1, 900); await m('（でも、先生は、逃げなかった。そのうしろの、低いところを見て……しゃがみこんだ）'); FP.p.hand = 1; SND.play('chime'); await m('（小さな手が、のびてきた。黄色い、そで）');
      await E.pages(); FP.p.noGlasses = 0; await m('（先生は、眼鏡を外して、たたみに置いた。レンズを、鏡へ向けて。……それから、その手を、とった）'); await FP.move('low', 0, 700); FP.p.turn = 0; await FP.move('k', 0.9, 3200); await m('（つれていかれたんじゃない。……先生は、自分から、行ったんだ）'); FP.p.gone = 1; await m('（最後に見えた横顔は、わらっていた。だれかに、会えたみたいに）'); G.clue('d_tall');
    }); F('tall', true); await m('（あの小さな手は、だれだ。鈴の音がした。……鈴ちゃん、なのか？　それとも……）'); SND.play('door'); await m('（一階で、裏口の戸が、開く音がした）'); G.endExplore('n2h');
  }

  // ------------------------------------------------------------------ the dried paper, and whose seat it is
  async function seatPuzzle() {
    await E.when();
    await G.phase(async function () {
      await G.seatBoard({ title: '七つの膳', q: '新聞に出てくる人と、宿の人。同じ人の名前を、膳に置く。（僕の客膳は、別にしておく）', hint: '大学生は、だれだった？　小学生は？　最後の小さな膳には、残った名前が座る。',
        seats: [{ id: 'a', label: '旅館のおかみ' }, { id: 'b', label: '板前をしている長男' }, { id: 'c', label: '小学生の長女' }, { id: 'd', label: '泊まっていた大学の先生' }, { id: 'e', label: '女子大学生' }, { id: 'f', label: '女子大学生の弟（7）……小さな膳', small: 1 }],
        names: [{ id: 'okami', name: '女将さん' }, { id: 'soichi', name: '宗一さん' }, { id: 'suzu', name: '鈴ちゃん' }, { id: 'furu', name: '古川先生' }, { id: 'mina', name: 'ミナ' }, { id: 'me', name: '僕（ユウ）' }],
        check: function (s) { var v = s.v, R = { a: 'okami', b: 'soichi', c: 'suzu', d: 'furu', e: 'mina', f: 'me' }, bad = Object.keys(R).filter(function (k) { return v[k] !== R[k]; }); if (!bad.length) return true; return bad.length > 3 ? '（ちがう。ひとりずつ、年と仕事を思い出そう）' : '（……' + bad.length + 'つの席が、合っていない気がする）'; } });
      await m('（女将さん。宗一さん。鈴ちゃん。先生。ミナ。……五人とも、二十年前の夜に）'); SND.play('heart'); await m('（そして、残った小さな膳は……）');
      await G.ask({ kind: 'clue', q: '「助かった弟」が、僕だといえるのは、なぜ？', answer: ['c_license', 'd_handmirror'], pool: ['c_license', 'd_handmirror', 'c_card', 'c_flowers', 'd_trays', 'd_nolag'], hint: '昭和53年に、七つ。……なら、生まれた年は？', wrong: '（それだけでは、僕だとは言いきれない）' });
    });
    await m('（昭和46年生まれ。昭和53年なら、ちょうど七つ。手鏡も、ここにある。……助かった弟は、僕だ）'); await m('（花は、五本。僕は二十年間、助からなかった五人のために、ここへ来ていた）'); await m('（じゃあ……ミナは。僕の、姉さんだ）'); G.objective(''); await m('（言わなくちゃ。……言って、いいんだろうか）'); await m('（「かえでの間」の戸の前で、息をひとつ、ついた。……それから、戸をたたいた）'); G.endExplore('n2e');
  }
  async function sister() {
    await S.colour('talk', { who: 'mina', bg: 'room', brow: 'sad', mouth: 'flat' }, { mina: { bg: 'room', brow: 'sad', mouth: 'flat' } }, async function () {
      await say('hero', 'ミナさん。きみは、ひとりで来たんじゃない。'); await say('mina', 'え？　ひとりだよ。……たぶん。', { face: { mouth: 'smile', brow: 'none' } });
      await G.phase(async function () { await G.ask({ kind: 'clue', q: 'ひとりじゃなかったと、わかる物は？', answer: 'd_ticket', pool: ['d_ticket', 'd_handmirror', 'd_trays', 'c_license', 'd_letter'], hint: 'ミナのリュックに、入っていた物。', who: 'mina', wrong: 'うーん……それが、わたしと、どう関係あるの？' }); });
      await say('mina', 'あ、バスの切符。大人と……小人。……だれの、だっけ。'); await say('mina', '手を、つないでた。黄色い、かっぱで……。', { face: { mouth: 'open', eyes: 'wide', brow: 'sad' } }); SND.play('heart'); await say('mina', '弟。……弟が、いる。わたしの弟、ユウっていうの。'); G.clue('d_brother'); heard('h_brother', 'ミナ', '弟が、いる。わたしの弟、ユウっていうの', 'かえでの間で'); await say('mina', 'どうしよう、わたし、忘れてた。……ねえ、ユウは、どこ？　ぶじなの？');
    }, [96, 60]);
  }
  // a fork: showing her the paper, or only listening
  async function sister2() {
    await S.colour('talk', { who: 'mina', bg: 'room', brow: 'sad', mouth: 'open' }, { mina: { bg: 'room', brow: 'sad', mouth: 'flat' } }, async function () {
      var c = await G.fork('cm2', '「ねえ、ユウは、どこ？　ぶじなの？」\nミナに、どう答えよう。', ['新聞の「弟だけが、見つかった」を見せて、ぜんぶ話す', '自分のことは言わずに、弟の話を聞く']); F('cm2', c + 1);
      if (c) {
        await say('hero', '……どんな、弟さんだったの。'); await say('mina', 'ユウ？　……なまいき！　すぐ泣くくせに、自分のほうが、おにいちゃんだって言うの。', { face: { eyes: 'smile', mouth: 'smile' } }); await say('mina', '七つになったから、切符は自分で買うって、きかなくて。「しょうにん、いちまい！」って、ものすごい声で。', { face: { eyes: 'smile', mouth: 'open' } }); await m('（覚えていない。……七つの僕がしたことなのに。ひとつも、思い出せない）');
        await say('mina', 'わたしね。……三階は、ひとりで行くから、ついてくるなって、言っちゃった。', { face: { eyes: 'down', brow: 'sad', mouth: 'flat' } }); await say('mina', 'あの子、ついてきちゃったかな。', { face: { eyes: 'open', brow: 'sad' } }); await m('（のどまで、出かかった。「助かったよ」。「僕だよ」。……でも、そのわけも、言わなければいけなくなる）'); await say('hero', 'もし、弟さんに会えたら。……何て、言う？'); await say('mina', '「おそくなって、ごめんね」。それから……「ちゃんと、ごはん、食べてた？」', { face: { eyes: 'smile', brow: 'sad' } });
        await S.dots(1200); await say('hero', '……食べてたよ。ちゃんと。カレーに、ちくわが入ってるけど。'); await say('mina', '……え。', { face: { eyes: 'wide', brow: 'up', mouth: 'open' } }); await say('mina', 'どうして、知ってるの。……叔母さんの、カレー。', { face: { eyes: 'wide', brow: 'up' } }); await m('（言って、しまった）'); await say('mina', 'ユウさん。……ユウ、なの？', { face: { brow: 'sad', mouth: 'open', eyes: 'wide' } }); await m('（うなずくと、ミナは笑って、それから、ぼろぼろ泣いた）'); await say('mina', 'ばか。……先に、言ってよ。', { face: { tears: 1, mouth: 'smile', eyes: 'smile' } });
        await say('hero', '毎年、花を持って、ここへ来てるんだ。五本。……二十年。'); await say('mina', '二十年……。そっか。わたしは、帰れなかったんだね。', { face: { tears: 1, eyes: 'down', mouth: 'flat' } }); await m('（何も、言えなかった。ミナも、それ以上は、聞かなかった）'); await say('mina', 'こんなに、大きくなって。……五本、だね。うん。五本で、いいんだよね。', { face: { tears: 1, eyes: 'open', mouth: 'smile' } });
      } else {
      await say('mina', '……よかった。ユウは、助かったんだ。', { face: { tears: 1, mouth: 'smile', eyes: 'open' } }); await say('hero', 'うん。……大きくなって、毎年、花を持って、ここへ来てる。'); await say('mina', 'え……？'); await say('hero', '僕だよ。……姉さん。');
      await S.dots(1400); await say('mina', '……ユウ、なの？　こんなに、大きくなって。'); await E.twenty();
      }
      await m('（ミナの手が、僕の顔にのびてくる。左のまゆの、傷のところに）'); await say('mina', 'この傷……。あれ？　……でも、弟の傷はね、右の……', { face: { brow: 'sad', mouth: 'open', eyes: 'wide', tears: 0 } }); heard('h_scar', 'ミナ', '弟の傷はね、右の……', 'かえでの間で');
      SND.play('tick'); await S.dots(1600); FP.p.still = true; FP.p.eyes = 'blank'; FP.p.mouth = 'flat'; await m('（柱時計の音が、止まった）'); await say('mina', 'ここは、かさね屋でございます。'); SND.play('heart'); await say(null, 'ここは、かさね屋でございます。', { label: '廊下の声' }); await say(null, 'ここは、かさね屋でございます。', { label: '下の階の声' }); await m('（宿じゅうの声が、同じ言葉を、くり返している）'); await say('hero', '姉さん！'); await m('（……廊下で、足音がした。僕の足音に、そっくりな）');
    });
  }
  async function flee() {
    S.lag('7日', 604800); FP.o = { hue: 1, lids: 0, mosaic: 0, white: 0, dark: 0 }; FP.show('run', { d: 0.4, stop: 1, chaser: 0.03, face: 0, stand: 1 }); await m('（戸のすきまから、のぞく。……長い廊下の先に、だれか立っている。白いシャツ。黒いズボン）'); FP.p.face = 1; FP.p.stand = 0; FP.p.chaser = 0.13; SND.play('echo'); await m('（……僕だ。七日前の、僕が、こっちへ歩いてくる）'); await m('（逃げなきゃ。……でも、気をつけろ。札の字が【左右逆】の戸は、鏡の中だ。あの中へ入ったら、もどれない）');
    await G.chase({ nodes: [
      { text: '（戸が、ふたつ。札の字が、片方だけ、左右逆だ。あれは……鏡の中の、戸だ）', p: { doorL: { plate: 'ki', rev: 1, k: 0.9 }, doorR: { plate: 'hi', k: 0.9 } }, hint: '（字が、ふつうに読めるほうへ）', options: [{ text: '◀ 左の戸へ', bad: '（戸の向こうは、つめたいガラスだった）' }, { text: '右の戸へ ▶', ok: 1, after: '（札は、ちゃんと読めた。こっちだ！）' }] },
      { text: '（分かれ道。……足音は、右のほうから聞こえる）', sfx: 'echo', p: { fork: 1 }, hint: '（足音のしないほうへ）', options: [{ text: '◀ 左へ', ok: 1 }, { text: '右へ ▶', bad: '（曲がった先に、白いシャツの背中があった）' }] },
      { hold: 1, ms: 6500, eye: 0, text: '（押し入れに飛びこんで、戸を閉めた。……すきまから、廊下が細く見える）', after: '（足音は、行ってしまった。……いまだ）' },
      { text: '（まっすぐ先と、左に戸。どちらかが、鏡の中だ）', p: { ahead: { plate: 'ka', rev: 1 }, doorL: { plate: 'fu', k: 0.9 } }, hint: '（正面の札を、よく見て）', options: [{ text: '◀ 左の戸へ', ok: 1 }, { text: 'まっすぐ ▲', bad: '（正面の戸に映っていたのは、追ってくる僕だった）' }] },
      { text: '（階段だ。上から、だれかが、下りてくる音。……下からは、何も聞こえない）', sfx: 'stair', p: { stairs: 1 }, hint: '（音のしないほうへ）', options: [{ text: '上へ、逃げる ▲', bad: '（おどり場の手すりに、僕とおなじ手が、かかっていた）' }, { text: '下へ、逃げる ▼', ok: 1 }] },
      { text: '（一階の廊下。左の札は、読める。右の札も、読める。……でも、右の戸のすきまに、つめたい光）', sfx: 'mirror', p: { doorL: { plate: 'ki', k: 0.9 }, doorR: { plate: 'fu', k: 0.9, open: 1, cold: 1 } }, hint: '（つめたい光は、鏡の光だ）', options: [{ text: '◀ 左の戸へ', ok: 1 }, { text: '右の戸へ ▶', bad: '（すきまの向こうに、大きな鏡が立てかけてあった）' }] },
      { text: '（うしろで、息づかいが重なった。足もとに、もうひとつの影。……玄関は、すぐそこだ）', p: { genkan: 1, behind: 1 }, hint: '（まだ、追いつかれてはいない）', options: [{ text: '玄関まで、走りぬける ▲', ok: 1 }, { text: '振り向いて、つかまえる', bad: '（のばした手が、つめたいガラスにふれた）' }] }
    ] });
    await FP.to('dark', 1, 300); W.place('hero', 'out', 66, -1); W.snapCam(); W.fade = 1; SND.level('out'); FP.hide(); SND.play('door'); W.walk('hero', 'out', 12, { run: true }); await m('（玄関のかんぬきを外して、雨の中へ飛び出した。車も、杉の木も通りすぎて、まっ暗な道を走る）');
  }
  spot({ id: 'e2lean', art: 'lean', area: 'chouba', x: 162, y: 290, h: 50, w: 22, label: '鏡', when: function () { return !!ST.lean && chap() === 'n2g'; }, use: async function () { await m('（……大きな、鏡だ）'); } });
  async function loopHome() {
    W.place('hero', 'out', 14, 1); W.snapCam(); W.fade = 1; SND.level('out'); G.setMode(); await G.wait(900); await m('（……明かりが見えた。人の家だ。助かった……）'); await W.walk('hero', 'out', 56); await m('（石の灯籠。木の札。……「かさね屋」）'); SND.play('heart'); await m('（まっすぐ逃げたはずなのに。ここへ、もどってきてしまった）');
    W.fade = 1; ST.lean = true; W.place('hero', 'chouba', 150, 1); W.snapCam(); SND.level('in'); await G.wait(800); await m('（宿の中は、しんとしている。玄関の柱に、いつのまにか、大きな鏡が立てかけてあった）'); ST.leanKid = true; await m('（鏡の中に、小さな背中が見える。……僕が、息をのむ）');
    await S.colour('glassboy', { turn: 0 }, null, async function () { await m('（黄色いかっぱの、小さな子だ）'); SND.play('mirror'); FP.p.turn = 1; await G.wait(900); await m('（ゆっくり、振り向いた。……七つくらいの、男の子。まゆの傷が、僕と、同じ側にある）'); await say('hero', '……僕、か。七つの、ころの。'); var c = await G.choose(['左手を、上げてみる', 'じっと、見つめる']); if (c === 0) { await S.dots(1000); FP.p.hand = 1; SND.play('mirror'); await m('（鏡の子も、手を上げた。……鏡に映したみたいに、同じ側の手を）'); await G.wait(500); } else { await S.dots(1500); await m('（鏡の子も、じっと見ている。何か、言いたそうに）'); } FP.p.talk = 1; await G.wait(900); FP.p.talk = 0; await m('（口が、動いた。声は、聞こえない。……「か、え、し、て」）'); G.clue('d_boy'); await G.wait(500); });
  }

  E.loopHome = loopHome;

  // ------------------------------------------------------------------ gates
  E.hooks.portal = function (p) { var c = chap(); if (p.stair && p.f === 1) return false; if (p.kind === 'exit') return c === 'n2c' && F('washed') || c === 'n2b'; if (p.kind === 'inner') return false; return true; };
  E.hooks.blocked = function (area) { var ar = W.AREAS[area]; if (ar && ar.f === 2) return '三階への階段には、つなが張ってある'; if (area === 'out') return '外は大雨だ。いまは、用がない'; return 'いまは、行けない'; };
  E.hooks.enter = function (area) { if (chap() === 'n2d' && area === 'c0' && !F('patter')) { F('patter', true); S.interlude(E.patter); } };

  // ------------------------------------------------------------------ chapters
  function folk() { S.npc('okami', 'chouba', 196, -1, talkO); S.npc('soichi', 'chubo', 466, -1, talkS); S.npc('mina', 'kaede', 340, -1, talkM); }
  CH.n2a = { label: '先生なんて、いません', setup: function () { S.clear(1); MIR.kikyo.covered = true; ST.dinner = true; W.place('hero', 'kikyo', 240, 1); G.showTrust(false); S.lag('半日', 43200); folk(); ['okami', 'soichi', 'mina'].forEach(function (k) { A[k].fresh = true; }); }, run: async function () {
    if (!F('up')) { F('up', true); FP.show('black'); await G.caption('第2夜\nだれも座らない席', '', 2600); await E.dream(); FP.hide(); W.fade = 1; G.setTime('夕方 五時ごろ'); await m('（目が覚めると、もう、夕方だった。雨は、まだ降っている。道も、ふさがったままらしい）'); await m('（ゆうべ、古川先生が消えた。鏡の、奥へ。……みんなも、さがしているはずだ）'); }
    if (all2a()) return 'n2b'; // left off just as the last of it was found
    return S.walkabout('古川先生のことを、みんなに聞く。先生の部屋も見る', '夕方 五時ごろ');
  } };
  CH.n2b = { label: '車のトランク', walk: false, setup: function () { S.clear(1); MIR.kikyo.covered = true; W.place('hero', 'chouba', 172, -1); W.place('soichi', 'chouba', 156, 1); W.place('okami', 'chouba', 196, -1); G.objective(''); S.lag('半日', 43200); }, run: async function () { G.setTime('夕方 六時まえ'); W.snapCam(); await trunkScene(); return 'n2p'; } };
  CH.n2c = { label: '一日遅れの鏡', setup: function () { S.clear(1); MIR.kikyo.covered = true; MIR.hiiragi.covered = false; if (F('washed')) W.place('hero', 'chouba', 184, 1); else W.place('hero', 'c1', 356, -1); G.showTrust(true); folk(); if (F('washed')) S.lag('1日', 86400); }, run: async function () { return S.walkabout(F('bath2') ? '「ひいらぎの間」の姿見を見る' : F('rear') ? '一階の浴場の鏡を見る' : F('planned') ? '前庭の車へ行き、バックミラーを見る' : F('washed') ? '見たいことを、どの鏡で、いつごろ見るか考える（推理する）' : '二階の洗面所で、手を洗う', F('bath2') ? '夜 十一時まえ' : F('rear') ? '夜 十時すぎ' : F('planned') ? '夜 九時まえ' : '夜 七時まえ'); } };
  CH.n2d = { label: '七つの膳', setup: function () {
    S.clear(2); MIR.kikyo.covered = true; ST.dinner = true; W.place('hero', 'chubo', 490, -1); G.showTrust(true); folk(); S.lag('1日', 86400);
    A.soichi.talk = async function () { if (!G.hasPaper('p_s53a')) { await say('soichi', 'ほらよ。のばして、乾かした。……中は、読んでねえ。なんだか、読んじゃいけねえ気がしてな。'); await G.readPaper('p_s53a'); SND.play('heart'); await m('（昭和53年……二十年前だ。かさね屋が、土砂に、埋まった？）'); await m('（じゃあ、ここは。この人たちは……）'); await say('soichi', '……悪い知らせか。顔が、まっ白だぞ。'); await say('hero', '……いえ。ありがとうございます。'); ready(); return; } await say('soichi', '夜食、作っといた。包みを開けて、食いな。'); }; A.soichi.fresh = !G.hasPaper('p_s53a');
    A.mina.talk = async function () { if (!G.hasPaper('p_s53a')) { await say('mina', 'まだ起きてるの？　わたしも、なんだか眠れなくて。'); return; } if (!F('mayI')) { await say('hero', 'ミナさん。ここへ来たときの、バスの切符って、まだある？'); await say('mina', '切符？　リュックの、横のポケットかな。見ていいよ。'); F('mayI', true); return; } if (G.has('d_ticket') && !F('halves')) { F('halves', true); await E.halves(); return; } await say('mina', '切符、あった？'); }; A.mina.fresh = true;
    var read = function () { return G.hasPaper('p_s53a'); };
    A.okami.talk = S.talk('okami', [
      { id: 'year', q: 'ことしは、何年ですか', when: read, f: async function () { await say('okami', 'まあ、おかしなことを。昭和五十三年でございましょう？'); SND.play('heart'); await m('（平成十年、とは言わなかった。……この人の時間は、あの夜の前で、止まっている）'); } },
      { id: 'inn', q: 'この宿のこと', f: async function () { await say('okami', 'わたくしで、五代目になります。山が崩れるたびに、建て直してきたそうですよ。'); await say('okami', 'チャンマンの話も、そのたびに、増えていったとか。……不思議でございますね。鬼の話なのに、うちの祖母は、いつも、泣きながら話すんです。'); await m('（鬼の話を、泣きながら……？）'); } }
    ], async function () { await say('okami', '外は、ひどい雨ですこと。……なんでしょうねえ、胸が、ざわざわいたします。'); });
  }, run: async function () { return S.walkabout('宗一さんから、乾いた新聞を受けとる', '真夜中'); } };
  CH.n2e = { label: '姉さん', walk: false, setup: function () { S.clear(2); W.place('hero', 'kaede', 326, 1); W.place('mina', 'kaede', 338, -1); G.showTrust(true); G.objective(''); S.lag('1日', 86400); }, run: async function () { G.setTime('真夜中'); await G.wait(400); await say('mina', 'あれ、ユウさん。どうしたの、まじめな顔して。'); await sister(); return 'n2x'; } };
  E.forks = [{ id: 'cm2', ch: 'n2x', name: 'ミナの部屋で、弟を思い出したとき', ways: 2 }];
  CH.n2x = { label: '弟のこと', fork: 'cm2', walk: false, setup: function () { CH.n2e.setup(); }, run: async function () { G.setTime('真夜中'); await sister2(); return 'n2f'; } };
  CH.n2f = { label: 'もうひとりの僕', walk: false, setup: function () { S.clear(2); W.place('hero', 'kaede', 326, 1); G.showTrust(false); G.objective(''); S.lag('7日', 604800); }, run: async function () { G.setTime('真夜中'); await flee(); return 'n2g'; } };

  E.deduceReady = function () { var c = chap(); if (c === 'n2c') return F('washed') && !F('planned'); if (c === 'n2d') return G.hasPaper('p_s53a') && G.hasPaper('p1027') && G.has('d_ticket'); return false; };
  E.deduce = async function () { if (chap() === 'n2c') await planPuzzle(); else if (chap() === 'n2d') await seatPuzzle(); };
  E.goal = function () {
    var c = chap(); if (c === 'n2k' && G.has('d_tape2')) return S.left('先生の物を見せて、三人に思い出してもらう', [F('re_okami'), F('re_soichi'), F('re_mina')]);
    if (c === 'n2a') { var r = [['askO', '女将さん'], ['askS', '宗一さん'], ['askM', 'ミナ']].filter(function (x) { return !F(x[0]); }).map(function (x) { return x[1]; }), room = G.has('d_room'); if (r.length === 3) return null; if (r.length) return '先生のことを聞く：' + r.join('・') + (room ? '' : '。先生の部屋も見る'); return room ? '一階の広間で、夕食の膳を見る' : '先生の部屋「ひいらぎの間」を見る'; }
    if (c === 'n2d' && G.hasPaper('p_s53a')) return S.left('この宿と、宿の人たちのことを調べる', [G.hasPaper('p1027'), G.has('d_ticket')]) || '新聞の五人と、宿の人たちをくらべる（推理する）';
    return null;
  };
  E.hint = function () {
    var c = chap(); if (c === 'n2k') return !F('kurakey') ? '蔵の鍵は、台所の宗一さんが持っている。' : !G.has('d_tape2') ? '台所の裏口から、裏庭へ。井戸の先が、蔵だ。棚をよく見よう。' : '女将さんは玄関、宗一さんは台所、ミナは「かえでの間」。話をよく聞いて、合う物を見せよう。'; if (c === 'n2a') { if (!F('askO')) return '女将さんは、一階の玄関にいる。'; if (!F('askS')) return '宗一さんは、一階の台所。'; if (!F('askM')) return 'ミナは、二階の「かえでの間」。'; if (!G.has('d_room')) return '先生の部屋、「ひいらぎの間」の机を見よう。'; return '一階の広間に、夕食の膳が並んでいる。数えてみよう。'; }
    if (c === 'n2c') { if (!F('washed')) return '洗面所は、二階の廊下の左のほう。'; if (!F('planned')) return '「推理する」で、鏡と、いつごろかを選ぼう。'; if (!F('rear')) return '玄関から外へ。車を調べよう。'; if (!F('bath2')) return '浴場は、一階の廊下。鏡の前へ行こう。'; return '二階の右奥、「ひいらぎの間」の姿見。'; }
    if (c === 'n2d') { if (!G.hasPaper('p_s53a')) return '宗一さんは、一階の台所にいる。'; if (!G.hasPaper('p1027')) return '台所の、握り飯の包みを見よう。'; if (!F('mayI')) return '「かえでの間」のミナに、来たときのことを聞こう。'; if (!G.has('d_ticket')) return 'ミナのリュックの、横のポケット。'; return '新聞の五人と、宿の人たち。「推理する」。'; } return null;
  };
  E.must = { clues: ['d_forgot', 'd_room', 'd_trays', 'd_handmirror', 'd_letter', 'd_day', 'd_rear', 'd_tall', 'd_ticket', 'd_brother', 'd_boy', 'd_glasses', 'd_tape2', 'd_crayon', 'd_recall', 'd_name', 'd_call', 'd_pages'], papers: ['p_aunt1', 'p_s53a', 'p1027'] };
  E.start = function (st) { S.from(st, 'ep1', EPS.ep1.must); return st; };
})();
