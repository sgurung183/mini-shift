// Every sound is made here with the Web Audio API, so there are no audio files and nothing to license.
const SOUND = (() => {
  const note = n => 440 * 2 ** ((n - 69) / 12);

  /** One tone with a soft start and end. */
  function tone(ctx, out, {at, freq, len, level = .2, type = 'sine', attack = .01, slide}) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, at);
    if (slide) o.frequency.exponentialRampToValueAtTime(slide, at + len);
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(level, at + attack);
    g.gain.setTargetAtTime(0, at + Math.max(attack, len * .55), len * .18);
    o.connect(g).connect(out);
    o.start(at); o.stop(at + len * 1.6 + attack);
  }
  function swish(ctx, out, at) {
    const len = .32, buffer = ctx.createBuffer(1, ctx.sampleRate * len, ctx.sampleRate), data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / data.length) ** 2;
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = buffer; g.gain.value = .22;
    f.type = 'bandpass'; f.Q.value = .8; f.frequency.setValueAtTime(900, at); f.frequency.exponentialRampToValueAtTime(3200, at + len);
    s.connect(f).connect(g).connect(out);
    s.start(at);
  }

  const effects = {
    page: swish,
    // The call light: a short electric buzz, then the ding-dong at the nurses' station.
    call(ctx, out, at) {
      const low = ctx.createBiquadFilter(); low.type = 'lowpass'; low.frequency.value = 900; low.connect(out);
      for (const t of [0, .24]) tone(ctx, low, {at: at + t, freq: 120, len: .16, level: .16, type: 'sawtooth'});
      tone(ctx, out, {at: at + .6, freq: note(76), len: .7, level: .2});
      tone(ctx, out, {at: at + 1, freq: note(72), len: .9, level: .2});
    },
    // A bedside monitor: two groups of three beeps.
    alert(ctx, out, at) {
      for (const group of [0, .85]) for (const i of [0, 1, 2]) for (const [freq, level] of [[note(81), .2], [note(88), .07]])
        tone(ctx, out, {at: at + group + i * .19, freq, len: .13, level});
    },
    ring(ctx, out, at) {
      for (const t of [0, .9]) for (let i = 0; i < 10; i++) tone(ctx, out, {at: at + t + i * .05, freq: i % 2 ? 1150 : 950, len: .05, level: .14, type: 'triangle', attack: .004});
    },
    right(ctx, out, at) { [72, 76, 79].forEach((n, i) => tone(ctx, out, {at: at + i * .1, freq: note(n), len: .4, level: .15, type: 'triangle'})); },
    wrong(ctx, out, at) { [64, 60].forEach((n, i) => tone(ctx, out, {at: at + i * .17, freq: note(n), len: .4, level: .16, type: 'triangle'})); },
    done(ctx, out, at) { [65, 69, 72, 77].forEach((n, i) => tone(ctx, out, {at: at + i * .14, freq: note(n), len: .8, level: .14, type: 'triangle'})); },
  };

  // Calm: slow warm chords, a few high notes and a faint, steady monitor. Tense: low chords over a heartbeat.
  const BEAT = 60 / 72;
  const moods = {
    calm: {chords: [[53, 57, 60, 64], [52, 55, 60, 64], [50, 53, 57, 60], [46, 53, 57, 62]], tune: [77, 0, 0, 72, 0, 76, 0, 0, 74, 0, 69, 0, 0, 72, 0, 0]},
    tense: {chords: [[50, 53, 57], [46, 53, 58], [50, 53, 57], [49, 52, 57]], tune: []},
  };
  function bar(ctx, out, mood, n, at) {
    const {chords, tune} = moods[mood], len = BEAT * 4;
    for (const k of chords[n % 4]) tone(ctx, out, {at, freq: note(k), len: len * .95, level: .085, type: 'triangle', attack: len * .25});
    for (let i = 0; i < 4; i++) {
      const t = at + i * BEAT, high = tune[(n % 4) * 4 + i];
      if (high) tone(ctx, out, {at: t, freq: note(high), len: 1.2, level: .06});
      if (mood === 'calm') { if (i % 2 === 0) tone(ctx, out, {at: t, freq: note(84), len: .07, level: .018}); }
      else for (const [d, level] of [[0, .3], [.2, .2]]) tone(ctx, out, {at: t + d, freq: 85, slide: 45, len: .13, level});
    }
  }

  let ctx, sfx, music, on = true, mood = null, playing = null, n = 0, next = 0;
  function build(c) {
    const main = c.createDynamicsCompressor(), soft = c.createBiquadFilter(), fx = c.createGain(), bed = c.createGain();
    main.connect(c.destination);
    fx.gain.value = .8; fx.connect(main);
    soft.type = 'lowpass'; soft.frequency.value = 2600;
    bed.connect(soft).connect(main);
    return {fx, bed};
  }
  /** Browsers only allow sound after a tap or key press, so this runs from one. */
  function wake() {
    const Audio = window.AudioContext ?? window.webkitAudioContext;
    if (!on || !Audio) return;
    try {
      if (!ctx) { ctx = new Audio(); ({fx: sfx, bed: music} = build(ctx)); music.gain.value = 0; setInterval(fill, 250); }
      if (ctx.state !== 'running' && !document.hidden) ctx.resume().catch(() => {});
    } catch { ctx = null; }
  }
  /** Keeps the music written about a bar ahead. */
  function fill() {
    if (!ctx || ctx.state !== 'running' || !playing) return;
    if (next < ctx.currentTime) next = ctx.currentTime + .1;
    while (next < ctx.currentTime + .8) { bar(ctx, music, playing, n++, next); next += BEAT * 4; }
  }
  function settle() {
    if (!ctx) return;
    const want = on ? mood : null, now = ctx.currentTime;
    if (want === playing) return;
    // The old music fades out on its own output, so bars already written ahead don't overlap the new ones.
    const old = music;
    old.gain.cancelScheduledValues(now); old.gain.setTargetAtTime(0, now, .25);
    setTimeout(() => old.disconnect(), 2000);
    music = build(ctx).bed; music.gain.value = 0;
    playing = want; n = 0; next = 0;
    if (want) { music.gain.setTargetAtTime(.28, now + .3, .8); fill(); }
  }
  document.addEventListener('visibilitychange', () => {
    if (ctx) (document.hidden ? ctx.suspend() : on ? ctx.resume() : Promise.resolve()).catch(() => {});
  });

  return {
    wake, effects, bar, build,
    names: [], // what was played, for the tests
    play(name, wait = 0) {
      if (!on || !ctx) return;
      this.names.push(name);
      effects[name](ctx, sfx, ctx.currentTime + .03 + wait);
    },
    mood(m) { mood = m; settle(); },
    set(v) { on = v; if (on) wake(); else if (sfx) { const old = sfx; old.disconnect(); sfx = build(ctx).fx; } settle(); },
    get playing() { return playing; },
  };
})();
