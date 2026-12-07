import { TL, smoother } from '../timeline.js';

function makeImpulse(ctx, seconds, decay) {
  const rate = ctx.sampleRate;
  const len = Math.floor(rate * seconds);
  const buf = ctx.createBuffer(2, len, rate);
  for (let ch = 0; ch < 2; ch++) {
    const data = buf.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < len; i++) {
      const t = i / len;
      const white = Math.random() * 2 - 1;
      lp += (white - lp) * (0.55 - 0.35 * t); // darker tail
      data[i] = lp * Math.pow(1 - t, decay);
    }
  }
  return buf;
}

/** A small synthesized music box: plucked tines, a wooden-box reverb, and ratchet clicks. */
export class MusicBoxAudio {
  constructor(score) {
    this.score = score;
    this.ctx = null;
    this.muted = false;
    this.t0 = 0;
    this.cursor = 0; // notes already scheduled
    this.timer = null;
  }

  get running() { return !!this.ctx && this.ctx.state === 'running'; }

  /** Call from a user gesture. Returns the timeline time at the moment of starting. */
  start() {
    const AC = window.AudioContext || window.webkitAudioContext;
    const ctx = new AC({ latencyHint: 'interactive' });
    this.ctx = ctx;
    this._graph(ctx);
    this.t0 = ctx.currentTime + 0.06;
    this._ratchet();
    this.timer = setInterval(() => this._schedule(), 90);
    this._schedule();
    return 0;
  }

  _graph(ctx) {
    this.master = ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 0.9;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -15; comp.knee.value = 20; comp.ratio.value = 3;
    comp.attack.value = 0.004; comp.release.value = 0.22;
    this.master.connect(comp);
    comp.connect(ctx.destination);

    this.bus = ctx.createGain();
    // box body: a little low-mid warmth before the room
    const body = ctx.createBiquadFilter();
    body.type = 'peaking'; body.frequency.value = 420; body.Q.value = 0.9; body.gain.value = 2.5;
    this.bus.connect(body);
    const dry = ctx.createGain(); dry.gain.value = 0.8;
    body.connect(dry); dry.connect(this.master);
    const reverb = ctx.createConvolver();
    reverb.buffer = makeImpulse(ctx, 2.4, 2.6);
    const wet = ctx.createGain(); wet.gain.value = 0.3;
    body.connect(reverb); reverb.connect(wet); wet.connect(this.master);

    const n = ctx.sampleRate * 0.25;
    this.noise = ctx.createBuffer(1, n, ctx.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  }

  setMuted(m) {
    this.muted = m;
    if (this.ctx) this.master.gain.setTargetAtTime(m ? 0 : 0.9, this.ctx.currentTime, 0.05);
  }

  now() { return this.ctx.currentTime - this.t0; }

  stop() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
    this.cursor = 0;
    if (this.ctx) this.ctx.close();
    this.ctx = null;
  }

  _schedule() {
    if (!this.ctx) return;
    const horizon = this.now() + 0.4;
    const { notes, loopSeconds } = this.score;
    // notes are stored sorted by t; schedule whole loops until we pass the horizon
    for (;;) {
      const loop = Math.floor(this.cursor / notes.length);
      const note = notes[this.cursor % notes.length];
      const when = TL.musicStart + note.t + loop * loopSeconds;
      if (when > horizon) break;
      if (when > this.now() - 0.05) this._note(this.t0 + when, note.midi, note.vel);
      this.cursor++;
    }
  }

  _note(when, midi, vel) {
    const ctx = this.ctx;
    const f = 440 * Math.pow(2, (midi - 69) / 12);
    const out = ctx.createGain();
    out.gain.value = vel * 0.5;
    out.connect(this.bus);
    const life = Math.pow(523.25 / f, 0.4);
    // [frequency ratio, level, decay to -40 dB in seconds]
    const partials = [
      [1.0, 1.0, 2.6],
      [1.0032, 0.4, 2.3],
      [2.0, 0.14, 1.1],
      [5.43, 0.09, 0.16],
      [9.2, 0.04, 0.07],
    ];
    for (const [ratio, level, decay] of partials) {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = f * ratio;
      const g = ctx.createGain();
      const a = when + 0.003;
      g.gain.setValueAtTime(0, when);
      g.gain.linearRampToValueAtTime(level, a);
      g.gain.setTargetAtTime(0, a, (decay * life) / 4.6);
      osc.connect(g); g.connect(out);
      osc.start(when);
      osc.stop(a + decay * life + 0.1);
    }
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass'; bp.frequency.value = Math.min(10000, f * 7); bp.Q.value = 1.4;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.3, when);
    ng.gain.exponentialRampToValueAtTime(0.0001, when + 0.035);
    src.connect(bp); bp.connect(ng); ng.connect(out);
    src.start(when, Math.random() * 0.1); src.stop(when + 0.05);
  }

  /** Winding ratchet: clicks at equal crank angles, so they bunch up as the key speeds up. */
  _ratchet() {
    const clicks = 26;
    const at = (j) => {
      let lo = 0, hi = 1;
      for (let i = 0; i < 24; i++) { const mid = (lo + hi) / 2; if (smoother(mid) < j / clicks) lo = mid; else hi = mid; }
      return this.t0 + TL.keyStart + TL.keyDur * (lo + hi) / 2;
    };
    for (let j = 1; j < clicks; j++) this._click(at(j), 0.05 + 0.03 * (j % 3));
    this._thump(this.t0 + TL.lidStart + TL.lidDur * 0.97);
  }

  _click(when, gain) {
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass'; bp.frequency.value = 2600 + Math.random() * 500; bp.Q.value = 3.2;
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain, when);
    g.gain.exponentialRampToValueAtTime(0.0001, when + 0.03);
    src.connect(bp); bp.connect(g); g.connect(this.bus);
    src.start(when, Math.random() * 0.2); src.stop(when + 0.04);
    const ping = ctx.createOscillator();
    ping.type = 'triangle'; ping.frequency.value = 3300 + Math.random() * 300;
    const pg = ctx.createGain();
    pg.gain.setValueAtTime(gain * 0.35, when);
    pg.gain.exponentialRampToValueAtTime(0.0001, when + 0.05);
    ping.connect(pg); pg.connect(this.bus);
    ping.start(when); ping.stop(when + 0.06);
  }

  /** Soft wooden knock as the lid settles open. */
  _thump(when) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(150, when);
    osc.frequency.exponentialRampToValueAtTime(62, when + 0.12);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(0.22, when + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, when + 0.22);
    osc.connect(g); g.connect(this.bus);
    osc.start(when); osc.stop(when + 0.25);
  }
}
