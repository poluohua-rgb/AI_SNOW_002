/**
 * Soundtrack: music and sound effects, all synthesized with the Web Audio API.
 * No samples and no recorded audio are used; every sound is built from oscillators and filtered noise.
 *
 * The score is a list of timed voices on the film timeline. Live playback schedules them a little ahead
 * of the AudioContext clock (and the film follows that clock); `renderOffline()` renders the same score
 * through an OfflineAudioContext for the recorded demo.
 */
import { DURATION } from './config.js';

const BEAT = 60 / 140;
const BAR = BEAT * 4;
const B0 = 0.05;
const LAG = 0.22;
const CUT = 28.55;
const VALLEY = 58.0;
const END = 64.47;

const SEMI = { C: 0, 'C#': 1, D: 2, 'D#': 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, 'A#': 10, B: 11 };
const n = (name) => {
  const m = /^([A-G]#?)(\d)$/.exec(name);
  return 440 * 2 ** ((SEMI[m[1]] + (Number(m[2]) - 4) * 12 - 9) / 12);
};

function lcg(seed) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function makeNoise(ctx, seconds, seed) {
  const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate);
  const d = buf.getChannelData(0);
  const r = lcg(seed);
  for (let i = 0; i < d.length; i++) d[i] = r() * 2 - 1;
  return buf;
}

function makeImpulse(ctx, seconds, decay) {
  const len = Math.floor(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = buf.getChannelData(c);
    const r = lcg(77 + c * 31);
    for (let i = 0; i < len; i++) d[i] = (r() * 2 - 1) * (1 - i / len) ** decay;
  }
  return buf;
}

/** Voices on one AudioContext. Film time `from` plays at context time `origin`. */
class Kit {
  constructor(ctx, from, origin) {
    this.ctx = ctx;
    this.from = from;
    this.origin = origin;
    this.queue = [];
    this.next = 0;
    this.noiseBuf = makeNoise(ctx, 2, 12345);

    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -15;
    comp.knee.value = 10;
    comp.ratio.value = 5;
    comp.attack.value = 0.004;
    comp.release.value = 0.16;
    // soft clipper after the compressor: louder, and peaks can never run past full scale
    const shaper = ctx.createWaveShaper();
    const curve = new Float32Array(1025);
    for (let i = 0; i < curve.length; i++) curve[i] = Math.tanh(1.7 * (i / 512 - 1)) / Math.tanh(1.7) * 0.93;
    shaper.curve = curve;
    shaper.oversample = '2x';
    comp.connect(shaper);
    shaper.connect(ctx.destination);
    this.out = shaper;
    this.master = ctx.createGain();
    this.master.gain.value = 0.9;
    this.master.connect(comp);
    this.music = ctx.createGain();
    this.music.gain.value = 0.78;
    // tilt the music towards the mids so the bass does not swamp small speakers
    const low = ctx.createBiquadFilter();
    low.type = 'lowshelf';
    low.frequency.value = 150;
    low.gain.value = -6;
    const high = ctx.createBiquadFilter();
    high.type = 'highshelf';
    high.frequency.value = 1100;
    high.gain.value = 7;
    this.music.connect(low);
    low.connect(high);
    high.connect(this.master);
    this.sfx = ctx.createGain();
    this.sfx.gain.value = 0.9;
    this.sfx.connect(this.master);
    this.verb = ctx.createConvolver();
    this.verb.buffer = makeImpulse(ctx, 2.1, 2.8);
    const wet = ctx.createGain();
    wet.gain.value = 0.45;
    this.verb.connect(wet);
    wet.connect(this.master);

    // closing fade
    const end = this.when(DURATION);
    if (end > origin) {
      this.master.gain.setValueAtTime(0.9, Math.max(origin, this.when(DURATION - 0.3)));
      this.master.gain.linearRampToValueAtTime(0.0001, end);
    }
  }

  when(t) {
    return this.origin + (t - this.from);
  }

  /** A music sub-mix at its own level. */
  bus(level) {
    const b = this.ctx.createGain();
    b.gain.value = level;
    b.connect(this.music);
    return b;
  }

  /** Voices are queued and created shortly before they sound. */
  add(t, run) {
    this.queue.push({ t, run });
  }

  sort() {
    this.queue.sort((a, b) => a.t - b.t);
  }

  flush(until) {
    while (this.next < this.queue.length && this.queue[this.next].t < until) this.queue[this.next++].run();
  }

  dispose() {
    this.queue.length = 0;
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setTargetAtTime(0.0001, now, 0.015);
    const out = this.out;
    setTimeout(() => out.disconnect(), 250);
  }

  /** Drop voices that are already over; long ones that straddle the start are shortened. */
  clip(t, dur) {
    if (t >= this.from) return [t, dur];
    if (dur < 0.8 || t + dur <= this.from + 0.1) return null;
    return [this.from, t + dur - this.from];
  }

  env(param, w, dur, o) {
    const a = Math.min(o.a ?? 0.004, dur * 0.5);
    const peak = Math.max(0.0002, o.gain ?? 0.2);
    param.setValueAtTime(0.0001, w);
    param.linearRampToValueAtTime(peak, w + a);
    if (o.env === 'hold') {
      const r = Math.min(o.r ?? 0.06, dur - a);
      param.setValueAtTime(peak, w + dur - r);
      param.linearRampToValueAtTime(0.0001, w + dur);
    } else param.exponentialRampToValueAtTime(0.0001, w + dur);
  }

  route(node, o) {
    const ctx = this.ctx;
    let tail = node;
    if (o.pan && ctx.createStereoPanner) {
      const p = ctx.createStereoPanner();
      p.pan.value = Math.max(-1, Math.min(1, o.pan));
      tail.connect(p);
      tail = p;
    }
    tail.connect(o.bus || this.sfx);
    if (o.send) {
      const s = ctx.createGain();
      s.gain.value = o.send;
      tail.connect(s);
      s.connect(this.verb);
    }
  }

  filter(node, w, dur, o, type) {
    const flt = this.ctx.createBiquadFilter();
    flt.type = type;
    flt.frequency.setValueAtTime(o.lp ?? o.f, w);
    const to = o.lp != null ? o.lp1 : o.f1;
    if (to) flt.frequency.exponentialRampToValueAtTime(to, w + dur);
    flt.Q.value = o.q ?? 0.7;
    if (o.lfo) this.lfo(flt.frequency, w, dur, o.lfo[0], o.lfo[1]);
    node.connect(flt);
    return flt;
  }

  lfo(param, w, dur, rate, depth) {
    const l = this.ctx.createOscillator();
    l.frequency.value = rate;
    const g = this.ctx.createGain();
    g.gain.value = depth;
    l.connect(g);
    g.connect(param);
    l.start(w);
    l.stop(w + dur + 0.05);
  }

  /**
   * Oscillator voice. o: type, f, f1 (glide target), glide (s), dur, gain, a, env ('hold'), r, detune,
   * lp/lp1/q (low-pass sweep), vib [rate, depth Hz], am [rate, depth 0..1], bus, send, pan.
   */
  tone(t, o) {
    this.add(t, () => {
      const c = this.clip(t, o.dur);
      if (!c) return;
      const ctx = this.ctx;
      const w = this.when(c[0]);
      const dur = c[1];
      const osc = ctx.createOscillator();
      osc.type = o.type || 'sine';
      osc.frequency.setValueAtTime(o.f, w);
      if (o.f1) osc.frequency.exponentialRampToValueAtTime(o.f1, w + Math.min(o.glide || dur, dur));
      if (o.detune) osc.detune.value = o.detune;
      if (o.vib) this.lfo(osc.frequency, w, dur, o.vib[0], o.vib[1]);
      let node = osc;
      if (o.lp) node = this.filter(node, w, dur, o, 'lowpass');
      const g = ctx.createGain();
      this.env(g.gain, w, dur, o);
      node.connect(g);
      node = g;
      if (o.am) {
        const trem = ctx.createGain();
        trem.gain.value = 1 - o.am[1] / 2;
        this.lfo(trem.gain, w, dur, o.am[0], o.am[1] / 2);
        node.connect(trem);
        node = trem;
      }
      this.route(node, o);
      osc.start(w);
      osc.stop(w + dur + 0.05);
    });
  }

  /** Filtered-noise voice. o: ft (filter type), f, f1, q, lfo [rate, depth Hz], dur, gain, a, env, r, bus, send, pan. */
  noise(t, o) {
    this.add(t, () => {
      const c = this.clip(t, o.dur);
      if (!c) return;
      const ctx = this.ctx;
      const w = this.when(c[0]);
      const dur = c[1];
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      src.loop = true;
      const flt = this.filter(src, w, dur, o, o.ft || 'bandpass');
      const g = ctx.createGain();
      this.env(g.gain, w, dur, o);
      flt.connect(g);
      this.route(g, o);
      src.start(w, (t * 0.37) % 1.7);
      src.stop(w + dur + 0.05);
    });
  }

  /** Vowel-like voice: a sawtooth through gliding formant band-passes. o: f, f1, dur, gain, F [[from, to], ...], vib. */
  vox(t, o) {
    this.add(t, () => {
      const c = this.clip(t, o.dur);
      if (!c) return;
      const ctx = this.ctx;
      const w = this.when(c[0]);
      const dur = c[1];
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(o.f, w);
      if (o.f1) osc.frequency.exponentialRampToValueAtTime(o.f1, w + dur);
      if (o.vib) this.lfo(osc.frequency, w, dur, o.vib[0], o.vib[1]);
      const g = ctx.createGain();
      this.env(g.gain, w, dur, { gain: o.gain, a: 0.02, env: 'hold', r: Math.min(0.06, dur * 0.4) });
      for (const [a, b] of o.F) {
        const flt = ctx.createBiquadFilter();
        flt.type = 'bandpass';
        flt.Q.value = 7;
        flt.frequency.setValueAtTime(a, w);
        flt.frequency.exponentialRampToValueAtTime(b, w + dur);
        osc.connect(flt);
        flt.connect(g);
      }
      this.route(g, { send: 0.18, pan: o.pan });
      osc.start(w);
      osc.stop(w + dur + 0.05);
    });
  }
}

// ---------------------------------------------------------------- score

/** Timeline time of an event written in shot-local time (shots after the first frame run 0.22 s late). */
const real = (local, shotStart) => {
  const d = local - shotStart;
  return d <= 0 ? local : d < 0.58 ? shotStart + d / 0.725 : local + LAG;
};

function buildScore(k) {
  const rnd = lcg(2024);
  let M = k.music;
  const bar = (j) => B0 + j * BAR;

  // ---- instruments
  const kick = (t, g = 1) => {
    k.tone(t, { f: 150, f1: 42, glide: 0.11, dur: 0.3, gain: 0.75 * g, bus: M });
    k.noise(t, { ft: 'lowpass', f: 1800, dur: 0.02, gain: 0.25 * g, bus: M });
  };
  const clap = (t, g = 1) => {
    k.noise(t, { f: 1500, q: 1.1, dur: 0.03, gain: 0.42 * g, bus: M });
    k.noise(t + 0.012, { f: 1500, q: 1.1, dur: 0.03, gain: 0.42 * g, bus: M });
    k.noise(t + 0.024, { f: 1500, q: 1.1, dur: 0.18, gain: 0.5 * g, bus: M, send: 0.25 });
    k.tone(t, { type: 'triangle', f: 210, f1: 150, dur: 0.09, gain: 0.25 * g, bus: M });
  };
  const hat = (t, g = 1, open = false) => k.noise(t, { ft: 'highpass', f: 7500, dur: open ? 0.22 : 0.045, gain: 0.2 * g, bus: M });
  const crash = (t, g = 1, dur = 1.9) => k.noise(t, { ft: 'highpass', f: 3200, dur, gain: 0.4 * g, bus: M, send: 0.4 });
  const bass = (t, f, dur, g = 1) => {
    k.tone(t, { type: 'sawtooth', f, dur, gain: 0.17 * g, lp: 900, lp1: 260, q: 3, env: 'hold', r: 0.04, bus: M });
    k.tone(t, { f, dur, gain: 0.26 * g, env: 'hold', r: 0.04, bus: M });
  };
  const stab = (t, fs, g = 1, dur = 0.16) =>
    fs.forEach((f, i) => k.tone(t, { type: 'sawtooth', f, detune: i % 2 ? 7 : -7, dur, gain: 0.22 * g, lp: 4200, lp1: 1100, a: 0.008, env: 'hold', r: 0.05, bus: M, send: 0.3, pan: (i - 1.5) * 0.25 }));
  const pluck = (t, f, g = 1, dur = 0.5, send = 0.45) => k.tone(t, { type: 'triangle', f, dur, gain: 0.3 * g, bus: M, send });
  const lead = (t, f, dur, g = 1) => {
    for (const d of [-8, 8]) k.tone(t, { type: 'sawtooth', f, detune: d, dur, gain: 0.2 * g, lp: 3000, q: 1, a: 0.02, env: 'hold', r: 0.09, vib: [5.5, f * 0.006], bus: M, send: 0.35 });
    k.tone(t, { type: 'square', f: f / 2, dur, gain: 0.05 * g, lp: 1200, a: 0.02, env: 'hold', r: 0.09, bus: M });
  };
  const pad = (t, fs, dur, g = 1, bright = 900) =>
    fs.forEach((f, i) => {
      for (const d of [-9, 9]) k.tone(t, { type: 'sawtooth', f, detune: d, dur, gain: 0.055 * g, lp: bright, a: Math.min(0.6, dur * 0.3), env: 'hold', r: Math.min(0.8, dur * 0.4), bus: M, send: 0.5, pan: i % 2 ? 0.4 : -0.4 });
    });
  const timp = (t, f, g = 1) => k.tone(t, { f: f * 1.5, f1: f, glide: 0.05, dur: 0.55, gain: 0.5 * g, bus: M, send: 0.4 });
  const riser = (t, dur, g = 1) => {
    k.noise(t, { f: 400, f1: 5200, q: 1.2, dur, gain: 0.3 * g, a: dur * 0.95, env: 'hold', r: dur * 0.05, bus: M, send: 0.3 });
    k.tone(t, { type: 'sawtooth', f: 110, f1: 440, dur, gain: 0.07 * g, lp: 1800, a: dur * 0.9, env: 'hold', r: dur * 0.08, bus: M });
  };

  const whoosh = (t, dur, g = 1, f0 = 400, f1 = 2400, pan = 0) => k.noise(t, { f: f0, f1, q: 0.9, dur, gain: 0.3 * g, a: dur * 0.45, env: 'hold', r: dur * 0.5, send: 0.2, pan });
  const thud = (t, g = 1) => {
    k.tone(t, { f: 120, f1: 40, glide: 0.12, dur: 0.32, gain: 0.7 * g });
    k.noise(t, { ft: 'lowpass', f: 500, dur: 0.12, gain: 0.3 * g });
  };
  const boom = (t, g = 1) => {
    k.tone(t, { f: 85, f1: 28, glide: 0.5, dur: 1.5, gain: 0.95 * g, send: 0.3 });
    k.noise(t, { ft: 'lowpass', f: 900, f1: 90, dur: 1.1, gain: 0.5 * g, send: 0.4 });
  };
  const fireUp = (t, g = 1) => k.noise(t, { f: 250, f1: 2200, q: 0.6, dur: 0.7, gain: 0.4 * g, a: 0.25, env: 'hold', r: 0.4, send: 0.3 });
  const shimmer = (t, dur, g = 1, count = 10) => {
    for (let i = 0; i < count; i++) k.tone(t + rnd() * dur, { f: 2200 + rnd() * 4200, dur: 0.25 + rnd() * 0.3, gain: 0.05 * g, send: 0.6, pan: rnd() * 1.6 - 0.8 });
  };
  const freeze = (t, g = 1) => {
    k.noise(t, { ft: 'highpass', f: 5200, dur: 0.55, gain: 0.16 * g, a: 0.03, send: 0.5 });
    k.noise(t, { f: 2600, q: 6, dur: 0.07, gain: 0.25 * g });
    for (let i = 0; i < 5; i++) k.tone(t + i * 0.05, { f: 3800 - i * 350 + rnd() * 200, dur: 0.18, gain: 0.05 * g, send: 0.6, pan: rnd() - 0.5 });
  };
  /** A furnace lights: boom, rush of flame, sparkle. */
  const ignite = (t, g = 1) => {
    boom(t, 0.8 * g);
    fireUp(t, g);
    shimmer(t + 0.05, 0.6, g, 8);
    crash(t, 0.7 * g, 1.4);
  };
  const pop = (t, g = 1, f = 380) => k.tone(t, { f, f1: f * 2.1, glide: 0.07, dur: 0.11, gain: 0.3 * g });
  const tap = (t, g = 1) => k.tone(t, { type: 'triangle', f: 1250, f1: 900, dur: 0.05, gain: 0.2 * g });
  const coin = (t, g = 1) => {
    k.tone(t, { type: 'square', f: 988, dur: 0.06, gain: 0.045 * g, lp: 5000 });
    k.tone(t + 0.055, { type: 'square', f: 1319, dur: 0.12, gain: 0.045 * g, lp: 5000, send: 0.2 });
  };
  const coins = (t0, t1, count, g = 1) => {
    for (let i = 0; i < count; i++) coin(t0 + ((t1 - t0) * i) / count, g);
  };
  /** Logs or meat streaming into a furnace: a run of rising ticks. */
  const stream = (t0, t1, count, g = 1) => {
    const m = Math.min(count, Math.round((t1 - t0) / 0.045));
    for (let i = 0; i < m; i++) k.tone(t0 + ((t1 - t0) * i) / m, { type: 'triangle', f: 520 * 2 ** ((i / m) * 1.2), dur: 0.05, gain: 0.11 * g, pan: 0.2 });
  };
  const chop = (t, g = 1) => {
    k.noise(t, { f: 1100, q: 1.2, dur: 0.05, gain: 0.4 * g });
    k.tone(t, { type: 'triangle', f: 330, f1: 150, dur: 0.07, gain: 0.35 * g });
  };
  const chops = (t0, t1, every, g = 1) => {
    for (let t = t0; t < t1; t += every * (0.9 + rnd() * 0.2)) chop(t, g * (0.8 + rnd() * 0.4));
  };
  const gun = (t, g = 1, heavy = false) => {
    k.noise(t, { ft: 'highpass', f: heavy ? 500 : 1100, dur: heavy ? 0.13 : 0.08, gain: 0.28 * g, send: 0.15 });
    k.tone(t, { type: 'triangle', f: heavy ? 150 : 210, f1: 50, dur: 0.07, gain: 0.3 * g });
  };
  const gunfire = (t0, t1, every, g = 1, heavy = false) => {
    for (let t = t0; t < t1; t += every * (0.75 + rnd() * 0.5)) gun(t, g * (0.75 + rnd() * 0.5), heavy);
  };
  const growl = (t, dur, g = 1, pitch = 85) => {
    k.tone(t, { type: 'sawtooth', f: pitch * 1.25, f1: pitch * 0.8, dur, gain: 0.34 * g, lp: 520, q: 2, a: 0.06, env: 'hold', r: dur * 0.4, am: [27, 0.55], send: 0.2 });
    k.noise(t, { ft: 'lowpass', f: 700, dur, gain: 0.14 * g, a: 0.08, env: 'hold', r: dur * 0.4 });
  };
  const steps = (t0, t1, every, g = 1) => {
    for (let t = t0; t < t1; t += every) k.noise(t, { f: 1500, q: 1.5, dur: 0.035, gain: 0.07 * g });
  };
  const crumble = (t, g = 1) => {
    k.noise(t, { ft: 'lowpass', f: 1400, f1: 200, dur: 0.7, gain: 0.45 * g, send: 0.2 });
    for (let i = 0; i < 6; i++) chop(t + i * 0.07 + rnd() * 0.03, 0.6 * g);
    thud(t, g);
  };
  const wind = (t0, t1, g = 1) => {
    const dur = t1 - t0;
    k.noise(t0, { f: 520, q: 0.5, lfo: [0.17, 220], dur, gain: 0.2 * g, a: Math.min(1.2, dur * 0.3), env: 'hold', r: Math.min(1.2, dur * 0.3) });
    k.noise(t0, { f: 1700, q: 9, lfo: [0.23, 520], dur, gain: 0.035 * g, a: Math.min(1.5, dur * 0.3), env: 'hold', r: Math.min(1.2, dur * 0.3), pan: 0.3 });
  };
  const crackle = (t0, t1, g = 1) => {
    k.noise(t0, { ft: 'lowpass', f: 420, dur: t1 - t0, gain: 0.1 * g, a: 0.3, env: 'hold', r: 0.3 });
    for (let t = t0; t < t1; t += 0.03 + rnd() * 0.09) k.noise(t, { f: 1800 + rnd() * 2500, q: 2, dur: 0.012 + rnd() * 0.02, gain: (0.05 + rnd() * 0.08) * g, pan: rnd() - 0.5 });
  };

  // ---- music
  const CH = {
    Em: { root: n('E2'), tones: [n('E3'), n('G3'), n('B3'), n('E4')] },
    C: { root: n('C2'), tones: [n('E3'), n('G3'), n('C4'), n('E4')] },
    G: { root: n('G2'), tones: [n('D3'), n('G3'), n('B3'), n('D4')] },
    D: { root: n('D2'), tones: [n('D3'), n('F#3'), n('A3'), n('D4')] },
    Am: { root: n('A1'), tones: [n('E3'), n('A3'), n('C4'), n('E4')] },
    B: { root: n('B1'), tones: [n('D#3'), n('F#3'), n('B3'), n('D#4')] },
  };
  /** Clamp a note so it is silent by `end`. */
  const fit = (t, dur, end) => Math.min(dur, end - t);
  const melody = (t0, notes, end, g = 1) => {
    for (const [beat, name, len] of notes) {
      const t = t0 + beat * BEAT;
      const dur = fit(t, len * BEAT * 0.96, end);
      if (dur > 0.05) lead(t, n(name), dur, g);
    }
  };
  /** One bar of the full groove. */
  const groove = (t0, chord, end, o = {}) => {
    const { drums = 1, level = 1, fill = false, sparse = false } = o;
    const c = CH[chord];
    for (let e = 0; e < 8; e++) {
      const t = t0 + e * BEAT * 0.5;
      if (t >= end - 0.03) break;
      if (drums) {
        if (sparse ? e === 0 || e === 4 : e === 0 || e === 3 || e === 4 || (fill && e === 7)) kick(t, drums * (e === 0 ? 1 : 0.85));
        if (!sparse && (e === 2 || e === 6)) clap(t, drums * 0.9);
        hat(t, drums * (e % 2 ? 1 : 0.6), !sparse && fill && e === 7);
      }
      if (sparse) {
        if (e % 2 === 0) bass(t, c.root * 2, fit(t, BEAT * 0.8, end), 0.75 * level);
        pluck(t, c.tones[[0, 1, 2, 3, 2, 1, 2, 3][e]] * 2, 0.55 * level, 0.4);
      } else {
        bass(t, c.root * (e === 2 || e === 6 ? 2 : 1), fit(t, BEAT * 0.42, end), level);
        if (e !== 2 && e !== 5) stab(t, c.tones, 0.8 * level);
      }
    }
    pad(t0, c.tones.slice(0, 3), fit(t0, BAR, end), (sparse ? 0.7 : 0.5) * level, sparse ? 800 : 1300);
  };
  const roll = (t0, t1, g = 1) => {
    const count = Math.round((t1 - t0) / (BEAT / 4));
    for (let i = 0; i < count; i++) clap(t0 + (i * (t1 - t0)) / count, g * (0.25 + (0.6 * i) / count));
  };

  // intro: a bouncy pizzicato riff under the squabble
  ['E3', 'B2', 'E3', 'G3', 'E3', 'B2', 'D3', 'F#3'].forEach((name, b) => {
    const t = bar(0) + b * BEAT;
    pluck(t, n(name) * 2, 1.9, 0.24, 0.25);
    pluck(t + BEAT / 2, n(name) * 4, 0.9, 0.18, 0.25);
    bass(t, n(name) / 2, BEAT * 0.45, 1.0);
    bass(t + BEAT / 2, n(name), BEAT * 0.3, 0.7);
    kick(t, 0.6);
    hat(t, 0.6);
    hat(t + BEAT / 2, 1.0);
    if (b % 2) clap(t, 0.7);
  });
  stab(bar(0), CH.Em.tones, 1.2, 0.3);
  stab(bar(1), CH.Em.tones, 1.0, 0.3);
  // the chase and the blizzard: pulsing bass and a long build
  pad(bar(2), [n('E2'), n('B2'), n('E3'), n('G3')], bar(5) - bar(2), 1.0, 700);
  for (let j = 2; j < 5; j++) {
    for (let e = 0; e < 8; e++) {
      const t = bar(j) + e * BEAT * 0.5;
      const f = j < 4 ? n('E2') : [n('E2'), n('E2'), n('E2'), n('E2'), n('F#2'), n('F#2'), n('G2'), n('A2')][e];
      bass(t, f, BEAT * 0.4, 0.85);
      hat(t, e % 2 ? 0.9 : 0.5);
      if (j >= 3 && e % 2 === 0) kick(t, j === 3 ? 0.7 : 0.9);
      if (j === 4) stab(t, CH.Em.tones, 0.35 + e * 0.07);
    }
  }
  riser(bar(4), BAR - 0.03, 0.9);
  roll(bar(4) + 2 * BEAT, bar(5), 0.9);

  // the camp grows: full groove, bars 5..15
  const PH = {
    a: [[0, 'E4', 1.5], [1.5, 'G4', 0.5], [2, 'B4', 2]],
    b: [[0, 'C5', 1], [1, 'B4', 1], [2, 'G4', 2]],
    c: [[0, 'B4', 1.5], [1.5, 'A4', 0.5], [2, 'G4', 1], [3, 'D4', 1]],
    d: [[0, 'F#4', 1], [1, 'A4', 1], [2, 'D5', 1.5], [3.5, 'B4', 0.5]],
    a2: [[0, 'E5', 1.5], [1.5, 'G5', 0.5], [2, 'B5', 2]],
    b2: [[0, 'C6', 1], [1, 'B5', 1], [2, 'G5', 2]],
    c2: [[0, 'B5', 1.5], [1.5, 'A5', 0.5], [2, 'G5', 1], [3, 'D5', 1]],
    d2: [[0, 'F#5', 1], [1, 'A5', 1], [2, 'D6', 1.5], [3.5, 'B5', 0.5]],
    e: [[0, 'E5', 1], [1, 'G5', 1], [2, 'B5', 2]],
    f: [[0, 'C6', 1.5], [1.5, 'B5', 0.5], [2, 'G5', 1], [3, 'E5', 1]],
    g: [[0, 'D5', 1], [1, 'F#5', 1], [2, 'A5', 1], [3, 'B5', 1]],
  };
  const A = [
    ['Em', 'a'], ['C', 'b'], ['G', 'c'], ['D', 'd'],
    ['Em', 'a2'], ['C', 'b2'], ['G', 'c2'], ['D', 'd2'],
    ['Em', 'e'], ['C', 'f'], ['B', 'g'],
  ];
  A.forEach(([chord, phrase], i) => {
    const t0 = bar(5 + i);
    groove(t0, chord, bar(6 + i), { fill: i % 4 === 3 || i === 10 });
    melody(t0, PH[phrase], bar(6 + i), i >= 4 ? 0.8 : 1);
    if (i % 4 === 0) crash(t0, 0.8);
  });
  roll(bar(15) + 2 * BEAT, bar(16), 1);
  riser(bar(15), BAR - 0.03, 0.8);
  // the big furnace: one held chord, then the cut
  crash(bar(16), 1, CUT - bar(16));
  kick(bar(16));
  timp(bar(16), n('E2'), 1.1);
  pad(bar(16), [n('E2'), n('E3'), n('B3'), n('E4'), n('G4'), n('B4')], CUT - bar(16) - 0.02, 1.5, 2000);
  lead(bar(16), n('E5'), CUT - bar(16) - 0.05, 0.9);
  k.tone(CUT - 0.42, { type: 'sawtooth', f: 330, f1: 45, dur: 0.4, gain: 0.12, lp: 1500, bus: M });

  // a lone freezing camp: drone, slow pads, heartbeat and a small bell motif
  M = k.bus(0.7);
  k.tone(CUT + 0.05, { type: 'sawtooth', f: n('E2'), dur: 15.6, gain: 0.075, lp: 230, a: 1.5, env: 'hold', r: 1.5, bus: M });
  const D = ['Em', 'Em', 'C', 'C', 'Em', 'Em', 'Am', 'Am', 'B'];
  D.forEach((chord, i) => {
    const t0 = bar(17 + i);
    const c = CH[chord];
    if (i % 2 === 0 || i === 8) pad(t0, c.tones.slice(0, 3), (i === 8 ? 1 : 2) * BAR, 0.85, 620);
    kick(t0, 0.32);
    kick(t0 + BEAT * 0.75, 0.22);
    if (i === 5) return; // the lumberjack falls: leave room for it
    const bell = i % 2 ? [c.tones[1] * 2, c.tones[2] * 2, c.tones[3] * 2] : [c.tones[2] * 2, c.tones[3] * 2, c.tones[1] * 4];
    bell.forEach((f, b) => pluck(t0 + (1 + b * 0.5) * BEAT, f, 0.42, 0.9, 0.7));
  });

  // warmth returns: a lighter groove that builds to the upgrade (kept under the effects, like the second half of the reference)
  M = k.bus(0.4);
  const E = ['Em', 'C', 'G', 'D', 'Em', 'C', 'D', 'B'];
  const EP = [null, null, null, null, [[0, 'E4', 2], [2, 'G4', 2]], [[0, 'G4', 1], [1, 'E4', 1], [2, 'C5', 2]], [[0, 'A4', 2], [2, 'F#4', 1], [3, 'A4', 1]], [[0, 'B4', 1], [1, 'D#5', 1], [2, 'F#5', 1.2]]];
  E.forEach((chord, i) => {
    const t0 = bar(26 + i);
    const end = i === 7 ? VALLEY : bar(27 + i);
    groove(t0, chord, end, i < 4 ? { sparse: true, drums: 0.7, level: 0.9 } : { drums: 0.85, level: 0.85, fill: i === 6 });
    if (EP[i]) melody(t0, EP[i], end, 0.8);
  });
  riser(57.0, 0.97, 1);
  roll(57.0, 57.97, 1);

  // the valley town: heroic, full band, on its own grid from the cut
  M = k.bus(0.38);
  const F = [
    ['C', [[0, 'E5', 1.5], [1.5, 'G5', 0.5], [2, 'C6', 2]]],
    ['D', [[0, 'D5', 1], [1, 'F#5', 1], [2, 'A5', 2]]],
    ['Em', [[0, 'B5', 1.5], [1.5, 'A5', 0.5], [2, 'G5', 1], [3, 'E5', 1]]],
    ['B', [[0, 'F#5', 1], [1, 'A5', 1], [2, 'B5', 1.1]]],
  ];
  F.forEach(([chord, notes], i) => {
    const t0 = VALLEY + i * BAR;
    const end = Math.min(END, t0 + BAR);
    groove(t0, chord, end, { level: 1.05, fill: i === 1 });
    melody(t0, notes, end, 1);
    if (i % 2 === 0) crash(t0, 0.9, Math.min(1.9, END - t0));
    timp(t0, CH[chord].root * 2, 0.8);
  });
  roll(END - 3 * (BEAT / 2), END, 1);

  // end card: drum roll under the shot, then one final chord when the tower lights
  M = k.bus(1.0);
  const LIT = END + 1.36;
  for (let i = 0, t = END + 0.1; t < LIT - 0.05; t += BEAT / 4, i++) timp(t, n('E2'), 0.2 + 0.5 * ((t - END) / 1.36));
  pad(END + 0.05, [n('E2'), n('B2'), n('E3')], LIT - END, 1.0, 600);
  riser(END + 0.75, LIT - END - 0.78, 0.7);
  kick(LIT, 1.1);
  timp(LIT, n('E2'), 1.3);
  crash(LIT, 1.1, 1.8);
  pad(LIT, [n('E2'), n('E3'), n('B3'), n('E4'), n('G4'), n('B4'), n('E5')], DURATION - LIT, 1.5, 2200);
  lead(LIT, n('E5'), DURATION - LIT - 0.1, 0.8);
  lead(LIT, n('B5'), DURATION - LIT - 0.1, 0.45);

  // ---- sound effects, shot by shot
  // 1. "Wait!" - thrown out - the rival laughs
  k.vox(0.08, { f: 300, f1: 345, dur: 0.24, gain: 0.85, F: [[350, 600], [800, 2100]], pan: 0.1 });
  k.noise(0.31, { ft: 'highpass', f: 4000, dur: 0.03, gain: 0.08 });
  k.vox(0.6, { f: 335, f1: 390, dur: 0.26, gain: 0.85, F: [[350, 600], [800, 2100]], pan: 0.1 });
  k.noise(0.85, { ft: 'highpass', f: 4000, dur: 0.03, gain: 0.08 });
  steps(1.0, 1.6, 0.14, 1.2);
  whoosh(real(1.5, 0), 0.5, 1.1, 500, 2600);
  k.tone(real(1.5, 0), { f: 320, f1: 880, dur: 0.35, gain: 0.14 });
  growl(real(1.85, 0), 0.7, 0.8);
  for (let i = 0; i < 5; i++) k.vox(real(1.95, 0) + i * 0.115, { f: 420 - i * 28, f1: (420 - i * 28) * 0.85, dur: 0.075, gain: 0.3, F: [[800, 750], [1300, 1200]], pan: 0.15 });
  thud(real(2.02, 0), 0.5);
  // 2. he runs for it
  k.vox(3.0, { f: 620, f1: 360, dur: 0.72, gain: 0.3, F: [[900, 800], [1500, 1300]], vib: [11, 14] });
  steps(2.7, 4.3, 0.11, 1.3);
  growl(3.35, 0.5, 0.6);
  // 3. blizzard, first tree, first fuel
  const s3 = 4.0;
  wind(real(4.3, s3) - 0.1, 8.75, 1.0);
  whoosh(real(4.3, s3), 1.3, 1.0, 300, 1500);
  freeze(real(4.6, s3), 1.0);
  shimmer(real(4.7, s3), 0.9, 0.8, 8);
  growl(real(4.95, s3), 0.75, 0.9);
  pop(real(5.45, s3));
  chops(real(6.0, s3), real(7.02, s3), 0.175);
  coins(real(6.05, s3), real(7.05, s3), 6);
  thud(real(7.0, s3), 0.8);
  k.noise(real(7.0, s3), { f: 900, f1: 300, q: 1, dur: 0.3, gain: 0.3 });
  stream(real(7.25, s3), 8.0, 12);
  growl(real(7.45, s3), 0.6, 0.9);
  // 4. the first furnace (this shot is not delayed)
  pop(8.3, 1.1, 220);
  thud(8.3, 0.6);
  ignite(8.62, 1.1);
  freeze(8.72, 1.1);
  whoosh(8.7, 0.6, 0.8, 800, 3000);
  pop(9.2, 0.8, 500);
  pop(9.29, 0.8, 560);
  pop(9.37, 0.9);
  // 5. bear at the fence, the haul goes into the furnace
  const s5 = 9.5;
  growl(real(9.62, s5), 0.6, 1.0);
  gunfire(real(9.9, s5), real(10.9, s5), 0.1, 1.0);
  growl(real(10.35, s5), 0.5, 0.8, 95);
  thud(real(10.9, s5), 1.0);
  whoosh(real(10.9, s5), 0.4, 0.7, 1500, 300);
  coins(real(11.15, s5), real(11.9, s5), 8);
  steps(real(11.0, s5), real(12.4, s5), 0.12);
  stream(real(12.85, s5), real(13.65, s5), 26);
  thud(real(13.45, s5), 0.9);
  // 6. second furnace, the squad heads out
  const s6 = 14.0;
  ignite(14.03, 1.0);
  freeze(real(14.15, s6), 1.0);
  whoosh(real(14.15, s6), 0.6, 0.8, 800, 3000);
  pop(real(14.95, s6));
  steps(real(15.1, s6), 17.2, 0.1, 1.2);
  // 7. the rival's camp falls
  const s7 = 16.0;
  growl(real(17.35, s7), 0.95, 1.2, 68);
  for (let i = 0; i < 9; i++) k.vox(real(17.0, s7) + i * 0.095, { f: 240 + rnd() * 140, dur: 0.06, gain: 0.17, F: [[450 + rnd() * 500, 500 + rnd() * 400], [1400 + rnd() * 600, 1500]], pan: 0.3 });
  k.tone(real(17.95, s7), { type: 'sawtooth', f: 92, dur: 0.38, gain: 0.16, lp: 900, am: [38, 0.95], env: 'hold' });
  for (let t = real(17.9, s7); t < real(19.0, s7); t += 0.36) thud(t, 0.55);
  growl(real(19.3, s7), 0.9, 1.1, 68);
  steps(real(18.95, s7), real(19.45, s7), 0.07, 1.3);
  chops(real(19.45, s7), real(20.4, s7), 0.085, 0.9);
  coins(real(19.5, s7), real(20.4, s7), 12, 0.9);
  crumble(real(20.2, s7), 1.0);
  whoosh(real(21.15, s7), 0.35, 0.7, 600, 2600);
  // 8. the haul fuels the furnace
  stream(real(22.3, 21.5), real(23.25, 21.5), 34);
  // 9. stone walls, turrets, the big expansion
  const s9 = 23.57;
  ignite(real(23.62, s9), 1.0);
  freeze(real(23.9, s9), 1.0);
  growl(real(24.5, s9), 0.7, 0.9);
  gunfire(real(24.45, s9), real(26.0, s9), 0.085, 0.95, true);
  thud(real(26.0, s9), 1.0);
  whoosh(real(26.0, s9), 0.4, 0.7, 1500, 300);
  stream(real(26.35, s9), real(27.3, s9), 36);
  thud(real(27.0, s9), 1.0);
  ignite(real(27.5, s9), 1.4);
  boom(real(27.5, s9), 0.9);
  freeze(real(27.85, s9), 0.9);

  // 10. another camp: a bear looms over the fence
  whoosh(CUT - 0.05, 1.2, 1.2, 250, 900);
  wind(CUT, 44.5, 0.75);
  crackle(CUT + 0.1, 44.2, 0.45);
  for (let t = CUT + 0.25; t < real(29.1, CUT); t += 0.3) thud(t, 0.4);
  growl(real(29.4, CUT), 1.0, 1.3, 72);
  for (let t = real(30.5, CUT); t < 32.4; t += 0.33) thud(t, 0.3);
  // 11. a lone lumberjack is caught by the bear
  const s11 = 32.0;
  pop(real(32.4, s11));
  tap(real(33.85, s11));
  steps(real(34.3, s11), real(34.95, s11), 0.1, 1.2);
  tap(real(35.2, s11), 0.8);
  chops(real(34.95, s11), real(36.0, s11), 0.175);
  coins(real(35.0, s11), real(36.0, s11), 6);
  growl(real(35.95, s11), 0.8, 1.2, 72);
  for (let i = 0; i < 3; i++) {
    const t = real(36.1 + i * 0.6, s11);
    thud(t, 0.8);
    k.tone(t + 0.03, { type: 'square', f: 233, f1: 165, dur: 0.16, gain: 0.07, lp: 1800 });
  }
  growl(real(37.2, s11), 0.6, 1.0, 72);
  const dead = real(37.9, s11);
  thud(dead, 0.9);
  [['G4', 0], ['F#4', 0.24], ['F4', 0.48], ['E4', 0.72]].forEach(([name, d], i) => k.tone(dead + 0.12 + d, { type: 'sawtooth', f: n(name), f1: n(name) * 0.97, dur: i === 3 ? 0.6 : 0.22, gain: 0.11, lp: 700, lp1: 1500, q: 4, env: 'hold', r: i === 3 ? 0.3 : 0.05, vib: i === 3 ? [6, 5] : undefined, send: 0.3 }));
  for (let t = real(38.2, s11); t < 39.9; t += 0.33) thud(t, 0.25);
  // 12. the survivor gathers wood and feeds the fire
  const s12 = 40.0;
  tap(real(40.1, s12));
  steps(real(40.45, s12), real(40.9, s12), 0.1, 1.2);
  chops(real(40.9, s12), real(42.0, s12), 0.175);
  coins(real(40.95, s12), real(42.0, s12), 6);
  tap(real(41.85, s12));
  steps(real(42.0, s12), real(42.8, s12), 0.1, 1.2);
  stream(real(42.9, s12), 44.0, 14);
  for (let t = real(41.5, s12); t < 43.6; t += 0.33) thud(t, 0.22);
  // 13. furnace and new settlers
  const s13 = 44.0;
  pop(44.08, 1.0, 220);
  ignite(real(44.22, s13), 1.1);
  wind(44.3, VALLEY, 0.35);
  freeze(real(44.72, s13), 1.0);
  whoosh(real(44.72, s13), 0.6, 0.8, 800, 3000);
  pop(real(45.3, s13), 0.8, 500);
  pop(real(45.38, s13), 0.8, 560);
  pop(real(45.8, s13), 0.8, 620);
  // 14. logging party, then the hunt
  const s14 = 46.5;
  for (const t of [46.72, 47.9, 48.8, 49.4, 50.0, 50.55]) tap(real(t, s14), 0.8);
  steps(real(46.9, s14), real(47.45, s14), 0.06, 1.2);
  chops(real(47.45, s14), real(49.4, s14), 0.13, 0.9);
  coins(real(47.5, s14), real(49.4, s14), 12, 0.9);
  growl(real(49.6, s14), 0.8, 1.1, 72);
  // the bear goes down at 52.25; the loop still runs its old length so every later random draw keeps its value
  const down = real(52.25, s14);
  for (let t = real(49.9, s14); t < real(52.35, s14); t += 0.2) {
    const heavy = rnd() < 0.5;
    if (t > down - 0.05) continue;
    chop(t, 0.9);
    if (heavy) thud(t + 0.02, 0.5);
  }
  growl(real(51.0, s14), 0.6, 0.9, 72);
  growl(real(51.85, s14), 0.5, 0.8, 80);
  thud(down, 1.0);
  whoosh(down, 0.4, 0.7, 1500, 300);
  coins(real(52.6, s14), real(53.45, s14), 9);
  whoosh(real(53.4, s14), 0.35, 0.6, 600, 2600);
  // 15. everything goes into the furnace; upgrade
  const s15 = 54.0;
  tap(real(54.2, s15), 0.8);
  steps(real(54.2, s15), real(55.9, s15), 0.09);
  tap(real(55.5, s15), 0.8);
  stream(real(56.0, s15), real(56.95, s15), 44);
  pop(real(56.3, s15), 0.9, 600);
  pop(real(56.36, s15), 0.9, 700);
  tap(real(56.8, s15), 1.4);
  k.tone(real(56.82, s15), { type: 'triangle', f: 660, f1: 1320, dur: 0.14, gain: 0.14 });
  thud(real(56.95, s15), 1.0);
  pop(real(57.27, s15), 1.2, 180);
  thud(real(57.27, s15), 0.8);
  shimmer(real(57.37, s15), 0.4, 1.0, 8);
  // 16. the valley: a town rises
  boom(VALLEY, 1.2);
  fireUp(VALLEY, 1.0);
  shimmer(VALLEY + 0.05, 0.7, 1.0, 10);
  freeze(real(58.45, VALLEY), 1.1);
  whoosh(real(58.45, VALLEY), 0.7, 0.9, 600, 3000);
  // 17. town close-up
  crackle(59.53, 60.9, 0.9);
  for (let i = 0; i < 12; i++) k.vox(59.6 + i * 0.105 + rnd() * 0.03, { f: 200 + rnd() * 160, dur: 0.07, gain: 0.07, F: [[450 + rnd() * 400, 500], [1300 + rnd() * 700, 1500]], pan: rnd() * 1.4 - 0.7 });
  // 18. gathering parties fan out
  const s18 = 60.9;
  for (const go of [61.6, 62.2, 62.7]) {
    const t = real(go, s18);
    tap(t - 0.05, 0.9);
    whoosh(t, 0.5, 0.6, 700, 2400, go === 61.6 ? -0.4 : go === 62.2 ? -0.2 : 0.4);
    chops(t + 0.8, END - 0.05, 0.19, 0.4);
    coins(t + 0.9, END - 0.1, Math.round((END - t - 1) / 0.28), 0.6);
  }
  tap(real(63.2, s18), 0.8);

  // 19. end card (not delayed): whip-in, logo, the burning arrow, the tower lights
  wind(END, DURATION, 0.5);
  whoosh(END - 0.04, 0.62, 1.4, 300, 3200);
  for (let i = 0; i < 8; i++) k.tone(END + 0.12 + i * 0.03, { type: 'triangle', f: 700 + i * 60, dur: 0.05, gain: 0.07, pan: -0.3 + i * 0.08 });
  thud(END + 0.42, 0.7);
  for (let i = 0; i < 8; i++) k.tone(END + 0.4 + i * 0.03, { type: 'triangle', f: 1300 - i * 50, dur: 0.05, gain: 0.05, pan: 0.3 - i * 0.08 });
  pop(END + 0.68, 1.0, 420);
  pop(END + 0.93, 0.6, 520);
  pop(END + 1.03, 0.6, 580);
  for (let i = 0; i < 9; i++) tap(END + 0.93 + i * 0.05, 0.25);
  // the bow: creak, twang, the arrow's flight and its strike on the brazier
  k.tone(END + 0.3, { type: 'sawtooth', f: 140, f1: 190, dur: 0.24, gain: 0.05, lp: 900, am: [31, 0.8], env: 'hold' });
  k.tone(END + 0.55, { type: 'sawtooth', f: 196, f1: 150, dur: 0.3, gain: 0.2, lp: 2400, lp1: 500, vib: [34, 12] });
  k.noise(END + 0.55, { ft: 'highpass', f: 2500, dur: 0.05, gain: 0.2 });
  k.noise(END + 0.56, { f: 3000, f1: 900, q: 2.5, dur: 0.5, gain: 0.2, a: 0.08, env: 'hold', r: 0.2, pan: 0.2, send: 0.3 });
  crackle(END + 0.58, END + 1.08, 0.5);
  thud(END + 1.08, 0.7);
  k.tone(END + 1.08, { f: 1250, dur: 0.3, gain: 0.07, send: 0.5 });
  k.tone(END + 1.08, { f: 1870, dur: 0.22, gain: 0.05, send: 0.5 });
  boom(LIT, 1.3);
  fireUp(LIT - 0.02, 1.3);
  shimmer(LIT + 0.05, 0.9, 1.2, 16);
  crackle(LIT + 0.1, DURATION - 0.1, 0.6);
  k.vox(END + 1.98, { f: 290, f1: 430, dur: 0.3, gain: 0.26, F: [[600, 500], [1700, 2100]], pan: -0.3 });
}

// ---------------------------------------------------------------- playback

/** Live soundtrack on an AudioContext; the film reads `time()` so picture and sound stay locked. */
export class Soundtrack {
  constructor() {
    this.ctx = null;
    this.kit = null;
    this.timer = 0;
  }

  get supported() {
    return !!(window.AudioContext || window.webkitAudioContext);
  }

  /** Create the context (it may stay suspended until a user gesture). */
  ensure() {
    if (!this.ctx && this.supported) {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC({ latencyHint: 'interactive' });
    }
    return this.ctx;
  }

  get running() {
    return !!this.ctx && this.ctx.state === 'running';
  }

  /** True while a scheduled score is playing against a running context. */
  get active() {
    return this.running && !!this.kit;
  }

  /** (Re)start the score so that film time `from` sounds a moment from now. */
  start(from) {
    this.stop();
    if (!this.running || from >= DURATION) return;
    const kit = new Kit(this.ctx, from, this.ctx.currentTime + 0.08);
    buildScore(kit);
    kit.sort();
    this.kit = kit;
    this.pump();
    this.timer = setInterval(() => this.pump(), 120);
  }

  pump() {
    if (this.kit) this.kit.flush(this.time() + 1.0);
  }

  /** Film time according to the audio clock. */
  time() {
    const k = this.kit;
    return Math.max(k.from, k.from + (this.ctx.currentTime - k.origin));
  }

  stop() {
    clearInterval(this.timer);
    if (this.kit) this.kit.dispose();
    this.kit = null;
  }
}

function encodeWav(buffer) {
  const channels = buffer.numberOfChannels;
  const frames = buffer.length;
  const bytes = new Uint8Array(44 + frames * channels * 2);
  const view = new DataView(bytes.buffer);
  const text = (at, s) => {
    for (let i = 0; i < s.length; i++) view.setUint8(at + i, s.charCodeAt(i));
  };
  text(0, 'RIFF');
  view.setUint32(4, 36 + frames * channels * 2, true);
  text(8, 'WAVEfmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, channels, true);
  view.setUint32(24, buffer.sampleRate, true);
  view.setUint32(28, buffer.sampleRate * channels * 2, true);
  view.setUint16(32, channels * 2, true);
  view.setUint16(34, 16, true);
  text(36, 'data');
  view.setUint32(40, frames * channels * 2, true);
  const data = [];
  for (let c = 0; c < channels; c++) data.push(buffer.getChannelData(c));
  let at = 44;
  for (let i = 0; i < frames; i++) {
    for (let c = 0; c < channels; c++) {
      const v = Math.max(-1, Math.min(1, data[c][i]));
      view.setInt16(at, v < 0 ? v * 32768 : v * 32767, true);
      at += 2;
    }
  }
  return bytes;
}

/** Render the whole soundtrack offline; resolves to the bytes of a 16-bit stereo WAV file. */
export async function renderOffline(sampleRate = 44100) {
  const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  const ctx = new OAC(2, Math.ceil(DURATION * sampleRate), sampleRate);
  const kit = new Kit(ctx, 0, 0);
  buildScore(kit);
  kit.sort();
  kit.flush(Infinity);
  return encodeWav(await ctx.startRendering());
}
