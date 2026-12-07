// 纯 Web Audio API 实时合成器 —— 零外部音频文件
// 环境层：50Hz 日光灯电流嗡鸣 / 暗房深沉底噪
// 心理微恐点缀：日光灯频闪滋啦、老电话听筒电流语音（音量克制，零突发爆音）
// 交互反馈：脚步、铁皮柜滑轨、转盘拨号、磁带舱、示波器谐振、保险丝电火花、防盗门晨光和弦
export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.ready = false;
    this.scopeNodes = null;
    this.volume = 0.85;
  }

  /** 必须在用户手势（点击「进入 404 室」）之后调用 */
  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = (this.ctx = new AC());

    this.master = ctx.createGain();
    this.master.gain.value = this.muted ? 0 : this.volume;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -20;
    comp.knee.value = 18;
    comp.ratio.value = 5;
    comp.attack.value = 0.005;
    comp.release.value = 0.25;
    this.master.connect(comp);
    comp.connect(ctx.destination);

    this.white = this._noiseBuffer(2, 'white');
    this.brown = this._noiseBuffer(4, 'brown');
    this._startAmbience();
    this.ready = true;
  }

  _noiseBuffer(sec, kind) {
    const ctx = this.ctx;
    const len = Math.floor(ctx.sampleRate * sec);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      if (kind === 'brown') {
        last = (last + 0.02 * w) / 1.02;
        d[i] = last * 3.5;
      } else {
        d[i] = w;
      }
    }
    return buf;
  }

  setMuted(m) {
    this.muted = m;
    if (this.master) this.master.gain.setTargetAtTime(m ? 0 : this.volume, this.ctx.currentTime, 0.05);
  }

  // ---------- 基础发声单元 ----------
  _noise({ dur = 0.2, type = 'lowpass', freq = 800, q = 1, gain = 0.2, attack = 0.005, when = 0, freqEnd = null, buf = null, dest = null }) {
    const ctx = this.ctx;
    if (!ctx) return;
    const t = ctx.currentTime + when;
    const src = ctx.createBufferSource();
    src.buffer = buf || this.white;
    src.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.setValueAtTime(freq, t);
    if (freqEnd) f.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t + dur);
    f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f);
    f.connect(g);
    g.connect(dest || this.master);
    src.start(t, Math.random() * 1.5);
    src.stop(t + dur + 0.05);
  }

  _tone({ freq = 440, dur = 0.2, type = 'sine', gain = 0.2, attack = 0.005, when = 0, freqEnd = null, dest = null }) {
    const ctx = this.ctx;
    if (!ctx) return;
    const t = ctx.currentTime + when;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (freqEnd) o.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(dest || this.master);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  // ---------- 环境层 ----------
  _startAmbience() {
    const ctx = this.ctx;

    // 50Hz 市电嗡鸣
    const hum = ctx.createGain();
    hum.gain.value = 0;
    hum.connect(this.master);
    [[50, 0.5], [100, 0.32], [150, 0.1], [250, 0.04]].forEach(([f, g]) => {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = f;
      const og = ctx.createGain();
      og.gain.value = g;
      o.connect(og);
      og.connect(hum);
      o.start();
    });
    this.hum = hum;

    // 日光灯镇流器高频嘶声
    const bz = ctx.createOscillator();
    bz.type = 'sawtooth';
    bz.frequency.value = 100;
    const bzf = ctx.createBiquadFilter();
    bzf.type = 'bandpass';
    bzf.frequency.value = 2400;
    bzf.Q.value = 1.2;
    const bzg = ctx.createGain();
    bzg.gain.value = 0;
    bz.connect(bzf);
    bzf.connect(bzg);
    bzg.connect(this.master);
    bz.start();
    this.buzz = bzg;

    // 房间空气底噪
    const air = ctx.createBufferSource();
    air.buffer = this.brown;
    air.loop = true;
    const af = ctx.createBiquadFilter();
    af.type = 'lowpass';
    af.frequency.value = 420;
    const ag = ctx.createGain();
    ag.gain.value = 0.05;
    air.connect(af);
    af.connect(ag);
    ag.connect(this.master);
    air.start();
    this.air = ag;

    // 暗房低沉压迫感
    const rum = ctx.createBufferSource();
    rum.buffer = this.brown;
    rum.loop = true;
    rum.playbackRate.value = 0.6;
    const rf = ctx.createBiquadFilter();
    rf.type = 'lowpass';
    rf.frequency.value = 110;
    const rg = ctx.createGain();
    rg.gain.value = 0;
    rum.connect(rf);
    rf.connect(rg);
    rg.connect(this.master);
    rum.start();
    this.rumble = rg;
  }

  setLighting(mainOn) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.hum.gain.setTargetAtTime(mainOn ? 0.055 : 0.012, t, 0.3);
    this.buzz.gain.setTargetAtTime(mainOn ? 0.012 : 0, t, 0.2);
    this.air.gain.setTargetAtTime(mainOn ? 0.05 : 0.085, t, 0.5);
  }

  setDarkroom(mix) {
    if (!this.ctx) return;
    this.rumble.gain.setTargetAtTime(0.015 + mix * 0.17, this.ctx.currentTime, 0.6);
  }

  // ---------- 交互音效 ----------
  play(name, o = {}) {
    if (!this.ctx) return;
    const fn = this['s_' + name];
    if (fn) fn.call(this, o);
  }

  s_step() {
    this._noise({ dur: 0.09, type: 'lowpass', freq: 520 + Math.random() * 180, gain: 0.15 });
    this._tone({ freq: 70 + Math.random() * 20, dur: 0.08, gain: 0.09 });
  }
  s_click() {
    this._tone({ freq: 1900, dur: 0.03, gain: 0.06, type: 'square' });
    this._noise({ dur: 0.03, type: 'highpass', freq: 2500, gain: 0.05 });
  }
  s_wheel() {
    this._noise({ dur: 0.05, type: 'bandpass', freq: 2600, q: 3, gain: 0.12 });
    this._tone({ freq: 900, dur: 0.03, gain: 0.04, type: 'triangle' });
  }
  s_latch() {
    this._tone({ freq: 180, dur: 0.12, gain: 0.18, type: 'square' });
    this._tone({ freq: 247, dur: 0.1, gain: 0.1, type: 'square', when: 0.01 });
    this._noise({ dur: 0.12, type: 'bandpass', freq: 900, q: 1.5, gain: 0.2 });
  }
  s_dial(o) {
    const n = o.n || 1;
    for (let i = 0; i < n; i++) {
      this._noise({ dur: 0.035, type: 'bandpass', freq: 2200, q: 2, gain: 0.14, when: i * 0.09 });
    }
    this._noise({ dur: 0.35, type: 'bandpass', freq: 1400, q: 4, gain: 0.05, when: n * 0.09 });
    this._tone({ freq: 320, dur: 0.06, gain: 0.08, type: 'triangle', when: n * 0.09 + 0.3 });
  }
  s_slide() {
    this._noise({ dur: 2.4, type: 'bandpass', freq: 240, q: 1.2, gain: 0.5, attack: 0.15, freqEnd: 160 });
    this._noise({ dur: 2.4, type: 'highpass', freq: 3000, gain: 0.05, attack: 0.2 });
    this._tone({ freq: 52, dur: 2.2, gain: 0.22, type: 'sawtooth', attack: 0.2 });
    this._noise({ dur: 0.25, type: 'lowpass', freq: 300, gain: 0.6, when: 2.3 });
    this._tone({ freq: 48, dur: 0.4, gain: 0.3, when: 2.3 });
  }
  s_drawer() {
    this._noise({ dur: 0.3, type: 'bandpass', freq: 700, q: 1, gain: 0.18, attack: 0.02 });
    this._noise({ dur: 0.08, type: 'lowpass', freq: 400, gain: 0.35, when: 0.28 });
  }
  s_switch() {
    this._noise({ dur: 0.05, type: 'bandpass', freq: 1800, q: 2, gain: 0.3 });
    this._tone({ freq: 140, dur: 0.07, gain: 0.18, type: 'square' });
  }
  s_spark() {
    for (let i = 0; i < 5; i++) {
      this._noise({
        dur: 0.03 + Math.random() * 0.04,
        type: 'highpass',
        freq: 3000 + Math.random() * 3000,
        gain: 0.22,
        when: i * 0.07 + Math.random() * 0.03
      });
    }
    this._tone({ freq: 100, dur: 0.4, gain: 0.1, type: 'sawtooth' });
  }
  s_pickup() {
    this._tone({ freq: 660, dur: 0.12, gain: 0.09, type: 'triangle' });
    this._tone({ freq: 990, dur: 0.18, gain: 0.07, type: 'triangle', when: 0.09 });
  }
  s_paper() {
    this._noise({ dur: 0.22, type: 'highpass', freq: 1800, gain: 0.06, attack: 0.05 });
  }
  s_error() {
    this._tone({ freq: 120, dur: 0.14, gain: 0.16, type: 'square' });
    this._tone({ freq: 98, dur: 0.2, gain: 0.16, type: 'square', when: 0.14 });
  }
  s_uvOn() {
    this._noise({ dur: 0.02, type: 'highpass', freq: 4000, gain: 0.12 });
    this._tone({ freq: 5200, dur: 0.5, gain: 0.012, attack: 0.1 });
  }
  s_uvOff() {
    this._noise({ dur: 0.02, type: 'highpass', freq: 4000, gain: 0.1 });
  }
  s_tapeClunk() {
    this._noise({ dur: 0.06, type: 'lowpass', freq: 900, gain: 0.4 });
    this._tone({ freq: 160, dur: 0.08, gain: 0.14, type: 'square', when: 0.05 });
  }
  s_tapeHiss(dur = 6) {
    this._noise({ dur, type: 'highpass', freq: 4200, gain: 0.035, attack: 0.3 });
    this._noise({ dur, type: 'bandpass', freq: 320, q: 0.8, gain: 0.05, attack: 0.3 });
  }
  s_solve() {
    [523, 659, 784].forEach((f, i) => this._tone({ freq: f, dur: 0.55, gain: 0.06, type: 'triangle', when: i * 0.11 }));
  }
  s_flicker() {
    this._noise({ dur: 0.08, type: 'highpass', freq: 3500, gain: 0.06 });
    this._tone({ freq: 100, dur: 0.15, gain: 0.04, type: 'sawtooth' });
  }
  s_thud() {
    this._tone({ freq: 60, dur: 0.3, gain: 0.32 });
    this._noise({ dur: 0.15, type: 'lowpass', freq: 200, gain: 0.3 });
  }
  s_creak() {
    this._tone({ freq: 180, dur: 1.3, gain: 0.06, type: 'sawtooth', attack: 0.2, freqEnd: 90 });
  }
  s_powerOn() {
    this._tone({ freq: 50, dur: 1.4, gain: 0.3, type: 'sawtooth', attack: 0.5 });
    this._tone({ freq: 100, dur: 1.4, gain: 0.16, attack: 0.6 });
    this._noise({ dur: 1.2, type: 'bandpass', freq: 500, q: 0.8, gain: 0.08, attack: 0.4 });
  }
  s_doorOpen() {
    this.s_creak();
    [196, 247, 294, 392, 494].forEach((f, i) =>
      this._tone({ freq: f, dur: 3.6, gain: 0.055, attack: 0.8, when: 0.5 + i * 0.12 })
    );
    this._noise({ dur: 3.6, type: 'bandpass', freq: 600, q: 0.6, gain: 0.045, attack: 1.2, when: 0.4 });
  }

  /** 老式电话听筒里的电流语音（低音量、无突发爆音） */
  phoneVoice(dur = 5.2) {
    const ctx = this.ctx;
    if (!ctx) return;
    const t0 = ctx.currentTime + 0.25;
    this._noise({ dur, type: 'bandpass', freq: 1800, q: 0.7, gain: 0.045, attack: 0.25, when: 0.25 });
    let t = 0.35;
    while (t < dur - 0.4) {
      const len = 0.12 + Math.random() * 0.22;
      const f0 = 110 + Math.random() * 70;
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(f0, t0 + t);
      o.frequency.linearRampToValueAtTime(f0 * (0.85 + Math.random() * 0.3), t0 + t + len);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 600 + Math.random() * 1400;
      bp.Q.value = 4;
      const bp2 = ctx.createBiquadFilter();
      bp2.type = 'bandpass';
      bp2.frequency.value = 1400 + Math.random() * 1200;
      bp2.Q.value = 6;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t0 + t);
      g.gain.linearRampToValueAtTime(0.085, t0 + t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + t + len);
      o.connect(bp);
      o.connect(bp2);
      bp.connect(g);
      bp2.connect(g);
      g.connect(this.master);
      o.start(t0 + t);
      o.stop(t0 + t + len + 0.05);
      t += len + 0.04 + Math.random() * 0.12;
    }
  }

  /** 示波器调频谐振音：旋钮越接近目标越纯净，锁定后转为稳定和声 */
  scopeTone(on, freq = 74, phase = 3, locked = false) {
    const ctx = this.ctx;
    if (!ctx) return;
    if (!on) {
      if (this.scopeNodes) {
        const n = this.scopeNodes;
        n.g.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.05);
        this.scopeNodes = null;
        setTimeout(() => {
          try {
            n.o.stop();
            n.o2.stop();
          } catch (e) {
            /* 已停止 */
          }
        }, 400);
      }
      return;
    }
    if (!this.scopeNodes) {
      const o = ctx.createOscillator();
      o.type = 'sine';
      const o2 = ctx.createOscillator();
      o2.type = 'triangle';
      const g = ctx.createGain();
      g.gain.value = 0.0001;
      o.connect(g);
      o2.connect(g);
      g.connect(this.master);
      o.start();
      o2.start();
      this.scopeNodes = { o, o2, g };
    }
    const f = 180 + (freq - 60) * 6;
    const n = this.scopeNodes;
    n.o.frequency.setTargetAtTime(f, ctx.currentTime, 0.03);
    n.o2.frequency.setTargetAtTime(f * 1.5 + phase * 3, ctx.currentTime, 0.03);
    n.g.gain.setTargetAtTime(locked ? 0.016 : 0.04, ctx.currentTime, 0.06);
  }
}
