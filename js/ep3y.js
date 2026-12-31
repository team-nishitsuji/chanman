/* チャンマンの謎 第3夜、ほかのふたつの結末：全部返してしまった名前と、迎えに行くのを忘れた人。鏡の間へもどる前の、少しの見回り。An original story. */
(function () {
  'use strict';
  var S = G.S, A = S.A, ST = S.ST, ROOM = S.ROOM, MIR = S.MIR, F = S.F, chap = S.chap, inCh = S.inCh, FP = G.FP, m = G.m, n = G.n, say = G.say;
  var E = EPS.ep3, SP = E.spots, CH = E.chapters;
  function spot(o) { SP.push(o); }
  var ALL = ['soichi', 'okami', 'furukawa', 'mina', 'boy', 'suzu'], FC = { mina: { bg: 'room' }, soichi: { bg: 'room', brow: 'none' }, furukawa: { bg: 'room' }, suzu: { bg: 'room', mouth: 'smile' }, boy: { bg: 'room' } };
  function seats(at) { return function (p) { var q = { at: at }; for (var k in p) q[k] = p[k]; FP.show('dinner', q); FP.living = false; }; }
  function U(f) { return { label: 'ユウ', face: f }; }
  var NO = { label: '僕' }; // he has no name any more
  var HALF = ['「うん。はんぶん、もらうよ」', '「ぜんぶ、返すよ。もともと、きみのだから」'], LOOK = ['鏡の間で、名前を返す前に。', '小さな鏡の布をめくって、古川先生と話す', '先生のことを忘れたまま、名前を返す'];

  // ------------------------------------------------------------------ back to the room of mirrors: a little time to look about (one thing can be passed by)
  var inP = inCh('n3p');
  spot({ id: 'p_window', area: 'c2', x: 400, y: 122, h: 24, w: 30, label: '窓', when: inP, use: async function () { SND.play('rumble'); await m('（雨の向こうで、山が、低く鳴っている。……もう、長くはない）'); } });
  spot({ id: 'p_post', area: 'butsuma', x: 466, y: 126, h: 40, w: 8, label: '柱', when: inP, use: async function () { await m('（背くらべの柱。……黄色い印の横の、白く消えていた名前。いまは、少しだけ、読める気がする）'); await m('（……「ユ」）'); SND.play('chime'); } });
  spot({ id: 'p_frames', art: 'frames', area: 'butsuma', x: 396, y: 92, h: 16, w: 22, label: '額の写真', when: inP, use: async function () { await m('（代々の、女将さんの写真。……何べん埋まっても、建てた人たちだ。お客が、みんな、ぶじに発てるように）'); } });
  spot({ id: 'p_m3', area: 'kagami', x: 345, y: 128, h: 30, w: 14, label: '布をかけた鏡', when: inP, use: async function () { await m('（布を、そっとめくる。……少し遅れて、僕が映った）'); await m('（二十年、見なれた顔だ。……もう、こわくは、ない。布を、もどした）'); } });
  spot({ id: 'p_m1', area: 'kagami', x: 255, y: 128, h: 30, w: 14, label: '布をかけた鏡', when: inP, use: async function () {
    if (F('sensei')) { await m('（鏡の奥で、ランプの明かりが、ゆれている。……先生は、ちゃんと、待っている）'); return; }
    await m('（布を、そっとめくる。……僕は、映らなかった）'); SND.play('mirror'); await m('（小さな机と、ランプの明かり。……左右が逆の、ひいらぎの間だ）');
    await S.colour('talk', { who: 'furukawa', bg: 'mirror', glasses: 1 }, { furukawa: { bg: 'mirror', glasses: 1 } }, async function () {
      await m('（先生が、顔を上げた。……そうだ。僕は、言ったんだ。「かならず、迎えに来ます」って）'); await m('（自分のことで、頭がいっぱいで。……もう少しで、忘れるところだった）'); await say('hero', '先生。……おそくなりました。'); await say('furukawa', '……おそくなりました。'); await m('（先生は、ちょっと笑って、手帳をひらいた）'); SND.play('page');
      await n('あの子を、さきに。わたしは、あの子のうしろから、ついて行きます。', { label: '先生の手帳' }); await n('ただ、広間に着いたら、もう一度だけ、わたしの名を呼んでくださるかな。……呼ばれれば、道が、わかりますから。', { label: '先生の手帳' }); await say('hero', 'はい。……かならず、呼びます。古川先生。'); await say('furukawa', 'かならず。'); SND.play('chime'); await m('（先生は、眼鏡をなおして、大きくうなずいた）');
    });
    F('sensei', true); HIST.fork('cmB', LOOK[0], 0, LOOK.slice(1)); F('cmB', 1); G.newGoal();
  } });
  spot({ id: 'p_big', area: 'kagami', x: 300, y: 126, h: 44, w: 26, label: '大きな鏡', when: inP, use: async function () {
    await m('（いちばん大きな鏡の中に、黄色いかっぱの子が、立っている。……待っている）'); if (!F('sensei')) await m('（この子に名前を返したら、もう、この部屋の鏡は、どこへもつながらなくなる。……そんな気がした）');
    var c = await G.choose(['名前を、返す', { text: 'もう少しだけ、待ってもらう', cls: 'sub' }], '鏡の前に、立つ。'); if (c) { await m('（鏡の子は、こくんと、うなずいた）'); return; } G.endExplore('n3m');
  } });
  CH.n3e.run = async function () { G.setTime('夜 十一時すぎ'); await E.flight(); return 'n3p'; };
  CH.n3p = { label: 'もう一度、鏡の間へ', fork: 'cmB', setup: function () { CH.n3d.setup(); W.place('hero', 'c2', 372, -1); }, run: async function () {
    if (!F('inP')) { F('inP', true); G.setTime('夜 十一時半ごろ'); await m('（鏡の子は、僕の手を引こうとして……その手が、ガラスみたいに、すうっと、とおりぬけた）'); await m('（黄色いかっぱが、鏡の間のほうへ、もどっていく。……戸のところで、一度だけ、ふり返った）'); await m('（行こう。……十二時までは、あと少しだけ、時間がある）'); }
    return await S.walkabout('鏡の間へもどって、名前を返す', '夜 十一時半ごろ');
  } };
  CH.n3m = { label: '返す名前', walk: false, setup: function () { CH.n3d.setup(); W.place('hero', 'kagami', 284, 1); }, run: async function () {
    G.setTime('夜 十二時まえ'); await E.giveBack(); if (!F('sensei')) return 'n3y'; await m('（鏡の奥で、ランプの明かりが、ひとつ、ゆれた。……あの子のうしろから、ついて来ている）'); return 'n3f';
  } };

  // ------------------------------------------------------------------ バッドエンド2　ひとつ余る膳
  CH.n3y = { label: '最後の夕食', walk: false, setup: function () { CH.n3f.setup(); }, run: async function () {
    G.setTime('夜 十二時まえ'); var AT = ['soichi', 'okami', 'mina', 'boy', 'suzu'], table = seats(AT);
    await S.colour('dinner', { at: ['soichi', 'okami', 'mina'] }, FC, async function () {
      await m('（広間には、膳が七つ、並んでいた。女将さんが、顔を上げる）'); await say('okami', '……まあ。', { stay: 1 }); await say('hero', '女将さん。もうひとつの膳の子を、つれてきました。'); FP.show('dinner', { at: ['soichi', 'okami', 'mina', 'boy'] }); await S.dots(1100); await say('mina', '……ユウ？　ユウだ。ほら、右のまゆ……！', { face: { tears: 1, mouth: 'smile' } }); await say('boy', 'ねえちゃん、おそい。', U({ mouth: 'flat' }));
      SND.play('chime'); await say('suzu', 'もう、いーい？', { face: { eyes: 'smile' } }); await say('okami', '……鈴。みいつけた。やっと、みつけた。', { stay: 1 }); FP.show('dinner', { at: AT, hug: 1 }); await m('（女将さんは、鈴ちゃんを抱きしめて、長いこと、はなさなかった。……これで、みんな、そろった）'); table({}); await say('soichi', 'よし。……冷めないうちに、食うか。'); await m('（宗一さんが、笑った。女将さんが、膳を、ひとつずつ、指さして数える）');
      table({}); await say('okami', 'ひい、ふう、みい、よ、いつ、む。……あら。', { stay: 1 }); FP.p.still = true; SND.play('heart'); await say('okami', 'お膳が、ひとつ、余りますのね。', { stay: 1 }); await m('（女将さんと、ミナのあいだ。……だれも座っていない膳から、湯気が、立っている）'); await say('mina', 'ほんとだ。ここ……だれか、いたよね？', { face: { brow: 'sad', mouth: 'open' } }); await say('suzu', 'いたよ。お話、してくれる人。……あれ。なんて、いうんだっけ。', { face: { brow: 'sad', mouth: 'flat' } });
      await m('（丸い眼鏡。薬売りの話。えんぴつの、きれいな字。……知っている。僕は、知っているはずだ）'); await m('（手帳を、ひらいた。忘れないように、書いておいた頁。……その一行だけが、白く、消えていた）'); await S.dots(1500); table({ down: { mina: 1, okami: 1, suzu: 1 } }); await say('hero', '……だれ、だっけ。', { stay: 1 });
      await say('soichi', '客が、まだ、ひとり残ってる。', { face: { brow: 'stern' } }); await say('soichi', '全部発つまで、宿は、閉められねえ。……それが、かさね屋だ。', { face: { brow: 'none' } }); table({}); await m('（みんなが、だまって、時計を見た。もうすぐ、十二時。……鐘が鳴れば、朝が来るはずだった）'); SND.level('none'); await S.dots(2400); await m('（……鳴らない）'); await m('（いつまで待っても、十二時の鐘は、鳴らなかった）'); table({ dim: 0.6 }); await G.wait(700); table({ dim: 0.95 }); await G.wait(900); await FP.to('dark', 1, 900);
      FP.show('black'); FP.o.dark = 0; G.place = ''; G.setTime(''); await S.dots(1800); SND.level('in'); FP.faces = null; FP.o.dark = 1; FP.show('okami', { smile: 1 }); await say('okami', 'まあ……！　ずぶぬれで。さあ、上がってくださいまし。', { stay: 1 }); G.place = '玄関'; G.setTime('夜'); await FP.to('dark', 0, 1300); await m('（玄関の、柱時計の音。外は、大雨だ。……どこかで、同じことを、言われた気がする）'); await say('okami', '今夜は、よく降りますこと。どうぞ、泊まっていらして。', { stay: 1 });
      await n('23日\n月曜日', { label: '日めくり' }); await m('（……帳場の日めくりは、23日だった）'); await say('okami', 'お客さま、お名前は？', { stay: 1 }); await say('hero', '……ユウ。それしか、わからないんです。'); await m('（宿帳に、名前を書く。……いちばん上の一行が、白く、空いていた）');
      await FP.to('dark', 1, 700); G.place = '鏡の中'; G.setTime(''); FP.faces = { furukawa: { bg: 'mirror', glasses: 1 } }; FP.show('talk', { who: 'furukawa', bg: 'mirror', glasses: 1, eyes: 'shut' }); await FP.to('dark', 0, 1400); await m('（左右が逆の宿の、ひいらぎの間。机の上で、ランプが、静かに燃えている）'); SND.play('page'); await n('きょうも、迎えは、来ませんな。……なに、急がんで、いい。', { label: 'だれかの手帳' }); await S.dots(1600); await say(null, '……いーち。', { label: '遠くの声' }); await m('（数をかぞえる声が、した。……こんどは、大人の、声だった）'); await FP.to('dark', 1, 1600);
    });
    G.place = ''; return await S.badEnd('bad2', 'cmB', '鏡の間で名前を返す前に、鏡の向こうの古川先生のことを、思い出さなかった。', LOOK);
  } };

  // ------------------------------------------------------------------ a fork: half of a name
  CH.n3f.run = async function () { G.setTime('夜 十二時まえ'); await E.supper(); return 'n3w'; };
  CH.n3w = { label: 'はんぶんこ', fork: 'cmA', walk: false, setup: function () { CH.n3f.setup(); }, run: async function () {
    G.setTime('夜 十二時まえ'); var table = seats(ALL), c;
    await S.colour('dinner', { at: ALL, dim: 0.35 }, FC, async function () {
      await m('（ユウが、小さな手を、こっちへ出した。……まるで、握り飯でも、わけるみたいに）'); c = await G.fork('cmA', 'ユウが、手のひらを出して、待っている。', HALF); F('cmA', c + 1); if (c) return;
      await say('hero', 'うん。……はんぶん、もらうよ。'); await say('boy', 'じゃあ、「ユ」と「ウ」、どっちがいい？', U({ eyes: 'open', mouth: 'smile' })); await say('mina', 'そういう分けかたじゃ、ないと思うなあ。', { face: { eyes: 'smile', mouth: 'smile' } }); table({ dim: 0.35, laugh: { suzu: 1, mina: 1, boy: 1, okami: 1 } }); await say('boy', 'じゃあ、ふたりとも、ユウね。', U({ eyes: 'smile', mouth: 'smile' })); SND.play('pick'); await m('（手のひらに、手のひらを、合わせた。……何も、のっていないのに。ずっしりと、あたたかかった）');
    });
    return c ? 'n3z' : 'n3x';
  } };

  // ------------------------------------------------------------------ バッドエンド1　山びこ
  CH.n3z = { label: '返した名前', walk: false, setup: function () { CH.n3f.setup(); }, run: async function () {
    G.setTime('夜 十二時まえ'); var table = seats(ALL);
    await S.colour('dinner', { at: ALL, dim: 0.35 }, FC, async function () {
      await say('hero', 'ぜんぶ、返すよ。もともと、きみのだから。'); await say('boy', '……ぜんぶ？', U({ eyes: 'wide', mouth: 'open' })); await say('boy', 'はんぶんで、いいのに。', U({ eyes: 'open', brow: 'sad', mouth: 'flat' })); await say('hero', '二十年も、借りっぱなしだった。……ごめんね。やっと、返せる。'); SND.play('chime'); FP.o.white = 0; await FP.to('white', 0.4, 300); await FP.to('white', 0, 900); await m('（言ったとたん、胸のあたりが、すうっと、軽くなった。……それを、いいことだと、思った）');
      await say('mina', '待って。……ねえ。じゃあ、きみのことは、これから、なんて呼べばいいの？', { face: { brow: 'sad', mouth: 'open' } }); await S.dots(1500); await m('（答えようとして、口を開けた。……何も、出てこなかった）'); table({ dim: 0.35 }); await say('okami', '……あの。', { stay: 1 }); await say('okami', '……お客さま。', { stay: 1 }); await m('（女将さんは、僕を呼ぼうとして。……名前の、ところで、つまずいた）'); SND.play('fall'); G.shake(); table({ dim: 0.7 }); await G.wait(600); await say('soichi', '走れ！');
    });
    G.place = '1F 廊下'; G.setMode(); FP.o = { hue: 1, lids: 0, mosaic: 0, white: 0, dark: 0 }; FP.show('run', { d: 0, crack: 0.5, fall: 1 }); await m('（うしろで、みんなが、何か言おうとしている。……呼ぼうとして、くれている）'); await say(null, 'そっちじゃない！　……ねえ！　……ええと……！', { label: 'ミナの声' }); await m('（だれのことを、呼んでいるんだろう。……振り向くのが、遅れた）'); SND.play('crash'); G.shake(); FP.p.crack = 1; FP.p.dim = 0.6; await G.wait(500); await m('（まっ暗な中を、手さぐりで走った。……玄関の戸は、開いていた）'); FP.show('run', { d: 0, crack: 1, fall: 1, genkan: 'open' });
    await say('okami', 'ちゃんと、まんま――', { stay: 1 }); SND.play('rumble'); await say('okami', '――いきなさい。', { stay: 1 }); await m('（行きなさい。……そう、聞こえた。だから、行った）'); SND.play('crash'); FP.o.white = 0; await FP.to('white', 1, 500); SND.level('none'); FP.show('black'); FP.o.white = 0; await G.wait(1900);
    FP.o = { hue: 1, lids: 1, mosaic: 0, white: 0, dark: 0 }; FP.show('dawn', {}); SND.level('wind'); G.place = 'きりおい峠'; G.setTime('26日の朝'); await m('（雨の、やんだ朝。……宿は、なかった。草の生えた斜面と、大きな杉の木と、つぶれた車）'); SND.play('bird'); await FP.to('lids', 0, 1800); FP.p.patrol = 0.01; await FP.move('patrol', 1, 2600); await m('（パトカーが、とまった。警察の人が、おりてくる）');
    FP.show('talk', { who: 'police', bg: 'dawn' }); FP.faces = { police: { bg: 'dawn' } }; await say('police', 'おーい！　だれか、いませんかー！'); await say('hero', '……だれか、いませんか。', NO); SND.play('echo'); await m('（ちがう。「ここにいます」と、言いたかったのに。……口から出たのは、いま聞いた言葉だけだった）'); await say('police', '……なんだ、山びこか。'); await say('hero', '……山びこか。', NO); await m('（警察の人の目が、僕の上を、するりと通りすぎて。……つぶれた車を、のぞきこんだ）'); await say('police', 'だれも乗っていません。持ち主は……おかしいな。名前のところだけ、白くて、読めないんです。');
    await FP.to('dark', 1, 900); FP.faces = { aunt: { bg: 'home' } }; FP.show('talk', { who: 'aunt', bg: 'home', eyes: 'down', mouth: 'flat' }); G.place = '叔母さんの家'; G.setTime('夕方'); SND.level('in'); await FP.to('dark', 0, 900); await m('（叔母さんの、台所。……どうやって帰ってきたのか、覚えていない。みそ汁の、いいにおいがする）'); await say('aunt', '……あら。いやだ、わたし。ひとりなのに、どうして、二人ぶん。', { face: { eyes: 'open', brow: 'sad', mouth: 'flat' } });
    await m('（叔母さんは、首をかしげた。……それでも、もうひとつのお茶わんを、片づけなかった）'); await m('（ただいま、と言いたい。でも、だれかが先に言ってくれないと、言えない。……あの宿の、鏡の中と、同じだ）'); await say('aunt', 'さめないうちに、いただきます。', { face: { eyes: 'down', mouth: 'smile', brow: 'sad' } }); await say('hero', '……いただきます。', NO); await S.dots(1400); await say('aunt', '……いま、だれか……？', { face: { eyes: 'wide', mouth: 'open' } }); await m('（目が、合わなかった。叔母さんは、僕のいるほうを、しばらく、じっと見て。……それから、目もとを、ふいた）');
    await FP.to('dark', 1, 1200); FP.faces = null; FP.show('black'); FP.o.dark = 0; G.place = ''; G.setTime(''); await m('（「はんぶんこ、しよ」。……あの子は、そう言ってくれたのに）'); await m('（はんぶんの、名前なら。きっと、だれかに、呼んでもらえた）'); await m('（……だれかが、先に、呼んでくれるまで。僕は、待っている）'); G.show('');
    return await S.badEnd('bad1', 'cmA', '最後の夕食で、「はんぶんこ」と言ったユウに、「ぜんぶ、返すよ」と答えた。');
  } };

  E.forks.splice(0, 0, { id: 'cmB', ch: 'n3p', name: '鏡の間へ、もどるとき', ways: 2 }, { id: 'cmA', ch: 'n3w', name: '最後の夕食、「はんぶんこ」と言われたとき', ways: 2 });
  var portal0 = E.hooks.portal, goal0 = E.goal, hint0 = E.hint;
  E.hooks.portal = function (p) { return chap() === 'n3p' && p.stair ? false : portal0(p); };
  E.hooks.blocked = (function (b0) { return function (area) { return chap() === 'n3p' ? '下へは、行けない。……鏡の子が、待っている' : b0(area); }; })(E.hooks.blocked);
  E.goal = function () { return chap() === 'n3p' ? (F('sensei') ? '大きな鏡の前で、名前を返す' : '鏡の間へもどって、名前を返す') : goal0(); };
  E.hint = function () { return chap() === 'n3p' ? (F('sensei') ? '鏡の間の、いちばん大きな鏡の前へ。' : '鏡の間には、鏡が、三つある。') : hint0(); };
  var end0 = CH.n3h.run; CH.n3h.run = async function () { await end0(); G.show(''); await HIST.ended('good'); return null; };
})();
