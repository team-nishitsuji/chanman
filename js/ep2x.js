/* チャンマンの謎 第2夜、長編のために足した場面：夢、電話、蔵の忘れ物、先生の二本めのテープ、浴場の鏡のつづき、同じ道 */
(function () {
  'use strict';
  var S = G.S, A = S.A, ST = S.ST, ROOM = S.ROOM, MIR = S.MIR, F = S.F, chap = S.chap, inCh = S.inCh, FP = G.FP, m = G.m, n = G.n, say = G.say, heard = G.heard;
  var E = EPS.ep2, SP = E.spots, CH = E.chapters;
  function spot(o) { SP.push(o); }
  function C(id, name, desc) { G.CLUES[id] = { name: name, desc: desc, n: 2 }; }

  C('d_glasses', '先生の眼鏡', '蔵の「忘れ物」の棚にあった。宿の人は、だれの物かわからず、ここへしまったらしい。');
  C('d_tape2', '二本めのテープ', 'トメさんの話の続き。帰ってこない人のために、毎日ごはんをよそって待つ。それが【陰膳（かげぜん）】。あの子は、一度だけ寝言を言った。「【さきに、いって】」。');
  C('d_crayon', 'クレヨンの箱', '忘れ物の棚にあった。【黄色】の一本だけが、なくなっている。');
  C('d_recall', '思い出した三人', '眼鏡と、雑誌と、テープの声。物を見せると、三人とも、ほんの少しのあいだだけ、先生を思い出した。……そして、また忘れた。');
  C('d_name', '鏡の字のつづき', '浴場の鏡の「かえして」には、続きがあった。僕が出ていったあと、あの子は、もうひとつ書いていた。「【なまえ】」。');
  C('d_call', '遅れる電話', '電話の叔母さんは、僕の問いに、ひとつずつ遅れて答えた。最後に、こう言った。「うしろで、子どもの声がするわ」。');

  // ------------------------------------------------------------------ the dream
  E.dream = async function () {
    FP.o = { hue: 1, lids: 0, mosaic: 2, white: 0, dark: 1 }; FP.show('okami', { smile: 1 }); G.place = '夢'; await FP.to('dark', 0.35, 1200); await m('（夢を見ていた）'); await m('（僕は、四角い窓の中に立っている。向こうに、だれかがいる。笑って、何か言っている）'); await m('（……声が、しない。口だけが、動いている）'); await S.dots(1500); await say(null, '……ちゃんと、食べましたか。', { label: '遅れてきた声' }); await m('（口が閉じてから、だいぶたって、声だけが届いた）');
    await m('（返事をしようとした。でも、のどから出てきたのは）'); await say('hero', '……ちゃんと、食べましたか。'); SND.play('heart'); await m('（同じ言葉だった。……ほかの言葉が、ひとつも、見つからない）'); await m('（窓をたたく。つめたい。向こうの人は、気づかずに、明かりを消して、出ていってしまう）'); await FP.to('dark', 1, 900); SND.play('glass'); await m('（まってくれ――）'); FP.o.mosaic = 0; FP.o.dark = 0; FP.show('black'); G.place = null;
  };

  // ------------------------------------------------------------------ the kitchen radio
  spot({ id: 'e2radio', art: 'radio', area: 'chubo', x: 497, y: 262, h: 9, w: 12, label: 'ラジオ', use: async function () {
    if (F('radio')) { await m('（ざあ、という音だけがする。……雨の音なのか、ラジオの音なのか、わからない）'); return; } F('radio', true); await m('（棚の上の、古いラジオ。つまみを回してみる）'); SND.play('hiss'); await n('……峠の旅館では、今夜もお客さまを……ざあ……大雨に、じゅうぶん、お気をつけ……', { label: 'ラジオ' }); await G.wait(400); SND.play('hiss'); await n('……行方のわからない男性は、二日たった、いまも……ざあ……警察では、山の中を……', { label: 'ラジオ' }); SND.play('tick');
    await m('（……男性。行方の、わからない。僕の、ことか？）'); if (A.soichi.visible && A.soichi.area === 'chubo') { await say('soichi', 'そいつは、こわれてる。電池も入ってねえのに、夜になると、ひとりでしゃべる。'); await say('soichi', '昔の話をしたり、先の話をしたりな。……まともに聞くと、飯がまずくなる。'); }
  } });
  spot({ id: 'e2well', area: 'ura', x: 550, y: 276, h: 14, w: 26, label: '井戸', use: async function () { await m('（ふたをずらして、のぞく。……水が、ゆうべより高い。茶色くにごって、すぐそこまで来ている）'); await m('（顔は、もう映らなかった）'); } });
  spot({ id: 'e2cline', art: 'crayon', area: 'c0', x: 330, y: 282, h: 4, w: 12, label: '黄色い線', when: function () { return chap() === 'n2d' && !!F('cline'); }, use: async function () { await m('（黄色いクレヨンの線。……子どもの手の高さで、ずっと、続いている）'); } });
  spot({ id: 'e2hokora', area: 'ura', x: 576, y: 280, h: 22, w: 16, label: '石のほこら', use: async function () { await m('（石の子どもの足もとに、米つぶが、少し。……だれかが、握り飯を、おそなえしたらしい）'); await m('（いまは、もう、ない。……雨の夜に、だれが、食べたんだろう）'); } });

  // ------------------------------------------------------------------ the telephone
  async function call() {
    W.place('hero', 'chouba', 184, 1); W.place('okami', 'chouba', 211, 1); W.snapCam(); await G.wait(400); await m('（ぬれた肩をふいて、玄関へ上がったときだった）'); SND.play('bell'); await G.wait(700); SND.play('bell'); await m('（じりりりりん。……帳場の電話が、鳴っている。女将さんは、やっぱり、気づかない）');
    await S.colour('phone', { ring: 1 }, null, async function () {
      SND.play('bell'); await m('（ゆうべは、子どもの声だった。……今夜は？）'); FP.show('phone', { up: 1 }); SND.play('hiss'); await say('hero', 'もしもし。'); await S.dots(1600); await m('（返事がない。雨の音の奥に、だれかの息づかい。……切っちゃ、だめだ。何か、話しかけよう）');
      await G.latePhone({ label: '受話器の声', first: '……はい、もしもし。……ユウ？　ユウなの？', last: 'いま、かさね屋にいるんだ。……聞こえてる？', after: {
        1: async function () { await m('（女の人の声。……知っている声だ。頭じゃなくて、胸の奥が、覚えている）'); SND.play('heart'); await m('（叔母さんだ。車に、メモを残してくれた）'); },
        2: async function () { await m('（……え？　いま、そんなことは、聞いていない。話が、かみあわない）'); },
        3: async function () { await m('（答えが、ずれている。ひとつ、前の……）'); }
      }, qs: [
        { id: 'since', q: '「僕は、いつから、叔母さんの家にいるの」', a: '七つのときからよ。どうしたの、急に。' },
        { id: 'flower', q: '「花は、何本、持っていけばいいんだっけ」', a: '五本でしょう。毎年、いっしょに数えたじゃない。' },
        { id: 'inn', q: '「かさね屋って宿を、知ってる？」', a: '……その名前、だれに聞いたの。あそこは、もう……。' }
      ] });
      SND.play('hiss'); await m('（ざあ、と音が大きくなって、声が遠ざかる。……いまのうちに、考えろ。叔母さんは、どの問いに、何と答えた？）');
      await G.phase(async function () {
        await G.ask({ kind: 'choice', q: '電話の答えは、どうなっていた？', options: ['うそばかり、ついていた', 'ひとつ前の問いに、答えていた', '次の問いに、先に答えていた'], answer: 1, hint: 'はじめの「もしもし」の返事は、いつ来ただろう。', wrongFor: { 0: '（うそをつく理由がない。声は、本当に、心配そうだった）', 2: '（はじめに返ってきたのは、「はい、もしもし」だ。先じゃない）' } });
        await G.ask({ kind: 'choice', q: 'それなら、「あそこは、もう……」は、何の答え？', options: ['叔母さんの家のこと', '供える花のこと', 'かさね屋のこと'], answer: 2, hint: '「その名前、だれに聞いたの」と言っていた。', wrongFor: { 0: '（自分の家のことなら、「あそこ」とは言わない）', 1: '（花の答えは、「五本でしょう」だ）' } });
      });
      await m('（かさね屋は、「もう」……何なんだ。もう、やっていない？　もう、ない？）'); await say('hero', '叔母さん。かさね屋は、どうなったの。'); await S.dots(2200); await m('（返事は、ひとつ、遅れてくる。……さっき僕は、「いま、かさね屋にいる」と言った。その、答えが）'); await say(null, '……ユウ。だれと、いっしょにいるの。', { label: '叔母さんの声' }); await S.dots(900); await say(null, 'うしろで、子どもの声がするわ。', { label: '叔母さんの声' }); SND.play('sting'); SND.play('tick'); await m('（ぷつん。……電話は、切れた）'); await m('（振り返る。だれも、いない。……下駄箱のいちばん下で、黄色い長ぐつが、こちらを向いていた）'); G.clue('d_call');
    });
    A.okami.facing = -1; await say('okami', 'ユウさま。そんなところで、どうなさいました。'); await say('hero', '……女将さん。先生の荷物は、どこへ行ったんでしょう。ノートも、録音機も。'); await say('okami', 'ですから、先生という方は……。ああ、でも。どなたの物かわからない忘れ物でしたら、裏の蔵に、棚がございますよ。'); await say('okami', '毎朝、ひとつ、ふたつ、ふえておりましてね。ふしぎなことに。鍵は、宗一が持っております。'); heard('h_kura', '女将さん', 'どなたの物かわからない忘れ物は、裏の蔵に', '玄関で');
  }
  CH.n2p = { label: '遅れる電話', walk: false, setup: function () { S.clear(1); MIR.kikyo.covered = true; W.place('hero', 'chouba', 184, 1); W.place('okami', 'chouba', 211, 1); G.objective(''); S.lag('半日', 43200); }, run: async function () { G.setTime('夕方 六時ごろ'); await call(); return 'n2k'; } };

  // ------------------------------------------------------------------ the storehouse and its shelf
  spot({ id: 'e2kdoor', area: 'ura', x: 600, y: 286, h: 34, w: 18, label: '蔵の戸', when: function () { return ROOM.kura.locked; }, use: async function () { await m(F('kurakey') ? '（鍵を回す。重い戸が、ゆっくり動いた）' : '（大きな錠前が下がっている。……宗一さんが、鍵を持っているはずだ）'); } });
  spot({ id: 'e2shelf', area: 'kura', x: 656, y: 262, h: 40, w: 30, stand: 14, label: '忘れ物の棚', use: async function () { if (chap() === 'n2k' && !G.has('d_tape2')) await shelf(); else await m('（忘れ物の棚。持ち主を忘れられた物が、ならんでいる。……どれも、ていねいに、ほこりをはらってある）'); } });
  spot({ id: 'e2trunks', area: 'kura', x: 680, y: 288, h: 20, w: 20, label: '大きな木箱', use: async function () { await m('（大きな木箱を、開けてみる。古い看板が、三枚。どれも「かさね屋」。……どれも、まん中から折れて、泥のあとがついていた）'); } });
  spot({ id: 'e2oldm', area: 'kura', x: 704, y: 272, h: 44, w: 20, label: '布のかかった物', use: async function () { await m('（すみに、人の背より高い物が立っている。布の上から、なわで、ぐるぐる巻きにしてある）'); await m('（……鏡だ。さわらなくても、わかる。布の向こうから、つめたい風が、もれている）'); } });
  async function shelf() {
    var g = { glasses: G.has('d_glasses') ? 1 : 0, tapebox: F('sh_tape') ? 1 : 0, crayon: 0, book: F('sh_book') ? 1 : 0 }, p = { gone: g, torch: [96, 60] };
    await S.colour('shelf', p, null, async function () {
      if (!F('sh')) { F('sh', true); await m('（懐中電灯の先に、棚が浮かびあがった。眼鏡、わらじ、人形、鉄びん。……時代も、持ち主も、ばらばらだ）'); await m('（小さな紙の札が、ひとつずつについている。書いてあるのは、どれも同じ。「どなたかの」）'); }
      await G.look({ shot: 'shelf', p: p, torch: true, q: '明かりを動かして、気になる物を【タップ】。', need: ['glasses', 'tapebox', 'book'].filter(function (k) { return !g[k]; }), leave: '棚から、はなれる', enough: '録音機のふたを、開ける', notyet: '（先生の物が、まだあるはずだ）', spots: [
        { id: 'glasses', x: 18, y: 22, w: 38, h: 16, use: async function () { if (g.glasses) { await m('（眼鏡は、もう、僕のポケットの中だ）'); return; } await m('（丸い眼鏡。……先生のだ。まちがいない。鼻あてに、小さなばんそうこうが巻いてある）'); await m('（札には、やっぱり「どなたかの」。……ゆうべまで、ここにいた人なのに）'); g.glasses = 1; G.clue('d_glasses'); } },
        { id: 'tapebox', x: 106, y: 16, w: 44, h: 22, use: async function () { if (g.tapebox) { await m('（箱は空だ）'); return; } await m('（木の箱。先生の録音機と、テープが一本。……「トメさん　その二」。どこへしまったか、と言っていた、二本めだ）'); g.tapebox = 1; F('sh_tape', true); } },
        { id: 'crayon', x: 56, y: 56, w: 30, h: 18, use: async function () { await m('（クレヨンの箱。だれか、小さい子の物だ。……黄色だけが、一本、ない）'); G.clue('d_crayon'); } },
        { id: 'doll', x: 18, y: 46, w: 24, h: 28, use: async function () { await m('（赤い着物の、布の人形。何度も、つくろってある。……大事にされていたんだ。忘れられる、前までは）'); } },
        { id: 'sandal', x: 150, y: 58, w: 28, h: 16, use: async function () { await m('（子どもの、わらじ。底が、少しも、すりへっていない。……はいて帰らなかったんだ）'); } },
        { id: 'chest', x: 18, y: 90, w: 54, h: 18, use: async function () { await m('（小さな箱。鍵がかかっている。……ふると、からからと、軽い音がした）'); } },
        { id: 'book', x: 110, y: 86, w: 50, h: 22, use: async function () { if (g.book) { await m('（雑誌のあった所だけ、ほこりがない）'); return; } await m('（旅の雑誌。温泉のページに、線がたくさん引いてある。……表紙の名前のところが、白く消えていた）'); g.book = 1; F('sh_book', true); } }
      ] });
      if (!(F('sh_tape') && F('sh_book') && G.has('d_glasses'))) return;
      await FP.cut('recorder', {}, 350); FP.living = false; await m('（床に、録音機をおいた。指が、また勝手に、動きだす。……聞こう。先生が、さがしていた話だ）'); FP.p.on = 1; SND.play('hiss'); await n('……あの子は、毎晩、おなじ言葉を、くり返しとった。わたしが、めんどうを見とったんよ。', { label: 'テープの声（トメさん）' });
      await G.transcribe({ label: 'テープの声（トメさん）', items: [
        { sound: '山が【さけた】晩、わたしは、十二じゃった。', opts: ['山が、避けた晩', '山が、裂けた晩', '山が、咲けた晩'], ok: 1, again: 'ばりばり、いうてな。夜が、まっぷたつになるような音じゃった。', no: { 0: '（山は、よけてくれない。……よけられなかった人が、いたんだ）', 2: '（花の話じゃない）' }, yes: '（裂けた。……明治の、山崩れの夜だ）' },
        { sound: 'あの子はな、鏡を見ると、【ないた】んじゃ。', opts: ['鏡を見ると、鳴いた', '鏡を見ると、無いた', '鏡を見ると、泣いた'], ok: 2, again: '声も出さんと、ほろほろ、ほろほろ、とな。……村の衆は、きみがわるい、言うて。', no: { 0: '（「鳴いた」。……けものか、鬼みたいだ。先生のノートには、こう書いてあった気がする。でも、「ほろほろ」だ）', 1: '（それでは、意味にならない）' }, yes: '（泣いた。……鬼だと思って聞けば「鳴いた」になる。子どもだと思って聞けば、「泣いた」になる）' }
      ] });
      FP.p.on = 1; await n('帰ってこん者にはな、毎日、ごはんをよそって、待つんじゃ。陰膳、いうてな。……せやから、かさね屋では、いまも、膳がひとつ、あまるじゃろ。', { label: 'テープの声（トメさん）' }); FP.p.on = 0; await m('（あの、小さな茶わんの膳。……あれは、陰膳だったのか。帰ってこない、だれかを待つための）');
      await G.transcribe({ label: 'テープの声（トメさん）', items: [
        { sound: 'いっぺんだけ、寝言を言うた。「さきに、【いって】」……とな。', opts: ['先に、行って', '先に、言って', 'さきに、いって（かなのまま、残す）'], ok: 2, again: 'わたしには、ようわからん。……だれの言葉じゃったか、あの子も、わからんのじゃ。', no: { 0: '（「行って」。……そうかもしれない。でも、「言って」かもしれない。音だけでは、決められない）', 1: '（「言って」。……そうかもしれない。でも、「行って」かもしれない。音だけでは、決められない）' }, yes: '（わからない音は、わからないまま、かなで残す。……勝手に決めた字は、いつか、うその話になる。僕の仕事の、いちばん大事な決まりだ）' }
      ] });
      G.clue('d_tape2'); heard('h_saki2', 'トメさんのテープ', 'さきに、いって', '二本めのテープ'); SND.play('tick'); await m('（かちん。テープが止まる。……いまの言葉を、どこかで、聞いた気がする。ずっと、昔に）'); await m('（先生。あなたの物は、ここにある。声も、残っている。……みんなが忘れたって、いなかったことには、ならない）');
    });
    if (G.has('d_tape2')) { SND.play('pick'); G.objective('先生の物を見せて、三人に、思い出してもらう'); ['okami', 'soichi', 'mina'].forEach(function (k) { A[k].fresh = true; }); await m('（眼鏡、雑誌、テープ。……これを見せれば、思い出してくれるかもしれない。女将さん、宗一さん、ミナの、三人に）'); }
  }

  // ------------------------------------------------------------------ making them remember him, for a breath
  function recall(id, sp) {
    return async function () {
      var k = 're_' + id; if (F(k)) { await sp.again(); return; } await sp.open();
      await G.phase(async function () { await G.ask({ kind: 'choice', q: sp.q, options: ['先生の、丸い眼鏡', '線を引いた、旅の雑誌', '録音テープの、笑い声'], answer: sp.ok, hint: sp.hint, wrongFor: sp.no }); });
      F(k, true); await sp.yes(); if (F('re_okami') && F('re_soichi') && F('re_mina')) await allThree();
    };
  }
  async function allThree() {
    G.clue('d_recall'); await m('（三人とも、思い出した。……そして、息をひとつするあいだに、また、忘れてしまった）'); await m('（手帳を出して、大きく書いた。「古川先生。丸い眼鏡。よく笑う。食後に、昔話をする人」）'); await m('（書いておけば、残る。……僕まで忘れたら、本当に、だれも、先生を呼べなくなる）'); await m('（……手が、ほこりで、まっ黒だ。二階の洗面所で、洗ってこよう）'); G.endExplore('n2c');
  }
  var reO = recall('okami', { q: '女将さんに、どれを見せる？', ok: 1, hint: '「お風呂」の話を、している。先生が、線を引いていたのは……。', open: async function () { await say('okami', 'お風呂のお湯が、今夜は、よく残っておりますこと。……どなたか、長湯のお客さまが、いらしたような気が、するのですけれど。'); },
    no: { 0: '（女将さんは、眼鏡を手にのせて、首をかしげた。「どなたかの、忘れ物でございますね」……ちがうみたいだ）', 2: '（女将さんは、しずかに聞いていた。「よいお声ですこと」……それだけだった）' },
    yes: async function () { await say('okami', 'まあ、温泉のご本。……線が、こんなに。'); await S.dots(1200); await say('okami', '……長湯の先生。そう、日に三度も、お入りになって。「ここの湯は、日本一ですな」と……。古川さま！　古川さまは、どちらに？'); SND.play('heart'); await say('hero', '思い出したんですね！　先生は、鏡の――'); await S.dots(1400); await say('okami', '……はい？　鏡が、どうかなさいましたか。'); await m('（女将さんの目から、すうっと、光が消えた。……雑誌を、ふしぎそうに、僕へ返した）'); }, again: async function () { await say('okami', 'そのご本、どなたかの、忘れ物でございますか。'); } });
  var reS = recall('soichi', { q: '宗一さんに、どれを見せる？', ok: 0, hint: '「湯気」で、くもる物。', open: async function () { await say('soichi', '……みそ汁の椀が、ひとつ、多く出てた。湯気で前が見えねえって、毎晩、笑ってたやつが……いや。だれの話だ、こりゃ。'); },
    no: { 1: '（宗一さんは、ぱらぱらとめくって、すぐに返した。「風呂の本か。おふくろに見せな」）', 2: '（宗一さんは、耳をかたむけて、首をふった。「鍋の音で、聞こえねえ」）' },
    yes: async function () { await m('（宗一さんは、眼鏡を受けとって、鍋の湯気に、そっとかざした。レンズが、まっ白にくもる）'); await say('soichi', '……ああ。これだ。まっ白にして、「何も見えませんが、うまい！」ってな。三杯も、おかわりしやがって。'); await say('soichi', '古川だ。……おい、先生は、どこ行った。今夜の汁は、先生の好きな、なめこだぞ。'); await S.dots(1500); await say('soichi', '……なんで俺は、なめこなんか、出してんだ。'); await m('（笑いかけた口もとが、とちゅうで、とまった）'); }, again: async function () { await say('soichi', 'その眼鏡、あんたのか。……拭いときな。くもってる。'); } });
  var reM = recall('mina', { q: 'ミナに、どれを聞かせる？', ok: 2, hint: 'ミナは、「音」のことを話している。', open: async function () { await say('mina', 'ねえ、ユウさん。この部屋、なんか静かすぎない？　となりから、いつも、変な笑い声がしてた気がするんだけど。'); },
    no: { 0: '（ミナは、眼鏡をかけて、ふらふらした。「うわ、目がまわる！　だれの？」）', 1: '（「わあ、温泉。いいなあ」……ミナは、写真ばかり見ている）' },
    yes: async function () { SND.play('hiss'); await n('……はっはっは。これは、一本とられましたな！', { label: 'テープの声（古川先生）' }); await say('mina', '……はっはっは、だ。はっはっは、の先生だ！'); await say('mina', 'わたし、鏡の中で、すれちがった。だいじょうぶって顔で、笑ってくれた。……わたし、先生に、お礼も言ってない！'); await S.dots(1500); await say('mina', '……お礼って、だれに？'); await m('（ミナの目に、涙がたまっている。本人は、どうして泣いているのか、わからないみたいだった）'); }, again: async function () { await say('mina', 'なんでだろ。……涙、とまんないや。'); } });
  function key() { return async function () { if (!F('kurakey')) { await say('hero', '蔵の鍵を、貸してもらえませんか。さがしたい物があるんです。'); await say('soichi', '蔵？　……ほこりだらけだぞ。台所の裏口から、井戸の前を通って、つきあたりだ。'); SND.play('pick'); await say('soichi', '奥の、なわで巻いた鏡にだけは、さわるな。じいさんの、言いつけだ。'); F('kurakey', true); ROOM.kura.locked = false; G.toast('蔵の鍵を借りた'); return; } await say('soichi', '蔵は、裏庭のつきあたりだ。……足もと、気をつけな。'); }; }
  CH.n2k = { label: '忘れ物の蔵', setup: function () {
    S.clear(1); MIR.kikyo.covered = true; W.place('hero', 'chouba', 184, 1); G.showTrust(false); S.lag('半日', 43200); ROOM.ura.locked = false; ROOM.kura.locked = !F('kurakey'); var got = function () { return G.has('d_tape2'); }, ks = key();
    S.npc('okami', 'chouba', 196, -1, async function () { if (got()) await reO(); else await say('okami', '蔵の鍵は、台所の宗一が持っております。'); }, got() && !F('re_okami')); S.npc('soichi', 'chubo', 466, -1, async function () { if (got()) await reS(); else await ks(); }, !F('kurakey') || got() && !F('re_soichi')); S.npc('mina', 'kaede', 340, -1, async function () { if (got()) await reM(); else await say('mina', 'ユウさん、さっき、だれと電話してたの？　……線、切れてるんだよ？'); }, got() && !F('re_mina'));
  }, run: async function () { return S.walkabout(G.has('d_tape2') ? '先生の物を見せて、三人に、思い出してもらう' : '裏の蔵で、先生の荷物をさがす', '夕方 六時すぎ'); } };

  // ------------------------------------------------------------------ what the bathroom mirror wrote after he had run away
  E.bathAgain = async function () {
    SND.level('in'); G.setTime('夜 十時半ごろ'); await m('（だれもいない浴場。湯気だけが、ゆうべと同じように、流れている）'); await m('（黄色いボタンを、鏡の前に置いた。……返してほしい物は、これなんじゃないか。そう思ったから）'); await m('（待つ。……鏡の中の湯気が、ゆらりと動いた）'); SND.play('mirror');
    S.cu('fog', { n: 0 }); await m('（ゆうべの、鏡だ。白く、くもっている。……線が、一本。また、一本）'); for (var i = 1; i <= 4; i++) { S.cu('fog', { n: i }); SND.play('floor'); await G.wait(520); } await m('（「かえして」。……ここまでは、ゆうべ、僕も見た）'); S.cu('fog', { n: 4, wiped: true, kid: true }); SND.play('heart'); await m('（ゆうべの僕が、くもりをぬぐう。うしろに、かっぱの子。……ゆうべの僕は、おどろいて振り返り、あわてて、出ていった）');
    S.cu('fog', { n: 4, wiped: true, kid: true, alone: true }); await m('（だれもいなくなった浴場に、あの子だけが、残っている）'); await S.dots(1600); await m('（……まだ、いる。小さな指が、もう一度、ガラスにのびた）'); S.cu('fog', { n: 0, list: ['な', 'ま', 'え'] }); await G.wait(700); for (i = 1; i <= 3; i++) { S.cu('fog', { n: i, list: ['な', 'ま', 'え'] }); SND.play('floor'); await G.wait(900); } await S.dots(900);
    await m('（「な」「ま」「え」）'); SND.play('heart'); await m('（……続きが、あったんだ。僕が逃げだしたあと、あの子は、ひとりで、続きを書いていた）'); await m('（「かえして」。「なまえ」。……返してほしいのは、【名前】？）'); G.cuHide(); G.clue('d_name');
    var c = await G.choose(['消えた先生の、名前のことだろうか', '宿帳の、白い行のことだろうか']); await m(c === 0 ? '（みんなに忘れられた、先生の名前。……でも、これを書いたのは、先生が消える前だ）' : '（宿帳には、白い行が、ふたつある。……名前を、なくした人が、まだいるのか）');
    await m('（足もとを見て、息をのんだ。……置いたはずのボタンが、ない）'); await m('（かわりに、ぬれた小さな足あとが、鏡の前まで続いて。……そこで、消えていた）'); F('bath2', true); G.setTime('夜 十一時まえ'); G.objective('「ひいらぎの間」の姿見を見る');
  };
  E.kagezen = async function () {
    await say('hero', '女将さん。あの、小さなお茶わんの膳。……陰膳、ですか。'); await S.dots(1000); await say('okami', 'まあ……。よく、ごぞんじで。祖母が、そう呼んでおりました。', { stay: 1 }); await say('okami', '旅に出た人が、おなかをすかせませんように。無事に帰って、またここに座りますように、と。', { stay: 1 }); await say('hero', 'だれのための、陰膳なんです。'); await say('okami', '……それが、わたくしにも。ただ、毎晩、この手が。', { stay: 1 }); await m('（女将さんは、自分の両手を、じっと見つめていた。だれかに、何かをわたそうとしている、手だった）');
  };

  // what the table has to say on the second evening
  E.table = async function (table) {
    var q = [
      { t: '女将さんに、鈴ちゃんとの約束を聞く', f: async function () { table({}); await say('hero', '鈴ちゃんは、いつから、かくれているんですか。'); await say('okami', '夕方からでございます。……いつの、夕方でしたかしら。', { stay: 1 }); await say('okami', '百まで数えたら、さがしてね、と。わたくし、ちゃんと数えたんですよ。でも、九十九まで来ると、どうしても……。', { stay: 1 }); await S.dots(1100); await say('okami', '次の数が、出てこないんです。', { stay: 1 }); await m('（九十九で、止まっている。……毎晩、毎晩、数えなおして）'); } },
      { t: '宗一さんに、お父さんのことを聞く', f: async function () { await say('soichi', '親父は、山で死んだ。崩れた道を直しに行って、それきりだ。俺が、十五のとき。'); await say('soichi', '最後に聞いた言葉が、「戸じまりしとけよ」だぜ。……もうちっと、何かあるだろうよ。'); await say('soichi', '……まあ、最後だなんて、だれも思っちゃいねえんだ。言うほうも、聞くほうもな。'); heard('h_last', '宗一さん', '最後だなんて、だれも思っちゃいねえんだ', '二日めの夕食で'); await m('（宗一さんは、それだけ言うと、だまって、汁をすすった）'); } },
      { t: 'ミナに、ゆうべの夢を聞く', f: async function () { table({}); await say('mina', '夢？　見たよ。暗いとこで、だれかが、ずーっと数えてるの。いーち、にーい、って。'); await say('mina', 'わたし、「ここだよ」って言うんだけど、聞こえないみたいで。……そしたら、その子、泣きだしちゃって。', { face: { brow: 'sad', mouth: 'flat' } }); await say('mina', '行ってあげなきゃって思うのに、足が、動かないの。……へんな夢！', { face: { brow: 'sad', mouth: 'smile' } }); } }
    ];
    while (q.length) { var i = await G.choose(q.map(function (x) { return x.t; }), 'だれと、話そうか'); await q.splice(i, 1)[0].f(); } table({});
  };
  // the professor knew that somebody would stand here one day later
  E.pages = async function () {
    FP.p.hand = 0; FP.move('low', 0, 700); await m('（立ちあがった先生が、ふいに、こちらを向いた。……目が、合った）'); SND.play('heart'); await m('（ちがう。先生には、だれもいない部屋の、鏡が見えているだけだ。……でも、先生は、鏡に向かって、手帳を広げた）'); FP.p.book = 1; SND.play('page'); await m('（ゆっくり、よく見えるように。……まるで、「いつか、だれかが、ここで見る」と、知っているみたいに）'); await m('（鏡の中だから、字が、右と左、逆に並んでいる。……読むんだ。先生が、残してくれた言葉だ）');
    await G.phase(async function () {
      await G.ask({ kind: 'choice', q: '一枚め。\n【いなゃじにお】', options: ['おにいちゃん', 'おにじゃない', 'おにはいない'], answer: 1, hint: '右のはしから、左へ、一文字ずつ読んでみよう。', wrongFor: { 0: '（「ち」の字は、どこにもない）', 2: '（「は」の字は、どこにもない）' } }); await m('（……鬼じゃ、ない）'); FP.p.book = 2; SND.play('page');
      await G.ask({ kind: 'choice', q: '二枚め。\n【るいてっまてっま】', options: ['まってまっている', 'まだまっている', 'だまってみている'], answer: 0, hint: '最初は「ま」「っ」「て」。', wrongFor: { 1: '（「だ」の字は、ない）', 2: '（「み」の字は、ない）' } }); await m('（待って、待っている。……あの子は、ずっと、だれかを待っているのか）'); FP.p.book = 3; SND.play('page');
      await G.ask({ kind: 'choice', q: '三枚め。\n【れくでんよをえまな】', options: ['なまえをかえてくれ', 'なまえをとんでくれ', 'なまえをよんでくれ'], answer: 2, hint: '「を」の次の字は？', wrongFor: { 0: '（「か」の字は、ない）', 1: '（「と」の字は、ない）' } });
    });
    await m('（名前を、呼んでくれ。……先生は、手帳をとじて、うなずいた。たのみましたよ、と言うように）'); FP.p.book = 0; G.clue('d_pages'); FP.move('low', 1, 700); FP.p.hand = 1; await m('（それから、もう一度しゃがんで、小さな手のほうへ、向きなおった）');
  };
  // the river stops. Soichi has been listening for it all his life
  CH.n2h = { label: '沢の音', walk: false, setup: function () { S.clear(2); MIR.kikyo.covered = true; ROOM.ura.locked = false; W.place('hero', 'ura', 540, 1); W.place('soichi', 'ura', 558, -1); G.showTrust(false); G.objective(''); S.lag('1日', 86400); }, run: async function () {
    G.setTime('真夜中'); await G.wait(500); await m('（台所へ下りると、裏口が開いていた。宗一さんが、傘もささずに、井戸の前に立っている）'); await say('soichi', '……しっ。静かに。'); await S.dots(1600); await say('soichi', '聞こえるか。'); await say('hero', '雨の音しか……。'); await say('soichi', 'そうだ。雨の音しか、しねえ。');
    await S.colour('talk', { who: 'soichi', bg: 'rain' }, { soichi: { bg: 'rain' } }, async function () {
      SND.play('heart'); await m('（……沢の音が、消えている。きのうから、ずっと聞こえていた、あの、ごうごうという音が）'); await say('soichi', '上のどこかで、土がせき止めてるんだ。たまって、たまって……いっぺんに、来る。'); await say('hero', '逃げなきゃ！　みんなを起こして、早く。'); await say('soichi', '……ああ。そうだな。そう、しなきゃならねえ。'); await S.dots(1500); await m('（宗一さんは、動かなかった。自分の足を、ふしぎそうに見おろしている）');
      await say('soichi', '毎晩、そう思うんだ。おふくろを起こして、鈴を見つけて、車に乗せて。……段取りは、全部、頭に入ってる。'); await say('soichi', 'なのに、朝になると、俺は、魚を焼いてる。'); FP.show('well', { me: 0, kid: 0, ripple: 0.3 }); await m('（井戸の底で、水が、すうっと引いていった。どこまでも、どこまでも、下へ）'); SND.play('rumble'); G.shake(); FP.p.ripple = 1; await m('（それから、どくん、と、山が鳴って。……水は、何もなかったみたいに、もとの高さへ、もどってきた）');
      FP.show('talk', { who: 'soichi', bg: 'rain' }); SND.play('stair'); await m('（……ごう、ごう。沢の音が、もどった）'); await say('soichi', '……今夜じゃ、ねえらしい。'); var c = await G.choose(['「今夜じゃない」って、どうして', '何も言わずに、うなずく']); if (c === 0) { await say('hero', '今夜じゃないって、どうして、わかるんですか。'); await say('soichi', 'さあな。……体が、そう言ってる。'); } else await say('soichi', '……あんた、何も聞かねえんだな。助かるよ。');
      await say('soichi', '中へ入ろう。新聞が、乾いてる。……あんたが、読みたがってたやつだ。');
    });
    return 'n2d';
  } };
  // when is this inn?
  E.when = async function () {
    await m('（二十年前の新聞。それに書かれた、五人。……もし、そうなら。この宿は、いつの宿なんだ）');
    await G.phase(async function () {
      await G.ask({ kind: 'clue', q: 'この宿の「きょう」が、平成10年ではないと、わかるものは？', answer: ['c_coin', 'c_tuesday'], pool: ['c_coin', 'c_tuesday', 'c_flowers', 'd_glasses', 'd_crayon', 'c_button'], hint: '女将さんが「おもちゃ」だと言った物。それか、曜日の合わない、あれ。', wrong: '（それでは、いつなのかは、わからない）' }); await m('（五百円玉は、昭和57年にできたお金だ。女将さんは、見たことがなかった。……そして、日めくりの24日は、土曜日ではなく、火曜日）');
      await G.ask({ kind: 'choice', q: '五百円玉を知らない。10月24日が火曜日。……この宿は、いつの夜を、くり返している？', options: ['明治35年の、10月', '昭和53年の、10月', '平成10年の、10月'], answer: 1, hint: '新聞の日付。山が崩れたのは、10月25日の夜。きょうは、その前の日だ。', wrongFor: { 0: '（明治なら、電話も、ラジオもないはずだ）', 2: '（それは、僕の車の外の時間だ）' } });
    });
    await m('（昭和53年。……山が崩れる、前の日。あしたの夜、この宿は）'); SND.play('heart');
  };
  // what she asks a brother she has not seen for twenty years
  E.twenty = async function () {
    await say('mina', 'ほんとに……。背、わたしより、ずっと高いじゃない。', { face: { tears: 1, mouth: 'smile', eyes: 'smile' } }); var q = [
      { t: '叔母さんに、育ててもらったよ', f: async function () { await say('mina', '叔母さん、元気？　あの人、カレーに、ちくわ入れるでしょ。', { face: { eyes: 'smile', mouth: 'smile' } }); await say('hero', 'いまも、入ってる。'); await say('mina', 'あはは！　……そっか。ちゃんと、ごはん、食べてたんだね。よかった。', { face: { tears: 1, eyes: 'smile', mouth: 'smile' } }); } },
      { t: '人の声を、文字にする仕事をしてる', f: async function () { await say('mina', 'へえ！　あんた、小さいころ、人の話なんか、ぜんぜん聞かなかったのに。', { face: { eyes: 'open', mouth: 'smile' } }); await m('（……そう、だったっけ。僕は、ずっと、人の話ばかり聞いてきた気がする）'); await say('mina', 'わたしの話も、いつか、書いてよ。美人に書いてね。', { face: { eyes: 'smile', mouth: 'smile' } }); } },
      { t: '毎年、ここへ来てたんだ', f: async function () { await say('mina', '二十年も？　……ばかだなあ。山道、あぶないのに。', { face: { tears: 1, brow: 'sad', mouth: 'smile' } }); await say('hero', '花を、五本。……みんなの、ぶん。'); await say('mina', '五本？', { face: { brow: 'sad', mouth: 'flat' } }); await S.dots(900); await say('mina', '……うん。五本、だね。……五本で、いいんだよね。', { face: { brow: 'sad', mouth: 'flat' } }); } }
    ];
    while (q.length) { var i = await G.choose(q.map(function (x) { return x.t; }), '姉さんに、話したいこと'); await q.splice(i, 1)[0].f(); }
  };
  // one picture of everybody. She has an empty frame waiting for it
  E.photo = async function (table) {
    table({}); await say('mina', 'そうだ、写真！　撮ったら、すぐ出てくるカメラ、持ってきたんだ。みんな、並んで、並んで！'); await say('okami', 'まあ、うれしい。壁の写真立てが、空いたままでしたの。', { stay: 1 }); await say('soichi', '俺は、いい。……おい、引っぱるな。'); await m('（女将さん、宗一さん、ミナ。僕は、いちばんはしに立った。カメラは、柱の棚の上。……じいっと、音がして）'); FP.o.white = 1; SND.play('tick'); await FP.to('white', 0, 700); SND.play('page');
    FP.show('photo', { dev: 0 }); await m('（ぺろりと出てきた、まっ白な写真。……少しずつ、色が、うかんでくる）'); await FP.move('dev', 0.55, 2600); await say('mina', 'あ、出てきた出てきた。女将さん、美人！　宗一さん、こわい顔ー。', { stay: 1 }); await FP.move('dev', 1, 1800); await say('mina', '……あれ？　ユウさん、動いたでしょ。写ってないよ。', { stay: 1 }); SND.play('heart'); await m('（僕の立っていた所だけ、だれもいない）'); await m('（……鏡だけじゃ、ないんだ。写真も、僕に、追いついていない）');
    await FP.move('ghost', 0.75, 2400); await S.dots(900); await m('（そして。ミナの手の先に、もうひとつ、色がうかんできた。黄色い、小さな……）'); await say('mina', 'なんだろ、これ。光のしみ？', { stay: 1 }); await say('okami', '……まあ。ちゃんと、写っていらっしゃる。', { stay: 1 }); await say('hero', 'だれが、ですか。'); await S.dots(1100); await say('okami', '……どなたでしょう。いま、わたくし、何と申しました？'); table({}); await m('（女将さんは、写真を、だいじそうに、たもとへしまった）');
  };
  C('d_pages', '先生の手帳', '一日前の先生が、鏡に向かって見せてくれた。「おにじゃない」「まって、まっている」「【なまえを　よんでくれ】」。');

  // ------------------------------------------------------------------ after midnight: half each
  E.halves = async function () {
    await say('mina', 'ねえ、ユウさん。おにぎり、もらってきちゃった。はんぶんこ、しよ。'); await m('（ミナは、握り飯をふたつに割った。……大きいほうを、当たり前みたいに、横へ置いた）'); F('halfput', true); await say('hero', '……それは？'); await say('mina', 'え？　ああ、大きいほうはね、いつも……。'); await S.dots(1200); await say('mina', '……いつも、だれに、あげてたんだろ。'); await m('（だれも座っていない、ざぶとんの上。はんぶんの握り飯が、ぽつんと、のっている）'); heard('h_half', 'ミナ', 'はんぶんこ、しよ', 'かえでの間で');
  };
  // a sound in the corridor on the way down
  E.patter = async function () {
    A.hero.path = []; SND.play('chime'); await G.wait(500); await m('（ちりん）'); await m('（……廊下のはしを、小さな影が、横切った気がした）'); var c = await G.choose(['追いかける', '「鈴ちゃん？」と、呼ぶ']); if (c === 0) { SND.play('step'); await S.dots(1000); await m('（角を曲がる。……だれもいない。暗い廊下に、鈴の音だけが、ゆれて、残っている）'); } else { await say('hero', '鈴ちゃん？'); await S.dots(1200); await say(null, 'くすくす……。', { label: '？' }); }
    F('cline', true); await m('（壁に、黄色いクレヨンの線が、一本。子どもの手の高さで、ずっと、奥まで続いている）'); await m('（指でさわると、まだ、つやつやと新しい。……線は、上への階段の前で、ぷつりと切れていた）');
  };

  // ------------------------------------------------------------------ the same bend in the road
  async function road() {
    FP.o = { hue: 1, lids: 0, mosaic: 0, white: 0, dark: 1 }; G.place = '夜の旧道'; SND.level('out'); FP.show('path', { d: 0 });
    await m('（どれくらい、走っただろう。息が、苦しい。……足をゆるめて、歩きだす）'); await m('（だいじょうぶ。この道を下れば、ふもとの町へ出るはずだ）');
    await G.sameRoad({ rounds: [
      { p: {}, text: '（曲がり角。石の台が、六つ。お地蔵さまが、五人。左に、灯籠と、「か」と書いた札。……目じるしに、よく覚えておこう）' },
      { p: {}, text: '（……また、曲がり角だ。さっきと、同じような）' },
      { p: { jizo: 6, hood: 1 }, odd: 1, sfx: 'mirror', text: '（お地蔵さま。灯籠。札。……）', what: '（六つめの台に、だれか、立っていた。黄色い、ずきんの）', then: '（……引き返して、もう一度のぞく。台は、空だった）', miss: '六つめの台が、うまっていた。あれは、石じゃなかった', hint: '（お地蔵さまを、数えてみよう）' },
      { p: {}, text: '（曲がり角。……雨が、強くなった）' },
      { p: { lamp: 1, rev: 1 }, odd: 1, sfx: 'mirror', text: '（灯籠の明かり。お地蔵さま。……）', what: '（右と左が、逆だ。札の字も、裏返し。……鏡の中の道に、入りかけていたんだ）', miss: '灯籠が、右にあった。札の字が、裏返しだった', hint: '（はじめに見たとき、灯籠は、どちらにあった？）' },
      { p: { boots: 1 }, odd: 1, sfx: 'chime', text: '（同じ道。同じ灯籠。……）', what: '（道のまん中に、小さな長ぐつが、そろえてあった。……「ここで、ぬいで上がりなさい」と、いうみたいに）', miss: '道のまん中に、あんな物は、なかったはずだ', hint: '（道のまん中を、よく見て）' },
      { p: {}, text: '（曲がり角。……お地蔵さまは、五人。灯籠は、左）' },
      { p: { turned: 1 }, odd: 1, sfx: 'heart', text: '（五人。灯籠は、左。札も、読める。……）', what: '（お地蔵さまが、五人とも、うしろを向いていた。……僕に、「来るな」と言っているみたいに）', miss: 'お地蔵さまに、顔がなかった。……うしろを、向いていたんだ', hint: '（お地蔵さまの、顔を見て）' },
      { p: { prints: 1 }, odd: 1, sfx: 'echo', text: '（息が、白い。……また、同じ角だ）', what: '（ぬれた道に、足あとが、先へ続いていた。僕の靴と、同じ形の。……あとを追っていたのは、僕のほうだったのか）', miss: '道に、もう、だれかの足あとがついていた', hint: '（足もとの、道を見て）' },
      { p: {}, text: '（お地蔵さまは五人。灯籠は左。道には、何もない。……今度こそ）' }
    ] });
    await m('（雨の向こうが、ぼんやり、明るくなった）'); FP.hide(); G.place = null;
  }
  CH.n2g = { label: '同じ道', walk: false, setup: function () { S.clear(0); G.showTrust(false); W.place('hero', 'out', 14, 1); G.objective(''); S.lag('7日', 604800); }, run: async function () { G.setTime('真夜中'); await road(); S.clear(2); W.place('hero', 'out', 14, 1); W.place('okami', 'chouba', 700); W.hide('okami'); await E.loopHome(); return null; } };
})();
