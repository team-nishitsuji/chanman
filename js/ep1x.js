/* チャンマンの謎 第1夜、長編のために足した場面：井戸、先生のテープ、停電、三階 */
(function () {
  'use strict';
  var S = G.S, A = S.A, ST = S.ST, ROOM = S.ROOM, MIR = S.MIR, F = S.F, chap = S.chap, inCh = S.inCh, FP = G.FP, m = G.m, n = G.n, say = G.say, heard = G.heard;
  var E = EPS.ep1, SP = E.spots, CH = E.chapters;
  function spot(o) { SP.push(o); }
  function C(id, name, desc) { G.CLUES[id] = { name: name, desc: desc, n: 1 }; }

  C('c_button', '黄色いボタン', '井戸の水をくんだ桶に、しずんでいた。【子どものかっぱ】のボタンらしい。宿の人は、だれのものか知らない。');
  C('c_rule', 'トメさんの話', '先生のテープ。「鏡に映ったものが、こっちへ移ってくる」「ひとり出れば、【ひとり残る】。鬼が、代わる」。……続きは、もう一本のテープにあるらしい。');
  C('c_count', 'ひとつ多い声', '停電のとき、玄関に集まったのは【五人】。なのに、番号を言う声は、六つ聞こえた。六つめは小さな子の声で、僕の「ご」を、そのままくり返した。');
  C('c_kako', '宿の過去帳', '明治三十五年と昭和九年、この宿は山崩れで埋まっている。どちらの頁にも、「【子ひとり、帰る】」と書きそえてあった。');
  G.PAPERS.p_card = { kind: 'letter', name: 'ミナの絵はがき', date: '書きかけ', short: 'ミナの絵はがき', head: '叔母さんへ', body: [
    'きりおい峠に着きました。バスを一本、乗りすごしちゃった。今夜は、かさね屋っていう古い宿です。',
    'いまは、ごはんの前の、探検中。三階にね、すっごく大きな鏡の部屋があるんだって。あとで、のぞいてみようと思います。',
    '　　　　も、元気です。おやつを、わたしのぶんまで食べました。'], note: '最後の行のはじめだけ、字が、白く消えている。' };

  // ------------------------------------------------------------------ the yard and the well
  E.wellAsk = async function () {
    await say('soichi', '……手、空いてるか。水がめが、空なんだ。裏の井戸から、桶に一杯、くんできてくれ。'); await say('soichi', '沢の水は、もう、にごって使えん。……井戸は、裏口を出て、すぐだ。');
    F('wellAsk', true); ROOM.ura.locked = false; G.toast('台所から、裏庭へ出られるようになった');
  };
  E.wellBack = async function () {
    await say('soichi', 'ああ、助かった。……ずぶぬれじゃねえか。悪かったな。'); await m('（宗一さんは、水を大きな鍋にあけた。手つきに、少しも、むだがない）');
    await say('soichi', '二階の洗面所の戸棚に、手ぬぐいがある。使っていい。'); F('wellBack', true); E.found();
  };
  E.buttonTalk = async function () { await say('hero', '桶の底に、これが。'); await say('soichi', '……かっぱの、ボタンだな。子どもの。'); await say('soichi', '鈴のかっぱは、赤だ。こんな色のは、うちじゃ、見たことがねえ。'); await m('（じゃあ、だれが、落としたんだろう。……井戸の、中に）'); };
  E.mountainTalk = async function () {
    await say('soichi', 'きりおい、ってのはな。昔は「切り負い」と書いたらしい。山が、すっぱり切れて、落ちてくる。……そういう所だ。'); await say('hero', 'こわくは、ないんですか。'); await say('soichi', 'こわいさ。だから、沢の音を聞いてる。崩れる前はな、いっぺん、水が止まるんだとよ。');
    await say('hero', 'なのに、ここで、宿を？'); await S.dots(900); await say('soichi', '道に迷ったやつは、どんな夜でも来る。……だれかが、明かりをつけて、待ってなきゃならねえ。じいさんの、口ぐせだ。');
  };
  E.mirrorTalk = async function () { await say('okami', '先々代のころから、ある鏡でございます。'); await say('okami', '古い鏡は、覚えていることが、多すぎるのだそうで。……それで、映すのに、時がかかるのだと、祖母が申しておりました。'); await m('（覚えていることが、多すぎる鏡。……何も覚えていない僕とは、反対だ）'); };
  E.whyHere = async function () { await say('furukawa', 'この宿の、名前ですよ。かさね屋。……何を、重ねてきたんでしょうなあ。'); await say('furukawa', '山が崩れて、埋まる。そのたびに、同じ場所に、建て直す。ふつうは、よそへ移りますよ。'); await say('furukawa', 'まるで、だれかの帰りを、待っているみたいじゃありませんか。'); };

  spot({ id: 'e1well', area: 'ura', x: 550, y: 276, h: 14, w: 26, label: '井戸', when: inCh('n1d'), use: async function () {
    if (F('well')) { await m('（井戸の底は、もう見えない。雨の音だけが、下から返ってくる）'); return; } F('well', true);
    await m('（古い井戸だ。つるべの桶が、ぶら下がっている。重い木のふたを、両手でずらした）');
    await S.colour('well', { rope: 1 }, null, async function () {
      SND.level('out'); await m('（……深い。つめたい風が、下から、顔にあたる）'); await FP.move('me', 1, 1200); await m('（ずっと下の水に、僕の顔が映った。……見なれない、顔だ）');
      SND.play('thump'); FP.p.ripple = 1; FP.p.me = 0; await m('（桶を落とす。顔が、ばらばらに、くだけた）'); await FP.move('ripple', 0.2, 1600); await FP.move('me', 1, 1200); await m('（ゆれが、おさまっていく。もう一度、顔ができあがる）');
      await FP.move('kid', 0.75, 2400); SND.play('heart'); await m('（……となりに、もうひとつ。小さな、まるい頭が、並んでいた）');
      var c = await G.choose(['ぱっと、うしろを見る', '目をはなさずに、見つめる']); if (c === 0) { FP.p.kid = 0; await m('（うしろには、だれもいない。雨と、白い蔵の壁だけだ）'); await m('（もう一度のぞく。……水に映っているのは、僕ひとりだった）'); } else { await S.dots(1500); FP.p.kid = 0.4; await m('（小さな頭が、かたむいた。首をかしげて、僕を見ている）'); FP.p.ripple = 0.8; FP.p.kid = 0; SND.play('chime'); await m('（ぽちゃん、と、しずくが落ちた。……ゆれがおさまったとき、もう、いなかった）'); }
      SND.play('creak'); await m('（綱をたぐって、桶を引き上げる。……くんだ水の底に、何か、しずんでいる）'); FP.show('well', { bucket: 1 }); SND.play('pick'); await m('（小さな、黄色いボタンが、ひとつ）'); G.clue('c_button');
    }); G.objective('くんだ水を、台所の宗一さんにとどける');
  } });
  spot({ id: 'e1hokora', area: 'ura', x: 576, y: 280, h: 22, w: 16, label: '石のほこら', use: async function () { await m('（小さな、石のほこら。中に、石の子どもが、ひとり立っている。……口もとが欠けて、笑っているのか、泣いているのか、わからない）'); await n('かへしたまへ', { label: '足もとに、彫ってある字' }); await m('（昔の、かなづかいだ。……「かえしたまえ」。何を、かえしてほしいんだろう）'); } });
  spot({ id: 'e1kuradoor', area: 'ura', x: 600, y: 286, h: 34, w: 18, label: '蔵の戸', when: inCh('n1d'), use: async function () { await m('（ぶあつい、白い壁の蔵。鉄の戸に、大きな錠前が下がっている）'); } });
  spot({ id: 'e1photos', area: 'chouba', x: 176, y: 252, h: 20, w: 30, label: '壁の写真', when: inCh('n1b', 'n1d'), use: async function () { await m('（泊まった人たちの、記念写真。みんな、宿の前の、大きな杉の木の下で笑っている）'); await m(chap() === 'n1b' ? '（いちばん新しい一枚だけ、まだ、壁にはっていない。……写真立てが、空のまま、置いてある）' : '（空の写真立て。……今夜のお客のために、取ってあるのだろうか）'); } });
  spot({ id: 'e1keys', area: 'chouba', x: 194, y: 236, h: 6, w: 14, label: '鍵かけ', when: inCh('n1b', 'n1d'), use: async function () { await m('（部屋の鍵を下げる、板。「ききょう」「かえで」「ひいらぎ」。……いちばん上の「鏡の間」だけ、くぎが、さびている）'); } });

  // ------------------------------------------------------------------ writing down the old woman's words
  async function tapeWork() {
    W.place('hero', 'hiiragi', 470, 1); W.place('furukawa', 'hiiragi', 490, -1); W.snapCam(); G.setTime('夜 十時すぎ'); await G.wait(500);
    await say('furukawa', 'やあ、ユウくん。名前と仕事が、わかりましたか！　それは、よかった。'); await say('furukawa', 'テープ起こし、とはねえ。……ひとつ、手を貸してもらえませんか。風呂がわくまでの、あいだだけ。');
    await S.colour('recorder', {}, { furukawa: { bg: 'room' } }, async function () {
      FP.living = false; await say('furukawa', '谷のはずれに住む、トメさんという、おばあさんの話です。明治の生まれでね。チャンマンのことなら、村でいちばん、くわしい。', { stay: 1 }); await say('furukawa', 'ところが、声が小さい。歯も、ない。……何度聞いても、字にできないところが、あるのです。', { stay: 1 });
      await m('（録音機の、ボタンにさわる。……ふしぎだ。自分の名前も忘れていたのに、指は、使い方を覚えていた）'); FP.p.on = 1; SND.play('hiss'); await n('……よう来たのう、こんな山の中まで。……チャンマンの、話かね。', { label: 'テープの声（トメさん）' }); await n('子どものころは、その名を、夜に言うちゃいけん、と、しかられたもんじゃ。呼ぶと、来るからの。', { label: 'テープの声（トメさん）' }); FP.p.on = 0;
      await m('（目をとじて、耳をすます。聞こえた音に、いちばん合う字を、あてていく。……それが、僕の仕事だ）');
      await G.transcribe({ label: 'テープの声（トメさん）', items: [
        { sound: '……【やまが　なる　ばん】は、かがみに、ふとんを　かけて、ねろ。', opts: ['山が、鳴る晩', '山が、なる番', '山が、成る版'], ok: 0, again: 'ごう、ごう、とな。腹の底に、ひびくんじゃ。……そういう日は、外へも出られん。', no: { 1: '（「番」だと、山が、順番を待っていることになる。……そのあとが「寝ろ」だ。夜の話じゃないか？）', 2: '（書いてみて、自分で首をかしげた。意味が、通らない）' }, yes: '（山が、鳴る晩。……山崩れの、前ぶれのことだろうか）',
          then: async function () { await say('furukawa', 'おお、「鳴る」のほうですか！　わたしは「なる番」だと思って、三日も悩みましたよ。はっはっは。'); FP.show('recorder', {}); } },
        { sound: 'かがみに【うつった】ものがな、こっちへ【うつって】くる。それが、チャンマンよ。', opts: ['移ったものが、映ってくる', '写ったものが、写ってくる', '映ったものが、移ってくる'], ok: 2, again: '中におるもんが、出てくるんじゃ。……するっと、こっちがわへな。', no: { 0: '（鏡に「移った」……？　引っこしたみたいだ。順番が、逆じゃないか）', 1: '（「写」は、写真の字だ。鏡には、使わない）' }, yes: '（同じ音なのに、ひとつめと、ふたつめで、字がちがう。鏡に【映】ったものが、こっちへ【移】ってくる）',
          then: async function () { await say('furukawa', '……字にすると、こわさが、はっきりしますなあ。'); FP.show('recorder', {}); } },
        { sound: 'ひとり　出れば、ひとり　残る。……おにが【かわる】んじゃ。', opts: ['鬼が、変わる', '鬼が、代わる', '鬼が、買わる'], ok: 1, again: '数はな、いつも、おんなじじゃ。前の鬼が帰って、次のもんが、鬼になる。', no: { 0: '（姿が変わる、という話なら、「数は同じ」とは、言わないはずだ）', 2: '（……つかれているのかもしれない。もう一度、前後を聞こう）' }, yes: '（代わる。役を、入れかわる。……鏡の中の鬼は、いつも、ひとり。だれかが出れば、かわりに、だれかが残る）' }
      ] });
      G.clue('c_rule'); FP.p.on = 1; await n('……じゃがな、先生。わたしは、あの子を、鬼とは思えんのよ。', { label: 'テープの声（トメさん）' }); await S.dots(1200); await n('あの子は、毎晩――', { label: 'テープの声（トメさん）' }); SND.play('tick'); FP.p.on = 0; await m('（かちん。……テープは、そこで終わっていた）');
      var c = await G.choose(['「あの子」って、だれですか', '続きは、ないんですか']); if (c === 0) await say('furukawa', 'さあ……。トメさんは、明治の山崩れのとき、十二だったそうです。だれかを、知っていたのでしょうな。'); else await say('furukawa', '二本めのテープが、あるはずなんですがね。……さて、どこへ、しまったやら。年は、とりたくないものです。');
      await say('furukawa', 'ユウくん。言い伝えというものはね、たいてい、聞きまちがいで、できているんですよ。'); await say('furukawa', 'だれかが言って、となりの人が、聞く。少しだけ、ちがう字を、あてる。……百年もたてば、まるで別の話だ。'); await say('furukawa', 'だから、わたしは、もとの音をさがしているんです。いちばん、はじめに。だれが、だれに、何と言ったのか。'); heard('h_oto', '古川先生', 'いちばん、はじめに。だれが、だれに、何と言ったのか', '先生の部屋で');
      await m('（もとの、音。……その言葉が、なぜか、胸に残った）');
    });
    SND.play('bell'); await say('okami', 'ユウさま。お風呂が、わきましたよ。', { label: '女将さんの声' }); await say('furukawa', 'さあ、行ってらっしゃい。……ありがとう。いい耳を、していますね。'); await m('（先生に頭を下げて、一階へ下りた）');
  }
  CH.n1t = { label: '先生のテープ', walk: false, setup: function () { S.clear(1); MIR.hiiragi.covered = true; MIR.kikyo.covered = true; W.place('hero', 'hiiragi', 470, 1); W.place('furukawa', 'hiiragi', 490, -1); G.objective(''); S.lag('1拍', 0.9); }, run: async function () { await tapeWork(); return 'n1e'; } };

  // ------------------------------------------------------------------ the lights go out
  async function blackout() {
    W.place('hero', 'c0', 390, -1); W.snapCam(); G.setTime('夜 十時半すぎ'); await m('（服を着て、廊下へ出た。……まだ、胸がどきどきしている）'); SND.play('buzz'); W.flick = W.t; await G.wait(700); SND.play('buzz'); W.forceDim = true; SND.play('tick');
    await m('（ぱちん、と音がして、明かりが、ぜんぶ消えた）'); await say('okami', 'みなさま、そのまま。……暗うございますから、玄関へ、お集まりくださいまし。', { label: '女将さんの声' }); await m('（壁に手をついて、声のほうへ歩いた）');
    await S.colour('heads', {}, null, async function () {
      FP.living = false; await m('（まっ暗な玄関に、人の気配が、ひとつ、ふたつ。……顔は、よく見えない）'); FP.p.lit = 'okami'; await say('okami', 'みなさま、おそろいでしょうか。けがを、なさってはいけません。順に、番号をおねがいいたします。', { stay: 1 }); await say('okami', 'わたくしから。……いち。', { stay: 1 });
      FP.p.lit = 'soichi'; SND.play('tick'); await say('soichi', 'に。', { stay: 1 }); FP.p.lit = 'furukawa'; SND.play('tick'); await say('furukawa', 'さん。', { stay: 1 }); FP.p.lit = 'mina'; await S.dots(1100); await say('mina', '……さん。', { stay: 1 }); FP.p.lit = 'furukawa'; await say('furukawa', 'はっはっは。ミナさん、次は「し」ですよ、「し」。', { stay: 1 });
      FP.p.lit = null; await m('（ミナは、笑わなかった。……いまの「さん」は、先生の言い方に、そっくりだった）'); await say('okami', 'では、ユウさま。', { stay: 1 }); await say('hero', '……ご。'); await S.dots(1700);
      FP.p.lit = 'glass'; SND.play('mirror'); FP.p.kid = 0; FP.move('kid', 0.55, 900); await say(null, '……ご。', { label: '？' }); SND.play('heart'); await m('（……もう、ひとり）'); await m('（小さな、子どもの声だった。玄関の、まっ暗なガラスのほうから）');
      var c = await G.choose(['「だれだ」と、声をかける', 'だまって、耳をすます', '「鈴ちゃん？」と、呼んでみる']);
      if (c === 0) { await say('hero', 'だれだ。'); await S.dots(1200); await say(null, '……だれだ。', { label: '？' }); await m('（僕の言葉が、そのまま、返ってきた。壁にぶつけた、ボールみたいに）'); } else if (c === 1) { await S.dots(1600); await m('（息をする音が聞こえる。ひとつ、ふたつ……六つ。ここには、五人しか、いないのに）'); } else { await say('hero', '……鈴ちゃん？'); FP.p.lit = 'okami'; await say('okami', '鈴？　鈴なの？　……いいえ。あの子なら、髪の鈴が、鳴りますもの。', { stay: 1 }); }
      await FP.move('kid', 0, 700); FP.p.lit = 'okami'; await say('okami', '……へんですねえ。数が、合いません。', { stay: 1 }); FP.p.lit = 'soichi'; await say('soichi', '気のせいだ。ヒューズが飛んだんだろう。台所を見てくる。……おい、あんた。あとから、明かりを持ってきてくれ。', { stay: 1 }); G.clue('c_count');
      FP.p.lit = 'okami'; await say('okami', 'では、ろうそくを一本。……ユウさま。もし、火が横にたおれたら、お止まりくださいまし。', { stay: 1 }); await say('okami', '風もないのに、たおれることが、ございますから。', { stay: 1 }); await m('（どういう意味か、聞きかえすより先に、女将さんの手が、ろうそくをにぎらせた）');
      await G.candleWalk([
        { text: '（廊下は、まっ暗だ。火は、まっすぐに立っている）' },
        { bend: 1, sfx: 'creak', text: '（風もないのに……火が、横にたおれた）', after: '（……足音が、僕の横を、通りすぎていく。とた、とた、とた。軽い、小さな足音）' },
        { text: '（火が、もとにもどった。広間の前だ。戸のすきまの向こうも、まっ暗だ）', after: '（かた、と、茶わんの鳴る音がした。……だれも、いないはずなのに）' },
        { bend: 1, sfx: 'heart', kid: 0.26, text: '（火が、また、たおれた。……廊下の先に、小さな影が、立っている）', after: '（僕は、動かない。影も、動かない。……ひとつ、ふたつ、みっつ。【先に動いたのは、影のほう】だった。くるりと向きを変えて、暗いほうへ、帰っていく）' },
        { text: '（火が、まっすぐになった。台所の戸は、すぐそこだ）' }
      ]);
    });
    W.place('hero', 'chubo', 470, 1); W.place('soichi', 'chubo', 488, -1); W.snapCam(); W.fade = 1; await G.wait(600); await say('soichi', 'おう。ここを、照らしてくれ。……そうだ、そのまま。'); SND.play('pick'); await G.wait(500); W.forceDim = false; SND.play('buzz'); await m('（ぶん、と音がして、明かりがもどった）');
    await say('hero', '宗一さん。いま、廊下に、子どもが……。'); await S.dots(1000); await say('soichi', '鈴じゃ、ねえんだよな。鈴なら、走る。……止まって、待ってたり、しねえ。'); await m('（宗一さんも、見たことが、あるんだ）'); await say('soichi', '表の階段だけ、電球が切れちまった。上がるなら、裏から行きな。'); ST.echo = true;
  }
  CH.n1p = { label: '停電', walk: false, setup: function () { S.clear(1); MIR.hiiragi.covered = true; MIR.kikyo.covered = true; W.place('hero', 'c0', 390, -1); G.objective(''); S.lag('10秒', 10); }, run: async function () { await blackout(); return 'n1e'; } };

  // ------------------------------------------------------------------ the third floor
  function up3() { return G.has('c_kako') && G.hasPaper('p_card'); }
  spot({ id: 'e1kako', area: 'butsuma', x: 436, y: 110, h: 24, w: 18, label: '仏壇の引き出し', when: inCh('n1s'), use: async function () {
    if (G.has('c_kako')) { await m('（鍵のあった所が、四角く、ほこりが、とれている。……だれかが、持っていったんだ）'); return; }
    await m(F('tk_n1ssoichia') ? '（鏡の間の鍵は、ここにあるはずだった。……ない。ほこりの上に、鍵の形だけが、残っている）' : '（引き出しの中に、「鏡の間」と書いた札がある。……鍵は、ない。ほこりの上に、鍵の形だけが、残っている）'); if (F('jingle')) await m('（ミナのポケットで鳴った、あの音。……鍵だったんだ）'); await m('（その下に、古い帳面。この宿で亡くなった人の、名前の控え……過去帳だ）'); await n('明治三十五年　山崩れ　十一人\n子ひとり、帰る\n\n昭和九年　山崩れ　三人\n子ひとり、帰る', { label: '過去帳' });
    await m('（山が崩れるたびに、宿は埋まって。それでも、建て直されてきた）'); await m('（……「子ひとり、帰る」。助かった、と書かずに、「帰る」と書いてある。どちらの頁も、同じ字で）'); G.clue('c_kako');
  } });
  spot({ id: 'e1frames', art: 'frames', area: 'butsuma', x: 396, y: 92, h: 16, w: 22, label: '額の写真', when: inCh('n1s'), use: async function () { await m('（黒いふちの写真が、四枚。代々の、女将さんだ。……四人とも、同じ笑い方をしている）'); await m('（口は、笑っている。目だけが、だれかを、さがしている）'); } });
  spot({ id: 'e1card', art: 'camera', area: 'monooki', x: 188, y: 129, h: 6, w: 12, label: 'カメラと、はがき', when: inCh('n1s'), use: async function () {
    if (G.hasPaper('p_card')) { await m('（カメラは、まだ一枚も、うつしていない。枚数の数字が、はじめのままだ。……うつす前に、何かが、あったんだ）'); return; }
    await m('（床に、小さなカメラが落ちている。宿の物じゃない。そばに、書きかけの、絵はがき）'); await G.readPaper('p_card'); await m('（元気な字だ。……夕食の席にいたミナと、同じ人が書いたとは、思えない）'); await m('（「あとで、のぞいてみようと思います」。夕食の前に、ミナは、鏡の間へ行ったんだ）'); await m('（それと、最後の行。……だれが、元気だって？　名前のところだけ、まっ白だ）');
  } });
  spot({ id: 'e1chest1', area: 'monooki', x: 169, y: 128, h: 14, w: 20, label: '古い長持ち', when: inCh('n1s'), use: async function () { await m('（大きな長持ち。ふとんを、しまう箱だ。……ふたのすきまから、ちりん、と鳴った気がして、手を止めた）'); await m('（耳をつけてみる。……何も、聞こえない）'); } });
  spot({ id: 'e1kdoor', area: 'c2', x: 300, y: 132, h: 20, w: 12, label: '戸に、耳をつける', when: inCh('n1s'), use: async function () {
    if (Math.abs(A.soichi.x - 320) > 4) { W.place('soichi', 'c2', 372, -1); await W.walk('soichi', 'c2', 320); A.soichi.facing = -1; }
    await m('（鏡の間。……錠前が、外れて、ぶら下がっている）'); SND.play('thump'); await S.dots(700); SND.play('thump'); await m('（どん。……どん。中から、にぶい音がする。ガラスを、たたいているみたいな音だ）');
    if (!up3()) { await say('soichi', '……待て。あわてるな。あの娘が、この階で何をしてたのか、先に見とけ。物置と、仏間だ。'); return; }
    await say('soichi', '……いるな。ふたり、いるみたいに聞こえるぞ。'); await m('（ひとり出れば、ひとり残る。……トメさんの声が、耳の奥で鳴った）'); var c = await G.choose(['戸を、開ける', 'まだ調べる']); if (c === 0) { SND.play('slide'); G.endExplore('n1h'); }
  } });
  CH.n1s = { label: '三階', setup: function () { S.clear(2); W.place('hero', 'c2', 488, -1); G.showTrust(true); S.lag('1分', 60); ROOM.kagami.lockMsg = '戸のそばで、よく様子を見よう'; S.npc('okami', 'chouba', 196, -1, async function () { await say('okami', '……三階の鏡は、どうか、のぞきこまないでくださいまし。宗一から、はなれませんように。'); }); S.npc('soichi', 'c2', 470, 1, S.talk('soichi', [
    { id: 'a', first: 1, f: async function () { await say('soichi', '三階か。……ガキのころから、好きになれねえ。'); await say('soichi', '鏡の間の鍵は、仏間の、仏壇の引き出しだ。物置には、がらくたしかねえが……戸が、開いてるな。'); } },
    { id: 'b', q: '鏡の間には、何が', f: async function () { await say('soichi', '鏡だ。いちばんでかいやつは、明治の宿の、焼け残り……いや、埋まり残りか。'); await say('soichi', 'ばあさんは、毎年、あの前に飯を置いてた。だれの飯だと聞いたら、「さあ、だれだろうねえ」だとよ。'); } }
  ], async function () { await say('soichi', '……音がしたら、すぐ下がれ。'); }), true); }, run: async function () { return S.walkabout('三階を調べる。物置と、仏間', '真夜中'); } };
  var g0 = E.goal, h0 = E.hint; E.goal = function () { return chap() === 'n1s' ? S.left('三階を調べる。物置と、仏間', [G.has('c_kako'), G.hasPaper('p_card')]) || '鏡の間の戸に、耳をつけてみる' : g0(); };
  E.hint = function () { if (chap() !== 'n1s') return h0(); return !G.has('c_kako') ? '鍵は、仏間の仏壇の引き出しにあるはずだ。' : !G.hasPaper('p_card') ? '物置の戸が、開いている。床を、よく見よう。' : '鏡の間の、戸の前へ行こう。'; };
  // the professor's tale after dinner. He stops before the end: the end belongs to the third night
  async function tale() {
    W.place('hero', 'hiroma', 256, 1); W.place('furukawa', 'hiroma', 276, -1); W.place('mina', 'hiroma', 306, -1); W.place('okami', 'hiroma', 326, -1); W.snapCam(); G.setTime('夜 十時まえ'); await G.wait(400); await m('（膳が、下げられた。話し声がとぎれると、雨の音が、急に近くなった）');
    await say('furukawa', 'さて。食後に、ひとつ。……この宿に、むかしから伝わる話を、いかがです。'); await S.colour('talk', { who: 'furukawa', bg: 'dark' }, { furukawa: { bg: 'dark' }, mina: { bg: 'dark', eyes: 'open', mouth: 'flat' } }, async function () {
      await say('furukawa', 'むかし、薬売りの男が、この宿に泊まりました。冬のはじめの、寒い晩です。'); await say('furukawa', '男は、つかれておりましてね。鏡に布をかけるのを、忘れて寝てしまった。'); await say('furukawa', '真夜中に、目がさめた。……だれかに、見られている気がしたのです。');
      FP.show('tall', { gone: 1, noGlasses: 1 }); SND.play('creak'); await say('furukawa', '月あかりの中に、鏡がある。鏡の中には、自分の寝ている、ふとんが見える。', { stay: 1 }); await say('furukawa', 'ところが。……そのふとんが、もう、めくれておった。', { stay: 1 }); SND.play('heart'); await S.dots(1300);
      FP.show('talk', { who: 'furukawa', bg: 'dark' }); var c = await G.choose(['鏡の男が、先に起きていた？', '……それで、どうしたんです']); await say('furukawa', c === 0 ? 'そのとおり。鏡の中の男は、もう起きて、すわって、こちらを見ていたのです。' : '鏡の中の男が、もう起きて、すわって、こちらを見ていたのです。'); await say('furukawa', '男は、ふとんを頭からかぶって、朝まで、ふるえておりました。'); await say('furukawa', '……朝になって。宿の者が見に行くと、部屋には、だれもいない。鏡の前に、わらじが、きちんとそろえてあった。');
      await say('hero', '……つれていかれたんですね。鏡の中へ。'); await say('furukawa', 'いいえ。'); await S.dots(900); await say('furukawa', '男は、帰ったのですよ。いつもどおり、山をおりて、女房の待っている家へね。'); await m('（……え？）'); await say('furukawa', 'ただいま、と言って、戸を開けた。女房は、男の顔を見て――');
      SND.play('tick'); FP.show('okami', { smile: 0 }); await say('okami', '先生。', { stay: 1 }); await m('（女将さんの声が、話を、ぷつりと切った）'); await say('okami', 'そのお話は、しまいまで、なさらないでくださいまし。……夜は、よくありません。', { stay: 1 }); await say('hero', '最後は、こわい話なんですか。'); await S.dots(900); await say('okami', 'さあ……。祖母は、しまいになると、いつも、泣いておりました。', { stay: 1 });
      FP.show('talk', { who: 'furukawa', bg: 'dark' }); await say('furukawa', 'はっはっは。これは失礼。……ユウくん、続きは、いつか、昼間にしましょう。'); FP.show('talk', { who: 'mina', bg: 'dark', eyes: 'open', mouth: 'flat' }); await m('（ミナだけが、先生を、じっと見ていた。……続きを、待っているみたいに）');
    });
    heard('h_tale', '古川先生', '男は、帰ったのですよ。女房の待っている家へね', '夕食のあとの、昔話');
  }
  CH.n1k = { label: '薬売りの話', walk: false, setup: function () { S.clear(1); W.place('hero', 'hiroma', 256, 1); G.objective(''); S.lag('1拍', 0.9); }, run: async function () { await tale(); return 'n1d'; } };

  // more to look at in the empty room
  spot({ id: 'e1bag', art: 'bag', area: 'hiiragi', x: 441, y: 206, h: 10, w: 16, label: '先生のかばん', when: inCh('n1f'), use: async function () { await m('（革のかばん。替えのテープと、時刻表と、のど飴。……帰りの切符も、入ったままだ）'); await m('（写真が一枚。若いころの先生と、小さなおばあさんが、縁側で笑っている）'); await n('トメさんと。\n「あの子に、あやまりたい」と、また言われる。', { label: '写真の裏' }); await m('（……あの子。テープの最後で、トメさんが、言いかけた子だろうか）'); } });
  spot({ id: 'e1closet', area: 'hiiragi', x: 458, y: 192, h: 34, w: 16, label: '押し入れ', when: inCh('n1f'), use: async function () { await m('（押し入れを開ける。……ざぶとんと、まくら。人が、かくれられる場所はない）'); await m('（天井の板も、ほこりがつもったまま。だれも、さわっていない）'); } });
  E.more1f = function () {
    var a = A.okami.talk, first = true; A.okami.talk = async function () {
      if (F('om1')) { await a(); return; } if (first && !F('tk_n1fokamia')) { first = false; await a(); return; }
      F('om1', true); await say('hero', '前にも、こんなことが、あったんですか。'); await S.dots(1000); await say('okami', '……祖母の代に、いちど。朝になると、お客さまが、おひとり足りない。お部屋には、草履だけが残っていたと。'); await say('hero', 'その人は、見つかったんですか。'); await say('okami', 'それが……。だれも、そのお客さまの、お名前を思い出せなかったそうでございます。'); await say('okami', '宿帳を見ても、そこだけ、白いのです。……だれをさがせばいいのかも、わからなくなって、おしまい。'); await m('（夕食のとき、先生が言っていた。「つれていかれた人は、みんなに忘れられてしまう」）'); await m('（急がないと。……僕まで、先生を忘れてしまう前に）');
    };
  };

  // the telephone rings on a dead line: somebody is still playing
  E.ring = async function () {
    A.hero.path = []; SND.play('bell'); await G.wait(500); SND.play('bell'); await m('（じりりりりん。……帳場の、電話が鳴っている）'); await m('（線は、切れていたはずだ。女将さんは、顔も上げない。……聞こえて、いないのか？）');
    await S.colour('phone', { ring: 1 }, null, async function () {
      SND.play('bell'); await m('（受話器に、手をのばす。……つめたい）'); FP.show('phone', { up: 1 }); SND.play('hiss'); await say('hero', '……もしもし。'); await S.dots(1500); await m('（ざあ、という音。雨の音だ。受話器の向こうも、雨が降っている）'); await say(null, '……もう、いーい、かい。', { label: '受話器の声' }); SND.play('heart'); await m('（子どもの声だ。……男の子？）');
      var c = await G.choose(['「だれを、さがしてるの？」', '「まあだだよ」と答える', 'だまって、聞く']);
      if (c === 0) { await say('hero', 'だれを、さがしてるの？'); await S.dots(1500); await say(null, '……さがしてるの。', { label: '受話器の声' }); } else if (c === 1) { await say('hero', 'まあだだよ。'); await S.dots(1500); await say(null, '……まあだ、だよ。', { label: '受話器の声' }); await m('（少し、うれしそうな声だった）'); } else { await S.dots(1700); await m('（息の音がする。……返事を、待っている）'); }
      SND.play('chime'); await S.dots(900); await say(null, 'まあーだ、だよーー。', { label: '上のほうの声' }); await m('（受話器じゃない。……この宿の、ずっと上のほうから、女の子の声が、答えた）'); SND.play('tick'); await m('（ぷつん。……電話は、それきり、何も言わなくなった）');
    });
    await say('okami', '……ユウさま？　受話器を持って、どうなさいました。'); await say('hero', 'いま、電話が鳴って……。'); await say('okami', '鳴りませんよ。線が、切れておりますもの。'); await m('（かくれんぼは、まだ続いている。……さがしている子が、いる。この宿の、どこかに）');
  };

  // he tries her out
  E.testMina = async function () {
    await m('（……ためしてみよう。もし、僕の考えているとおりなら）'); await S.colour('talk', { who: 'mina', bg: 'room', eyes: 'open', mouth: 'flat' }, { mina: { bg: 'room', eyes: 'open', mouth: 'flat' } }, async function () {
      FP.living = false; var q = [
        { t: '大学では、何を勉強してるの', f: async function () { await say('hero', '大学では、何を勉強してるの。'); await S.dots(1300); await say('mina', '何を、勉強してるの。'); await m('（声の高さも、息つぎも、僕のとおりだ）'); } },
        { t: '夕食の魚は、おいしかったね', f: async function () { await say('hero', '夕食の魚、おいしかったね。'); await S.dots(1300); await say('mina', 'おいしかったね。'); await m('（笑った。……僕が笑ったのと、同じだけ。ひと呼吸、あとから）'); } },
        { t: '夕食の前は、どこにいたの', f: async function () { await say('hero', '夕食の前は、どこにいたの。'); await S.dots(2000); await m('（……返ってこない）'); FP.p.eyes = 'wide'; await m('（ミナの手が、ポケットを押さえた。かちゃり、と、金物の鳴る音がした）'); F('jingle', true); } }
      ];
      while (q.length) { var i = await G.choose(q.map(function (x) { return x.t; }), 'ミナに、話しかける'); await q.splice(i, 1)[0].f(); }
      if (!F('jingle')) F('jingle', true); FP.p.eyes = 'open'; await say('hero', 'きみは……だれ？'); await S.dots(2200); SND.play('mirror'); await m('（ミナは、くり返さなかった。……かわりに、少しだけ、首をかしげた）'); await m('（知らない言葉を聞いた、小さな子みたいに）');
    });
  };

  // the real Mina
  E.afterTalk = async function () {
    await S.colour('talk', { who: 'mina', bg: 'room', eyes: 'open', mouth: 'smile' }, { mina: { bg: 'room', mouth: 'smile' } }, async function () {
      await say('mina', 'わたし、三浦ミナ！　……って、知ってるか。あっちのわたしと、いっしょにいたんだもんね。', { face: { eyes: 'smile' } }); await say('hero', '鏡の中から、ずっと見えてたの？'); await say('mina', '見えてた。でもね、音がしないの。みんなが口をぱくぱくさせてるだけ。', { face: { brow: 'sad' } });
      var q = [
        { t: 'どうして、鏡の中へ', f: async function () { await say('mina', '探検してたの。三階の、おっきい鏡の前で、変な顔して遊んでたんだ。'); await say('mina', 'そしたらさ。……鏡のわたしが、先に、まばたきしたの。', { face: { eyes: 'wide', mouth: 'open' } }); await say('mina', 'あれ？って顔を近づけたら、もう、うしろに床がなかった。', { face: { eyes: 'wide', mouth: 'flat' } }); } },
        { t: '鏡の中は、どんな所', f: async function () { await say('mina', '宿だよ。ここと、おんなじ。……でも、ぜんぶ、反対なの。階段も、時計も、札の字も。', { face: { mouth: 'flat' } }); await say('mina', 'だれもいなくて、寒くて、しーんとしてて。……それでね。ずーっと遠くで、だれかが、数をかぞえてた。', { face: { brow: 'sad', mouth: 'flat' } }); await say('mina', 'いーち、にーい、って。……百まで行くと、また、いちから。', { face: { brow: 'sad', mouth: 'flat' } }); } },
        { t: 'ひとりで、泊まりに来たの', f: async function () { await say('mina', 'うん、ひとり旅！　叔母さんちに行くとちゅうで……。', { face: { mouth: 'smile' } }); await S.dots(900); await say('mina', '……あれ。ひとり、だったよね？　うん。ひとり。', { face: { brow: 'sad', mouth: 'flat' } }); await m(G.hasPaper('p_card') ? '（絵はがきの、最後の行。白く消えた名前。……言おうとして、やめた。本人が、覚えていないのなら）' : '（ミナは、自分の右手を、ふしぎそうに見ていた）'); } }
      ];
      while (q.length) { var i = await G.choose(q.map(function (x) { return x.t; }), 'ミナに聞く'); await q.splice(i, 1)[0].f(); }
    });
    await say('hero', '先生は……まだ、鏡の中に。'); await say('mina', '先生？　うん、すれちがったよ。わたしが出てくるとき。'); await say('mina', '小さい子の手をね、こう、ひいてたの。声は、出てなかったけど。……「だいじょうぶ」って、顔に書いてあった。'); await m('（……手をひかれていたのは、先生のほうだと、思っていた）'); await m('（ひとり出れば、ひとり残る。ミナの姿をしたものが、鏡へ帰って、ミナが、もどってきた。……じゃあ、先生は？　どうして、自分から？）');
  };
})();
