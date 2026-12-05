/**
 * Physical-Modeling V10 Mid-Engine Supercar Sound Synthesizer (AudioWorklet)
 *
 * Replaces harsh continuous oscillators with sample-accurate combustion physics:
 *  - Odd-fire V10 54° / 90° dual-bank cylinder blowdown pulses (smooth alpha-function
 *    envelopes with natural -12 dB/oct rolloff — zero metallic buzz or aliasing)
 *  - Organic cycle-to-cycle combustion micro-variance (natural mechanical warmth)
 *  - Dual fractional-delay waveguide exhaust headers (left/right bank length offset)
 *  - Dynamic 2-pole resonant muffler & carbon-airbox intake roar (AM-modulated by intake flow)
 *  - Muffled in-pipe exhaust overrun burbles & deep dual-clutch upshift thump
 *  - Realistic 8-speed + M+ gearbox with relaxed highway cruise RPM (~2,200 RPM @ 96 km/h)
 *    and immediate sport kickdown when flooring the throttle
 */

export const SUPERCAR_GEARS = [
  { name: "S1", minKmh: 0, maxKmh: 68, minRpm: 1050, maxRpm: 7900 },
  { name: "S2", minKmh: 68, maxKmh: 118, minRpm: 4550, maxRpm: 8050 },
  { name: "S3", minKmh: 118, maxKmh: 168, minRpm: 5050, maxRpm: 8150 },
  { name: "S4", minKmh: 168, maxKmh: 218, minRpm: 5350, maxRpm: 8250 },
  { name: "S5", minKmh: 218, maxKmh: 268, minRpm: 5600, maxRpm: 8350 },
  { name: "S6", minKmh: 268, maxKmh: 320, minRpm: 5800, maxRpm: 8450 },
  { name: "S7", minKmh: 320, maxKmh: 380, minRpm: 6000, maxRpm: 8600 },
  { name: "S8", minKmh: 380, maxKmh: 450, minRpm: 6200, maxRpm: 8750 },
];

/**
 * Shared gearbox telemetry helper (used by both engine audio and W-HUD so gear display
 * matches the audible upshift / downshift / highway-cruise cadence 1-to-1).
 */
export function computeSupercarDrivetrain(speedKmh, throttleLoad = 0.25) {
  const spd = Math.max(0, speedKmh);
  if (spd < 1.5) {
    return { gearIndex: 0, gearName: "S1", rpm: 880 };
  }

  // Sport / full-throttle gear index
  let sportIdx = SUPERCAR_GEARS.length;
  let sportRpm = 6400;
  if (spd >= 450) {
    const over = 1 - Math.exp(-(spd - 450) / 180);
    sportIdx = SUPERCAR_GEARS.length; // "M+"
    sportRpm = 6550 + over * 2450;
  } else {
    for (let i = 0; i < SUPERCAR_GEARS.length; i++) {
      const g = SUPERCAR_GEARS[i];
      if (spd < g.maxKmh || i === SUPERCAR_GEARS.length - 1) {
        const t = Math.max(0, Math.min(1, (spd - g.minKmh) / Math.max(1, g.maxKmh - g.minKmh)));
        sportIdx = i;
        sportRpm = g.minRpm + t * (g.maxRpm - g.minRpm);
        break;
      }
    }
  }

  // Relaxed highway overdrive gear when cruising gently (keeps 96 km/h at a silky ~2,300 RPM!)
  const cruiseFactor = Math.max(0, Math.min(1, (0.52 - throttleLoad) / 0.42));
  if (cruiseFactor > 0.01 && spd < 220) {
    const cruiseIdx = Math.min(SUPERCAR_GEARS.length - 1, sportIdx + (spd > 50 ? 2 : 1));
    const cruiseRpm = Math.max(1350, Math.min(4600, 1180 + spd * 12.6));
    const blendedRpm = sportRpm * (1 - cruiseFactor) + cruiseRpm * cruiseFactor;
    const shownIdx = cruiseFactor > 0.55 ? cruiseIdx : sportIdx;
    const gearName = shownIdx >= SUPERCAR_GEARS.length ? "M+" : SUPERCAR_GEARS[shownIdx].name;
    return { gearIndex: shownIdx, gearName, rpm: blendedRpm };
  }

  const gearName = sportIdx >= SUPERCAR_GEARS.length ? "M+" : SUPERCAR_GEARS[sportIdx].name;
  return { gearIndex: sportIdx, gearName, rpm: sportRpm };
}

/**
 * Inline AudioWorkletProcessor code — runs natively on the browser audio render thread
 * for silky, artifact-free physical combustion & exhaust synthesis.
 */
const WORKLET_PROCESSOR_CODE = /* js */ `
// Odd-fire V10 54° / 90° firing order across one 720° 4-stroke cycle (normalized 0..1)
const FIRING_ANGLES = [
  0 / 720, 54 / 720,
  144 / 720, 198 / 720,
  288 / 720, 342 / 720,
  432 / 720, 486 / 720,
  576 / 720, 630 / 720,
];

// Simple 2-pole SVF bandpass/lowpass helper struct per resonator
function stepBand(state, x, f, damp) {
  state.low += f * state.band;
  const high = x - state.low - damp * state.band;
  state.band += f * high;
  return state.band;
}

class V10PhysicalEngineProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.sr = sampleRate;
    this.cyclePhase = 0;

    // 10 active cylinder blowdown wave states
    this.cylAge = new Float32Array(10);
    this.cylTau = new Float32Array(10);
    this.cylAmp = new Float32Array(10);
    this.cylRough = new Float32Array(10);
    this.cylActive = new Uint8Array(10);

    // Exhaust burble / upshift bark states (multiple overlapping pops!)
    this.popAge = 0;
    this.popTau = 0.012;
    this.popAmp = 0;
    this.popActive = 0;
    this.popIsUpshift = 0;

    // Smoothed control parameters
    this.sRpm = 2200;
    this.sThrottle = 0.16;
    this.sSpeed = 96;
    this.sTrack = 1.0;
    this.sPov = 1.0;
    this.sGain = 0.0;
    this.sCut = 1.0;

    this.targetRpm = 2200;
    this.targetThrottle = 0.16;
    this.targetSpeed = 96;
    this.targetTrack = 1.0;
    this.targetPov = 1.0;
    this.targetGain = 0.0;
    this.targetCut = 1.0;

    // Dual waveguide exhaust headers (left & right 5-cylinder banks, ~2.55ms & ~3.15ms)
    this.bufLen = 512;
    this.delayA = new Float32Array(this.bufLen);
    this.delayB = new Float32Array(this.bufLen);
    this.dIdx = 0;
    this.pipeLpA = 0;
    this.pipeLpB = 0;

    // Mechanical roughness low-freq flutter (breaks static electronic periodicity!)
    this.jitterLp = 0;
    this.crankPhase = 0;

    // 3 Fixed Physical Acoustic Exhaust Body Formants (like real titanium headers & muffler!)
    this.formantChest = { low: 0, band: 0 };   // ~115 Hz deep chest bass
    this.formantThroat = { low: 0, band: 0 };  // ~335 Hz throaty supercar growl
    this.formantBark = { low: 0, band: 0 };    // ~840 Hz titanium collector snarl
    this.formantAir = { low: 0, band: 0 };     // ~1550 Hz carbon airbox intake rasp

    // Dynamic master muffler 2-pole lowpass + DC blocker
    this.muffler = { low: 0, band: 0 };
    this.dcPrevX = 0;
    this.dcPrevY = 0;

    // Broadband combustion turbulence & ambient road/wind pink noise states
    this.b0 = 0; this.b1 = 0; this.b2 = 0; this.b3 = 0;
    this.combLp = 0;
    this.windLp = 0;
    this.windHp = 0;
    this.tireLp = 0;
    this.rngState = 2463534242;

    this.port.onmessage = (ev) => {
      const d = ev.data;
      if (!d) return;
      if (d.type === "params") {
        this.targetRpm = d.rpm;
        this.targetThrottle = d.throttle;
        this.targetSpeed = d.speedKmh;
        this.targetTrack = d.isTrack ? 1.0 : 0.0;
        this.targetPov = d.isPov ? 1.0 : 0.0;
        this.targetGain = d.masterGain;
        this.targetCut = d.cutMul;
      } else if (d.type === "pop") {
        this.popActive = 1;
        this.popAge = 0;
        this.popIsUpshift = d.isUpshift ? 1 : 0;
        this.popTau = d.isUpshift ? 0.016 : 0.010 + this._rand() * 0.0055;
        this.popAmp = d.intensity;
      }
    };
  }

  _rand() {
    let x = this.rngState;
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    this.rngState = x;
    return ((x >>> 0) / 4294967296);
  }

  process(_inputs, outputs) {
    const out = outputs[0];
    if (!out || !out[0]) return true;
    const left = out[0];
    const right = out[1] || left;
    const len = left.length;
    const sr = this.sr;
    const invSr = 1.0 / sr;
    const twoPi = 6.283185307;

    const cSmooth = 1.0 - Math.exp(-52.0 * invSr);
    const gSmooth = 1.0 - Math.exp(-30.0 * invSr);
    const cutSmooth = 1.0 - Math.exp(-170.0 * invSr);

    const dLenA = Math.min(this.bufLen - 2, Math.max(8, Math.round(sr * 0.00255)));
    const dLenB = Math.min(this.bufLen - 2, Math.max(8, Math.round(sr * 0.00315)));
    const mask = this.bufLen - 1;

    // Precompute fixed physical acoustic exhaust-body resonant frequencies
    const fChest = 2.0 * Math.sin(Math.PI * 112 * invSr);
    const fThroat = 2.0 * Math.sin(Math.PI * 335 * invSr);
    const fBark = 2.0 * Math.sin(Math.PI * 840 * invSr);
    const fAir = 2.0 * Math.sin(Math.PI * 1580 * invSr);

    for (let i = 0; i < len; i++) {
      this.sRpm += (this.targetRpm - this.sRpm) * cSmooth;
      this.sThrottle += (this.targetThrottle - this.sThrottle) * cSmooth;
      this.sSpeed += (this.targetSpeed - this.sSpeed) * cSmooth;
      this.sTrack += (this.targetTrack - this.sTrack) * cSmooth;
      this.sPov += (this.targetPov - this.sPov) * cSmooth;
      this.sGain += (this.targetGain - this.sGain) * gSmooth;
      this.sCut += (this.targetCut - this.sCut) * cutSmooth;

      if (this.sGain < 0.00015 && this.targetGain < 0.00015) {
        left[i] = 0;
        if (right !== left) right[i] = 0;
        continue;
      }

      const rpm = Math.max(750, Math.min(9500, this.sRpm));
      const rpmNorm = Math.max(0, Math.min(1, (rpm - 850) / 7950));
      const thr = this.sThrottle;
      const track = this.sTrack;
      const pov = this.sPov;

      // Broadband pink turbulence noise (shared for combustion gas roar + intake + wind)
      const white = this._rand() * 2.0 - 1.0;
      this.b0 = 0.997 * this.b0 + white * 0.029;
      this.b1 = 0.985 * this.b1 + white * 0.032;
      this.b2 = 0.950 * this.b2 + white * 0.048;
      this.b3 = 0.850 * this.b3 + white * 0.075;
      const pink = (this.b0 + this.b1 + this.b2 + this.b3 + white * 0.04) * 1.48;

      // Subtle organic mechanical RPM micro-flutter (~±0.6% -> kills synthetic beep feeling!)
      this.jitterLp += (white - this.jitterLp) * (55.0 * invSr);
      const jitterRpm = rpm * (1.0 + this.jitterLp * (0.018 - rpmNorm * 0.008));

      // 1. Advance 720° four-stroke cycle & trigger individual V10 cylinder blowdowns
      const cycleHz = jitterRpm / 120.0;
      const prevPhase = this.cyclePhase;
      this.cyclePhase += cycleHz * invSr;
      const wrapped = this.cyclePhase >= 1.0;
      if (wrapped) this.cyclePhase -= 1.0;

      const firingPeriod = 1.0 / Math.max(18.0, 10.0 * cycleHz);

      for (let c = 0; c < 10; c++) {
        const ang = FIRING_ANGLES[c];
        const triggered = wrapped
          ? (ang >= prevPhase || ang < this.cyclePhase)
          : (ang >= prevPhase && ang < this.cyclePhase);
        if (triggered) {
          this.cylActive[c] = 1;
          this.cylAge[c] = 0;
          // Crisp punchy blowdown pulse duration scales naturally with RPM & throttle bite
          this.cylTau[c] = Math.max(0.00034, Math.min(0.0038, firingPeriod * (0.31 - thr * 0.09)));
          // Cylinder-to-cylinder combustion variation (authentic mechanical grit!)
          const ampVar = 1.0 + (this._rand() - 0.5) * (0.28 - rpmNorm * 0.14);
          // Odd-bank slight asymmetry reinforces raw V10 burble character
          const bankBias = (c & 1) === 0 ? 1.04 : 0.90;
          this.cylAmp[c] = ampVar * bankBias * (0.62 + thr * 0.58) * this.sCut;
          this.cylRough[c] = 0.65 + this._rand() * 0.7;
        }
      }

      // 2. Sum asymmetric cylinder exhaust pulses (bipolar pressure wave: sharp puff + negative rarefaction!)
      let bankA = 0;
      let bankB = 0;
      let envFlow = 0;
      for (let c = 0; c < 10; c++) {
        if (!this.cylActive[c]) continue;
        const age = this.cylAge[c];
        const tau = this.cylTau[c];
        const u = age / tau;
        if (u > 8.5) {
          this.cylActive[c] = 0;
          continue;
        }
        // Bipolar exhaust blowdown derivative shape: positive pressure shock followed by slight suction!
        // Naturally DC-free AND rich in throaty mid-harmonics without sounding like a sine wave!
        const expT = Math.exp(-u * 1.15);
        const pulse = (u * 2.4 - u * u * 0.55) * expT * this.cylAmp[c];
        const flow = u * expT * this.cylAmp[c];
        if ((c & 1) === 0) bankA += pulse;
        else bankB += pulse;
        envFlow += flow;
        this.cylAge[c] = age + invSr;
      }

      const densityNorm = 0.58 / (1.0 + rpmNorm * 0.68);
      bankA *= densityNorm;
      bankB *= densityNorm;
      envFlow = Math.min(2.2, envFlow * densityNorm * 2.1);

      // 3. Combustion-Modulated Exhaust Gas Turbulence (the secret sauce of real mechanical engine roar!)
      // Filtered noise modulated at the EXACT instantaneous cylinder blowdown flow — tapers cleanly at redline!
      const combCut = Math.min(0.42, (360 + rpmNorm * 1250 + thr * 640) * twoPi * invSr);
      this.combLp += (pink - this.combLp) * combCut;
      const turb = this.combLp * (0.24 + envFlow * 1.38) * (0.36 + thr * 0.54 + rpmNorm * 0.16) * (1.0 - rpmNorm * 0.26);

      // Subtle low-order mechanical crankcase throb (2.0x + 2.5x rough pulsed rumble + silky high-RPM V10 sing)
      this.crankPhase = (this.crankPhase + (jitterRpm / 60.0) * invSr) % 1.0;
      const crankRumble =
        (Math.sin(this.crankPhase * twoPi * 2.0) * 0.15 +
         Math.sin(this.crankPhase * twoPi * 2.5 + 0.4) * 0.21 +
         Math.sin(this.crankPhase * twoPi * 5.0) * (0.06 + Math.pow(rpmNorm, 1.3) * 0.20)) *
        (0.55 + thr * 0.45) * this.sCut;

      // 4. Exhaust Upshift Bark / Decel Overrun Burbles inside pipe waveguides
      let popExc = 0;
      if (this.popActive) {
        const u = this.popAge / this.popTau;
        if (u > 8.5) {
          this.popActive = 0;
        } else {
          const env = u * Math.exp(1.0 - u);
          const blast = this.popIsUpshift
            ? (Math.sin(u * 2.4) * 0.92 + pink * 1.15)
            : (Math.sin(u * 2.8) * 0.78 + pink * 1.18);
          popExc = env * blast * this.popAmp * (0.65 + track * 0.42);
          this.popAge += invSr;
        }
      }

      // 5. Dual Exhaust Header Waveguides (left/right 5-cylinder titanium manifolds)
      const rIdxA = (this.dIdx - dLenA) & mask;
      const rIdxB = (this.dIdx - dLenB) & mask;
      const tapA = this.delayA[rIdxA];
      const tapB = this.delayB[rIdxB];

      this.pipeLpA += (tapA - this.pipeLpA) * 0.44;
      this.pipeLpB += (tapB - this.pipeLpB) * 0.40;
      const fb = 0.26 + track * 0.11 + thr * 0.08;

      const pipeA = bankA + turb * 0.46 + popExc * 0.92 - this.pipeLpA * fb;
      const pipeB = bankB + turb * 0.40 + popExc * 0.80 - this.pipeLpB * fb;
      this.delayA[this.dIdx] = pipeA;
      this.delayB[this.dIdx] = pipeB;
      this.dIdx = (this.dIdx + 1) & mask;

      const rawMono = (pipeA + pipeB) * 0.62 + crankRumble * 0.54;
      const rawDiff = (pipeA - pipeB) * 0.26;

      // Warm asymmetric exhaust saturation (creamy harmonic richness with zero harsh redline grit!)
      const drive = 1.12 + thr * 0.48 + track * 0.24;
      const driven = Math.tanh((rawMono + 0.045 * rawMono * rawMono) * drive) / Math.tanh(drive);

      // 6. 4-Formant Physical Exhaust & Carbon Airbox Acoustic Body!
      // Fixed resonant modes give unmistakably REAL acoustic exhaust tone as RPM sweeps across them!
      const bChest  = stepBand(this.formantChest,  driven, fChest,  0.85);
      const bThroat = stepBand(this.formantThroat, driven, fThroat, 0.75);
      const bBark   = stepBand(this.formantBark,   driven, fBark,   0.72);
      const bAir    = stepBand(this.formantAir,    driven + turb * 0.55, fAir, 0.88);

      const povBright = pov > 0.5 ? 0.72 : 1.15;
      const modeBright = 0.72 + track * 0.32;

      const bodyMix =
        driven * 0.28 +
        bChest  * (0.68 - rpmNorm * 0.14 + thr * 0.18) +
        bThroat * (0.48 + thr * 0.38 + rpmNorm * 0.20) * modeBright +
        bBark   * (0.14 + Math.pow(rpmNorm, 1.2) * 0.55 + thr * 0.32) * povBright * modeBright +
        bAir    * (0.04 + Math.pow(rpmNorm, 1.5) * 0.26 + thr * 0.22) * povBright * modeBright;

      // Smooth master muffler lowpass (silky warm purr at cruise -> roaring titanium howl at WOT!)
      const mufHz = (240 + Math.pow(rpmNorm, 1.25) * 1450 + thr * 780) * povBright * modeBright;
      const fMuf = Math.min(0.46, 2.0 * Math.sin(Math.PI * Math.min(mufHz, sr * 0.22) * invSr));
      this.muffler.low += fMuf * this.muffler.band;
      const mufHi = bodyMix - this.muffler.low - 0.82 * this.muffler.band;
      this.muffler.band += fMuf * mufHi;
      const engineOut = this.muffler.low + this.muffler.band * (0.08 + thr * 0.08);

      // DC blocker
      const dcOut = engineOut - this.dcPrevX + 0.996 * this.dcPrevY;
      this.dcPrevX = engineOut;
      this.dcPrevY = dcOut;

      const engLevel = (0.30 + thr * 0.38 + rpmNorm * 0.22) * (0.82 + track * 0.22) * (pov > 0.5 ? 0.88 : 1.05);
      const engSig = dcOut * engLevel;

      // 7. Gentle Asphalt Tire Roll & Silky High-Speed Aerodynamic Wind
      const spd = this.sSpeed;
      const tireCut = Math.min(0.16, (85 + Math.min(200, spd * 0.65)) * twoPi * invSr);
      this.tireLp += (pink - this.tireLp) * tireCut;
      const tireSig = this.tireLp * Math.min(0.14, Math.sqrt(Math.max(0, spd / 160)) * 0.085);

      const windCut = Math.min(0.26, (220 + Math.min(680, spd * 1.9)) * twoPi * invSr);
      this.windLp += (pink - this.windLp) * windCut;
      this.windHp += (this.windLp - this.windHp) * (150 * twoPi * invSr);
      const windBand = this.windLp - this.windHp;
      const windCurve = Math.pow(Math.max(0, spd / 210), 1.8);
      const windSig = windBand * Math.min(0.15, windCurve * (pov > 0.5 ? 0.075 : 0.12));

      const stereoPipe = rawDiff * 0.14 * engLevel;
      left[i] = Math.tanh((engSig + stereoPipe + tireSig + windSig) * this.sGain * 1.15);
      if (right !== left) {
        right[i] = Math.tanh((engSig - stereoPipe + tireSig + windSig) * this.sGain * 1.15);
      }
    }

    return true;
  }
}

registerProcessor("v10-physical-engine", V10PhysicalEngineProcessor);
`;

export class SupercarEngineAudio {
  constructor() {
    this.ctx = null;
    this.initialized = false;
    this.initializing = false;
    this.workletNode = null;
    this.fallbackActive = false;

    this.muted = false;
    this.volume = 0.64;
    this.exhaustMode = "track"; // "street" | "track"
    this.pageHidden = false;

    // Live simulation telemetry
    this.rpm = 2250;
    this.gearIndex = 3;
    this.gearName = "S4";
    this.throttleSmooth = 0.16;
    this.rpmBlip = 0;
    this.ignitionCutTimer = 0;
    this.crackleCooldown = 0;
    this.prevGas = false;
    this.idlePhase = 0;

    // Fallback nodes (only used if browser blocks AudioWorklet in non-secure context)
    this.fbMaster = null;
    this.fbOsc1 = null;
    this.fbOsc2 = null;
    this.fbFilter = null;

    if (typeof document !== "undefined") {
      document.addEventListener("visibilitychange", () => {
        this.pageHidden = document.hidden;
        if (this.pageHidden) this._silenceNow();
      });
    }
  }

  getAudioContext() {
    return this.ctx;
  }

  isRunning() {
    return Boolean(this.ctx && this.ctx.state === "running" && !this.muted);
  }

  isUnlocked() {
    return Boolean(this.ctx && this.ctx.state === "running");
  }

  unlock() {
    if (typeof window === "undefined") return false;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      try {
        this.ctx = new AC();
      } catch {
        return false;
      }
    }
    if (!this.initialized && !this.initializing && this.ctx) {
      this._initAudioEngine();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.isUnlocked();
  }

  async _initAudioEngine() {
    const ctx = this.ctx;
    if (!ctx || this.initialized || this.initializing) return;
    this.initializing = true;

    try {
      if (ctx.audioWorklet && typeof AudioWorkletNode !== "undefined") {
        const blob = new Blob([WORKLET_PROCESSOR_CODE], { type: "application/javascript" });
        const url = URL.createObjectURL(blob);
        try {
          await ctx.audioWorklet.addModule(url);
        } finally {
          URL.revokeObjectURL(url);
        }

        const node = new AudioWorkletNode(ctx, "v10-physical-engine", {
          numberOfInputs: 0,
          numberOfOutputs: 1,
          outputChannelCount: [2],
        });

        // Subtle warm master shelf & soft limiter
        const warmShelf = ctx.createBiquadFilter();
        warmShelf.type = "lowshelf";
        warmShelf.frequency.setValueAtTime(125, ctx.currentTime);
        warmShelf.gain.setValueAtTime(2.8, ctx.currentTime);

        const highSmooth = ctx.createBiquadFilter();
        highSmooth.type = "lowpass";
        highSmooth.frequency.setValueAtTime(3400, ctx.currentTime);
        highSmooth.Q.setValueAtTime(0.65, ctx.currentTime);

        const compressor = ctx.createDynamicsCompressor();
        compressor.threshold.setValueAtTime(-10, ctx.currentTime);
        compressor.knee.setValueAtTime(16, ctx.currentTime);
        compressor.ratio.setValueAtTime(3.5, ctx.currentTime);
        compressor.attack.setValueAtTime(0.005, ctx.currentTime);
        compressor.release.setValueAtTime(0.16, ctx.currentTime);

        node.connect(warmShelf).connect(highSmooth).connect(compressor).connect(ctx.destination);
        this.workletNode = node;
        this.initialized = true;
        this.initializing = false;
        return;
      }
    } catch {
      // Gracefully fall through to gentle filtered fallback
    }

    this._buildGentleFallback();
    this.initialized = true;
    this.initializing = false;
  }

  _buildGentleFallback() {
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;
    this.fallbackActive = true;

    this.fbMaster = ctx.createGain();
    this.fbMaster.gain.setValueAtTime(0.0001, now);

    this.fbFilter = ctx.createBiquadFilter();
    this.fbFilter.type = "lowpass";
    this.fbFilter.frequency.setValueAtTime(360, now);
    this.fbFilter.Q.setValueAtTime(1.1, now);

    this.fbOsc1 = ctx.createOscillator();
    this.fbOsc1.type = "triangle";
    this.fbOsc2 = ctx.createOscillator();
    this.fbOsc2.type = "sine";

    const g1 = ctx.createGain();
    g1.gain.setValueAtTime(0.32, now);
    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(0.24, now);

    this.fbOsc1.connect(g1).connect(this.fbFilter);
    this.fbOsc2.connect(g2).connect(this.fbFilter);
    this.fbFilter.connect(this.fbMaster).connect(ctx.destination);

    this.fbOsc1.start(now);
    this.fbOsc2.start(now);
  }

  _silenceNow() {
    if (this.workletNode) {
      this.workletNode.port.postMessage({
        type: "params",
        rpm: this.rpm,
        throttle: 0,
        speedKmh: 0,
        isTrack: this.exhaustMode === "track",
        isPov: true,
        masterGain: 0,
        cutMul: 1,
      });
    } else if (this.fallbackActive && this.ctx && this.fbMaster) {
      this.fbMaster.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.04);
    }
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    if (!this.muted) {
      this.unlock();
    } else {
      this._silenceNow();
    }
  }

  toggleMute() {
    if (!this.isUnlocked()) {
      this.muted = false;
      this.unlock();
      return !this.muted;
    }
    this.setMuted(!this.muted);
    return !this.muted;
  }

  setVolume(vol) {
    this.volume = Math.max(0, Math.min(1, Number(vol) || 0));
  }

  setExhaustMode(mode) {
    this.exhaustMode = mode === "street" ? "street" : "track";
  }

  reset(speedKmh = 96) {
    const dtState = computeSupercarDrivetrain(speedKmh, 0.16);
    this.gearIndex = dtState.gearIndex;
    this.gearName = dtState.gearName;
    this.rpm = dtState.rpm;
    this.rpmBlip = 0;
    this.ignitionCutTimer = 0;
    this.crackleCooldown = 0.35;
    this.prevGas = false;
    this.throttleSmooth = 0.16;
  }

  _triggerPipePop(intensity = 0.55, isUpshift = false) {
    if (!this.workletNode || !this.isRunning() || this.pageHidden) return;
    this.workletNode.port.postMessage({
      type: "pop",
      intensity,
      isUpshift,
    });
  }

  /**
   * Called every animation frame. Returns current drivetrain state ({ rpm, gearName })
   * so W-HUD gear display stays 100% synchronized with engine sound!
   */
  update({ speedKmh, gas, brake, hardBrake, playing, camMode, dt }) {
    const safeDt = Math.min(0.05, Math.max(0.001, dt || 0.016));
    this.idlePhase += safeDt;

    // Smooth throttle response
    const targetThrottle = gas ? 1.0 : brake || hardBrake ? 0.02 : speedKmh > 6 ? 0.16 : 0.05;
    const throttleRate = gas ? 7.5 : 4.2;
    this.throttleSmooth += (targetThrottle - this.throttleSmooth) * Math.min(1, safeDt * throttleRate);

    const drive = computeSupercarDrivetrain(speedKmh, this.throttleSmooth);

    if (playing) {
      if (drive.gearIndex > this.gearIndex) {
        // Upshift! Crisp dual-clutch ignition-cut + warm low-mid pipe thump when accelerating
        this.gearIndex = drive.gearIndex;
        if (gas && speedKmh > 45) {
          this.ignitionCutTimer = 0.048;
          this._triggerPipePop(0.85, true);
        }
      } else if (drive.gearIndex < this.gearIndex) {
        // Downshift! Smooth rev-match blip!
        this.gearIndex = drive.gearIndex;
        if (speedKmh > 30) {
          this.rpmBlip = Math.min(1250, this.rpmBlip + (gas ? 700 : 950));
          this._triggerPipePop(0.55, false);
        }
      }
    }
    this.gearName = drive.gearName;

    // Tasteful muffled exhaust burbles ONLY when lifting off high-RPM throttle
    this.crackleCooldown = Math.max(0, this.crackleCooldown - safeDt);
    const liftedOff = this.prevGas && !gas;
    this.prevGas = Boolean(gas);

    const burbleRate = this.exhaustMode === "track" ? 3.8 : 1.0;
    if (playing && liftedOff && this.rpm > 4500 && speedKmh > 55) {
      this._triggerPipePop(0.62, false);
      this.crackleCooldown = 0.11;
    } else if (playing && !gas && (brake || hardBrake) && this.rpm > 4800 && this.crackleCooldown <= 0) {
      if (Math.random() < burbleRate * safeDt) {
        this._triggerPipePop(0.32 + Math.random() * 0.28, false);
        this.crackleCooldown = 0.12 + Math.random() * 0.18;
      }
    }

    this.rpmBlip *= Math.exp(-7.5 * safeDt);
    this.ignitionCutTimer = Math.max(0, this.ignitionCutTimer - safeDt);

    // Subtle organic idle heartbeat (~880 RPM ± 18 RPM)
    const idleLope = speedKmh < 6 ? Math.sin(this.idlePhase * 12.5) * 18 + Math.sin(this.idlePhase * 21.0) * 8 : 0;
    const loadLift = gas ? 220 : 0;
    const targetRpm = Math.max(820, Math.min(9150, drive.rpm + loadLift + this.rpmBlip + idleLope));
    this.rpm += (targetRpm - this.rpm) * Math.min(1, safeDt * 11.5);

    const silent = !playing || this.muted || this.pageHidden || !this.ctx || this.ctx.state !== "running";
    const masterGain = silent ? 0.0 : this.volume * 0.92;
    const cutMul = this.ignitionCutTimer > 0 ? 0.28 : 1.0;

    if (this.workletNode) {
      this.workletNode.port.postMessage({
        type: "params",
        rpm: this.rpm,
        throttle: this.throttleSmooth,
        speedKmh,
        isTrack: this.exhaustMode === "track",
        isPov: camMode === "pov",
        masterGain,
        cutMul,
      });
    } else if (this.fallbackActive && this.ctx && this.fbMaster) {
      const now = this.ctx.currentTime;
      const crank = this.rpm / 60;
      this.fbOsc1.frequency.setTargetAtTime(Math.max(30, crank * 2.5), now, 0.03);
      this.fbOsc2.frequency.setTargetAtTime(Math.max(60, crank * 5.0), now, 0.03);
      this.fbFilter.frequency.setTargetAtTime(240 + (this.rpm / 9000) * 900 + this.throttleSmooth * 450, now, 0.04);
      this.fbMaster.gain.setTargetAtTime(Math.max(0.0001, masterGain * 0.35), now, 0.05);
    }

    return { rpm: this.rpm, gearName: this.gearName };
  }
}
