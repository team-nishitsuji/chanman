/* チャンマンの謎 第1夜「遅れて振り向く」 */
(function () {
  'use strict';
  var S = G.S, A = S.A, ST = S.ST, ROOM = S.ROOM, MIR = S.MIR, F = S.F, chap = S.chap, inCh = S.inCh, FP = G.FP;
  var m = G.m, n = G.n, say = G.say, heard = G.heard;
  var E = EPS.ep1 = { no: 1, title: '遅れて振り向く', first: 'n1a', spots: [], hooks: {}, chapters: {} }, SP = E.spots, CH = E.chapters;
  function spot(o) { SP.push(o); }
  function C(id, name, desc) { G.CLUES[id] = { name: name, desc: desc, n: 1 }; }

  // ------------------------------------------------------------------ what can be found
  C('c_coin', '五百円玉', 'ポケットに入っていた硬貨。女将さんは「おもちゃのお金かしら」と言って、返してくれた。');
  C('c_tray', '余った膳', '夕食の膳が、人の数よりふたつ多い。ひとつは、かくれんぼ中の鈴ちゃんのぶん。もうひとつは、小さな茶わんの膳。女将さんにも、だれのものか【わからない】。');
  C('c_license', '運転免許証', '乾かしてある上着のポケットに入っていた。氏名は【相沢ユウ】、昭和46年生まれ。いま、27歳だ。');
  C('c_card', '名刺入れ', '車の床に落ちていた。同じ名刺が何枚も入っている。「【テープ起こし】　相沢ユウ」。録音した声を聞いて、文字にする仕事だ。');
  C('c_receipt', '高速道路の領収書', '車の小物入れにあった。10月23日（金）の夕方、【東京】から乗っている。');
  C('c_flowers', '白い花束', '助手席にあった、白い紙の包み。中は、白い菊が【5本】。だれのための花なのか、思い出せない。');
  C('c_carclock', '車の時計', '車の時計は【21:10】で止まっていた。ぶつかったときに、止まったらしい。');
  C('c_aunt', '叔母さんのメモ', '日よけにはさんであった紙きれ。「気をつけて、行ってらっしゃい。　叔母より」。');
  C('c_map', '折りたたんだ地図', '車の物入れにあった。【きりおい峠】に、えんぴつで小さな丸がついている。');
  C('c_magazine', '旅の雑誌', '広間のざぶとんの下にあった。表紙に「古川」と名前が書いてある。先生のものだ。');
  C('m_mirror', '遅れて振り向く鏡', 'ききょうの間の鏡台。僕が振り向いたのに、鏡の中の僕は、まだ【うしろを向いていた】。');
  C('m_kaeshite', '曇った鏡の文字', '浴場の曇った鏡に「かえして」。【鏡文字】だった。鏡の内側から、書いたように見えた。');
  C('m_echo', '二重の足音', '裏階段で、僕の足音のすぐあとに、もうひとつ足音がした。');
  C('m_shadow', '障子の影', '僕の部屋の前に、だれかが立った。影の形は、【ポニーテール】だった。そのあと、先生の部屋のほうへ歩いていった。');
  C('c_glasses', '古川先生の眼鏡', '姿見の真ん前に落ちていた。レンズは【鏡のほう】を向いている。');
  C('c_bolt', '玄関のかんぬき', '玄関の戸は、【内側から】太いかんぬきがかかったまま。女将さんがかけてから、だれも外していない。');
  C('c_shoes', '下駄箱の革靴', '古川先生の革靴は、下駄箱にそろえて入ったまま。大雨の外へ、はだしで出ていくとは思えない。');
  C('c_window', '釘づけの雨戸', '先生の部屋の窓は、嵐にそなえて、雨戸が【外から釘で】とめてある。');
  C('t_back', '宗一さんの話', '停電がなおってから、宗一さんは、ずっと台所にいた。台所の【裏口】は、だれも通っていない。');
  C('c_memo', '古川先生のノート', '「チャンマンは、鏡から来て、人の姿をまねる。だが【自分の言葉を持たない】。だれかが先に言った言葉を、借りて話すだけだ」');
  C('c_song', 'わらべうた', '「チャンマン　チャンマン　うしろの子／まねして　ついてこい／【さきに　うごけば　おまえが　かえれ】」');
  C('t_tape', '録音テープ', '先生の部屋に、だれかが来た。先生の声「きみ……その時計……」。そのあと、ガラスの鳴る音。');

  G.PAPERS.p1025 = { date: '平成10年10月25日', short: '平成10年10月25日の新聞', head: '峠で車が木に衝突　運転の男性の姿なし', body: [
    '24日の朝、きりおい峠の旧道で、乗用車が杉の木にぶつかっているのが見つかった。',
    '車は、東京都の{相沢|あいざわ}ユウさん（27）のもので、車内に相沢さんの姿はなかった。',
    '助手席には、白い花束が残されていた。警察は、相沢さんが雨の中を歩いて山に入ったとみて、さがしている。'] };
  G.PAPERS.p_meiji = { date: '明治35年10月', short: '明治35年10月の新聞', name: '桐生谷新聞', head: '山崩れ　子ひとり助かる', body: [
    'きりおい谷で山が崩れ、家が三軒埋まった。助かったのは、七つの子どもひとりだけである。',
    '名をたずねても、子はただ「ちゃん、まん。ちゃん、まん」とくり返すばかり。',
    '村の年寄りは、「鬼につれていかれるところを、鬼の名を呼んで助かったのだ」と話している。'] };

  // ------------------------------------------------------------------ outside
  spot({ id: 'e1car', area: 'out', x: 28, w: 30, h: 16, label: '車', use: async function () {
    if (chap() === 'n1a') { await m('（前が、つぶれている。もう動きそうにない）'); await m('（車の中は真っ暗だ。何があるのか、ぜんぜん見えない）'); return; }
    if (chap() === 'n1d') { if (!F('torch')) { await m('（真っ暗で、中が見えない。明かりを、借りられないだろうか）'); return; } await carLook(); return; }
    await m('（車は、雨にうたれている。いまは、先生のほうが先だ）');
  } });
  spot({ id: 'e1lantern', area: 'out', x: 64, w: 8, h: 14, label: '石灯籠', use: async function () { await m('（石の灯籠に、火が入っている。木の札に「かさね屋」）'); } });

  // ------------------------------------------------------------------ entrance
  spot({ id: 'e1bolt', art: 'bolt', area: 'chouba', x: 141, y: 276, h: 4, w: 9, label: '玄関の戸', when: inCh('n1f'), use: async function () { await m('（玄関の戸。内側から、太いかんぬきがかかっている）'); await m('（ここから出た人がいれば、かんぬきは外れているはずだ。かかったまま、ということは……）'); G.clue('c_bolt'); } });
  spot({ id: 'e1coat', art: 'coat', area: 'chouba', x: 162, y: 262, h: 16, w: 10, label: '上着', when: inCh('n1d'), use: async function () {
    if (G.has('c_license')) { await m('（僕の上着。だいぶ乾いてきた）'); return; }
    await m('（柱のところに、僕の上着がほしてある。女将さんが、かけてくれたらしい）'); await m('（内ポケットに、かたいものが入っている。……運転免許証だ）'); await n('氏名　相沢ユウ\n昭和46年　生まれ', { label: '運転免許証' }); await m('（{相沢|あいざわ}ユウ。……それが、僕の名前。27歳）'); G.clue('c_license'); found();
  } });
  spot({ id: 'e1shoes', area: 'chouba', x: 155, y: 288, h: 24, w: 12, label: '下駄箱', when: inCh('n1b', 'n1d', 'n1f'), use: async function () {
    if (chap() === 'n1f') { await m('（茶色の革靴。古川先生の靴だ。きちんとそろえて、入ったまま）'); await m('（この大雨の中を、はだしで出ていくとは思えない）'); G.clue('c_shoes'); return; }
    await m('（茶色の革靴、白い運動靴、僕の靴。……いちばん下の段に、小さな黄色い長ぐつが一足）');
  } });
  spot({ id: 'e1register', area: 'chouba', x: 184, y: 272, h: 5, w: 10, label: '宿帳', use: async function () { await n('古川\n三浦ミナ\n\nユウ', { label: '今夜の宿帳' }); await m('（お客は、僕を入れて三人。……ミナさんと僕のあいだが、一行、空いている）'); } });
  spot({ id: 'e1clock', area: 'chouba', x: 220, y: 266, h: 30, w: 10, label: '柱時計', use: async function () { await m('（古い柱時計。一時間ごとに、鐘が鳴る。上の階まで、よく聞こえる音だ）'); } });
  spot({ id: 'e1phone', area: 'chouba', x: 206, y: 270, h: 5, w: 6, label: '電話', use: async function () { SND.play('dial'); await S.dots(700); await m('（黒い電話。受話器の向こうは、しんとしている。雨で、線が切れたのかもしれない）'); } });
  // ------------------------------------------------------------------ hall, kitchen, bath, washroom
  spot({ id: 'e1magazine', area: 'hiroma', x: 262, y: 289, h: 6, w: 10, label: 'ざぶとん', when: inCh('n1d'), use: async function () { if (G.has('c_magazine')) { await m('（先生の雑誌は、もとの所にもどした）'); return; } await m('（ざぶとんの下に、旅の雑誌。温泉のページに、たくさん線が引いてある）'); await m('（……表紙のすみに「古川」。先生の忘れものか）'); G.clue('c_magazine'); } });
  spot({ id: 'e1scroll', area: 'hiroma', x: 286, y: 276, h: 22, w: 10, label: '掛け軸', use: async function () {
    if (chap() !== 'n1d' || G.hasPaper('p_meiji')) { await m('（輪がひとつ、かいてあるだけの掛け軸。……鏡みたいだ）'); return; }
    await m('（輪がひとつ、かいてあるだけの掛け軸。すその裏から、茶色い紙がのぞいている）'); await m('（掛け軸の裏を、古い新聞で直してある。……ずいぶん昔のものだ）'); await G.readPaper('p_meiji'); await m('（「ちゃん、まん」。……先生が話していた、チャンマンのことだろうか）');
  } });
  spot({ id: 'e1bathmirror', area: 'furo', x: 382, y: 266, h: 20, w: 20, stand: 12, label: '鏡', when: inCh('n1e'), use: async function () { if (!F('kaeshite')) await bathScene(); else await m('（曇りは、もう消えている。何も映っていない場所を、見たくない）'); } });
  spot({ id: 'e1shelf', area: 'senmen', x: 150, y: 196, h: 18, w: 14, label: '戸棚', when: inCh('n1d'), use: async function () {
    if (G.hasPaper('p1025')) { await m('（戸棚の敷き紙。……二日先の、新聞）'); return; }
    await m('（手ぬぐいの入った戸棚。棚には、新聞紙が敷いてある）'); await m('（……ん？　ここに、「相沢」と書いてある）'); await G.readPaper('p1025'); SND.play('heart');
    await m('（10月25日。……きょうは23日だ。二日も先の、新聞？）'); await m('（それに、「姿はなかった」って。……僕は、ここにいるのに）'); found();
  } });
  spot({ id: 'e1wash', area: 'senmen', x: 159, y: 190, h: 22, w: 14, stand: 12, label: '鏡', use: async function () { await m(ST.lag > 5 ? '（鏡の中の洗面所には、だれもいない。……しばらく待つと、入ってくる僕が、映った）' : '（鏡の僕が、少し遅れて、首をかしげた）', { sfx: 'mirror' }); } });
  // ------------------------------------------------------------------ rooms
  spot({ id: 'e1dresser', area: 'kikyo', x: 267, y: 193, h: 14, w: 12, stand: 12, label: '鏡台', use: async function () { if (chap() === 'n1b' && !F('mirror1')) { await mirrorScene(); return; } await m('（布をかけた鏡台。……見ないでおこう）'); } });
  spot({ id: 'e1yukata', area: 'kikyo', x: 206, y: 206, h: 10, w: 16, label: 'ふとんと浴衣', use: async function () { await m('（ふとんの上に、宿の浴衣。えりの札に「ききょう」。部屋の名前だ）'); } });
  spot({ id: 'e1glasses', art: 'glasses', area: 'hiiragi', x: 480, y: 204, h: 42, w: 16, stand: 13, label: '姿見', when: function () { return inCh('n1f', 'n1g')() || F('vanish') && chap() === 'n1e'; }, use: async function () {
    if (!G.has('c_glasses')) { await m('（背の高い姿見。かけてあった布が、足もとに落ちている）'); await m('（たたみの上に、先生の眼鏡。レンズが、鏡のほうを向いている）'); await m('（まるで、鏡へ向かって歩いていって……眼鏡だけ、こっちに残ったみたいに）'); G.clue('c_glasses'); return; }
    await m('（姿見に映るのは、部屋だけ。……僕は、まだ映っていない）');
  } });
  spot({ id: 'e1window', area: 'hiiragi', x: 408, y: 186, h: 24, w: 20, label: '窓', when: inCh('n1f'), use: async function () { await m('（雨戸が閉まっている。押しても、びくともしない）'); await m('（すきまから、釘の先が見える。嵐にそなえて、外から打ってあるんだ）'); G.clue('c_window'); } });
  spot({ id: 'e1memo', art: 'memo', area: 'hiiragi', x: 492, y: 198, h: 6, w: 10, label: '先生のノート', when: inCh('n1f', 'n1g'), use: async function () {
    if (!G.has('c_memo')) { await m('（机の上に、先生のノート。この谷の言い伝えが、びっしり書いてある）'); }
    await n('チャンマンは、鏡から来て、人の姿をまねる。\nだが、自分の言葉を持たない。だれかが先に言った言葉を、借りて話すだけだ。', { label: '先生のノート' });
    await n('うた。\nチャンマン　チャンマン　うしろの子\nまねして　ついてこい\nさきに――', { label: '先生のノート' });
    if (!G.has('c_song')) await m('（最後の一行は、とちゅうで切れている。女将さんなら、知っているだろうか）'); G.clue('c_memo');
  } });
  spot({ id: 'e1tape', art: 'tape', area: 'hiiragi', x: 508, y: 198, h: 11, w: 10, label: '録音機', when: inCh('n1f', 'n1g'), use: async function () {
    if (chap() === 'n1f') { if (!F('rewind')) { F('rewind', true); await m('（先生の録音機。録音のボタンが、押されたままだ）'); SND.play('hiss'); await m('（止めて、巻きもどす。……古い機械で、ずいぶん時間がかかりそうだ。あとで聞きにこよう）'); } else await m('（テープは、まだ巻きもどっているところだ）'); return; }
    if (G.has('t_tape')) { await m('（「きみ……その時計……」。そして、ガラスの鳴る音）'); return; }
    await m('（テープは、頭までもどっていた。再生ボタンを押す）'); SND.play('hiss'); await S.dots(900);
    await n('……おや、だれか来たようだ。……どうぞ。開いていますよ。', { label: 'テープの声（古川先生）' }); await n('……ん？　きみ……その時計……', { label: 'テープの声（古川先生）' }); SND.play('glass'); await S.dots(1100);
    await m('（ガラスのふるえる音。そのあとは、何も入っていない）'); await m('（この言葉を聞いたのは、先生と……部屋に来た、その人だけだ）'); heard('h_tape', '古川先生', 'きみ……その時計……', '先生のテープ'); G.clue('t_tape'); ready();
  } });
  spot({ id: 'e1pack', area: 'kaede', x: 322, h: 12, w: 14, label: 'リュック', when: inCh('n1d', 'n1e', 'n1f', 'n1g'), use: async function () { await m('（ミナのリュック。人の荷物を、勝手に開けるわけにはいかない）'); } });

  function found() { if (chap() === 'n1d' && okForm()) { G.setMode(); if (!F('formtip')) { F('formtip', true); G.toast('「推理する」が押せるようになった'); } } }
  E.found = found;
  function ready() { if (E.deduceReady() && !F('rdy' + chap())) { F('rdy' + chap(), true); G.toast('「推理する」が押せるようになった'); G.setMode(); } }

  // ------------------------------------------------------------------ scenes
  async function wake() {
    G.place = '車の中'; G.setTime('夜'); FP.t = 0; FP.o.lids = 1; FP.o.mosaic = 9; FP.show('wake', {});
    await n('…………。'); SND.level('wreck');
    await FP.to('lids', 0.72, 900); await G.wait(500); await FP.to('lids', 1, 500);
    await m('（雨の音。……ぬれた木の、においがする）');
    FP.o.mosaic = 6; await FP.to('lids', 0.4, 900); await G.wait(400); await FP.to('lids', 1, 260); FP.o.mosaic = 3; await FP.to('lids', 0, 800); await G.wait(350); FP.o.mosaic = 0; await FP.blink();
    var alive = setInterval(function () { if (FP.shot !== 'wake') return; setTimeout(function () { FP.p.blink = 1; setTimeout(function () { FP.p.blink = 0; }, 170); }, 900); if (!FP.o.lids && FP.o.hue === 1) FP.blink(); }, 6200);
    await m('（ここは、どこだ。……木に、ぶつかったのか）'); await m('（僕の名前は……【ユウ】）'); SND.play('heart'); await m('（……それだけだ。ほかに、何も出てこない）');
    var LOOK = [
      { text: '自分の手を見る', f: async function () { FP.show('hands', {}); await m('（けがは、していない。ちゃんと動く）'); await m('（でも……これが自分の手だという気が、しない）'); FP.show('wake', {}); } },
      { text: 'バックミラーを見る', f: async function () { FP.p.look = 0; FP.blink(); await G.wait(700); FP.p.blink = 1; await G.wait(220); FP.p.blink = 0; await m('（左のまゆに、古い傷がある。……これが、僕の顔？）'); await m('（いま、鏡の中の僕が、遅れてまばたきをした）', { sfx: 'mirror' }); } },
      { text: '外の明かりを見る', f: async function () { FP.p.look = 1; await m('（雨の向こうに、明かりが見える。……宿だろうか）'); FP.p.look = 0; } }
    ];
    while (LOOK.length) { var c = await G.choose(LOOK.map(function (l) { return l.text; }), 'どうする？'); await LOOK.splice(c, 1)[0].f(); }
    await m('（車は、もう動きそうにない。あの明かりまで、行ってみよう）');
    clearInterval(alive); FP.o.lids = 0; SND.play('door'); SND.level('out'); G.show('（ドアを開けると、つめたい雨が顔をたたいた）'); FP.o.from = [124, 52]; await FP.to('hue', 0, FP.calm ? 300 : 2600); await G.wait(500); await FP.to('dark', 1, 450); FP.hide(); G.place = null;
  }

  async function welcome() {
    F('met', true); await W.walk('hero', 'chouba', 168); A.hero.facing = 1; A.okami.facing = -1; await G.wait(300);
    await S.colour('okami', { smile: 1 }, null, async function () {
      await say('okami', 'まあ……！　ずぶぬれで。さあ、上がってくださいまし。');
      var c = await G.choose(['ここは、どこですか', '木に、ぶつかってしまって', 'だまって、頭を下げる']);
      if (c === 0) await say('okami', 'きりおい峠の、かさね屋でございます。小さな宿ですよ。'); else if (c === 1) await say('okami', 'まあ、こわい。おけががなくて、なによりでした。'); else { FP.p.bow = 1; await G.wait(700); FP.p.bow = 0; await say('okami', 'さぞ、お寒かったでしょう。すぐ、お湯をわかしますからね。'); }
      await say('okami', '今夜は、よく降りますこと。道も、もうふさがっておりましょう。どうぞ、泊まっていらして。'); heard('h_rain', '女将さん', '今夜は、よく降りますこと', '玄関で');
      await say('okami', 'お客さま、お名前は？'); await say('hero', '……ユウ。それしか、わからないんです。');
      FP.p.still = true; FP.p.smile = 0; SND.play('heart'); await m('（女将さんの笑顔が、一瞬だけ、止まった）'); FP.p.smile = 1; FP.p.still = false;
      await say('okami', 'ユウさま。……いいお名前ですこと。');
      await m('（宿代になりそうなものを、ポケットからさがす。……大きな硬貨が、一枚だけ）'); await say('okami', 'あら、五百円？　ふふ、よくできた、おもちゃのお金ですこと。お代は、お帰りのときで結構ですよ。'); G.clue('c_coin');
      await m('（おもちゃ……？）');
      await say('okami', 'お部屋は二階、「ききょうの間」でございます。それと……ふたつだけ、お願いが。'); await say('okami', '夜は、お部屋の鏡に、布をかけてくださいまし。ここの鏡は、少し、遅いものですから。'); heard('h_slow', '女将さん', 'ここの鏡は、少し、遅いものですから', '玄関で');
      await say('okami', 'それから、三階には、上がらないでくださいまし。古い鏡の部屋がございますので。'); await m('（遅い、鏡……？）');
    }, [40, 58]);
    G.person('okami'); G.person('hero'); W.walk('okami', 'chouba', 200); await G.wait(700);
    G.objective('二階の「ききょうの間」へ行く');
    G.tip('行きたい所や、人、物を<b>タップ</b>。<b>◀ ▶</b> で歩き、階段や戸の前で <b>▲ ▼</b>。<br>右の小さな図をタップすると、見取り図が開きます。', 14000);
  }
  async function mirrorScene() {
    F('mirror1', true); A.hero.facing = -1; await m('（女将さんとの約束だ。鏡台に、布をかけておこう）'); await m('（鏡に背を向けて、布を手に取った。……うしろで、何か動いた気がした）'); await m('（ぱっと、振り向く）'); A.hero.facing = 1; await G.wait(250); SND.play('mirror');
    await S.cu('turn', { view: 'back', hair: 'short', shirt: 9 }, 700); await m('（鏡の中の僕は、まだ……うしろを向いていた）');
    await S.cu('turn', { view: 'side', hair: 'short', shirt: 9 }, 420); SND.play('heart'); await S.cu('turn', { view: 'front', hair: 'short', shirt: 9 }, 300); await m('（一拍遅れて、鏡の中の僕が、ゆっくりこっちを向いた）');
    var c = await G.choose(['手を上げてみる', '急いで、布をかける']); if (c === 0) { await S.dots(900); SND.play('mirror'); G.cu('turn', { view: 'front', hair: 'short', shirt: 9, hand: 1 }); await m('（右手を上げる。……ひと呼吸おいて、鏡の僕も、手を上げた）'); }
    G.cuHide(); MIR.kikyo.covered = true; SND.play('slide'); await m('（布をかけた。心臓が、うるさい。……頭を打ったせいだ。きっと）'); G.clue('m_mirror'); S.lag('1拍', 0.9);
    SND.play('bell'); await say('okami', 'ユウさま。お食事の用意が、できましたよ。', { label: '女将さんの声' }); G.objective('一階の広間で、夕食をとる');
  }
  function table(p) { var q = { at: ['soichi', 'okami', 'furukawa', 'mina'] }; for (var k in p) q[k] = p[k]; FP.show('dinner', q); FP.living = false; }
  async function dinner() {
    W.place('hero', 'hiroma', 250, 1); W.place('okami', 'hiroma', 268, -1); W.place('furukawa', 'hiroma', 290, -1); W.place('mina', 'hiroma', 308, -1); W.place('soichi', 'hiroma', 326, -1); ST.dinner = true; W.snapCam(); await G.wait(400);
    var faces = { soichi: { bg: 'room' }, furukawa: { bg: 'room' }, mina: { bg: 'room', eyes: 'open', mouth: 'flat' } };
    await S.colour('dinner', { at: ['soichi', 'okami', 'furukawa', 'mina'] }, faces, async function () {
      await say('okami', '今夜のお客さまは、三人。どうぞ、にぎやかに。', { stay: 1 });
      await m('（みそ汁から、湯気が立っている。……それなのに、口に入れると、ちっとも熱くない）');
      await say('soichi', '冷めないうちに、食いな。'); heard('h_eat', '宗一さん', '冷めないうちに、食いな', '夕食の席で'); G.person('soichi'); await say('soichi', '……あんた、左か。箸を持つ手。'); await m('（言われて、はじめて気がついた。僕は、左手で箸を持っている）');
      await say('furukawa', 'わたしは古川といいます。このあたりの言い伝えを、調べておりましてね。'); G.person('furukawa');
      table({}); await m('（となりの女の人が、頭を下げた。……何も、言わない）'); await say('okami', 'お若い方は、三浦ミナさん。夕方、バスを乗りすごしたと、元気にいらしたのですけれど……。お疲れなのかしら。', { stay: 1 }); G.person('mina');
      var q = [
        { t: '先生に、言い伝えのことを聞く', f: async function () {
          await say('furukawa', 'この谷には、チャンマンという鬼の話があります。'); await say('furukawa', '鏡の中から出てきて、人のうしろで、まねをする。まねが追いつくと、その人を鏡の中へつれていく。');
          await say('furukawa', 'つれていかれた人は、みんなに忘れられてしまうのだそうですよ。はじめから、いなかったようにね。'); heard('h_forget', '古川先生', 'つれていかれた人は、みんなに忘れられてしまう', '夕食の席で');
          var c = await G.choose(['じゃあ、だれが話を伝えたんです？', '……こわい話ですね']); await say('furukawa', c === 0 ? 'はっはっは、いいところを突く！　それが、わたしにもわからんのです。' : 'なあに、昔話です。はっはっは。');
          table({ laugh: { soichi: 1, okami: 1, furukawa: 1 } }); SND.play('pick'); G.show('（みんなが、笑った）'); await G.wait(1900); table({}); await G.wait(1100); table({ laugh: { mina: 1 } }); SND.play('heart'); await G.wait(900);
          await m('（……みんなが笑い終わったあとで、ミナが、ひとりで笑った）'); table({});
        } },
        { t: '女将さんに、膳の数を聞く', f: async function () {
          table({}); await m('（食べているのは、五人。膳は……七つ、並んでいる）'); await say('okami', 'ひとつは、娘の鈴のぶんでございます。かくれんぼが好きで、よばれるまで、出てこないものですから。', { stay: 1 }); await say('okami', '髪に、小さな鈴をつけております。ちりん、と聞こえたら、あの子です。', { stay: 1 }); await m('（鈴の音。……車がぶつかる前に、僕も、聞いた）');
          await say('hero', 'もうひとつは？　……小さい、お茶わんの。'); await S.dots(1100); await say('okami', '……どなたのでしょう。いつも、並べてしまうんです。', { stay: 1 }); G.person('suzu'); G.clue('c_tray');
        } },
        { t: '宗一さんに、料理のことを聞く', f: async function () { await say('soichi', '山女魚（やまめ）だ。けさ、沢でとった。……この雨で、もう沢は使えん。'); await say('soichi', '水が、にごってきた。山の水がにごるのは、よくねえんだ。'); } }
      ];
      while (q.length) { var i = await G.choose(q.map(function (x) { return x.t; }), 'だれと、話そうか'); await q.splice(i, 1)[0].f(); }
      table({}); await say('mina', '今夜は、よく降りますこと。'); heard('copy1', 'ミナ', '今夜は、よく降りますこと', '夕食の席で'); await m('（はじめて、ミナがしゃべった。……若いのに、女将さんみたいな言い方だ）');
      table({}); await say('okami', 'さ、みなさま。ちゃんと、まんま食べてくださいましね。のこすと、大きくなれませんよ。', { stay: 1 }); heard('h_manma1', '女将さん', 'ちゃんと、まんま食べてくださいましね', '夕食の席で'); await m('（「まんま」。ごはんのことを、この人は、そう言う）');
      await say('hero', 'あの……僕が、だれなのか。わかるものは、ないでしょうか。'); await say('okami', '上着は、柱にかけて乾かしております。お車の中にも、何かおありでしょう。明かりを、お貸しいたしますよ。', { stay: 1 });
    });
  }
  async function carLook() {
    await m('（懐中電灯をつけて、車の中へ体を入れた）'); $('objective').classList.add('hidden'); FP.o = { hue: 1, lids: 0, mosaic: 0, white: 0, dark: 1 }; G.place = '車の中'; var o = { glove: 0 }, p = { torch: [96, 60], open: o }; FP.show('car', p); FP.to('dark', 0, 500); SND.level('wreck');
    if (G.has('c_card')) o.floorTaken = 1; if (G.has('c_receipt')) o.trayTaken = 1; if (G.has('c_aunt')) o.visorTaken = 1; if (G.has('c_map')) { o.glove = 1; o.gloveTaken = 1; }
    await G.look({ shot: 'car', p: p, torch: true, q: '指をすべらせると、明かりが動きます。気になるところを【タップ】。', need: ['floor', 'tray', 'seat'].filter(function (k) { return !G.has({ floor: 'c_card', tray: 'c_receipt', seat: 'c_flowers' }[k]); }), leave: '外へ出る', enough: '外へ出る', notyet: '（まだ、何かありそうだ。もう少し、よく見てみよう）', spots: [
      { id: 'seat', x: 24, y: 68, w: 46, h: 26, use: async function () { if (G.has('c_flowers')) { await m('（白い菊が、5本）'); return; } await m('（白い紙の包み。……花束だ。白い菊が、1、2、3……5本）'); await m('（だれかに、あげるつもりだったのか。……だれに？）'); SND.play('heart'); G.clue('c_flowers'); } },
      { id: 'glove', x: 18, y: 40, w: 58, h: 18, use: async function () { if (o.gloveTaken) { await m('（物入れは、もう空っぽだ）'); return; } o.glove = 1; SND.play('door'); await m('（物入れを開ける。折りたたんだ地図が入っていた）'); await m('（「きりおい峠」に、えんぴつで小さな丸。……はじめから、ここへ来るつもりだったんだ）'); o.gloveTaken = 1; G.clue('c_map'); } },
      { id: 'clock', x: 92, y: 41, w: 30, h: 12, use: async function () { await m('（車の時計。21:10のまま、動いていない。ぶつかったときに、止まったんだ）'); G.clue('c_carclock'); } },
      { id: 'tray', x: 86, y: 78, w: 22, h: 14, use: async function () { if (o.trayTaken) { await m('（小物入れは、空っぽだ）'); return; } await m('（小さな紙。高速道路の、領収書だ）'); await m('（10月23日、金曜日。きょうの夕方、東京から乗っている。僕は、東京から来たのか）'); o.trayTaken = 1; G.clue('c_receipt'); } },
      { id: 'floor', x: 122, y: 98, w: 30, h: 13, use: async function () { if (o.floorTaken) { await m('（ペダルのそばには、もう何もない）'); return; } await m('（ペダルのそばに、革の名刺入れ。同じ名刺が、何枚も入っている）'); await n('テープ起こし\n相沢ユウ', { label: '名刺' }); await m('（録音した人の声を聞いて、そのまま、文字にする仕事だ。……人の言葉を、あとから、なぞる仕事）'); o.floorTaken = 1; G.clue('c_card'); } },
      { id: 'visor', x: 118, y: 0, w: 60, h: 13, use: async function () { if (o.visorTaken) { await m('（日よけの裏には、もう何もない）'); return; } o.visor = 1; await m('（日よけに、紙きれがはさんである）'); await n('気をつけて、行ってらっしゃい。\n叔母より', { label: 'メモ' }); await m('（叔母さん。……僕には、送り出してくれる人が、いたのか）'); o.visorTaken = 1; G.clue('c_aunt'); } },
      { id: 'mirror', x: 60, y: 6, w: 52, h: 18, use: async function () { FP.p.blink = 1; await G.wait(200); FP.p.blink = 0; SND.play('mirror'); await m('（バックミラーの僕と、目が合った。……まばたきが、ずれている）'); } }
    ] });
    await FP.to('dark', 1, 300); FP.hide(); G.place = null; SND.level('out'); $('objective').classList.remove('hidden'); found();
  }
  function $(id) { return document.getElementById(id); }

  async function bathScene() {
    F('kaeshite', true); A.hero.facing = 1; G.objective(''); W.fade = 1; await m('（湯につかると、やっと、体の芯がほどけた）'); await m('（上がって、曇った鏡の前にすわる）'); S.cu('fog', { n: 0 });
    await m('（……曇りの上を、見えない指がなぞるように、線が一本、引かれた）'); SND.play('mirror'); for (var i = 1; i <= 4; i++) { S.cu('fog', { n: i }); SND.play('floor'); await G.wait(560); }
    await m('（左右が反対の、鏡文字。……「かえして」）'); await m('（しずくが、曇りの向こう側をたれていく。だれかが、鏡の内側から書いている）');
    var c = await G.choose(['手のひらで、曇りをぬぐう', '「何を、返すの」と聞いてみる']); if (c === 1) { await say('hero', '……何を、返すの。'); await S.dots(1300); await m('（返事はない。水のたれる音だけがする）'); }
    S.cu('fog', { n: 4, wiped: true }); await G.wait(700); S.cu('fog', { n: 4, wiped: true, kid: true }); SND.play('heart'); await m('（僕のうしろに、だれか立っている。小さい。……頭から、すっぽりと、かっぱをかぶっている）');
    G.cuHide(); A.hero.facing = -1; await G.wait(500); await m('（振り返る。……だれもいない。湯気が、流れているだけだ）'); await m('（かくれんぼをしている、鈴ちゃん……だったのか？）'); G.clue('m_kaeshite'); S.lag('10秒', 10); G.endExplore('n1p');
  }
  async function footfall(k, gap, late) { for (var i = 0; i < k; i++) { G.cu('stairs', { n: i }); SND.play('stair'); await G.wait(late); SND.play('echo'); await G.wait(gap); } }
  async function climbScene() {
    G.objective(''); G.place = '裏階段'; G.cu('stairs', { n: 0 }); await m('（裏階段は暗い。足もとだけを見て、上がっていく）'); G.show('……'); await footfall(4, 230, 200); G.cu('stairs', { n: 5, hot: 1 }); SND.play('stair'); SND.play('creak'); await G.wait(560); SND.play('echo'); SND.play('creak2'); await G.wait(700);
    await m('（五段目が、きしんだ。……二回）'); await m('（僕の足音に、もうひとつ、足音が重なっている）'); var did = {};
    for (;;) {
      var c = await G.choose([{ text: '立ち止まる', hidden: did[0] }, { text: 'もう一段だけ、上がってみる', hidden: did[1] }, { text: '振り向く' }], 'うしろに、だれかいる……？'); did[c] = true;
      if (c === 0) { await S.dots(1000); SND.play('echo'); await G.wait(700); await m('（僕が止まる。……ひと足遅れて、うしろの足音も、止まった）'); } else if (c === 1) { G.show('……'); G.cu('stairs', { n: 6 }); SND.play('stair'); await G.wait(1100); SND.play('echo'); await G.wait(700); await m('（一段。……すぐうしろで、一段）'); } else break;
    }
    SND.play('heart'); await G.wait(300); G.cu('stairs', { view: 'down', swing: 6 }); await G.wait(420); G.cu('stairs', { view: 'down', swing: -5 }); await G.wait(420); G.cu('stairs', { view: 'down', swing: 2 });
    await m('（だれもいない。裸電球が、ゆれているだけだ）'); await m('（でも、手すりに置いた手に、かすかなふるえが伝わってくる。下のほうで、だれかが、同じ手すりをつかんでいるみたいに）'); G.show('……'); await footfall(5, 60, 110);
    G.cuHide(); G.place = null; F('echoScene', true); W.place('hero', 'c1', 500, -1); W.snapCam(); await m('（残りの段を、夢中で駆け上がった）'); G.clue('m_echo'); G.objective('「ききょうの間」へもどる');
  }
  async function shadowScene() {
    A.hero.facing = 1; G.objective(''); await m('（戸を閉めて、背中で押さえた）'); G.show('……'); for (var i = 0; i < 4; i++) { SND.play('floor'); await G.wait(720); } await m('（廊下が、きしんでいる。だれかが、ゆっくり歩いてくる）');
    G.cu('shoji', {}); await S.dots(600); G.cu('shoji', { near: 0.5, x: 26, pony: 1 }); SND.play('floor'); await G.wait(800); G.cu('shoji', { near: 1, pony: 1 }); SND.play('heart'); await G.wait(700);
    await m('（障子に、影が映った。僕の部屋の前で、止まる。……うしろで結んだ、長い髪）');
    var c = await G.choose(['息を止めて、動かない', '「どなたですか」と声をかける', '左手を、そっと上げてみる'], 'どうする？');
    if (c === 0) { await S.dots(1800); await m('（影も、動かない。ただ、息をする肩の動きだけが、僕と、少しずれている）'); }
    if (c === 1) { await say('hero', '……どなたですか。'); await S.dots(1100); await say(null, '……どなたですか。', { label: '障子の向こう' }); SND.play('heart'); await m('（女の人の声。僕と、まったく同じ調子で）'); }
    if (c === 2) { await S.dots(1100); G.cu('shoji', { near: 1, arm: true, pony: 1 }); SND.play('heart'); await G.wait(500); await m('（ひと呼吸おいて、影も、手を上げた）'); }
    G.show('……'); G.cu('shoji', { near: 1, x: -16, pony: 1 }); SND.play('floor'); await G.wait(600); G.cu('shoji', { near: 0.5, x: -34, pony: 1 }); SND.play('floor'); await G.wait(600); G.cu('shoji', {}); await G.wait(500);
    await m('（影は、すっと横へ流れた。足音が、奥の、先生の部屋のほうへ遠ざかっていく）'); G.clue('m_shadow'); G.cuHide();
    SND.play('clock'); G.setTime('夜 十一時ごろ'); await S.dots(2400); await m('（一階の柱時計が、十一時を打った）'); SND.play('knock'); await G.wait(1100); await say(null, '……どうぞ。開いていますよ。', { label: '古川先生の声（廊下の奥）' }); await S.dots(1500); SND.play('glass'); await G.wait(500); SND.play('thump'); G.shake(); await G.wait(400);
    await m('（ガラスの鳴る、大きな音。……先生の部屋だ）'); F('shadow', true); G.objective('奥の「ひいらぎの間」、古川先生の部屋を見に行く');
  }
  async function vanishScene() {
    W.hide('furukawa'); A.hero.facing = 1; MIR.hiiragi.covered = false; await say('hero', '先生？　大丈夫ですか。'); heard('h_call', 'ユウ（僕）', '先生？　大丈夫ですか', '先生の部屋で');
    await m('（部屋には、だれもいなかった）'); await W.walk('hero', 'hiiragi', 464); await m('（姿見の布が、床に落ちている。鏡の中の部屋は、こちらより、ほんの少しだけ、暗い）'); await G.wait(300);
    W.place('okami', 'c1', 520, -1); W.place('soichi', 'c1', 540, -1); await W.walk('okami', 'hiiragi', 448); A.hero.facing = -1; A.okami.facing = 1; await say('okami', 'いまの音は……先生？　先生！'); await W.walk('soichi', 'c1', 412); await say('soichi', '……いないのか。風呂と便所は、俺が見てくる。', { label: '宗一さんの声（廊下）' });
    W.place('mina', 'c1', 360, 1); await W.walk('mina', 'hiiragi', 436); A.mina.facing = 1; await S.dots(800); await say('mina', '先生？　大丈夫ですか。'); heard('copy3', 'ミナ', '先生？　大丈夫ですか', '先生の部屋で'); await m('（ミナが、だれもいない部屋に、声をかけた。……僕が、さっき言ったとおりに）'); G.endExplore('n1f');
  }

  // ------------------------------------------------------------------ gates and events
  E.hooks.portal = function (p) {
    var c = chap(); if (p.stair && p.f === 1) return false;
    if (p.stair === 'W' && c === 'n1e' && F('kaeshite') && !F('shadow')) return false;
    if (p.kind === 'exit') return c === 'n1a' || c === 'n1d';
    if (p.kind === 'inner') return false;
    if (p.room === 'furo') return c === 'n1e' || c === 'n1f' || c === 'n1g';
    if (p.room === 'kaede') return c !== 'n1b';
    if (p.room === 'hiiragi') return c === 'n1f' || c === 'n1g' || (c === 'n1e' && F('shadow')) || (c === 'n1d');
    return true;
  };
  E.hooks.blocked = function (area) {
    var ar = W.AREAS[area], c = chap(); if (ar && ar.f === 2) return '三階には上がらない。女将さんとの約束だ'; if (area === 'out') return '外は大雨だ。いまは、出ないでおこう'; if (area === 'furo') return '風呂は、まだわいていない'; if (area === 'hiiragi') return c === 'n1e' && F('kaeshite') ? 'まず、自分の部屋へもどろう' : '先生は、お休みかもしれない';
    if (area === 'kaede') return '人の部屋だ。用もないのに、入れない'; if (c === 'n1e') return '表階段は、電球が切れて真っ暗だ。裏階段を使おう'; return 'いまは、行けない';
  };
  E.hooks.reflect = function (a, mr) { return a.id === 'mina' && chap() !== 'n1i' && chap() !== 'n1x' ? { state: { x: mr.mc - 2, facing: 1, moving: false, dist: 0 } } : null; };
  E.hooks.stairStep = function (s) { if (!ST.echo || s !== 'E' || G.busy) return; ST.echo = false; A.hero.path = []; A.hero.onArrive = null; G.runAction(climbScene); };
  E.hooks.enter = function (area) {
    var c = chap();
    if (c === 'n1a' && area === 'chouba') { S.stop(); G.endExplore('n1b'); }
    if (c === 'n1b' && area === 'kikyo' && !F('mirror1')) G.objective('夜は、鏡に布を。……鏡台を見てみる');
    if (c === 'n1b' && area === 'hiroma') { if (F('mirror1')) { S.stop(); G.endExplore('n1c'); } else if (!F('early')) { F('early', true); S.interlude(async function () { await say('soichi', '飯は、まだだ。先に、部屋を見てきな。'); }); } }
    if (c === 'n1g' && area === 'chouba' && !F('rang')) { F('rang', true); S.interlude(E.ring); }
    if (c === 'n1e' && area === 'kikyo' && F('echoScene') && !F('shadow')) { S.stop(); G.runAction(shadowScene); }
    if (c === 'n1e' && area === 'hiiragi' && F('shadow') && !F('vanish')) { F('vanish', true); S.stop(); G.runAction(vanishScene); }
  };

  // ------------------------------------------------------------------ chapters
  function people(where) { if (where.okami) W.place('okami', where.okami[0], where.okami[1], -1); }
  CH.n1a = { label: '大雨の山道', walk: false, setup: function () { S.clear(0); W.place('hero', 'out', 54, 1); W.place('okami', 'chouba', 186, -1); W.place('soichi', 'hiroma', 326, -1); G.showTrust(false); G.setLag(null); G.objective(''); }, run: async function () {
    if (!F('woke')) { FP.show('black'); G.place = ''; await G.caption('第1夜\n遅れて振り向く', '', 2600); await FP.drive(); await FP.crash(); await wake(); F('woke', true); W.fade = 1; }
    G.place = null; G.tip('ここからは、<b>白黒</b>の画面です。玄関をタップするか、<b>▶</b> で歩きます。', 9000); return S.walkabout('明かりのついた宿へ歩く', '夜 九時半ごろ');
  } };
  CH.n1b = { label: 'かさね屋', setup: function () {
    S.clear(1); W.place('hero', 'chouba', 146, 1); W.place('okami', 'chouba', F('met') ? 200 : 186, -1); MIR.hiiragi.covered = true; MIR.kikyo.covered = F('mirror1'); G.objective('');
    S.npc('soichi', 'hiroma', 326, -1, async function () { await say('soichi', '……客か。飯なら、もう少し待ちな。'); }); W.place('furukawa', 'hiiragi', 440, 1); W.place('mina', 'kaede', 340, -1);
    A.okami.talk = async function () { await say('okami', F('mirror1') ? 'お食事は、広間でございます。' : 'お部屋は二階、「ききょうの間」でございます。鏡には布を、お忘れなく。'); };
  }, run: async function () { G.setTime('夜 九時半ごろ'); if (!F('met')) { SND.play('slide'); await welcome(); } return S.walkabout(F('mirror1') ? '一階の広間で、夕食をとる' : '二階の「ききょうの間」へ行く'); } };
  CH.n1c = { label: '夕食', walk: false, setup: function () { S.clear(1); W.place('hero', 'hiroma', 250, 1); S.lag('1拍', 0.9); G.objective(''); }, run: async function () { G.setTime('夜 十時まえ'); await dinner(); return 'n1k'; } };
  CH.n1d = { label: '自分さがし', setup: function () {
    S.clear(1); MIR.hiiragi.covered = true; MIR.kikyo.covered = true; W.place('hero', 'hiroma', 256, 1);
    S.npc('okami', 'chouba', 196, -1, S.talk('okami', [
      { id: 'torch', first: 1, f: async function () { await say('okami', 'お車を見にいらっしゃいますか。これを、お持ちくださいまし。'); SND.play('pick'); F('torch', true); await m('（懐中電灯を借りた。外の車を、調べてみよう）'); } },
      { id: 'news', q: '新聞のこと', when: function () { return G.hasPaper('p1025') || G.hasPaper('p_meiji'); }, f: async function () { await say('okami', '新聞？　ええ、うちに届く新聞は、日がまちまちでしてね。古いものも、先のものも。'); await say('okami', '読むと、こわくなりますでしょう。ですから、読まずに、棚に敷いたり、包み紙にしたり。'); await m('（先の新聞が、届く……？　この人は、それを、ふしぎに思っていないみたいだ）'); } },
      { id: 'mir', q: '遅い鏡のこと', f: E.mirrorTalk },
      { id: 'suzu', q: '鈴ちゃんのこと', f: async function () { await say('okami', '九つになります。かくれるのが上手で、わたくしにも、見つけられません。'); await say('okami', '……もう、ずいぶん長いこと、かくれているような気がいたします。'); await m('（女将さんは、笑っていた。でも、目は、廊下の奥をさがしていた）'); } }
    ], async function () { await say('okami', '何か、思い出されましたか。……どうぞ、ゆっくり。'); }), !F('torch'));
    S.npc('soichi', 'chubo', 466, -1, S.talk('soichi', [
      { id: 'a', first: 1, f: async function () { await say('soichi', 'あんたの上着なら、玄関の柱だ。おふくろが、かけてた。'); await E.wellAsk(); } },
      { id: 'w', first: 1, when: function () { return F('well'); }, f: E.wellBack }, { id: 'boy', q: '小さなボタンのこと', when: function () { return G.has('c_button'); }, f: E.buttonTalk }, { id: 'mt', q: 'この山のこと', when: function () { return F('well'); }, f: E.mountainTalk }
    ], async function () { await say('soichi', F('well') ? '……俺は、まだ仕込みがある。' : '井戸は、裏口を出て、すぐだ。……たのむ。'); }), true); ROOM.ura.locked = !F('wellAsk');
    S.npc('furukawa', 'hiiragi', 440, 1, S.talk('furukawa', [
      { id: 'a', first: 1, f: async function () { await say('furukawa', '記憶が、もどりませんか。そういうときは、物から始めるといい。名前。仕事。どこから来たか。'); await say('furukawa', '理由は、いちばん最後です。人は、なぜ来たのかを、いちばん忘れたがる。'); await m('（部屋の姿見には、きちんと布がかけてあった）'); } },
      { id: 'v', q: '先生は、なぜこの宿に', f: E.whyHere },
      { id: 'b', q: 'テープ起こしという仕事', when: function () { return G.has('c_card'); }, f: async function () { await say('furukawa', 'ほう、テープ起こし！　人の話を聞いて、そのまま文字にする。わたしの仕事の、いちばんの味方だ。'); await say('furukawa', '自分の言葉は、まじえない。……ふふ、チャンマンみたいですな。いや、失礼。'); } }
    ], async function () { await say('furukawa', 'わたしは、今夜の話を、テープに吹きこんでおきますよ。'); }), true);
    S.npc('mina', 'hiroma', 306, -1, async function () { await say('hero', 'ミナさんは、どちらから？'); await S.dots(800); await say('mina', 'どちらから？'); await m('（……聞きかえされたのか、答えたのか、よくわからなかった）'); });
  }, run: async function () {
    if (!F('tea')) { F('tea', true); await S.dots(500); W.walk('mina', 'hiroma', 274); await G.wait(900); A.mina.facing = -1; A.hero.facing = 1; await m('（ミナが、僕の前に、お茶をおいた）'); await say('mina', '冷めないうちに、食いな。'); heard('copy2', 'ミナ', '冷めないうちに、食いな', '夕食のあとの広間で'); await m('（「食いな」……？　お茶、なんだけどな）'); }
    G.setTime('夜 十時ごろ'); return S.walkabout('自分がだれなのか、わかる物をさがす（名前・仕事・どこから来たか）');
  } };
  CH.n1e = { label: 'おふろ', setup: function () {
    S.clear(1); MIR.hiiragi.covered = true; MIR.kikyo.covered = true; W.place('hero', F('kaeshite') && !F('echoScene') ? 'chubo' : 'chouba', F('kaeshite') && !F('echoScene') ? 488 : 184, 1); if (F('kaeshite')) { S.lag('10秒', 10); ST.echo = !F('echoScene'); }
    S.npc('okami', 'chouba', 196, -1, async function () { await say('okami', F('kaeshite') ? '表階段の電球が、切れてしまいまして。裏の階段を、お使いくださいまし。' : 'お風呂は、廊下の先でございます。どうぞ、ごゆっくり。'); });
    S.npc('soichi', 'chubo', 466, -1, async function () { await say('soichi', F('kaeshite') ? '……停電のせいで、朝の仕込みが、終わらねえ。俺は、まだここにいる。' : '……俺は、ずっとここだ。朝の仕込みが、終わらねえ。'); }); W.place('furukawa', 'hiiragi', 440, 1); if (!F('kaeshite')) W.place('mina', 'kaede', 340, -1); if (F('shadow')) W.hide('furukawa');
  }, run: async function () { return S.walkabout(F('shadow') ? '奥の「ひいらぎの間」、古川先生の部屋を見に行く' : F('echoScene') ? '「ききょうの間」へもどる' : F('kaeshite') ? '裏階段で、二階の「ききょうの間」へもどる' : '一階のおふろで、体をあたためる', F('kaeshite') ? '夜 十一時まえ' : '夜 十時半ごろ'); } };
  CH.n1f = { label: '消えた先生', setup: function () {
    S.clear(2); MIR.kikyo.covered = true; W.place('hero', 'hiiragi', 430, 1); G.showTrust(true); S.lag('10秒', 10);
    S.npc('okami', 'hiiragi', 420, 1, S.talk('okami', [
      { id: 'a', first: 1, f: async function () { await say('okami', '玄関は、わたくしがかんぬきをかけました。それから、だれも、外しておりません。'); await say('okami', '先生は、どこから出ていかれたのでしょう……。'); await m('（出ていけそうな所を、ひとつずつ、確かめよう。玄関、裏口、窓。……それと、この部屋）'); } }
    ], async function () { await say('okami', '先生……。まだ、明日のお食事も、うかがっておりませんのに。'); }), true); E.more1f();
    S.npc('soichi', 'chubo', 466, -1, S.talk('soichi', [{ id: 'a', first: 1, f: async function () { await say('soichi', '風呂にも、便所にも、押し入れにもいねえ。'); await say('soichi', '明かりがもどってから、あの音がするまで、俺は、ずっとここにいた。裏口は、だれも通ってない。猫一匹な。'); G.clue('t_back'); ready(); } }], async function () { await say('soichi', '裏口は、だれも通ってねえ。まちがいない。'); }), true);
    S.npc('mina', 'kaede', 340, -1, async function () { await say('hero', '先生を、見ませんでしたか。'); await S.dots(900); await say('mina', '見ませんでしたか。'); await m('（……まただ）'); });
  }, run: async function () { return S.walkabout('先生が、どこから出ていったのかを調べる', '夜 十一時すぎ'); } };
  CH.n1g = { label: 'だれの言葉', setup: function () {
    S.clear(2); MIR.kikyo.covered = true; W.place('hero', 'hiiragi', 430, 1); G.showTrust(true); S.lag('1分', 60);
    S.npc('okami', 'chouba', 196, -1, S.talk('okami', [
      { id: 'song', q: 'うたの、最後の一行', first: 1, f: async function () { await say('hero', '「まねして　ついてこい」の次。……うたの最後を、知っていますか。'); await say('okami', '鈴が、よく歌っております。'); SND.play('song'); await n('チャンマン　チャンマン　うしろの子\nまねして　ついてこい\nさきに　うごけば　おまえが　かえれ', { label: 'わらべうた' }); await m('（さきに　うごけば、おまえが　かえれ。……鬼が先に動いたら、鬼の負け、ということか）'); G.clue('c_song'); ready(); }, when: function () { return G.has('c_memo'); } },
      { id: 'mina', q: 'ミナさんのこと', f: async function () { await say('okami', 'いらしたときは、それは、よくしゃべる方でした。わたくしのことも「千代さん」と。'); await say('okami', '夕食の前に、三階でお見かけしましてね。それから……急に、静かになられて。'); await m('（三階。鏡の間のある、階だ）'); } }
    ], async function () { await say('okami', '先生も、鈴も……。どうして、みんな、いなくなるのでしょう。'); }), true);
    S.npc('soichi', 'chubo', 466, -1, S.talk('soichi', [{ id: 'a', first: 1, f: async function () { await say('soichi', 'あの、ミナって娘。……さっき、俺に「先生？　大丈夫ですか」と言った。俺は、先生じゃねえ。'); } }], async function () { await say('soichi', '……気をつけな。'); }), true);
    S.npc('mina', 'kaede', 340, -1, async function () {
      if (!G.didHear('copy4')) { await say('hero', 'ミナさん。先生のことで、聞きたいことが……。'); await m('（ミナが、僕の腕をじっと見た。そこには、古い腕時計がある）'); await S.dots(900); await say('mina', 'きみ……その時計……。'); SND.play('heart'); heard('copy4', 'ミナ', 'きみ……その時計……', 'かえでの間で'); await m(G.has('t_tape') ? '（……その言葉。テープの中の、先生の……！）' : '（……「きみ」？　年上みたいな、変な言い方だ）'); await E.testMina(); ready(); } else { await S.dots(700); await say('mina', 'きみ……その時計……。'); }
    }, true);
  }, run: async function () { return S.walkabout('先生のテープを聞く。ミナの、変な話し方を確かめる', '真夜中'); } };
  CH.n1h = { label: '鏡の間', walk: false, setup: function () { S.clear(2); MIR.kagami1.covered = true; MIR.kagami3.covered = true; ROOM.kagami.locked = false; ROOM.kagami.lit = true; W.place('hero', 'kagami', 262, 1); W.place('mina', 'kagami', 290, -1); W.place('soichi', 'kagami', 244, 1); G.showTrust(true); S.lag('1分', 60); G.objective(''); }, run: async function () { G.setTime('真夜中'); await confront(); return 'n1i'; } };
  CH.n1i = { label: '日めくり', walk: false, setup: function () { S.clear(1); MIR.kikyo.covered = false; W.place('hero', 'chouba', 176, 1); W.place('okami', 'chouba', 200, -1); W.place('mina', 'chouba', 158, 1); G.objective(''); S.lag('1時間', 3600); }, run: async function () { await ending(); return 'n1x'; } };
  // ------------------------------------------------------------------ a fork: who to stay up with
  E.forks = [{ id: 'cm1', ch: 'n1x', name: '日づけが変わった、玄関', ways: 2 }];
  CH.n1x = { label: '眠れない夜', fork: 'cm1', walk: false, setup: function () { S.clear(1); W.place('hero', 'chouba', 176, 1); W.place('okami', 'chouba', 200, -1); W.place('mina', 'chouba', 158, 1); W.place('soichi', 'chouba', 214, -1); G.objective(''); S.lag('1時間', 3600); }, run: async function () {
    G.setTime('日づけが変わるころ'); W.fade = 1; await say('okami', 'さぞ、お疲れでございましょう。……でも、すぐには、お休みになれませんね。'); await m('（そのとおりだ。目をとじたら、あの鏡の部屋へ、もどってしまいそうだった）'); A.hero.facing = -1; await say('mina', 'ねえ、おなかすいちゃった！　なにか、食べない？'); A.hero.facing = 1; await say('soichi', '俺は、戸じまりに回る。……あんたも、来るか。');
    var c = await G.fork('cm1', 'だれと、もう少し起きていようか。', ['ミナと、握り飯を食べる', '宗一さんの、戸じまりについていく']); F('cm1', c + 1);
    if (c === 0) await S.colour('talk', { who: 'mina', bg: 'room', eyes: 'smile', mouth: 'smile' }, { mina: { bg: 'room', mouth: 'smile' } }, async function () {
      await m('（女将さんが、台所で、大きな握り飯をひとつ、にぎってくれた）'); await say('mina', 'ひとつしか、ないね。……はい、はんぶんこ。', { face: { eyes: 'smile', mouth: 'smile' } }); await m('（ミナは、割った握り飯を見くらべて、大きいほうを、僕の手にのせた）'); await say('hero', 'こっちのほうが、大きいよ。'); await say('mina', 'いいの。大きいほうは、いつも……', { face: { eyes: 'open', mouth: 'open' } }); await S.dots(1300); await say('mina', '……いつも、なんだっけ。だれかに、あげてた気がするの。', { face: { eyes: 'down', mouth: 'flat', brow: 'sad' } });
      await m('（握り飯は、つめたかった。でも、はんぶんにすると、夕食のときより、ずっと、食べ物らしい味がした）'); await say('mina', 'ね。ひとりで食べるより、おいしいでしょ。', { face: { eyes: 'smile', mouth: 'smile' } }); await say('hero', '……うん。'); await say('mina', 'じゃあ、約束。こまったときは、はんぶんこ！', { face: { eyes: 'smile', mouth: 'smile' } }); SND.play('heart'); await m('（指についた米つぶを、なめる。……廊下の暗がりで、だれかのおなかが、小さく鳴った気がした）');
    }, [96, 60]);
    else await S.colour('talk', { who: 'soichi', bg: 'dark' }, { soichi: { bg: 'dark' } }, async function () {
      await m('（玄関。裏口。浴場の窓。宗一さんは、ひとつずつ、手でさわって確かめていく）'); await say('soichi', 'かんぬき、よし。……窓、よし。'); await m('（迷いのない順番だ。きっと、毎晩、同じように回っている）'); await m('（台所の横の、小さなくぐり戸。……宗一さんは、そこだけ、鍵をかけずに、通りすぎた）'); await say('hero', 'ここは、閉めないんですか。'); await say('soichi', '閉めねえ。', { face: { brow: 'none' } }); await say('soichi', '全部閉めちまったら、あとから来たやつが、入れねえだろう。');
      await say('hero', 'こんな夜に、だれか、来るんですか。'); await say('soichi', '来るさ。……あんたも、来た。', { face: { brow: 'none', eyes: 'open' } }); await m('（返事が、できなかった。本当に、そのとおりだった）'); await say('soichi', '親父は、戸じまりに、うるさいやつでな。なのに、ここだけは、いつも開いてた。……わけは、聞きそびれた。', { face: { eyes: 'down' } }); SND.play('creak'); await m('（ふり返ると、くぐり戸が、風もないのに、少しだけ開いていた。……子どもなら、通れるくらいに）'); await m('（僕は、だまって、もとのとおりに閉めておいた。鍵は、かけないで）');
    }, [96, 60]);
    await say('okami', 'さ、お部屋へ。……おやすみなさいまし。'); return 'n1j';
  } };
  CH.n1j = { label: '映っていない鏡', walk: false, setup: function () { S.clear(1); MIR.kikyo.covered = false; W.place('hero', 'chouba', 176, 1); G.objective(''); S.lag('1時間', 3600); }, run: async function () { await lateMirror(); return null; } };

  // ------------------------------------------------------------------ thinking
  function okForm() { return F('wellBack') && G.has('c_license') && G.has('c_card') && G.has('c_receipt') && G.hasPaper('p1025'); }
  E.deduceReady = function () { var c = chap(); if (c === 'n1d') return okForm(); if (c === 'n1f') return G.has('c_glasses') && (G.has('c_bolt') || G.has('c_shoes')) && G.has('t_back') && G.has('c_window'); if (c === 'n1g') return G.has('t_tape') && G.has('c_memo') && G.has('c_song') && G.didHear('copy4'); return false; };
  E.deduce = async function () { var c = chap(); if (c === 'n1d') await whoAmI(); else if (c === 'n1f') await wayOut(); else if (c === 'n1g') await whose(); };
  E.goal = function () {
    var c = chap(), has = G.has;
    if (c === 'n1d') return S.left('自分がだれなのか、わかる物をさがす。宗一さんとも話す', [F('wellBack'), has('c_license'), has('c_card'), has('c_receipt'), G.hasPaper('p1025')]) || '見つけた物から、自分がだれかを考える（推理する）';
    if (c === 'n1f') return S.left('先生が、どこから出ていったのかを調べる', [has('c_glasses'), has('c_bolt') || has('c_shoes'), has('t_back'), has('c_window')]) || '先生が、どこへ行ったのかを考える（推理する）';
    if (c === 'n1g') return S.left('テープと、ミナの変な話し方を調べる', [has('t_tape'), has('c_memo'), has('c_song'), G.didHear('copy4')]) || 'ミナの言葉は、だれの言葉か考える（推理する）';
    return null;
  };
  E.hint = function () {
    var c = chap();
    if (c === 'n1d') { if (!F('torch')) return '外の車を調べるには、明かりがいる。女将さんが、貸してくれると言っていた。'; if (!G.has('c_license')) return '上着は、玄関の柱にかけてあるそうだ。'; if (!F('wellAsk')) return '宗一さんは、一階の台所。何か、手がいるようだ。'; if (!F('well')) return '台所の裏口から、裏庭へ出られる。井戸は、そのすぐ先。'; if (!F('wellBack')) return '水をくんだことを、台所の宗一さんに伝えよう。'; if (!G.has('c_card') || !G.has('c_receipt')) return '前庭の車の中を、もう一度よく見てみよう。'; if (!G.hasPaper('p1025')) return '二階の洗面所の戸棚に、手ぬぐいがあると、宗一さんが言っていた。'; return '「推理する」で、見つけた物をならべてみよう。'; }
    if (c === 'n1f') { if (!G.has('t_back')) return '裏口は、台所にある。宗一さんに聞いてみよう。'; if (!G.has('c_window') || !G.has('c_glasses')) return '「ひいらぎの間」の、窓と姿見をよく見よう。'; if (!E.deduceReady()) return '玄関の戸か、下駄箱を見てみよう。'; return '出口を、ひとつずつ消していこう。「推理する」。'; }
    if (c === 'n1g') { if (!G.has('t_tape')) return '先生の録音機。もう、巻きもどっているはずだ。'; if (!G.has('c_memo')) return '先生の机の上に、ノートがある。'; if (!G.has('c_song')) return 'うたの最後の一行は、一階の女将さんが知っていそうだ。'; if (!G.didHear('copy4')) return '「かえでの間」のミナと、話してみよう。'; return 'ミナの言葉は、だれの言葉だったのか。「推理する」。'; }
    if (c === 'n1b') return F('mirror1') ? '広間は、一階の廊下のまん中あたり。' : '「ききょうの間」の鏡台に、布をかける約束だった。'; if (c === 'n1e') return F('kaeshite') ? '廊下の右のはし、裏階段から上がろう。' : '浴場は、一階の廊下。鏡の前にすわってみよう。'; return null;
  };
  async function whoAmI() {
    var done = false; await G.phase(async function () {
      var r = await G.formBoard({ title: '僕は、だれだ', q: '見つけた物を、合うところに入れる。', leave: true, hint: '名前と生まれた年が、両方書いてあるもの。仕事の名前が、書いてあるもの。どこから乗ったか、書いてあるもの。',
        rows: [{ id: 'name', label: '名前と、生まれた年' }, { id: 'job', label: '仕事' }, { id: 'from', label: 'どこから来たか' }, { id: 'why', label: 'なぜ、この山へ来たのか', fixed: '……まだ、わからない' }],
        items: (function () { var o = {}; ['c_license', 'c_card', 'c_receipt', 'c_flowers', 'c_map', 'c_magazine', 'c_aunt'].forEach(function (k) { if (G.has(k)) o[k] = G.CLUES[k].name; }); return o; })(),
        check: function (s) { var v = s.v; if (v.name !== 'c_license') return v.name === 'c_card' ? '（名刺には、生まれた年は書いていない）' : '（名前と生まれた年が、両方わかるもの……それじゃない）'; if (v.job !== 'c_card') return v.job === 'c_magazine' ? '（この雑誌は、古川先生のものだ。僕の仕事じゃない）' : '（それを見ても、僕の仕事はわからない）'; if (v.from !== 'c_receipt') return v.from === 'c_map' ? '（地図でわかるのは、行き先だ。どこから来たか、じゃない）' : '（それでは、どこから来たのか、わからない）'; return true; } });
      done = !!r;
    }); if (!done) return;
    await m('（相沢ユウ、27歳。仕事は、テープ起こし。東京から、この峠へ来た）'); await m('（……でも、「なぜ」だけが、わからない。白い花を、だれに持ってきたんだろう）'); await m('（それに、あの新聞。二日先の世界で、僕は、まだ見つかっていない）');
    F('name', true); G.CHARS.hero.name = '相沢ユウ'; await m(A.hero.area === 'hiiragi' ? '（わかったことを、だれかに聞いてほしくなった。……ちょうど、先生がいる）' : '（わかったことを、だれかに聞いてほしくなった。……二階の「ひいらぎの間」に、まだ明かりがついている。古川先生の部屋だ）'); G.endExplore('n1t');
  }
  async function wayOut() {
    var ok = false, spec = { title: '先生は、どこから出ていったのか', q: '出口は四つ。通っていない所を、手がかりで消していく。', hint: '「内側から」「だれも通っていない」「外から釘」。どの出口の話か、くらべてみよう。', pool: ['c_bolt', 'c_shoes', 't_back', 'c_window', 'c_glasses', 'm_echo', 'm_shadow'], wrong: '（それでは、そこを消せない）',
        ways: [
          { id: 'front', name: '玄関', by: { c_bolt: 'かんぬきが、内側からかかったまま', c_shoes: '靴が、残っている' }, yes: { c_bolt: '（出たあとに、内側からかんぬきはかけられない。玄関は、ちがう）', c_shoes: '（大雨の外へ、はだしでは出ない。玄関は、ちがう）' }, no: '（玄関なら、かんぬきが外れているか、靴がなくなっているはずだ）' },
          { id: 'back', name: '台所の裏口', by: { t_back: '宗一さんが、ずっと台所にいた' }, yes: '（宗一さんの前を、だまって通ることはできない。裏口も、ちがう）', no: '（裏口の前には、ずっと宗一さんがいた）' },
          { id: 'win', name: '部屋の窓', by: { c_window: '雨戸が、外から釘でとめてある' }, yes: '（あの雨戸は、中からは開かない。窓も、ちがう）', no: '（雨戸は、外から釘づけだ）' },
          { id: 'mirror', name: '部屋の姿見', answer: true, by: {} }
        ] };
    await G.phase(async function () { ok = await G.eliminate(spec); }); if (!ok) return;
    await m('（玄関でも、裏口でも、窓でもない。残ったのは……）'); await m('（姿見の、真ん前。レンズを鏡へ向けて落ちていた、眼鏡）'); SND.play('mirror'); await m('（先生は……【鏡の中】へ、行ったんだ）'); await m('（ありえない。……でも、ほかの道は、全部消えた）'); await m('（部屋に来たのは、だれだ。先生のテープに、残っているかもしれない）'); if (A.hero.area !== 'hiiragi') await m('（二階の、先生の部屋へもどった）'); G.endExplore('n1g');
  }
  async function whose() {
    var spec = { title: 'だれの言葉か', who: 'ミナの言葉', q: '同じ言葉を、先に言っていたのは、だれ？', lines: [
        { text: '今夜は、よく降りますこと', from: 'h_rain', hint: '僕がこの宿に着いたとき、玄関で聞いた言葉。', yes: '（玄関で、女将さんが言っていた。ミナの言い方が、女将さんみたいだったのは……そのままだったからだ）' },
        { text: '冷めないうちに、食いな', from: 'h_eat', hint: '夕食のとき、ぶっきらぼうに言った人。', yes: '（夕食の席の、宗一さんだ）' },
        { text: '先生？　大丈夫ですか', from: 'h_call', hint: '先生の部屋に、いちばん先に入ったのは、だれ？', yes: '（……僕だ。僕の言葉を、ミナは、そのままくり返した）' },
        { text: 'きみ……その時計……', from: 'h_tape', hint: '録音機に、残っていた声。', yes: '（先生だ。……この言葉は、あの部屋の中でしか、聞けない）' }] };
    await G.phase(async function () {
      await G.linkWords(spec);
      await m('（ミナは、一度も、自分の言葉で話していない。全部、だれかの借りものだ）');
      await G.ask({ kind: 'choice', q: 'いまのミナは、だれ？', options: ['先生をおどかした、本物のミナ', 'ミナの姿をした、チャンマン', 'かくれんぼをしている、鈴ちゃん'], answer: 1, hint: '先生のノート。「自分の言葉を持たない」のは、だれだった？', wrongFor: { 0: '（本物のミナは、よくしゃべる、明るい人だったはずだ）', 2: '（鈴ちゃんは、九つ。背の高さが、ちがいすぎる）' } });
    });
    await m('（最後の言葉を知っているのは、先生と、部屋に来た「だれか」だけ。……先生の部屋へ行ったのは、ミナの姿をした、あれだ）'); await m('（じゃあ、本物のミナは、どこに？）'); SND.play('stair'); await S.dots(900); SND.play('stair'); await m('（天井が、きしんだ。だれかが、三階を歩いている）'); await m('（女将さんに断って、宗一さんといっしょに、三階へ上がった）'); G.endExplore('n1s');
  }
  async function confront() {
    SND.tension(true); await m('（鏡の間。錠前は、開いていた。まん中の大きな鏡だけ、布がはがされている）'); await m('（その前に、ミナが立っていた）'); SND.play('mirror'); await S.cu('palm', { both: true }, 500); await m('（鏡の中にも、ミナがいる。……でも、鏡のミナは、まねをしていない）'); await m('（両手をガラスに押しあてて、必死に、口を動かしている。声は、聞こえない）'); G.cuHide(); await m('（本物は、鏡の中だ）');
    await S.colour('copy', { who: 'mina' }, null, async function () {
      await say('hero', '……ミナさんを、返してくれ。'); await S.dots(900); await say('mina', '返してくれ。', { label: 'ミナ？' }); await m('（まねをしながら、一歩、近づいてくる。……追いつかれたら、次は、僕だ）');
      await G.phase(async function () {
        await G.ask({ kind: 'choice', q: 'チャンマンを、鏡へ帰すには？', options: ['鏡を割る', '本当の名前を呼ぶ', '先に、動かせる'], answer: 2, hint: 'わらべうたの、最後の一行。', wrongFor: { 0: '（鏡を割ったら、中のミナも先生も、もどれないかもしれない）', 1: '（名前なんて、だれも知らない。呼んでも、同じ言葉が返ってくるだけだ）' } });
        await m('（さきに　うごけば、おまえが　かえれ。……まねをする鬼を、先に動かせばいい）'); FP.show('copy', { who: 'mina' }); await m('（向かいあって、左手を上げる）'); SND.play('tick'); await S.dots(800); FP.p.hand = 1; SND.play('floor'); await m('（ひと呼吸おいて、ミナも、手を上げた。鏡みたいに）');
        G.show('上げる。……下ろす。……上げる。……下ろす。'); for (var i = 0; i < 3; i++) { SND.play('tick'); await G.wait(430); FP.p.hand = 0; await G.wait(330); SND.play('tick'); await G.wait(430); FP.p.hand = 1; await G.wait(330); } FP.p.hand = 0; await m('（調子をつくる。チャンマンが、その調子に乗ってくる）');
        await G.ask({ kind: 'choice', q: '次は、どうする？', options: ['もう一度、手を上げる', '息を止めて、ぴたりと動かない', 'うしろを、振り向く'], answer: 1, hint: '相手に「先に」動かせるには、こちらは……。', wrongFor: { 0: '（また、ひと呼吸おいて、ついてくる。さっきより、遅れが短い）', 2: '（だめだ。目をはなしたら、追いつかれる）' } });
      });
      await m('（上げる、と見せて……止まる）');
      for (var tries = 0; ; tries++) {
        G.show('【動くな。】画面にも、さわらないで。'); FP.show('copy', { who: 'mina' }); var hb = -1;
        var ok = await G.still(tries ? 4200 : 5600, function (k) { var b = Math.floor(k * 5); if (b !== hb) { hb = b; SND.play('heart'); } FP.p.shake = k > 0.35 && !FP.calm ? (Math.floor(k * 60) % 2 ? 1 : -1) * (k > 0.7 ? 2 : 1) : 0; FP.p.half = k > 0.55; FP.p.eyes = k > 0.7 ? 'wide' : 'open'; });
        if (ok) break; SND.play('floor'); FP.p.shake = 0; FP.p.hand = 1; await m(tries ? '（……まただ。何もしなくていい。ただ、待つんだ）' : '（指が、動いてしまった。チャンマンも、ひと呼吸おいてついてくる。……もう一度だ）');
      }
      FP.p.shake = 0; FP.p.half = 0; FP.p.hand = 1; FP.p.eyes = 'wide'; SND.play('tick'); await G.wait(800); await m('（ミナの手が、上がった。……僕より、先に）'); FP.p.mouth = 'open'; await say('mina', 'あ。', { label: 'ミナ？' });
      SND.play('glass'); G.shake(); FP.o.white = 1; await G.wait(140); FP.show('tall', { gone: 1, noGlasses: 1 }); await FP.to('white', 0, 700); await m('（鏡の面が、水みたいにゆれた。ミナの姿をしたものが、吸いこまれていく）'); await m('（……入れかわりに、だれかが、こちらへ転がり出てきた）');
      FP.show('tall', { k: 0.25, noGlasses: 1, bare: 1 }); SND.play('chime'); await m('（鏡の、ずっと奥。古川先生が、背を向けて歩いていく）'); FP.p.hand = 1; await m('（だれかに、手を引かれている。……小さな、手だ）'); await say('hero', '先生！'); await G.wait(900); FP.p.turn = 1; SND.play('heart'); await G.wait(900); FP.p.turn = 0; await FP.move('k', 1, 2600); FP.p.gone = 1; await m('（先生は、一度だけ振り向いて、見えなくなった）');
    });
    SND.tension(false);
  }
  async function ending() {
    G.setTime('日づけが変わるころ'); W.fade = 1; await m('（ふらつくミナをささえて、一階の玄関まで下りた。女将さんが、起きて待っていてくれた）'); A.hero.facing = -1; await say('mina', 'もう、こわかったあ！　ずっと、ガラスの向こうでさけんでたんだよ。だれも気づいてくれないし！'); await m('（本物のミナは、よくしゃべった。……そして、ちゃんと、みんなといっしょに笑った）'); await E.afterTalk(); A.hero.facing = 1; await say('okami', 'ご無事で、なによりでした。……あら、もう、日が変わりますね。');
    SND.play('page'); await m('（女将さんが、日めくりを一枚、やぶった）'); await n('24日\n火曜日', { label: '日めくり' }); await m('（……火曜日？　きょうは、金曜日だったはずだ。あしたは、土曜日のはずなのに）'); G.clue('c_tuesday'); await say('okami', 'あしたも、雨でしょうねえ。道があくまで、どうぞ、いらしてくださいまし。');
    A.hero.facing = -1; await say('hero', 'ミナさん。おふろの鏡に「かえして」って書いたのは、きみ？'); await S.dots(800); await say('mina', 'え？　「かえして」なんて、書いてないよ。'); SND.play('heart'); await say('mina', 'わたし、「出して」って、たたいてただけだもん。'); await m('（じゃあ、あれを書いたのは、だれだ。何を、返してほしいんだ）');
  }
  async function lateMirror() {
    G.setTime('日づけが変わったあと'); await G.wait(300); W.fade = 1; W.hide('mina'); W.hide('okami'); W.place('hero', 'kikyo', 252, 1); W.snapCam(); await G.wait(900); await m('（部屋にもどると、鏡台の布が、落ちていた）'); await m('（鏡に、いまの僕は、映っていない。……鏡の遅れが、長くなっている）'); SND.play('mirror');
    S.cu('behind', {}); await m('（一時間前の、僕の背中が、映っている）'); await G.wait(900); S.cu('behind', { kid: 1 }); SND.play('heart'); await m('（そのうしろに、黄色いかっぱの、小さな子が立っていた）'); await G.wait(600); G.cuHide(); W.fade = 1; await G.wait(500); G.clue('m_kid1');
  }
  C('m_kid1', '黄色いかっぱの子', '部屋の鏡に、一時間前の僕が映った。そのうしろに、【黄色いかっぱの小さな子】が立っていた。');
  C('c_tuesday', '宿の日めくり', '女将さんがやぶった日めくりは、【24日　火曜日】。でも、僕が東京を出たのは23日の金曜日だ。次の日は、土曜日のはずなのに。');
  E.must = { clues: ['c_tuesday', 'c_button', 'c_rule', 'c_count', 'c_kako', 'c_coin', 'c_tray', 'c_license', 'c_card', 'c_receipt', 'c_flowers', 'm_mirror', 'm_kaeshite', 'm_shadow', 'c_glasses', 'c_memo', 'c_song', 't_tape', 'm_kid1'], papers: ['p1025', 'p_card'] };
  E.start = function (st) { return st; };
  void people;
})();
