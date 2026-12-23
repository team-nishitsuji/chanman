/* チャンマンの謎 — small WebAudio sound kit. No audio files. */
(function (root) {
  'use strict';
  var ctx = null, master = null, rain = null, drone = null, on = true;
  try { on = localStorage.getItem('chanman.sound') !== '0'; } catch (e) { }
  function init() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    var AC = root.AudioContext || root.webkitAudioContext; if (!AC) return;
    ctx = new AC(); master = ctx.createGain(); master.gain.value = on ? 0.8 : 0; master.connect(ctx.destination);
  }
  function whiteBuf(sec) {
    var b = ctx.createBuffer(1, Math.floor(ctx.sampleRate * sec), ctx.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b;
  }
  function brownBuf(sec) {
    var b = ctx.createBuffer(1, Math.floor(ctx.sampleRate * sec), ctx.sampleRate), d = b.getChannelData(0), last = 0;
    for (var i = 0; i < d.length; i++) { var w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; }
    return b;
  }
  function tone(freq, dur, type, vol, when, slideTo) {
    if (!ctx) return; when = when || 0;
    var o = ctx.createOscillator(), g = ctx.createGain(), t0 = ctx.currentTime + when;
    o.type = type || 'square'; o.frequency.setValueAtTime(freq, t0);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol || 0.05, t0 + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + dur + 0.02);
  }
  function burst(dur, vol, filt, freq, when, buf) {
    if (!ctx) return; when = when || 0;
    var s = ctx.createBufferSource(), g = ctx.createGain(), f = ctx.createBiquadFilter(), t0 = ctx.currentTime + when;
    s.buffer = buf || whiteBuf(dur + 0.05); f.type = filt || 'bandpass'; f.frequency.value = freq || 1500; f.Q.value = 0.7;
    g.gain.setValueAtTime(vol || 0.1, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    s.connect(f); f.connect(g); g.connect(master); s.start(t0); s.stop(t0 + dur + 0.05);
  }
  // チャンマン、チャンマン ... an original children's chant on a minyo scale (D F G A C)
  function song(vol) {
    var D = 587.3, F = 698.5, Gn = 784, A = 880, C = 1046.5;
    var mel = [[A, 1], [A, 1], [Gn, 1], [A, 1], [A, 1], [Gn, 1], [F, 1], [Gn, 2], [Gn, 1], [A, 1], [C, 1], [A, 1], [Gn, 1], [F, 1], [D, 3]];
    var t = 0; mel.forEach(function (n) { tone(n[0], n[1] * 0.32 + 0.2, 'triangle', vol, t); tone(n[0] / 2, n[1] * 0.3, 'sine', vol * 0.4, t); t += n[1] * 0.34; });
  }
  var SFX = {
    blip: function () { tone(760 + Math.random() * 60, 0.03, 'square', 0.014); },
    low: function () { tone(330 + Math.random() * 30, 0.04, 'square', 0.014); },
    step: function () { burst(0.04, 0.05, 'lowpass', 900); },
    door: function () { burst(0.22, 0.07, 'lowpass', 700); tone(160, 0.12, 'triangle', 0.05); },
    slide: function () { burst(0.35, 0.05, 'bandpass', 900); },
    clue: function () { tone(660, 0.14, 'triangle', 0.08); tone(990, 0.3, 'triangle', 0.07, 0.11); },
    wrong: function () { tone(110, 0.35, 'sawtooth', 0.07); tone(104, 0.4, 'sawtooth', 0.05, 0.05); },
    right: function () { tone(523, 0.12, 'triangle', 0.08); tone(659, 0.12, 'triangle', 0.08, 0.1); tone(784, 0.35, 'triangle', 0.08, 0.2); },
    // phone speakers hardly play anything under 200Hz, so the low hits carry a knock higher up
    heart: function () { [[0, 1], [0.24, 0.75]].forEach(function (b) { tone(72, 0.2, 'sine', 0.35 * b[1], b[0], 40); tone(215, 0.11, 'triangle', 0.16 * b[1], b[0], 120); burst(0.05, 0.09 * b[1], 'lowpass', 420, b[0]); }); },
    page: function () { burst(0.12, 0.05, 'highpass', 4000); },
    sting: function () { tone(55, 1.6, 'sawtooth', 0.09); tone(58.3, 1.6, 'sawtooth', 0.07); tone(880, 1.2, 'sine', 0.025); tone(932, 1.2, 'sine', 0.02); },
    dial: function () { for (var k = 0; k < 6; k++) burst(0.03, 0.05, 'bandpass', 1800, k * 0.09); },
    stair: function () { burst(0.06, 0.15, 'lowpass', 760); tone(262, 0.06, 'triangle', 0.05, 0, 180); },
    // the second set of feet: the same step, a little duller and further down
    echo: function () { burst(0.07, 0.085, 'lowpass', 460); tone(236, 0.07, 'triangle', 0.035, 0, 170); },
    creak2: function () { tone(170, 0.36, 'sawtooth', 0.018, 0, 108); tone(236, 0.28, 'square', 0.006, 0.04, 150); },
    floor: function () { tone(205, 0.22, 'sawtooth', 0.016, 0, 150); burst(0.08, 0.05, 'lowpass', 420); },
    skid: function () { burst(0.7, 0.16, 'bandpass', 1500); tone(900, 0.5, 'sawtooth', 0.02, 0, 420); },
    bang: function () { burst(0.3, 0.5, 'lowpass', 900); tone(220, 0.25, 'square', 0.09, 0, 70); },
    creak: function () { tone(190, 0.32, 'sawtooth', 0.025, 0, 120); tone(260, 0.25, 'square', 0.008, 0.04, 170); },
    buzz: function () { tone(100, 0.25, 'sawtooth', 0.03); burst(0.08, 0.03, 'highpass', 3000); },
    mirror: function () { [1760, 2217, 2637].forEach(function (f, i) { tone(f, 1.8, 'sine', 0.018, i * 0.09); tone(f * 1.01, 1.8, 'sine', 0.012, i * 0.09 + 0.3); }); },
    knock: function () { for (var i = 0; i < 3; i++) { burst(0.06, 0.16, 'lowpass', 500, i * 0.28); tone(110, 0.08, 'sine', 0.12, i * 0.28); } },
    bell: function () { tone(1318, 1.6, 'sine', 0.05); tone(1975, 1.2, 'sine', 0.02, 0.01); tone(1330, 1.4, 'sine', 0.03, 0.02); },
    tick: function () { tone(2600, 0.015, 'square', 0.02); },
    hiss: function () { burst(1.2, 0.14, 'highpass', 2500); },
    whisper: function () { for (var i = 0; i < 5; i++) burst(0.18, 0.05, 'bandpass', 1800 + (i % 2) * 700, i * 0.17); },
    engine: function () { for (var i = 0; i < 3; i++) { tone(55, 0.25, 'sawtooth', 0.06, i * 0.32, 40); burst(0.2, 0.05, 'lowpass', 300, i * 0.32); } },
    thump: function () { tone(60, 0.4, 'sine', 0.3, 0, 35); tone(230, 0.2, 'triangle', 0.16, 0, 90); burst(0.2, 0.22, 'lowpass', 480); },
    glass: function () { for (var i = 0; i < 8; i++) tone(2000 + Math.random() * 3000, 0.25 + Math.random() * 0.4, 'sine', 0.02, i * 0.04); },
    song: function () { song(0.05); },
    tap: function () { tone(1320, 0.035, 'triangle', 0.05); tone(990, 0.05, 'triangle', 0.035, 0.03); },
    pick: function () { tone(1200, 0.05, 'triangle', 0.05); tone(1600, 0.08, 'triangle', 0.04, 0.05); }
  };
  SFX.wiper = function () { burst(0.26, 0.035, 'bandpass', 620); burst(0.05, 0.03, 'lowpass', 900, 0.24); };
  SFX.crash = function () { burst(0.9, 0.6, 'lowpass', 1300); burst(0.5, 0.35, 'bandpass', 2400, 0.03); tone(230, 0.5, 'square', 0.12, 0, 60); tone(96, 0.8, 'sawtooth', 0.14, 0, 38); for (var i = 0; i < 12; i++) tone(1900 + Math.random() * 3200, 0.2 + Math.random() * 0.6, 'sine', 0.022, 0.08 + i * 0.05); };
  SFX.rumble = function () { burst(2.6, 0.5, 'lowpass', 240); burst(2.2, 0.2, 'lowpass', 520, 0.2); tone(110, 2.2, 'triangle', 0.09, 0, 70); };
  SFX.fall = function () { burst(1.4, 0.55, 'lowpass', 900); burst(0.7, 0.3, 'bandpass', 1500, 0.15); tone(160, 0.9, 'triangle', 0.16, 0, 50); };
  SFX.bird = function () { [[2600, 0], [3100, 0.09], [2800, 0.2], [3300, 0.62], [2900, 0.72]].forEach(function (f) { tone(f[0], 0.08, 'sine', 0.03, f[1], f[0] * 1.12); }); };
  SFX.clock = function () { [0, 1.0, 2.0].forEach(function (t) { tone(392, 1.4, 'triangle', 0.1, t); tone(784, 0.9, 'sine', 0.05, t); }); };
  SFX.chime = function () { [[2093, 0], [2637, 0.02], [3136, 0.05]].forEach(function (f) { tone(f[0], 1.3, 'sine', 0.045, f[1]); }); tone(2110, 1.1, 'sine', 0.02, 0.16); };
  SFX.ring = function () { [3520, 3720].forEach(function (f, i) { tone(f, 3.4, 'sine', 0.012, i * 0.05); }); };
  var motor = null;
  function engine(v) { // 0 stops it; otherwise how fast it turns
    if (!ctx) return; var t = ctx.currentTime;
    if (!v) { if (motor) { var m = motor; motor = null; m.g.gain.setTargetAtTime(0, t, 0.08); setTimeout(function () { try { m.o.stop(); m.o2.stop(); } catch (e) { } }, 700); } return; }
    if (!motor) { var o = ctx.createOscillator(), o2 = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain(); o.type = 'sawtooth'; o2.type = 'square'; f.type = 'lowpass'; f.frequency.value = 520; g.gain.value = 0; o.connect(f); o2.connect(f); f.connect(g); g.connect(master); o.start(); o2.start(); motor = { o: o, o2: o2, g: g }; g.gain.setTargetAtTime(0.045, t, 0.4); }
    motor.o.frequency.setTargetAtTime(48 + v * 44, t, 0.15); motor.o2.frequency.setTargetAtTime(97 + v * 88, t, 0.15);
  }
  function play(name) { if (!ctx || !on) return; try { SFX[name] && SFX[name](); } catch (e) { } }

  // rain: hiss + low rumble. level 'out' (outdoors) or 'in' (through glass)
  var rainLevel = 'in';
  function ambient(start) {
    if (!ctx) return;
    if (!start) { if (rain) { rain.g.gain.setTargetAtTime(0, ctx.currentTime, 0.6); clearInterval(rain.iv); var a = rain; setTimeout(function () { try { a.s.stop(); a.s2.stop(); } catch (e) { } }, 3000); rain = null; } return; }
    if (rain) return;
    var s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = whiteBuf(3); s.loop = true; f.type = 'bandpass'; f.frequency.value = 700; f.Q.value = 0.6;
    var s2 = ctx.createBufferSource(), f2 = ctx.createBiquadFilter();
    s2.buffer = brownBuf(4); s2.loop = true; f2.type = 'lowpass'; f2.frequency.value = 400;
    g.gain.value = 0; s.connect(f); f.connect(g); s2.connect(f2); f2.connect(g); g.connect(master); s.start(); s2.start();
    rain = { s: s, s2: s2, g: g, f: f };
    level(rainLevel);
  }
  function level(l) {
    rainLevel = l; if (!rain) return;
    var out = l === 'out', t = ctx.currentTime;
    var L = { car: [0.17, 1250], out: [0.2, 1700], wreck: [0.13, 900], far: [0.03, 360], 'in': [0.045, 480], none: [0.0001, 300], wind: [0.018, 380] }[l] || [0.05, 500];
    rain.g.gain.setTargetAtTime(L[0], t, 0.35); rain.f.frequency.setTargetAtTime(L[1], t, 0.35);
  }
  // a slow, low pulse for tense moments
  function tension(start) {
    if (!ctx) return;
    if (!start) { if (drone) { clearInterval(drone.iv); drone = null; } return; }
    if (drone) return;
    var n = 0;
    function beat() { if (!on) return; var f0 = n % 8 < 4 ? 55 : 52; tone(f0, 1.2, 'triangle', 0.09); tone(f0 * 4, 0.7, 'triangle', 0.03, 0, f0 * 3.7); if (n % 4 === 2) tone(n % 8 < 4 ? 220 : 207.7, 0.9, 'sine', 0.018); n++; }
    beat(); drone = { iv: setInterval(beat, 1300) };
  }
  // leaving the app: go quiet at once, and come back with it
  document.addEventListener('visibilitychange', function () { if (!ctx) return; try { if (document.hidden) ctx.suspend(); else ctx.resume(); } catch (e) { } });
  function setOn(v) { on = v; try { localStorage.setItem('chanman.sound', v ? '1' : '0'); } catch (e) { } if (master) master.gain.setTargetAtTime(v ? 0.8 : 0, ctx.currentTime, 0.05); }
  root.SND = { init: init, engine: engine, play: play, ambient: ambient, level: level, tension: tension, setOn: setOn, isOn: function () { return on; } };
})(window);
