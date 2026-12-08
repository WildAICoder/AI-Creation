// js/musicbox.js
// Pure handcrafted walnut wooden music box synthesizer & composed 40-second 3/4 waltz score.
// Zero external samples, strictly deterministic, zero paper foley.
import { midiToHz } from 'papercraft/lib/paper-music.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Synthesize one authentic wooden music-box tine note (clamped steel comb resonating inside a walnut box).
 * Warm fundamental + gentle wooden 2nd harmonic + brief crystalline comb overtone (~2.76x, decaying fast)
 * + soft mechanical pin-pluck transient + warm wooden soundbox formant tilt. Never shrill or harsh!
 */
export function synthMusicBoxTine(midi, seed = 1, sr = 48000, { duration = null } = {}) {
  const f0 = midiToHz(midi);
  const dur = duration ?? clamp(3.3 - (midi - 60) * 0.048, 1.35, 3.6);
  const n = Math.max(1, Math.ceil(dur * sr));
  const out = new Float32Array(n);
  const r = mulberry32((seed * 7919 + Math.round(midi * 137)) >>> 0);

  // Clamped cantilever beam modes: fundamental (1.0), warm wood-box harmonic (2.0),
  // subtle metallic tine modes (2.756x and 5.40x) that decay quickly for pure wooden charm
  const modes = [
    { mult: 1.0,   amp: 1.00, tau: dur * 0.36, ph: r() * 6.28 },
    { mult: 1.001, amp: 0.22, tau: dur * 0.34, ph: r() * 6.28 }, // subtle warm chorus beating
    { mult: 2.0,   amp: 0.24, tau: dur * 0.16, ph: r() * 6.28 }, // warm octave body resonance
    { mult: 2.756, amp: 0.11, tau: 0.075,      ph: r() * 6.28 }, // authentic comb-tine ping (brief!)
    { mult: 3.0,   amp: 0.055,tau: dur * 0.09, ph: r() * 6.28 },
    { mult: 5.404, amp: 0.03, tau: 0.028,      ph: r() * 6.28 }, // delicate initial sparkle
  ].filter((m) => f0 * m.mult < sr * 0.42).map((m) => ({
    w: (2 * Math.PI * f0 * m.mult) / sr,
    ph: m.ph,
    env: m.amp,
    dec: Math.exp(-1 / (Math.max(0.015, m.tau) * sr)),
  }));

  // Soft wooden pin-pluck transient (~4.5 ms muted walnut tap, low-passed below 1.8 kHz)
  const pluckN = Math.min(n, Math.ceil(0.014 * sr));
  const pluckDec = Math.exp(-1 / (0.0028 * sr));
  const aPluck = 1 - Math.exp((-2 * Math.PI * clamp(f0 * 1.4, 420, 1750)) / sr);
  let pEnv = 0.12, pLp = 0;

  // Warm wooden soundbox body low-pass + gentle walnut body formant resonance around 620 Hz
  const lpHz = clamp(2400 + (midi - 60) * 32, 1650, 3550);
  const aLp = 1 - Math.exp((-2 * Math.PI * lpHz) / sr);
  // Subtle resonant 2-pole wood-cavity bandpass around 560 Hz (Q = 1.6) mixed gently at 14%
  const w0 = (2 * Math.PI * 560) / sr, alpha = Math.sin(w0) / (2 * 1.6);
  const b0 = alpha, b2 = -alpha, a0 = 1 + alpha, a1 = -2 * Math.cos(w0), a2 = 1 - alpha;
  const nb0 = b0 / a0, nb2 = b2 / a0, na1 = a1 / a0, na2 = a2 / a0;
  let bx1 = 0, bx2 = 0, by1 = 0, by2 = 0;

  const attN = Math.max(1, Math.round(0.0028 * sr)); // crisp 2.8 ms pluck onset
  const tail0 = Math.floor(n * 0.84), tailN = Math.max(1, n - tail0);
  let lp = 0, peak = 1e-6;

  for (let i = 0; i < n; i++) {
    let sum = 0;
    for (let j = 0; j < modes.length; j++) {
      const o = modes[j];
      sum += Math.sin(o.ph) * o.env;
      o.ph += o.w;
      o.env *= o.dec;
    }
    if (i < pluckN) {
      pLp += aPluck * ((r() * 2 - 1) - pLp);
      sum += pLp * pEnv;
      pEnv *= pluckDec;
    }
    lp += aLp * (sum - lp);
    // Add warm walnut box resonance
    const wood = nb0 * lp + nb2 * bx2 - na1 * by1 - na2 * by2;
    bx2 = bx1; bx1 = lp; by2 = by1; by1 = wood;
    let y = lp + 0.16 * wood;

    if (i < attN) { const u = i / attN; y *= u * u * (3 - 2 * u); }
    if (i >= tail0) { const u = 1 - (i - tail0) / tailN; y *= u * u * (3 - 2 * u); }
    out[i] = y;
    const a = Math.abs(y);
    if (a > peak) peak = a;
  }

  const norm = 0.88 / peak;
  for (let i = 0; i < n; i++) out[i] *= norm;
  return out;
}

/** Intimate warm walnut music-box & tabletop studio stereo impulse response (unit-energy normalized). */
function makeWalnutBoxIR(ctx, { duration = 1.35, seed = 29, lpHz = 2150 } = {}) {
  const sr = ctx.sampleRate;
  const n = Math.max(1, Math.ceil(duration * sr));
  const ir = ctx.createBuffer(2, n, sr);
  const preN = Math.round(0.008 * sr);
  const aLp = 1 - Math.exp((-2 * Math.PI * lpHz) / sr);
  // Early walnut box & warm craft-table reflections
  const taps = [
    [0.0045, 0.30, -0.35], [0.009, 0.25, 0.42], [0.015, 0.20, -0.52],
    [0.023, 0.16, 0.48],   [0.034, 0.12, -0.40], [0.048, 0.09, 0.36],
  ];
  for (let ch = 0; ch < 2; ch++) {
    const r = mulberry32((seed * 1013 + ch * 5003) >>> 0);
    const d = ir.getChannelData(ch);
    let lp = 0;
    for (let i = preN; i < n; i++) {
      const t = (i - preN) / sr;
      const env = Math.exp(-t / (duration * 0.24)) * Math.min(1, t / 0.025);
      lp += aLp * ((r() * 2 - 1) - lp);
      d[i] += lp * env * 0.22;
    }
    for (const [t, g, pan] of taps) {
      const idx = Math.round(t * sr);
      if (idx > 1 && idx + 1 < n) {
        const gg = g * Math.min(1, ch ? 1 + pan : 1 - pan);
        d[idx - 1] += gg * 0.25; d[idx] += gg * 0.5; d[idx + 1] += gg * 0.25;
      }
    }
    const fade = Math.round(0.06 * sr);
    for (let i = Math.max(0, n - fade); i < n; i++) d[i] *= (n - i) / fade;
    let e = 0;
    for (let i = 0; i < n; i++) e += d[i] * d[i];
    const k = e > 0 ? 1 / Math.sqrt(e) : 1;
    for (let i = 0; i < n; i++) d[i] *= k;
  }
  return ir;
}

// ---- Composed 40-Second 3/4 Storybook Wooden Music Box Waltz in F Major (114 BPM -> 25 bars = 39.47 s) ----
// Every bar: { bass: [beat, midi], chord: [[beat, midi], ...], mel: [[beat, midi, vel?], ...] }
// MIDI reference: F3=53, G3=55, A3=57, Bb3=58, C4=60, D4=62, E4=64, F4=65, G4=67, A4=69, Bb4=70, C5=72, D5=74, E5=76, F5=77, G5=79, A5=81, Bb5=82, C6=84
const WALTZ_BARS = [
  // ---- Bars 0-1 (0.0-3.2s): Compass Opening — tender waking arpeggio as flat paper pops alive! ----
  { bass: [0, 53], chord: [[1, 60], [2, 65]], mel: [[0, 69, 0.22], [1, 72, 0.24], [2, 77, 0.26]] },
  { bass: [0, 53], chord: [[1, 60], [2, 69]], mel: [[0, 76, 0.25], [1.5, 74, 0.22], [2, 72, 0.25]] },

  // ---- Bars 2-5 (3.2-9.5s): Theme A — Joyful Cycling Waltz (Compass -> Sakura -> Firefly Woods) ----
  // Fmaj7
  { bass: [0, 53], chord: [[1, 64], [1, 69], [2, 65], [2, 69]], mel: [[0, 77, 0.30], [1, 76, 0.25], [2, 72, 0.27]] },
  // Dm7
  { bass: [0, 50], chord: [[1, 60], [1, 65], [2, 62], [2, 69]], mel: [[0, 74, 0.29], [1, 72, 0.24], [2, 69, 0.26]] },
  // Bbmaj7
  { bass: [0, 58], chord: [[1, 62], [1, 65], [2, 69], [2, 65]], mel: [[0, 70, 0.28], [1, 74, 0.26], [2, 77, 0.30]] },
  // C7sus4 -> C7
  { bass: [0, 48], chord: [[1, 60], [1, 65], [2, 64], [2, 67]], mel: [[0, 76, 0.30], [1.5, 74, 0.23], [2, 72, 0.26]] },

  // ---- Bars 6-9 (9.5-15.8s): Theme A' — Lilting Firefly & Desert Windmill Lift ----
  // Fmaj7
  { bass: [0, 53], chord: [[1, 64], [1, 69], [2, 65], [2, 72]], mel: [[0, 81, 0.31], [1, 79, 0.26], [2, 77, 0.28]] },
  // Am7
  { bass: [0, 57], chord: [[1, 64], [1, 67], [2, 64], [2, 72]], mel: [[0, 76, 0.29], [1, 72, 0.25], [2, 74, 0.27]] },
  // Gm7
  { bass: [0, 55], chord: [[1, 62], [1, 65], [2, 67], [2, 70]], mel: [[0, 77, 0.29], [1, 74, 0.25], [2, 70, 0.26]] },
  // C9 -> F
  { bass: [0, 48], chord: [[1, 64], [1, 67], [2, 62], [2, 67]], mel: [[0, 72, 0.28], [1, 76, 0.26], [2, 79, 0.28]] },

  // ---- Bars 10-13 (15.8-22.1s): Bridge B — Shimmering Aurora Crystal & Sky Lantern Wonder ----
  // Bbmaj7
  { bass: [0, 58], chord: [[1, 65], [1, 69], [2, 62], [2, 69]], mel: [[0, 81, 0.31], [1, 77, 0.26], [1.5, 79, 0.23], [2, 81, 0.28]] },
  // Am7
  { bass: [0, 57], chord: [[1, 64], [1, 67], [2, 60], [2, 67]], mel: [[0, 84, 0.32], [1, 81, 0.26], [2, 79, 0.27]] },
  // Gm7
  { bass: [0, 55], chord: [[1, 62], [1, 65], [2, 67], [2, 70]], mel: [[0, 77, 0.29], [1, 79, 0.26], [2, 74, 0.27]] },
  // C7 -> C7b9-free warm sus4
  { bass: [0, 48], chord: [[1, 60], [1, 65], [2, 64], [2, 67]], mel: [[0, 76, 0.30], [1, 77, 0.25], [2, 79, 0.29]] },

  // ---- Bars 14-17 (22.1-28.4s): Theme C — Dancing Sky Lanterns & Coral Reef Ripples ----
  // Dm7
  { bass: [0, 50], chord: [[1, 62], [1, 65], [2, 69], [2, 65]], mel: [[0, 81, 0.30], [0.5, 79, 0.21], [1, 77, 0.26], [2, 74, 0.26]] },
  // G7/B (warm luminous secondary dominant!)
  { bass: [0, 55], chord: [[1, 62], [1, 65], [2, 67], [2, 71]], mel: [[0, 79, 0.29], [1, 77, 0.25], [2, 74, 0.26]] },
  // Cmaj7 / C7
  { bass: [0, 48], chord: [[1, 64], [1, 67], [2, 60], [2, 67]], mel: [[0, 76, 0.30], [1, 72, 0.25], [1.5, 74, 0.22], [2, 76, 0.27]] },
  // C7sus4 -> sparkle turnaround
  { bass: [0, 48], chord: [[1, 65], [1, 67], [2, 64], [2, 70]], mel: [[0, 79, 0.29], [1, 76, 0.25], [2, 72, 0.27]] },

  // ---- Bars 18-21 (28.4-34.7s): Grand Reprise — Bamboo Hot-Air Balloons & Starlight Gears Climax ----
  // Fmaj7 (soaring!)
  { bass: [0, 53], chord: [[1, 60], [1, 65], [2, 64], [2, 69]], mel: [[0, 77, 0.32], [0.5, 81, 0.24], [1, 84, 0.32], [2, 81, 0.28]] },
  // Dm9
  { bass: [0, 50], chord: [[1, 60], [1, 64], [2, 65], [2, 69]], mel: [[0, 79, 0.30], [1, 77, 0.26], [2, 74, 0.27]] },
  // Bbmaj7
  { bass: [0, 58], chord: [[1, 62], [1, 65], [2, 69], [2, 74]], mel: [[0, 77, 0.30], [1, 81, 0.28], [2, 82, 0.30]] },
  // C9
  { bass: [0, 48], chord: [[1, 64], [1, 67], [2, 70], [2, 74]], mel: [[0, 81, 0.31], [1, 79, 0.27], [2, 76, 0.28]] },

  // ---- Bars 22-24 (34.7-39.8s): 3x3 Finale Pull-Back & Dreamy Music-Box Cadence ----
  // Bbmaj7 -> Am7
  { bass: [0, 58], chord: [[1, 62], [1, 69], [2, 65], [2, 69]], mel: [[0, 77, 0.29], [1, 74, 0.25], [2, 72, 0.25]] },
  // Gm7 -> C7sus4 (gentle ritardando begins)
  { bass: [0, 55], chord: [[1, 62], [1, 65], [2, 60], [2, 67]], mel: [[0, 74, 0.27], [1, 72, 0.24], [2, 76, 0.26]] },
  // Final luminous Fmaj9 music-box resolution!
  { bass: [0, 53], chord: [[0.3, 60], [0.6, 65], [0.9, 69], [1.2, 72]], mel: [[0, 77, 0.30], [1.2, 81, 0.27], [1.65, 84, 0.24]] },
];

/**
 * Render the 40-second Pure Wooden Music Box score offline to a 48kHz stereo AudioBuffer.
 * Compatible with harness.js H.setMusicRenderer((sec, sr, from) => ...).
 */
export async function renderWoodenMusicBoxOffline(durationSec = 40.0, sampleRate = 48000, from = 0) {
  const start = Math.max(0, Number(from) || 0);
  const totalDur = start + Math.max(0.5, durationSec);
  const ctx = new OfflineAudioContext(2, Math.ceil(totalDur * sampleRate), sampleRate);

  // Warm walnut box bus -> dry + walnut box IR -> soft knee limiter -> master
  const bus = ctx.createGain();
  const dryG = ctx.createGain(); dryG.gain.value = 0.84;
  const wetG = ctx.createGain(); wetG.gain.value = 0.36;
  const conv = ctx.createConvolver();
  conv.normalize = false;
  conv.buffer = makeWalnutBoxIR(ctx, { duration: 1.35, seed: 29, lpHz: 2150 });

  const pre = ctx.createGain(); pre.gain.value = 0.62;
  const shaper = ctx.createWaveShaper();
  const curve = new Float32Array(4097), k = 0.74;
  for (let i = 0; i < curve.length; i++) {
    const x = (i / 2048 - 1) * 2, a = Math.abs(x);
    curve[i] = Math.sign(x) * (a <= k ? a : k + (1 - k) * Math.tanh((a - k) / (1 - k)));
  }
  shaper.curve = curve;

  const master = ctx.createGain();
  const g0 = 0.72;
  master.gain.setValueAtTime(0.0001, 0);
  master.gain.linearRampToValueAtTime(g0, 0.18);
  master.gain.setValueAtTime(g0, Math.max(0.5, totalDur - 1.4));
  master.gain.linearRampToValueAtTime(0.0001, totalDur);

  bus.connect(dryG); bus.connect(conv); conv.connect(wetG);
  dryG.connect(pre); wetG.connect(pre); pre.connect(shaper); shaper.connect(master); master.connect(ctx.destination);

  // Cache synthesized tines per MIDI pitch
  const cache = new Map();
  const r = mulberry32(20261208);

  const playTine = (midi, vel, when, pan = 0, durOverride = null) => {
    if (when < 0 || when >= totalDur - 0.04) return;
    const key = `${midi}|${durOverride ?? 'n'}`;
    let ab = cache.get(key);
    if (!ab) {
      const pcm = synthMusicBoxTine(midi, 19, sampleRate, { duration: durOverride });
      ab = ctx.createBuffer(1, pcm.length, sampleRate);
      ab.getChannelData(0).set(pcm);
      cache.set(key, ab);
    }
    const src = ctx.createBufferSource();
    src.buffer = ab;
    const g = ctx.createGain();
    g.gain.setValueAtTime(Math.max(0.001, vel), when);
    const p = ctx.createStereoPanner();
    // Subtle music-box comb stereo spread: lower tines slightly left, upper tines slightly right!
    p.pan.value = clamp(pan + (midi - 68) * 0.014, -0.55, 0.55);
    src.connect(g); g.connect(p); p.connect(bus);
    src.start(when);
  };

  // Schedule all 25 bars with gentle organic mechanical wind-up humanization & closing ritardando
  const baseBeatSec = 60 / 114; // ~0.5263 s/beat -> 1.5789 s/bar
  let tCursor = 0.18;

  for (let bIdx = 0; bIdx < WALTZ_BARS.length; bIdx++) {
    const bar = WALTZ_BARS[bIdx];
    // Gentle ritardando on the last 2 bars (bars 23-24) as the 3x3 diorama locks into its finale hold!
    const rit = bIdx === 23 ? 1.12 : bIdx === 24 ? 1.28 : 1.0;
    const beatSec = baseBeatSec * rit;

    if (bar.bass) {
      const [bt, m] = bar.bass;
      playTine(m, 0.28 * (0.94 + r() * 0.12), tCursor + bt * beatSec + (r() - 0.5) * 0.006, -0.18);
    }
    if (bar.chord) {
      for (const [bt, m] of bar.chord) {
        playTine(m, 0.155 * (0.92 + r() * 0.15), tCursor + bt * beatSec + (r() - 0.5) * 0.008, -0.05);
      }
    }
    if (bar.mel) {
      for (const [bt, m, v = 0.27] of bar.mel) {
        const isLast = bIdx === WALTZ_BARS.length - 1;
        playTine(m, v * (0.94 + r() * 0.12), tCursor + bt * beatSec + (r() - 0.5) * 0.007, 0.12, isLast ? 3.8 : null);
      }
    }
    // Delicate music-box sparkle grace notes at major world-arrival phrases (Sakura, Desert, Aurora, Reef, Starlight!)
    if ([2, 6, 10, 14, 18].includes(bIdx)) {
      const arps = [[72, 77, 81], [72, 76, 81], [74, 77, 81], [74, 77, 81], [72, 77, 81, 84]][Math.floor(bIdx / 4)];
      arps.forEach((m, k) => {
        playTine(m, 0.105, tCursor + 2.55 * beatSec + k * 0.075, 0.22);
      });
    }

    tCursor += 3 * beatSec;
  }

  const full = await ctx.startRendering();
  if (start <= 0) return full;
  const n0 = Math.min(full.length - 1, Math.round(start * sampleRate));
  const n = Math.max(1, full.length - n0);
  const out = new AudioBuffer({ numberOfChannels: full.numberOfChannels, length: n, sampleRate });
  for (let ch = 0; ch < full.numberOfChannels; ch++) {
    out.getChannelData(ch).set(full.getChannelData(ch).subarray(n0));
  }
  return out;
}
