/**
 * 100% Procedural Web Audio API Soundscape (zero external copyrighted audio needed!):
 * - Deep raging North Atlantic ocean surf & swells
 * - Howling storm wind & rain pattering (automatically muffled via low-pass filter when entering cottage!)
 * - Cozy crackling wood stove hearth fire (fades in smoothly indoors!)
 * - Distant rolling thunder triggered with realistic acoustic delay after lightning flashes!
 */
export function createStormAudio() {
  let ctx = null;
  let masterGain = null;
  let stormFilter = null;
  let stormGain = null;
  let rainGain = null;
  let fireGain = null;
  let radioGain = null;
  let radioOn = false;
  let stormIntensity = 1.0;
  let fireScale = 1.0;
  let enabled = false;
  let volume = 0.65;

  function init() {
    if (ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    ctx = new AudioCtx();

    masterGain = ctx.createGain();
    masterGain.gain.value = 0.0;
    masterGain.connect(ctx.destination);

    // Generate 4 seconds of looping brown/pink noise buffer
    const sr = ctx.sampleRate;
    const len = sr * 4;
    const brownBuf = ctx.createBuffer(1, len, sr);
    const bData = brownBuf.getChannelData(0);
    let lastOut = 0.0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      bData[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = bData[i];
      bData[i] *= 3.2;
    }

    const whiteBuf = ctx.createBuffer(1, len, sr);
    const wData = whiteBuf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      wData[i] = Math.random() * 2 - 1;
    }

    // 1. Exterior Storm Surf + Wind chain (muffled smoothly when indoors!)
    stormFilter = ctx.createBiquadFilter();
    stormFilter.type = 'lowpass';
    stormFilter.frequency.value = 1800;

    stormGain = ctx.createGain();
    stormGain.gain.value = 0.52;
    stormFilter.connect(stormGain);
    stormGain.connect(masterGain);

    const oceanSrc = ctx.createBufferSource();
    oceanSrc.buffer = brownBuf;
    oceanSrc.loop = true;
    const oceanLP = ctx.createBiquadFilter();
    oceanLP.type = 'lowpass';
    oceanLP.frequency.value = 260;
    oceanSrc.connect(oceanLP);
    oceanLP.connect(stormFilter);
    oceanSrc.start();

    // Rain & Wind hiss
    const rainSrc = ctx.createBufferSource();
    rainSrc.buffer = whiteBuf;
    rainSrc.loop = true;
    const rainBP = ctx.createBiquadFilter();
    rainBP.type = 'bandpass';
    rainBP.frequency.value = 1450;
    rainBP.Q.value = 0.7;
    rainGain = ctx.createGain();
    rainGain.gain.value = 0.14;
    rainSrc.connect(rainBP);
    rainBP.connect(rainGain);
    rainGain.connect(stormFilter);
    rainSrc.start();

    // 2. Cozy Indoor Fireplace Rumble + Subtle Crackle
    const fireSrc = ctx.createBufferSource();
    fireSrc.buffer = brownBuf;
    fireSrc.loop = true;
    const fireBP = ctx.createBiquadFilter();
    fireBP.type = 'bandpass';
    fireBP.frequency.value = 180;
    fireBP.Q.value = 0.9;
    fireGain = ctx.createGain();
    fireGain.gain.value = 0.0;
    fireSrc.connect(fireBP);
    fireBP.connect(fireGain);
    fireGain.connect(masterGain);
    fireSrc.start();

    // 3. Vintage Tube Radio warm lo-fi nostalgic chord + vinyl crackle (toggled by clicking radio!)
    radioGain = ctx.createGain();
    radioGain.gain.value = 0.0;
    const radioBP = ctx.createBiquadFilter();
    radioBP.type = 'bandpass';
    radioBP.frequency.value = 1150;
    radioBP.Q.value = 1.4;
    radioBP.connect(radioGain);
    radioGain.connect(masterGain);

    // Warm mellow Cmaj7 lo-fi maritime beacon chord
    for (const freq of [261.63, 329.63, 392.0, 493.88]) {
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      const og = ctx.createGain();
      og.gain.value = 0.032;
      osc.connect(og);
      og.connect(radioBP);
      osc.start();
    }
    const staticSrc = ctx.createBufferSource();
    staticSrc.buffer = whiteBuf;
    staticSrc.loop = true;
    const sg = ctx.createGain();
    sg.gain.value = 0.04;
    staticSrc.connect(sg);
    sg.connect(radioBP);
    staticSrc.start();
  }

  function triggerThunder(intensity = 1.0) {
    if (!ctx || !enabled) return;
    // Realistic ~0.75s acoustic delay after distant lightning bolt
    const delay = 0.75;
    const now = ctx.currentTime + delay;
    const dur = 2.8;
    const sr = ctx.sampleRate;
    const buf = ctx.createBuffer(1, Math.floor(sr * dur), sr);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < d.length; i++) {
      const t = i / d.length;
      const env = Math.pow(1 - t, 1.8) * Math.min(1, t * 18);
      const w = Math.random() * 2 - 1;
      last = (last + 0.04 * w) / 1.04;
      d[i] = last * 5.0 * env;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 160;
    const g = ctx.createGain();
    g.gain.value = 0.55 * intensity;
    src.connect(lp);
    lp.connect(g);
    g.connect(stormFilter);
    src.start(now);
  }

  return {
    isEnabled: () => enabled,
    toggle() {
      init();
      if (!ctx) return false;
      if (ctx.state === 'suspended') ctx.resume();
      enabled = !enabled;
      const now = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setTargetAtTime(enabled ? volume : 0.0, now, 0.15);
      return enabled;
    },
    setVolume(v) {
      volume = v;
      if (ctx && enabled) {
        masterGain.gain.setTargetAtTime(volume, ctx.currentTime, 0.08);
      }
    },
    setStormIntensity(v) { stormIntensity = v; },
    setFireScale(v) { fireScale = v; },
    toggleRadio() {
      radioOn = !radioOn;
      if (radioOn && !enabled) {
        init();
        if (ctx && ctx.state === 'suspended') ctx.resume();
        enabled = true;
        if (masterGain) masterGain.gain.setTargetAtTime(volume, ctx.currentTime, 0.12);
      }
      return radioOn;
    },
    isRadioOn: () => radioOn,
    triggerThunder,
    update(interiorFactor, time) {
      if (!ctx || !enabled) return;
      const now = ctx.currentTime;
      const cutoff = 2200 * (1 - interiorFactor) + 340 * interiorFactor;
      stormFilter.frequency.setTargetAtTime(cutoff, now, 0.12);
      stormGain.gain.setTargetAtTime(0.52 * stormIntensity * (1 - interiorFactor * 0.58), now, 0.12);

      const crackle = 0.85 + 0.15 * Math.sin(time * 9.0) * Math.cos(time * 17.0);
      fireGain.gain.setTargetAtTime(interiorFactor * 0.36 * fireScale * crackle, now, 0.12);

      if (radioGain) {
        radioGain.gain.setTargetAtTime(radioOn ? (0.18 + interiorFactor * 0.45) : 0.0, now, 0.15);
      }
    },
  };
}
