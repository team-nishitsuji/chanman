/* チャンマンの謎 第3夜、長編のために足した場面：女将さんの櫛、鈴のまねっこ、蔵の古い鏡、左右が逆の宿、ユウと話す、叔母さんの台所 */
(function () {
  'use strict';
  var S = G.S, A = S.A, ST = S.ST, ROOM = S.ROOM, MIR = S.MIR, F = S.F, chap = S.chap, inCh = S.inCh, FP = G.FP, m = G.m, n = G.n, say = G.say, heard = G.heard;
  var E = EPS.ep3, SP = E.spots, CH = E.chapters;
  SP.forEach(function (s) { var w = s.when; s.when = function () { return chap() !== 'n3r' && (!w || w()); }; });
  function spot(o) { SP.push(o); }
  function C(id, name, desc) { G.CLUES[id] = { name: name, desc: desc, n: 3 }; }

  C('e_lips', '声のない言葉', '蔵の古い鏡に、昭和9年の母親が映った。子どもを外へ押し出しながら、何か言っていた。口の形は、【「あ・ん・お」「あ・ん・あ」「あ・え・え」】。続きは、見えなかった。');
  C('e_comb', '鈴ちゃんの櫛', '女将さんは、本当は、気づいている。それでも「言わないで」と言った。「鈴が、見つかるまでは」。');
  C('e_tally', '壁の、正の字', '左右が逆の宿の、三階の壁。黄色いクレヨンの「正」が、すみからすみまで、びっしり並んでいた。だれかが、一日ずつ、数えていた。');
  C('e_prof', '先生の言葉', '鏡の中では、だれかが【先に言った言葉】しか、口にできない。「本当のことを、先に、言ってあげなさい」。');

  G.PAPERS.p_ato = { kind: 'letter', name: '助かった子の手紙', date: '昭和30年10月', short: '助かった子の手紙', head: 'かさね屋　御一同様', body: [
    'わたくしは、昭和九年の山崩れで、ひとりだけ助かった者です。今年も、花をお送りいたします。',
    '母が、最後に何か言ってくれました。けれど、山の音で、聞きとれませんでした。二十年、思い出そうとしております。',
    'ただ、ふしぎなことに。【あたたかいごはん】を前にすると、わけもなく、涙が出てくるのです。きっと、やさしい言葉だったのだと思います。'] };
  spot({ id: 'e3frames', art: 'frames', area: 'butsuma', x: 396, y: 92, h: 16, w: 22, label: '額のうしろの封筒', when: inCh('n3c'), use: async function () {
    if (G.hasPaper('p_ato')) { await m('（代々の女将さんの写真。……四人とも、いまは、少しほっとした顔に見えた）'); return; } await m('（黒いふちの写真の、うしろ。古い封筒が、はさんであった。……何十通も、ある）'); await m('（毎年、十月に、同じ人から届いた手紙。いちばん新しい一通を、ひらいてみる）'); await G.readPaper('p_ato'); await S.dots(900); await m('（……助かった子は、大人になっても、ずっと、さがしていたんだ。聞こえなかった、最後の言葉を）'); await m('（僕と、同じだ。二十年、毎年、花を持って）'); E.ready();
  } });
  spot({ id: 'e3photo', area: 'chouba', x: 176, y: 252, h: 20, w: 30, label: '写真立て', when: inCh('n3a', 'n3b', 'n3c'), use: async function () {
    if (F('photo')) { await m('（写真の中の僕は、笑っている。……シャツのボタンが、反対についたまま）'); return; } F('photo', true); await m('（空だった写真立てに、ゆうべの写真が入っている。……あ）'); await S.colour('photo', { dev: 1, me: 1, ghost: 0.75 }, null, async function () { await m('（僕が、写っていた。ゆうべは、だれもいなかった、はしっこに。……一日たって、追いついたんだ）'); await m('（ミナが笑って、女将さんがすまして、宗一さんが横を向いて。……家族写真みたいだ）'); await m('（……でも、なんだろう。何か、へんだ）'); await G.phase(async function () { await G.ask({ kind: 'choice', q: '写真の中の僕だけ、へんなのは、どこ？', options: ['笑っているところ', 'シャツのボタンの、つきかた', '立っている場所'], answer: 1, hint: 'いま着ているシャツを、見おろしてみよう。', wrongFor: { 0: '（笑ったのは、覚えている。へんじゃない）', 2: '（はしっこに立った。場所は、合っている）' } }); }); await m('（いま着ているシャツと、ボタンのつきかたが、逆だ。僕だけ、裏返しに焼いたみたいに）'); await m('（……写真のほうが、おかしいんだろう。きっと）'); });
  } });

  // she has lost last night again
  E.again = async function () {
    await S.colour('talk', { who: 'mina', bg: 'room', eyes: 'open', mouth: 'smile' }, { mina: { bg: 'room', mouth: 'smile' } }, async function () {
      await say('mina', 'おはよ、ユウさん。……あれ、もう夕方だね。'); await say('hero', '……姉さん。'); await S.dots(1200); await say('mina', 'え？　姉さん？　……あはは、寝ぼけてる！　わたしのほうが、年下でしょ。', { face: { eyes: 'smile', mouth: 'smile' } }); SND.play('heart'); await m('（忘れて、しまったんだ。……ゆうべのことを、ぜんぶ）'); var c = await G.choose(['もう一度、話す', 'いまは、言わない']);
      if (c === 0) { await say('hero', 'ゆうべ、弟の話をしたの、覚えてる？'); await say('mina', '弟……。うん。弟の話、した気がする。いい夢だったな。大きくなった弟に、会う夢。', { face: { brow: 'sad', mouth: 'smile' } }); await m('（夢。……そうか。この人の中では、夢として、残っているのか）'); } else await m('（いま話しても、また、忘れてしまう。……二度も、泣かせたくなかった）');
      await say('mina', 'わたしね、泣きながら寝てたみたい。まくらが、びしょびしょ。……でも、なんだか、うれしかったんだ。', { face: { brow: 'sad', mouth: 'smile' } }); await say('mina', 'ユウさん、カレー、好き？　……なんか急に、ちくわの入ったカレーが、食べたくなっちゃった。', { face: { eyes: 'smile', mouth: 'smile' } }); await m('（……全部が消えたわけじゃ、ない。言葉は忘れても、どこかに、残っている）');
    });
  };

  // ------------------------------------------------------------------ what the landlady knows
  E.comb = async function () {
    await S.colour('okami', { smile: 1, comb: 1 }, null, async function () {
      await say('okami', '鈴を、さがしてくださる？　……まあ。それなら、三階も、どうぞ。つなは、外しておきました。', { stay: 1 }); await m('（女将さんは、小さな櫛を、だいじそうに持っていた。赤い、子ども用の櫛だ）'); await say('okami', '夕食の前に、髪をとかしてやる約束でしたの。あの子、じっとしていないものですから。いつも、とちゅうで、逃げてしまって。');
      var q = [
        { t: '鈴ちゃんは、どんな子ですか', f: async function () { await say('okami', '食いしんぼうで、負けずぎらいで。……それから、さびしがりやです。', { stay: 1 }); await say('okami', 'かくれんぼは、さがしてもらうための、遊びなんですよ。見つけてもらえると、わかっているから、かくれるんです。', { stay: 1 }); heard('h_hide', '女将さん', 'かくれんぼは、さがしてもらうための、遊びなんですよ', '三日めの夜'); await m('（……見つけてもらえなかったら。その子は、いつまで、かくれていればいいんだろう）'); } },
        { t: 'この宿は、好きですか', f: async function () { await say('okami', 'ええ。何べん埋まっても、建てましたもの。……ここに明かりがないと、道に迷った方が、こまりますでしょう。', { stay: 1 }); await say('okami', '「ただいま」と言う方がいるうちは、「おかえり」と言う者が、いりますから。', { stay: 1 }); } },
        { t: '今夜のことを……', f: async function () { await m('（宗一さんには、「言うなよ」と、たのまれている。……でも、この人の目は、もう）'); await say('hero', '女将さん。……今夜は、その。'); FP.p.still = true; SND.play('heart'); await S.dots(1600); await say('okami', 'ユウさま。', { stay: 1 }); FP.p.grip = 1; await m('（女将さんの手が、櫛を、強くにぎった）'); await say('okami', '……言わないで、くださいまし。', { stay: 1 }); await m('（とぼけているんじゃない。……この人は、知っている。ずっと、知っていたんだ）'); await say('okami', '言葉にしたら、朝が来てしまいます。鈴が、見つかるまでは。……どうか、それまでは。', { stay: 1 }); FP.p.still = false; } }
      ];
      while (q.length) { var i = await G.choose(q.map(function (x) { return x.t; }), '女将さんに聞く'); await q.splice(i, 1)[0].f(); }
      G.clue('e_comb'); await say('okami', 'あの子は、せまい所が好きなんです。それと、いいにおいのする所が。……見つけたら、伝えてくださいまし。髪を、とかしましょうね、と。', { stay: 1 });
    });
  };

  // ------------------------------------------------------------------ Suzu's game
  E.mimic = async function () {
    await say('suzu', 'ね、チャンマン、しよ！　お兄ちゃんが、まねっこする番ね。', { face: { eyes: 'smile', mouth: 'smile' } }); await say('suzu', '鏡みたいに、おんなじほうの手を、あげるんだよ。まちがえたら、もういっかい！', { face: { eyes: 'open', mouth: 'smile' } });
    await G.copyGame({ who: 'suzu', slip: 'ぶー！　はんたーい。もういっかい！', rounds: [
      { seq: 'LRD', done: async function () { FP.show('talk', { who: 'suzu', bg: 'dark', eyes: 'smile', mouth: 'smile' }); await say('suzu', 'わあ、できた！　……じゃあ、つぎは、むずかしいよ。'); } },
      { seq: 'RRLD', done: async function () { FP.show('talk', { who: 'suzu', bg: 'dark', eyes: 'open', mouth: 'open' }); await say('suzu', 'すごーい……。お兄ちゃん、なんで、まちがえないの？'); await say('suzu', 'みんなね、さいしょは、はんたいの手をあげちゃうの。あの子なんて、いーっつも、はんたい！', { face: { eyes: 'smile', mouth: 'smile' } }); await m('（言われてみれば、考えるより先に、手が動いた。……なんでだろう。ずっと、こうしてきたみたいに）'); } },
      { seq: 'LDRLD', done: async function () { FP.show('talk', { who: 'suzu', bg: 'dark', eyes: 'smile', mouth: 'smile' }); await say('suzu', 'お兄ちゃんの、かち！　……お兄ちゃん、ほんものの、鏡みたい。'); SND.play('heart'); await m('（ほめられたのに。……背中が、すうっと、寒くなった）'); } }
    ] });
  };
  E.song = async function () {
    await say('suzu', 'あのね。あのうた、ほんとは、もうちょっと、つづきがあるんだよ。', { face: { eyes: 'open', mouth: 'smile' } }); SND.play('song'); await n('チャンマン　チャンマン　まえの子\nまねした　てとてを　あわせたら\nさきに　うごいた　おまえが　かえれ', { label: '鈴ちゃんのうた' }); await say('suzu', 'さいごは、手と手を、ぱちんって、あわせるの。それで、おしまい。……でも、あの子とは、まだ、ぱちんって、してない。', { face: { brow: 'sad', mouth: 'flat' } });
  };

  // ------------------------------------------------------------------ the oldest mirror, in the storehouse
  spot({ id: 'e3well', area: 'ura', x: 550, y: 276, h: 14, w: 26, label: '井戸', when: inCh('n3c'), use: async function () { await m('（ふたが、かたかたと鳴っている。中から、泥水が、あふれかけていた）'); await m('（……もう、時間がない）'); } });
  spot({ id: 'e3hokora', area: 'ura', x: 576, y: 280, h: 22, w: 16, label: '石のほこら', when: inCh('n3c'), use: async function () { await m('（石の子どもの足もと。「かへしたまへ」。……「返したまえ」だと思っていた）'); await m('（でも、かなで書いてある。どちらの字かは、書いていない。……「帰したまえ」。この子を、家へ帰してください、とも、読める）'); } });
  spot({ id: 'e3oldm', area: 'kura', x: 704, y: 272, h: 44, w: 20, label: '古い鏡', when: inCh('n3c'), use: async function () {
    if (G.has('e_lips')) { await m('（古い鏡は、もう、何も映さない。……暗い土の色だけが、しずんでいる）'); return; }
    await m('（なわで、ぐるぐる巻きにされた鏡。……宗一さんは「さわるな」と言っていた。でも、いまは）'); await m('（なわを、ほどく。布が、ひとりでに、すべり落ちた）'); ST.oldMirror = true; F('oldm', true); SND.play('mirror');
    await S.colour('oldglass', { era: 0 }, null, async function () {
      await m('（ずいぶん古い鏡だ。面が、くもって、茶色くなっている。……僕は、もちろん、映らない）'); await FP.cut('oldglass', { era: 9, talk: 0, push: 0 }, 600); SND.play('rumble'); await m('（……ちがう時代の、部屋が見える。かたむいた柱。小さな窓。着物の女の人と、子どもが、ひとり）'); await m('（昭和9年の、山崩れだ。あの新聞の、親子）'); FP.move('push', 1, 2200); await m('（母親が、子どもを、窓の外へ押し出そうとしている。……声は、聞こえない）'); FP.p.talk = 1; await S.dots(1700); await m('（口だけが、動いている。同じ言葉を、何度も、何度も）');
      await m('（……よく見ろ。音がなくても、口の形なら、書きとれる。それが、僕の仕事だ）');
      await G.phase(async function () {
        await G.ask({ kind: 'choice', q: '一つめ。大きく開いて、閉じて、丸くなった。', options: ['「あ・ん・お」', '「い・う・え」', '「お・い・で」'], answer: 0, hint: '大きく開くのは「あ」。閉じるのは「ん」。', wrongFor: { 1: '（はじめは、大きく開いていた。「い」の口じゃない）', 2: '（はじめから丸くは、なかった）' } });
        await G.ask({ kind: 'choice', q: '二つめ。大きく開いて、くちびるを閉じて、また大きく。', options: ['「え・ん・え」', '「あ・ん・あ」', '「お・お・い」'], answer: 1, hint: '大きく、閉じて、大きく。', wrongFor: { 0: '（もっと、大きく開いていた）', 2: '（とちゅうで、くちびるが、ぴたりと閉じていた）' } });
        await G.ask({ kind: 'choice', q: '三つめ。大きく開いて、横へ、もう一度、横へ。', options: ['「あ・え・え」', '「う・お・お」', '「あ・あ・あ」'], answer: 0, hint: '横に開くのは「え」。', wrongFor: { 1: '（はじめは、すぼめていなかった）', 2: '（二つめからは、形が変わっていた）' } });
      });
      FP.p.gone = 1; FP.p.talk = 0; SND.play('chime'); await m('（子どもが、窓の外へ消えた。母親は……ほっとしたように、笑って）'); SND.play('fall'); G.shake(); await FP.to('dark', 1, 350); await S.dots(1300); await m('（……そのあとは、土けむりで、何も見えなかった）'); G.clue('e_lips');
      FP.show('oldglass', { era: 35 }); await FP.to('dark', 0, 900); await m('（鏡の奥が、もう一度、明るくなった。……もっと、古い。明治の、宿だろうか）'); await m('（着物の子どもが、ひとり。鏡の前に立って、こちらを見ている。泣いているのか、肩が、ゆれている）'); FP.p.wave = 1; SND.play('mirror'); await m('（子どもが、手をふった。……鏡に映った自分に、するみたいじゃなかった。まるで、鏡の中にいる「だれか」に、するみたいに）'); FP.p.wave = 0; FP.p.tome = 1; await m('（うしろから、もう少し大きい女の子が来た。子どもの手を、そっと、とった）'); await m('（十二のころの、トメさんだ。……きっと）'); FP.p.tome = 0; FP.p.child = 0; await m('（ふたりは、手をつないだまま、鏡の外へ、出ていった）'); await FP.to('dark', 1, 700);
    });
    await m('（さわるな、と言われていた鏡。……こわい物が、映るからじゃない。悲しい物が、映るからだったんだ）'); E.ready();
  } });

  // ------------------------------------------------------------------ the inn the other way round
  async function enterR() {
    F('rin', true); W.fade = 1; SND.play('door'); await m('（鍵をにぎって、三階へ上がった。……つめたい錠に、鍵を差して、回す）'); await m('（鏡の間の戸を、開けた。……その先に、鏡の間は、なかった）'); await S.dots(1100); SND.play('mirror'); await m('（廊下だ。さっきまで、立っていた廊下。……でも、何かが、おかしい）'); await m('（裏階段が、反対のはしにある。柱も、窓も、戸の開くほうも。……ぜんぶ、右と左が、逆だ）'); await m('（ミナが言っていた。「宿だよ。ここと、おんなじ。でも、ぜんぶ、反対なの」）'); await m('（……ここが、鏡の中か）');
    await say(null, '……ろくじゅうし。……ろくじゅうご。', { label: '遠くの声' }); await m('（だれかが、数をかぞえている。……先生も、この、どこかにいるはずだ）');
  }
  spot({ id: 'r_lamp', art: 'lamp', area: 'hiiragi', x: 500, y: 198, h: 12, w: 8, label: 'ランプ', when: inCh('n3r'), use: async function () { await m('（机の上の、ランプ。火は、ついたばかりみたいに、明るい）'); } });
  var lines = {
    c1: ['……ななじゅう、さん。……ななじゅう、し。', '（声は、近くもならないし、遠くもならない。……宿ぜんたいが、数えているみたいだ）'],
    c0: ['……はちじゅう、く。……きゅうじゅう。', '（一階の廊下。だれも、いない。……畳のにおいも、台所のにおいも、しない）'],
    hiroma: ['……きゅうじゅう、く。……ひゃく。', '（百。……そして、少しの間があって。また、小さな声で、「……いーち」）']
  };
  E.enterR = function (area) { if (chap() !== 'n3r' || !lines[area] || F('rl' + area)) return; F('rl' + area, true); S.interlude(async function () { await say(null, lines[area][0], { label: '遠くの声' }); await m(lines[area][1]); }); };
  spot({ id: 'r_tally', art: 'tally', area: 'c2', x: 400, y: 122, h: 24, w: 40, label: '壁の、黄色い線', when: inCh('n3r'), use: async function () { if (G.has('e_tally')) { await m('（黄色い「正」の字。……数えるのは、とちゅうで、あきらめた）'); return; } await m('（壁いちめんに、黄色いクレヨンの線。……「正」の字だ。五つで、ひとまとまり。すみから、すみまで、びっしり）'); await m('（どの字も、僕の胸より、低い所にある。いちばん古い線も、いちばん新しい線も。……書いた子の背は、一度も、のびていない）'); SND.play('heart'); await m('（一日に、一本。……七千本は、ある。二十年ぶんだ）'); G.clue('e_tally'); } });
  spot({ id: 'r_clock', area: 'chouba', x: 220, y: 266, h: 30, w: 10, label: '柱時計', when: inCh('n3r'), use: async function () { await m('（針が、逆に回っている。……こち、こち、こち。もどっても、もどっても、十二時より前へは、行かないみたいに、ふるえていた）'); } });
  spot({ id: 'r_register', area: 'chouba', x: 184, y: 272, h: 5, w: 10, label: '宿帳', when: inCh('n3r'), use: async function () { await n('古川\n三浦ミナ\n（ぬれて、にじんでいる）\nユウ', { label: '宿帳' }); await m('（こちらの宿帳では、消えた名前が、残っている。古川先生。ミナ。……そのとなりの一行だけ、何度も指でなぞったみたいに、にじんでいた）'); await m('（字は、すらすら読めた。……ミナは、札の字も「ぜんぶ、反対」だと言っていたのに。　目が、慣れたんだろうか）'); } });
  spot({ id: 'r_boots', area: 'chouba', x: 155, y: 288, h: 24, w: 12, label: '下駄箱', when: inCh('n3r'), use: async function () { await m('（こちらの下駄箱には、長ぐつが、ない。……外の宿に、置いたままだからだ）'); } });
  spot({ id: 'r_half', art: 'plate', area: 'kaede', x: 330, y: 212, h: 8, w: 14, label: 'ざぶとん', when: inCh('n3r'), use: async function () { await m('（ざぶとんの上に、小さなお皿。……はんぶんの握り飯が、のっていたあとがある）'); await m((G.st.flags.old || {}).halfput ? '（ミナが、ゆうべ、だれかのために置いた、大きいほうの、はんぶん。……届いていたんだ。米つぶひとつ、残っていない）' : '（ここは、ミナの部屋だ。……だれかのために、いつも、大きいほうの、はんぶんを。米つぶひとつ、残っていない）'); } });
  spot({ id: 'r_trays', art: 'onetray', area: 'hiroma', x: 300, y: 294, h: 14, w: 60, stand: 20, label: '膳', when: inCh('n3r'), use: async function () { await m('（膳が、ひとつだけ。小さな茶わんの、あの膳だ。……ごはんから、湯気が立っている）'); await m('（外の宿の料理は、湯気が立っていても、熱くなかった。……さわってみる。……熱い）'); await m('（陰膳は、ちゃんと、ここへ届いていた。二十年、毎晩。……でも、箸は、きれいなままだ。「いただきます」と、先に言ってくれる人が、いなかったから）'); SND.play('heart'); } });
  spot({ id: 'r_desk', area: 'hiiragi', x: 480, y: 204, h: 42, w: 16, stand: 13, label: '姿見', when: function () { return chap() === 'n3r' && !F('rprof'); }, use: async function () { await callProf(); } });
  spot({ id: 'r_out', area: 'c2', x: 300, y: 132, h: 20, w: 12, label: '鏡の間の戸', when: inCh('n3r'), use: async function () { if (!F('rprof')) { await m('（ここから、もどれそうだ。……でも、まだ、先生を見つけていない）'); return; } var c = await G.choose(['戸を開けて、鏡の間へ行く', 'まだ調べる']); if (c === 0) { SND.play('door'); S.flip(false); G.endExplore('n3d'); } } });
  async function callProf() {
    await m('（ひいらぎの間。……だれも、いない。でも、机の上のランプだけが、ついている。だれかが、ここで暮らしている）'); await m('（だれかが、いる気がする。……息づかいだけが、聞こえる。でも、目をこらしても、姿が、見えない）'); await m('（忘れられた人は、名前といっしょに、うすくなって、見えなくなるんだ。……呼ばなきゃ。僕は、書いておいた。忘れないように）');
    for (var k = 0; ; k++) { var c = await G.choose(['「笹本先生！」', '「古川先生！」', '「三浦先生！」'], '名前を、呼ぶ'); if (c === 1) break; await S.dots(1000); await m('（息づかいが、とまどうように、とぎれた。……ちがう。手帳に書いた、あの名前だ）'); }
    await say('hero', '古川先生！'); await S.dots(1500); SND.play('chime'); W.place('furukawa', 'hiiragi', 462, 1); W.fade = 1; A.hero.facing = -1; await G.wait(500); await m('（……振り向くと、先生が、立っていた。丸い眼鏡はない。目を細めて、僕を、じっと見ている）');
    await S.colour('talk', { who: 'furukawa', bg: 'mirror', glasses: 0 }, { furukawa: { bg: 'mirror', glasses: 0 } }, async function () {
      await say('furukawa', '古川先生！'); await m('（先生が、僕の言葉を、くり返した。……それから、困ったように笑って、首をふった）'); await say('hero', '……自分の言葉では、話せないんですか。'); await say('furukawa', '話せないんです。'); await m('（先生は、ポケットから手帳を出して、さらさらと、えんぴつを走らせた）'); SND.play('page');
      await n('ここでは、だれかが先に言った言葉しか、口から出ないのです。書くことだけは、できる。', { label: '先生の手帳' }); await n('ただし、わたしには、ここの札も、本も読めません。何もかも、裏返しですからな。……おや。きみは、これを、すらすら読みましたね。', { label: '先生の手帳' }); await m('（……え？　先生の字は、ふつうに、読めた。……あれ。鏡の中で書いた字は、僕には、裏返しに見えるはずじゃ）'); await m('（先生は、何か言いかけるように僕を見て。……でも、それについては、もう、書かなかった）');
      var q = [
        { t: 'あの子に、会えたんですか', f: async function () { await n('会えました。ずっと、数をかぞえています。かくれんぼの、鬼の番だと言って。', { label: '先生の手帳' }); await n('二十年前、わたしは、あの子が、三階へ行くのを見ていたのです。声をかければ、よかった。……あとで、と思ってしまった。', { label: '先生の手帳' }); await m('（先生の手が、少し、ふるえていた）'); await n('ですから、こんどは、いっしょにいてやろうと思いまして。', { label: '先生の手帳' }); } },
        { t: '薬売りの話の、続きを', f: async function () {
          await m('（先生は、うれしそうにうなずいて、新しい頁をひらいた）'); await n('男は、家に帰って、「ただいま」と言いました。女房は、男の顔を見て、すぐに気がついた。', { label: '先生の手帳' }); await n('ほくろが、反対のほほにある。着物のえりも、逆。……これは、鏡のほうだ、と。', { label: '先生の手帳' }); SND.play('heart'); await S.dots(1200); await say('hero', '……それで、女房は。逃げたんですか。'); await say('furukawa', '……逃げた。'); await m('（先生は、くり返してから、首を横にふった。ゆっくりと、えんぴつが動く）');
          await n('「冷めるから、おあがり」。……そう言って、飯を、よそったそうです。', { label: '先生の手帳' }); await n('ふたりは、三十年、仲よく暮らしました。女房は、毎晩、膳をふたつ出した。ひとつは、目の前の亭主に。もうひとつは、帰ってこない亭主に。', { label: '先生の手帳' }); await m('（女将さんの、おばあさんは……だから、泣いていたのか）'); await say('hero', '……どうして、いま、その話を。'); await n('きみが、もうすぐ、要る話だと思うからですよ。', { label: '先生の手帳' }); heard('h_tale2', '先生の手帳', '「冷めるから、おあがり」……そう言って、飯を、よそったそうです', '左右が逆の宿で');
        } },
        { t: '僕は、どうすればいいですか', f: async function () { await n('あの子は、二十年、だれかの言葉を待っています。先に言ってもらわなければ、「たすけて」とも言えないのです。', { label: '先生の手帳' }); await n('だから、きみが、先に言ってあげなさい。うそでも、なぐさめでもなく。……本当のことを。', { label: '先生の手帳' }); await say('hero', '……本当の、ことを。'); await say('furukawa', '本当の、ことを。'); G.clue('e_prof'); await m('（それは、先生の口から出た、僕の言葉だった。……でも、ちゃんと、先生の声だった）'); } }
      ];
      while (q.length) { var i = await G.choose(q.map(function (x) { return x.t; }), '先生に聞く'); await q.splice(i, 1)[0].f(); }
      await say('hero', '先生、いっしょに帰りましょう。みんなに、僕から話します。'); await S.dots(1100); await n('わたしは、まだ。あの子を、ひとりにはできませんから。……きみを、待っていますよ。ふたりで。', { label: '先生の手帳' }); await m('（忘れ物の棚にあった眼鏡を、先生の手に、にぎらせた）'); FP.p.glasses = 1; FP.faces = { furukawa: { bg: 'mirror', glasses: 1 } }; await m('（先生は、それをかけて、僕を見て、にっこりした）'); await say('hero', 'かならず、迎えに来ます。'); await say('furukawa', 'かならず、迎えに。'); 
    });
    F('rprof', true); G.toast('三階の「鏡の間」の戸へもどろう'); G.objective('三階の「鏡の間」の戸へもどる'); A.furukawa.talk = async function () { await say('furukawa', 'かならず、迎えに。'); await m('（先生は、うなずいて、三階のほうを指さした）'); };
  }
  CH.n3r = { label: '左右が逆の宿', setup: function () { S.clear(2); S.flip(true); ROOM.kagami.lockMsg = '戸の前で、よく見よう'; W.place('hero', 'c2', 330, 1); G.showTrust(false); G.objective(''); S.lag('20年', 6.3e8); if (F('rprof')) { W.place('furukawa', 'hiiragi', 462, 1); A.furukawa.talk = async function () { await say('furukawa', 'かならず、迎えに。'); }; } }, run: async function () { G.setTime('？？？'); if (!F('rin')) await enterR(); return S.walkabout(F('rprof') ? '三階の「鏡の間」の戸へもどる' : '左右が逆の宿で、古川先生をさがす', '？？？'); } };

  // ------------------------------------------------------------------ what does not fit him
  E.notMe = async function () {
    await m('（……まってくれ。もう一度、ひとつずつ、くらべるんだ。ここへ泊まりに来た子と、助かった子を）');
    await G.phase(async function () {
      await G.ask({ kind: 'clue', q: '「助かった子」と「泊まりに来た子」で、【傷】が合わない。それがわかるのは？', answer: 'e_scar', pool: ['e_scar', 'e_suzu', 'e_boots', 'e_rice', 'e_comb', 'c_license'], hint: 'ミナが、はっきり覚えていたこと。', wrong: '（傷のことは、それではわからない）' });
      await G.ask({ kind: 'clue', q: '【きき手】が合わない。泊まりに来た子のきき手がわかるのは？', answer: 'e_suzu', pool: ['e_scar', 'e_suzu', 'e_boots', 'e_rice', 'e_comb', 'c_license'], hint: 'いっしょに、じゃんけんをした子の話。', wrong: '（きき手のことは、それではわからない）' });
      await G.ask({ kind: 'clue', q: '泊まりに来た子が、宿を【出ていない】とわかるのは？', answer: 'e_boots', pool: ['e_scar', 'e_suzu', 'e_boots', 'e_rice', 'e_comb', 'c_license'], hint: '助かった子は、はだしだった。', wrong: '（それは、出ていったかどうかの、手がかりじゃない）' });
    });
  };

  // ------------------------------------------------------------------ talking with the real one
  E.boyTalk = async function () {
    FP.faces = { boy: { bg: 'dark' } }; FP.show('talk', { who: 'boy', bg: 'dark', mouth: 'smile', eyes: 'open' }); await m('（ふしぎと、もう、こわくなかった。……聞きたいことが、たくさんあった）'); var q = [
      { t: '車のハンドルを、回したのは', f: async function () { await say('boy', '……ごめんね。いたかった？', { label: 'ユウ', face: { brow: 'sad' } }); await say('boy', '毎年、きてくれるの、見てた。花をおいて、手をあわせて、かえっちゃうの。「ここだよ」って言ったのに、きこえないから。', { label: 'ユウ', face: { brow: 'sad', mouth: 'flat' } }); await say('boy', 'ことしで、さいごかもって、思ったの。宿の柱が、もう、おれそうだったから。', { label: 'ユウ', face: { brow: 'sad', mouth: 'flat' } }); await m('（僕を、ねらったんじゃない。……呼びとめたんだ。たった七つの子に、できるやりかたで）'); } },
      { t: 'どうして、僕を先に行かせたの', f: async function () { await say('boy', 'だって。きみ、すっごく、こわそうな顔してたんだもん。', { label: 'ユウ', face: { mouth: 'open', eyes: 'open' } }); await S.dots(1500); await m('（……鏡に映った、自分の顔だ。こわかったのは、この子のほうだったのに）'); await m('（この子は、自分がこわがっていることにも気づかないで。鏡の中で泣いている子を、助けようとしたんだ）'); await say('boy', 'ぼく、おにいちゃんだと、思ったの。ちょっとだけ。', { label: 'ユウ', face: { eyes: 'smile', mouth: 'smile' } }); } },
      { t: '「かえして」って、何を', f: async function () { await say('boy', 'んーとね。……なまえと、おうち。', { label: 'ユウ', face: { eyes: 'down', mouth: 'flat' } }); await m('（「返して」。「帰して」。……どちらの字でも、よかったんだ。どちらも、本当だった）'); await say('boy', 'あと、ボタン！　あれ、ありがと。ぽっけに、いれてある。', { label: 'ユウ', face: { eyes: 'smile', mouth: 'smile' } }); await m('（黄色いかっぱの、いちばん上。ボタンがひとつ、取れたままになっていた）'); } }
    ];
    while (q.length) { var i = await G.choose(q.map(function (x) { return x.t; }), 'ユウに聞く'); await q.splice(i, 1)[0].f(); }
    await say('hero', '……行こう。きみのごはんが、できてる。'); await say('boy', 'ほんと？　……いただきますって、言っていい？', { label: 'ユウ', face: { eyes: 'open', mouth: 'open' } }); await say('hero', 'うん。僕が、先に言うよ。'); SND.play('pick'); await m('（ユウが、手のひらを、こちらへ向けた。……ぱちん。手と手が、合った。つめたいガラスは、もう、どこにもなかった）'); FP.faces = null;
  };

  // ------------------------------------------------------------------ the last talk at the table
  E.farewell = async function (table) {
    var q = [
      { t: '女将さんと', f: async function () { table({ comb: 1 }); await m('（女将さんは、鈴ちゃんの髪を、ゆっくり、とかしていた。鈴ちゃんは、はじめて、じっとしている）'); await say('okami', 'ユウさま。わたくし、もう、九十九で止まりません。', { stay: 1 }); await say('okami', '……百。', { stay: 1 }); SND.play('chime'); await say('suzu', 'もう、いいよー！', { face: { eyes: 'smile', mouth: 'smile' } }); } },
      { t: '宗一さんと', f: async function () { await say('soichi', '……ゆうべ話した、親父のことだがな。「戸じまりしとけよ」ってやつ。', { face: { brow: 'none' } }); await say('soichi', '二十年、考えてたらよ。……ありゃ、「おまえらが、無事でいろよ」って意味だ。たぶん。'); if (S.way('cm1') === 2) await say('soichi', 'あのくぐり戸もな。……いつでも帰ってこい、って意味だったんだろうよ。'); await say('soichi', '言葉ってのは、足りねえくらいで、ちょうどいいのかもしれねえな。'); } },
      { t: 'ミナと', f: async function () { await say('mina', 'あんたたち、ふたり並ぶと、ほんとに鏡みたい。ほら、まゆの傷まで、右と左。', { face: { eyes: 'smile', mouth: 'smile' } }); await say('mina', 'わたし、弟が、ふたりになっちゃった。……いっぺんに。得したなあ。', { face: { tears: 1, eyes: 'smile', mouth: 'smile' } }); await say('boy', 'ぼくが、おにいちゃんだよ。', { label: 'ユウ', face: { mouth: 'flat' } }); await say('mina', 'はいはい。', { face: { eyes: 'smile', mouth: 'smile' } }); if (S.way('cm2') === 1) await say('mina', 'ゆうべの、新聞。……こわかったけど、見せてくれて、よかった。知らないままで、いたくなかったから。', { face: { eyes: 'open', mouth: 'smile' } }); if (S.way('cm2') === 2) await say('mina', 'ゆうべ、なかなか言ってくれなかったでしょ。……ちくわで、わかっちゃったけどね。', { face: { eyes: 'smile', mouth: 'smile' } }); } }
    ];
    while (q.length) { var i = await G.choose(q.map(function (x) { return x.t; }), 'だれと、話そうか'); await q.splice(i, 1)[0].f(); table({}); }
  };

  // ------------------------------------------------------------------ in the aunt's kitchen, in November
  E.aunt = async function () {
    FP.faces = { aunt: { bg: 'home' } }; FP.show('talk', { who: 'aunt', bg: 'home', eyes: 'open', mouth: 'flat' }); G.place = '叔母さんの家'; G.setTime('次の日'); SND.level('in'); await FP.to('dark', 0, 900); await m('（家に帰って、叔母さんの台所にすわった。……話さなければ、いけないことがある）');
    await say('hero', '叔母さん。手紙の、二枚目。……読んだよ。'); await S.dots(1200); await say('aunt', '……そう。', { face: { mouth: 'flat', eyes: 'down' } }); await say('hero', '叔母さんの、思ったとおりだった。僕は、ユウじゃない。……本物のユウは、二十年前に、あの宿で。'); await say('hero', '僕は……鏡の、ほうなんだ。ずっと、だまっていて、ごめんなさい。'); await S.dots(2000); await m('（鍋の、ことこという音だけが、聞こえる。叔母さんは、しばらく、手もとを見ていた）');
    await say('aunt', 'あの子に、会えたの？', { face: { brow: 'sad', eyes: 'open' } }); await say('hero', 'うん。……おなか、すいたって。みんなで、ごはんを食べた。'); await say('aunt', '……そう。そう。……よかった。', { face: { tears: 1, brow: 'sad', mouth: 'smile' } }); await m('（叔母さんは、そでで、目もとをふいた。それから、立ちあがって、お皿を、ふたつ出した。……いや。みっつ）');
    var c = await G.choose(['「僕は、ここに、いていいの」', '「ユウって、呼んでいいのかな」']); await say('hero', c === 0 ? '……僕は、ここに、いていいの。' : '……僕を、ユウって、呼んでいいのかな。'); await say('aunt', 'どっちだって、いいのよ。', { face: { brow: 'none', mouth: 'smile', eyes: 'open' } }); await say('aunt', 'ほら。ごはん、冷めるよ。', { face: { eyes: 'smile', mouth: 'smile' } }); SND.play('heart'); await S.dots(1400); await m('（……薬売りの話の、女房と、同じことを言った。叔母さんは、あの話を、知らないはずなのに）'); await m('（カレーには、ちくわが、入っていた。……熱くて、しょっぱくて、うまく、飲みこめなかった）'); FP.faces = null; await FP.to('dark', 1, 900);
  };
})();
