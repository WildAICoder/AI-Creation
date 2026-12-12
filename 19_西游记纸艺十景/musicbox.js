// musicbox.js — Pure Wooden Ancient Chinese Pentatonic Music Box (纯木质八音盒 · 古风五声调式 · 无纸张拟音)
// Physically inspired plucked steel-comb tines resonating inside a warm mahogany/rosewood soundbox cavity,
// performing an original 45-second D-Gong (D E F# A B) Journey-to-the-West storybook composition
// evolving seamlessly across all 10 worlds with a radiant finale & gentle music-box ritardando.

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const midiToHz = (m) => 440 * Math.pow(2, (m - 69) / 12);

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
 * Synthesise one authentic wooden music-box comb tine pluck into a mono Float32Array.
 * - Crystal-warm sine fundamental (long pure ring)
 * - Gentle 2nd harmonic + characteristic steel-tine cantilever beam overtones (2.756x, 5.404x) that bloom briefly
 *   on attack and die swiftly (25-60 ms), giving genuine mechanical music-box bell-pluck sparkle without harshness
 * - Tiny warm wooden-pin mechanical pluck transient (band-limited 1.2-2.6 kHz, 6 ms)
 * - Warm wooden-box low-mid body bloom (~280 Hz & 520 Hz sympathetic thrum)
 */
function synthMusicBoxTine(midi, sr = 48000, seed = 1) {
  const f0 = midiToHz(midi);
  const dur = clamp(3.4 - (midi - 62) * 0.042, 1.45, 3.8);
  const n = Math.ceil(dur * sr);
  const out = new Float32Array(n);
  const r = mulberry32((seed * 7919 + midi * 263) >>> 0);

  // Cantilever steel tine partials: [freqMult, amp, decayTauSec]
  const partials = [
    [1.000, 1.00, dur * 0.34],           // pure fundamental ring
    [1.0008, 0.14, dur * 0.28],          // subtle sympathetic beating with wooden box
    [2.000, 0.20, dur * 0.15],           // warm octave overtone
    [2.756, 0.11, 0.055],                // 1st cantilever beam chime (classic music-box ping!)
    [3.001, 0.05, dur * 0.08],           // soft 3rd
    [5.404, 0.035, 0.022],               // delicate upper metallic kiss (very brief)
  ].filter(([mult]) => f0 * mult < sr * 0.38);

  const osc = partials.map(([mult, amp, tau]) => ({
    w: (2 * Math.PI * f0 * mult) / sr,
    ph: r() * 0.4,
    env: amp,
    dec: Math.exp(-1 / (Math.max(0.008, tau) * sr)),
  }));

  // Warm wooden-pin pluck transient (~7 ms, warm low-passed impulse — wooden box feel, never harsh click)
  const pluckN = Math.min(n, Math.ceil(0.010 * sr));
  const pluckDec = Math.exp(-1 / (0.0022 * sr));
  const aPluck = 1 - Math.exp((-2 * Math.PI * clamp(f0 * 1.6, 700, 2400)) / sr);
  let pEnv = 0.14, pLp = 0;

  // Gentle wooden soundbox warmth low-pass (warmer in high register so high tines stay silky & never shrill)
  const lpHz = clamp(3100 - (midi - 72) * 28, 1900, 3400);
  const aLp = 1 - Math.exp((-2 * Math.PI * lpHz) / sr);
  const attN = Math.max(1, Math.round(0.0028 * sr));
  const tail0 = Math.floor(n * 0.85), tailN = Math.max(1, n - tail0);
  let lp = 0, peak = 1e-6;

  for (let i = 0; i < n; i++) {
    let sum = 0;
    for (let j = 0; j < osc.length; j++) {
      const o = osc[j];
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
    let y = lp;
    if (i < attN) { const u = i / attN; y *= u * u * (3 - 2 * u); }
    if (i >= tail0) { const u = 1 - (i - tail0) / tailN; y *= u * u * (3 - 2 * u); }
    out[i] = y;
    const a = Math.abs(y);
    if (a > peak) peak = a;
  }

  const norm = 0.90 / peak;
  for (let i = 0; i < n; i++) out[i] *= norm;
  return out;
}

/** Intimate wooden music-box soundboard cavity + small warm desk-room stereo IR (unit energy). */
function makeWoodenBoxIR(ctx, { duration = 1.15, seed = 42 } = {}) {
  const sr = ctx.sampleRate;
  const n = Math.ceil(duration * sr);
  const ir = ctx.createBuffer(2, n, sr);
  const aLp = 1 - Math.exp((-2 * Math.PI * 1850) / sr);
  // Early reflections inside wooden box lid & tabletop
  const taps = [
    [0.004, 0.34, -0.35], [0.008, 0.28, 0.40], [0.015, 0.22, -0.50],
    [0.024, 0.16, 0.45],  [0.036, 0.11, -0.30], [0.052, 0.08, 0.35],
  ];
  for (let ch = 0; ch < 2; ch++) {
    const r = mulberry32((seed * 1301 + ch * 7907) >>> 0);
    const d = ir.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < n; i++) {
      const t = i / sr;
      // Subtle wooden box body modal warmth around 260 Hz & 480 Hz in first 90ms
      const woodRes = t < 0.12 ? (Math.sin(2 * Math.PI * 255 * t) * 0.12 + Math.sin(2 * Math.PI * 485 * t) * 0.07) * Math.exp(-t / 0.028) : 0;
      const env = Math.exp(-t / (duration * 0.26)) * Math.min(1, t / 0.018);
      lp += aLp * ((r() * 2 - 1) - lp);
      d[i] += lp * env * 0.22 + woodRes;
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

/**
 * Original 45-second Chinese D-Gong Pentatonic (D E F# A B) Music-Box Score for Journey to the West.
 * Tempo ~100 BPM (0.60 s / beat, 2.40 s / bar -> ~18 bars across 45s with gentle opening bloom & finale ritardando!).
 * Scale notes (D-major pentatonic):
 *   Low bass/accompaniment: D4(62), E4(64), F#4(66), A4(69), B4(71)
 *   Mid/Lead melody:        D5(74), E5(76), F#5(78), A5(81), B5(83)
 *   Sparkle upper chime:    D6(86), E6(88), F#6(90), A6(93)
 */
function buildJourneyScore() {
  const notes = [];
  const add = (t, midi, vel = 0.26, pan = 0) => {
    notes.push({ t, midi, vel, pan: clamp(pan, -0.55, 0.55) });
  };

  // Gentle opening music-box wind-up arpeggio as Tile 0 pops up (t = 0.15..1.35s)
  const intro = [62, 69, 74, 78, 81, 86];
  intro.forEach((m, i) => add(0.18 + i * 0.17, m, 0.20 + i * 0.015, -0.25 + i * 0.1));

  // 16 composed 4-beat bars (each 2.38 s from t = 1.40 s to t = 39.48 s)
  // Structured as a classical A - B - C - D - A' - Finale Chinese pentatonic odyssey matching the 10 worlds!
  const B = 0.595; // seconds per beat (~100.8 BPM, warm graceful storybook walking tempo)
  const bars = [
    // Bars 0-1 (t 1.4..6.2): Wuzhuang Temple — serene Taoist courtyard theme
    { bass: [[0, 62], [1, 69], [2, 66], [3, 69]], mel: [[0, 78, 0.30], [1, 81, 0.28], [1.5, 83, 0.26], [2, 86, 0.34], [3, 81, 0.28], [3.5, 78, 0.24]] },
    { bass: [[0, 59], [1, 66], [2, 62], [3, 66]], mel: [[0, 76, 0.28], [1, 78, 0.28], [2, 74, 0.30], [3, 69, 0.24], [3.5, 74, 0.26]] },

    // Bars 2-3 (t 6.2..10.9): White Bone Ridge — poised, sparse mountain mystery (B-Yu minor pentatonic color)
    { bass: [[0, 59], [1, 66], [2, 71], [3, 66]], mel: [[0, 83, 0.29], [1, 81, 0.25], [2, 78, 0.28], [2.5, 76, 0.23], [3, 74, 0.27]] },
    { bass: [[0, 57], [1, 64], [2, 69], [3, 64]], mel: [[0, 76, 0.28], [1.5, 78, 0.26], [2, 81, 0.32], [3, 76, 0.25]] },

    // Bars 4-5 (t 10.9..15.7): Pingding Mountain — bold heroic march cadence
    { bass: [[0, 62], [0.5, 69], [1, 74], [2, 64], [2.5, 71], [3, 76]], mel: [[0, 81, 0.33], [0.5, 83, 0.28], [1, 86, 0.35], [2, 83, 0.30], [2.5, 81, 0.26], [3, 78, 0.29]] },
    { bass: [[0, 66], [1, 69], [2, 62], [3, 69]], mel: [[0, 81, 0.31], [1, 78, 0.28], [1.5, 76, 0.25], [2, 74, 0.32], [3, 76, 0.26], [3.5, 78, 0.26]] },

    // Bars 6-7 (t 15.7..20.4): Chechi Kingdom — playful stately court dance
    { bass: [[0, 59], [1, 66], [2, 64], [3, 71]], mel: [[0, 83, 0.32], [0.5, 81, 0.24], [1, 78, 0.29], [1.5, 81, 0.26], [2, 83, 0.33], [3, 86, 0.34], [3.5, 83, 0.26]] },
    { bass: [[0, 57], [1, 64], [2, 62], [3, 69]], mel: [[0, 81, 0.32], [1, 78, 0.28], [2, 76, 0.28], [2.5, 78, 0.25], [3, 81, 0.30]] },

    // Bars 8-9 (t 20.4..25.2): Tongtian River & Women's Kingdom — flowing water arpeggios & lyrical tenderness
    { bass: [[0, 62], [0.5, 66], [1, 69], [1.5, 74], [2, 64], [2.5, 69], [3, 71], [3.5, 76]], mel: [[0, 86, 0.32], [1, 83, 0.29], [2, 81, 0.31], [3, 78, 0.28], [3.5, 76, 0.25]] },
    { bass: [[0, 59], [0.5, 62], [1, 66], [1.5, 71], [2, 57], [2.5, 64], [3, 69], [3.5, 74]], mel: [[0, 74, 0.30], [0.5, 76, 0.25], [1, 78, 0.29], [2, 81, 0.32], [3, 78, 0.27]] },

    // Bars 10-11 (t 25.2..30.0): Flaming Mountains — brisk rhythmic determination & palm-fan flourish
    { bass: [[0, 62], [0.5, 69], [1, 62], [1.5, 69], [2, 59], [2.5, 66], [3, 64], [3.5, 71]], mel: [[0, 86, 0.35], [0.5, 83, 0.28], [1, 81, 0.32], [1.5, 83, 0.28], [2, 86, 0.34], [2.5, 88, 0.30], [3, 90, 0.35], [3.5, 86, 0.28]] },
    { bass: [[0, 57], [0.5, 64], [1, 69], [2, 62], [2.5, 69], [3, 74]], mel: [[0, 88, 0.33], [1, 86, 0.31], [1.5, 83, 0.27], [2, 81, 0.32], [3, 78, 0.28], [3.5, 81, 0.27]] },

    // Bars 12-13 (t 30.0..34.7): Silken Web Cave — delicate crystalline high music-box filigree
    { bass: [[0, 59], [1, 66], [2, 71], [3, 66]], mel: [[0, 90, 0.27], [0.5, 86, 0.24], [1, 83, 0.28], [1.5, 81, 0.23], [2, 86, 0.30], [2.5, 83, 0.25], [3, 78, 0.27], [3.5, 81, 0.24]] },
    { bass: [[0, 64], [1, 71], [2, 69], [3, 64]], mel: [[0, 83, 0.29], [0.5, 86, 0.26], [1, 88, 0.30], [2, 83, 0.28], [3, 81, 0.27]] },

    // Bars 14-15 (t 34.7..39.5): Tianzhu Full Moon -> Approach to Lingshan — luminous soaring return of main theme!
    { bass: [[0, 62], [0.5, 69], [1, 74], [2, 66], [2.5, 69], [3, 74]], mel: [[0, 78, 0.31], [0.5, 81, 0.28], [1, 83, 0.32], [1.5, 86, 0.34], [2, 90, 0.36], [3, 86, 0.32], [3.5, 83, 0.28]] },
    { bass: [[0, 59], [0.5, 66], [1, 71], [2, 57], [2.5, 64], [3, 69]], mel: [[0, 81, 0.33], [1, 83, 0.31], [1.5, 86, 0.33], [2, 88, 0.35], [3, 86, 0.32], [3.5, 81, 0.29]] },
  ];

  let barT = 1.40;
  const r = mulberry32(2026);
  for (let bi = 0; bi < bars.length; bi++) {
    const bar = bars[bi];
    for (const [beat, m] of bar.bass) {
      add(barT + beat * B + (r() - 0.5) * 0.009, m, 0.19 + (r() - 0.5) * 0.025, -0.22);
    }
    for (const [beat, m, v] of bar.mel) {
      add(barT + beat * B + (r() - 0.5) * 0.011, m, v + (r() - 0.5) * 0.025, 0.16);
    }
    barT += 4 * B;
  }

  // Radiant Lingshan Finale & 2x5 Scroll Pull-out Ritardando (t = 39.48..44.4s)
  const finale = [
    [39.52, 62, 0.22, -0.22], [39.56, 74, 0.25, 0.0], [39.60, 86, 0.35, 0.15],
    [40.18, 69, 0.20, -0.18], [40.22, 83, 0.30, 0.12],
    [40.82, 66, 0.20, -0.18], [40.86, 81, 0.31, 0.10],
    [41.48, 64, 0.20, -0.18], [41.52, 78, 0.29, 0.10],
    [42.18, 69, 0.21, -0.20], [42.22, 81, 0.30, 0.15],
    // Final crystalline pentatonic chord bloom resolving gracefully on D major pentatonic
    [42.85, 62, 0.24, -0.30], [42.96, 69, 0.23, -0.16], [43.08, 74, 0.26, -0.04],
    [43.20, 78, 0.28, 0.08],  [43.33, 81, 0.28, 0.20],  [43.48, 86, 0.33, 0.30],
  ];
  for (const [t, m, v, pan] of finale) add(t, m, v, pan);

  return notes;
}

/**
 * Offline AudioBuffer renderer for H.setMusicRenderer((sec, sr, from) => renderMusicBoxOffline(sec, sr, from)).
 * Produces a warm, intimate, 100% pure wooden music-box stereo track with ZERO paper foley!
 */
export async function renderMusicBoxOffline(durationSec = 45, sampleRate = 48000, from = 0) {
  const start = Math.max(0, Number(from) || 0);
  const dur = start + Math.max(0.25, durationSec);
  const ctx = new OfflineAudioContext(2, Math.ceil(dur * sampleRate), sampleRate);

  // Master wooden-box reverb + gentle warm EQ + soft limiter bus
  const bus = ctx.createGain();
  const bodyEQ = ctx.createBiquadFilter();
  bodyEQ.type = 'peaking'; bodyEQ.frequency.value = 340; bodyEQ.Q.value = 1.1; bodyEQ.gain.value = 2.6;
  const airRoll = ctx.createBiquadFilter();
  airRoll.type = 'lowpass'; airRoll.frequency.value = 4600; airRoll.Q.value = 0.65;

  const dryG = ctx.createGain(); dryG.gain.value = 0.82;
  const wetG = ctx.createGain(); wetG.gain.value = 0.34;
  const conv = ctx.createConvolver(); conv.normalize = false;
  conv.buffer = makeWoodenBoxIR(ctx, { duration: 1.15, seed: 42 });

  const pre = ctx.createGain(); pre.gain.value = 0.55;
  const shaper = ctx.createWaveShaper();
  const curve = new Float32Array(4097), k = 0.75;
  for (let i = 0; i < curve.length; i++) {
    const x = (i / 2048 - 1) * 2, a = Math.abs(x);
    curve[i] = Math.sign(x) * (a <= k ? a : k + (1 - k) * Math.tanh((a - k) / (1 - k)));
  }
  shaper.curve = curve;

  const master = ctx.createGain();
  master.gain.setValueAtTime(0.0001, 0);
  master.gain.linearRampToValueAtTime(0.76, Math.min(0.18, dur * 0.1));
  master.gain.setValueAtTime(0.76, Math.max(0.2, dur - 0.9));
  master.gain.linearRampToValueAtTime(0.0001, dur);

  bus.connect(bodyEQ); bodyEQ.connect(airRoll);
  airRoll.connect(dryG); airRoll.connect(conv); conv.connect(wetG);
  dryG.connect(pre); wetG.connect(pre); pre.connect(shaper); shaper.connect(master); master.connect(ctx.destination);

  // Synthesise and cache each unique comb tine pitch once
  const score = buildJourneyScore();
  const cache = new Map();
  const getBuf = (midi) => {
    let ab = cache.get(midi);
    if (!ab) {
      const pcm = synthMusicBoxTine(midi, sampleRate, 77);
      ab = ctx.createBuffer(1, pcm.length, sampleRate);
      ab.getChannelData(0).set(pcm);
      cache.set(midi, ab);
    }
    return ab;
  };

  for (const ev of score) {
    if (ev.t < 0 || ev.t >= dur - 0.05) continue;
    const src = ctx.createBufferSource();
    src.buffer = getBuf(ev.midi);
    const g = ctx.createGain(); g.gain.value = ev.vel;
    const pan = ctx.createStereoPanner(); pan.pan.value = ev.pan;
    src.connect(g); g.connect(pan); pan.connect(bus);
    src.start(ev.t);
  }

  const full = await ctx.startRendering();
  if (start <= 0) return full;
  const n0 = Math.min(full.length - 1, Math.round(start * sampleRate));
  const n = full.length - n0;
  const fadeN = Math.min(n, Math.round(0.02 * sampleRate));
  const out = new AudioBuffer({ numberOfChannels: 2, length: n, sampleRate });
  for (let ch = 0; ch < 2; ch++) {
    const d = out.getChannelData(ch);
    d.set(full.getChannelData(ch).subarray(n0));
    for (let i = 0; i < fadeN; i++) d[i] *= i / fadeN;
  }
  return out;
}
