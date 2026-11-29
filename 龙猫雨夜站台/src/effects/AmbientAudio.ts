import { RainLevel } from '../effects/RainSystem';

/**
 * 纯 Web Audio API 实时合成引擎：
 * - 环境雨声通道（rainMasterGain）：默认静音，由右下角「雨声」按钮独立开关
 * - 互动音效通道（sfxGain）：始终就绪，点击路灯 / 站牌 / 小龙猫 / 大龙猫 / 进站即刻触发声音反馈
 */
export class AmbientAudio {
  private ctx: AudioContext | null = null;
  private rainMasterGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private rainGain: GainNode | null = null;
  private patterFilter: BiquadFilterNode | null = null;
  private rainEnabled = false;
  private level: RainLevel = 'medium';

  // 昭和复古班车持续发动机 + 轮胎压水合成通道
  private busNodesReady = false;
  private busEngineGain: GainNode | null = null;
  private busEngineOsc1: OscillatorNode | null = null;
  private busEngineOsc2: OscillatorNode | null = null;
  private busEngineFilter: BiquadFilterNode | null = null;
  private busTireGain: GainNode | null = null;
  private busTireFilter: BiquadFilterNode | null = null;

  private ensureContext() {
    if (this.ctx) return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.ctx = new AudioCtx();

    // 独立交互音效总线（不受环境雨声静音影响）
    this.sfxGain = this.ctx.createGain();
    this.sfxGain.gain.value = 0.78;
    this.sfxGain.connect(this.ctx.destination);

    // 环境雨声总线（默认静音，由「雨声」按钮控制）
    this.rainMasterGain = this.ctx.createGain();
    this.rainMasterGain.gain.value = 0;
    this.rainMasterGain.connect(this.ctx.destination);

    // 2 秒循环粉红噪声缓冲区（模拟林间绵密雨声）
    const sampleRate = this.ctx.sampleRate;
    const length = sampleRate * 2;
    const buffer = this.ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0,
      b1 = 0,
      b2 = 0,
      b3 = 0,
      b4 = 0,
      b5 = 0,
      b6 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.969 * b2 + white * 0.153852;
      b3 = 0.8665 * b3 + white * 0.3104856;
      b4 = 0.55 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.016898;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.08;
      b6 = white * 0.115926;
    }

    const noiseSrc = this.ctx.createBufferSource();
    noiseSrc.buffer = buffer;
    noiseSrc.loop = true;

    const forestFilter = this.ctx.createBiquadFilter();
    forestFilter.type = 'lowpass';
    forestFilter.frequency.value = 1100;

    this.patterFilter = this.ctx.createBiquadFilter();
    this.patterFilter.type = 'bandpass';
    this.patterFilter.frequency.value = 2600;
    this.patterFilter.Q.value = 0.8;

    this.rainGain = this.ctx.createGain();
    this.rainGain.gain.value = 0.45;

    const patterGain = this.ctx.createGain();
    patterGain.gain.value = 0.22;

    noiseSrc.connect(forestFilter);
    forestFilter.connect(this.rainGain);
    this.rainGain.connect(this.rainMasterGain);

    noiseSrc.connect(this.patterFilter);
    this.patterFilter.connect(patterGain);
    patterGain.connect(this.rainMasterGain);

    noiseSrc.start();
  }

  private runSfx(fn: (ctx: AudioContext, out: GainNode, now: number) => void) {
    this.ensureContext();
    if (!this.ctx || !this.sfxGain) return;
    const ctx = this.ctx;
    const out = this.sfxGain;
    const invoke = () => fn(ctx, out, ctx.currentTime);
    if (ctx.state === 'suspended') {
      void ctx.resume().then(invoke);
    } else {
      invoke();
    }
  }

  public isEnabled() {
    return this.rainEnabled;
  }

  public async toggle(): Promise<boolean> {
    this.rainEnabled = !this.rainEnabled;
    if (this.rainEnabled) {
      this.ensureContext();
      if (this.ctx && this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }
      if (this.ctx && this.rainMasterGain) {
        this.rainMasterGain.gain.setTargetAtTime(0.55, this.ctx.currentTime, 0.25);
      }
      this.applyLevel();
    } else if (this.ctx && this.rainMasterGain) {
      this.rainMasterGain.gain.setTargetAtTime(0.0, this.ctx.currentTime, 0.2);
    }
    return this.rainEnabled;
  }

  public setRainLevel(level: RainLevel) {
    this.level = level;
    this.applyLevel();
  }

  private applyLevel() {
    if (!this.ctx || !this.rainGain || !this.patterFilter) return;
    const gain = this.level === 'light' ? 0.25 : this.level === 'medium' ? 0.48 : 0.78;
    const freq = this.level === 'light' ? 2100 : this.level === 'medium' ? 2600 : 3200;
    this.rainGain.gain.setTargetAtTime(gain, this.ctx.currentTime, 0.3);
    this.patterFilter.frequency.setTargetAtTime(freq, this.ctx.currentTime, 0.3);
  }

  /**
   * 播放短暂清脆伞面甩水声
   */
  public playUmbrellaShakeSplash() {
    this.runSfx((ctx, out, now) => {
      const dur = 0.34;
      const len = Math.floor(ctx.sampleRate * dur);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const env = Math.sin((i / len) * Math.PI);
        ch[i] = (Math.random() * 2 - 1) * env * 0.42;
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1700, now);
      filter.frequency.exponentialRampToValueAtTime(4200, now + dur);

      const g = ctx.createGain();
      g.gain.value = 0.32;

      src.connect(filter);
      filter.connect(g);
      g.connect(out);
      src.start(now);
    });
  }

  /**
   * 播放柔和复古班车进站三音提示音
   */
  public playBusArrivalChime() {
    this.runSfx((ctx, out, now) => {
      const notes = [523.25, 659.25, 783.99];
      notes.forEach((freq, idx) => {
        const t0 = now + idx * 0.14;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t0);
        gain.gain.setValueAtTime(0.001, t0);
        gain.gain.exponentialRampToValueAtTime(0.18, t0 + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.48);
        osc.connect(gain);
        gain.connect(out);
        osc.start(t0);
        osc.stop(t0 + 0.50);
      });
    });
  }

  /**
   * 1. 点击路灯：复古拉线开关清脆「咔嗒」机械音 + 开灯暖光微鸣
   */
  public playLampSwitch(on: boolean) {
    this.runSfx((ctx, out, now) => {
      // 清脆机械弹片噪声瞬态
      const snapDur = 0.022;
      const len = Math.floor(ctx.sampleRate * snapDur);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        ch[i] = (Math.random() * 2 - 1) * Math.exp((-i / len) * 6.5);
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buf;

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(on ? 2600 : 1550, now);
      bp.Q.value = 1.6;

      const nGain = ctx.createGain();
      nGain.gain.value = 0.55;
      noise.connect(bp);
      bp.connect(nGain);
      nGain.connect(out);
      noise.start(now);

      // 双段机械「咔-嗒」按键声
      const freqs = on ? [1320, 2180] : [1680, 880];
      freqs.forEach((f, i) => {
        const t0 = now + i * 0.032;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, t0);
        osc.frequency.exponentialRampToValueAtTime(f * 0.78, t0 + 0.045);
        gain.gain.setValueAtTime(0.001, t0);
        gain.gain.exponentialRampToValueAtTime(0.24, t0 + 0.005);
        gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.052);
        osc.connect(gain);
        gain.connect(out);
        osc.start(t0);
        osc.stop(t0 + 0.058);
      });

      // 开灯时极柔和的暖钨丝点亮微鸣
      if (on) {
        const glowOsc = ctx.createOscillator();
        const glowGain = ctx.createGain();
        glowOsc.type = 'sine';
        glowOsc.frequency.setValueAtTime(440, now + 0.03);
        glowOsc.frequency.exponentialRampToValueAtTime(554.37, now + 0.16);
        glowGain.gain.setValueAtTime(0.001, now + 0.03);
        glowGain.gain.exponentialRampToValueAtTime(0.08, now + 0.06);
        glowGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        glowOsc.connect(glowGain);
        glowGain.connect(out);
        glowOsc.start(now + 0.03);
        glowOsc.stop(now + 0.24);
      }
    });
  }

  /**
   * 2. 点击站牌：复古铁皮圆牌清脆「咣当」金属敲击与摇晃余韵
   */
  public playSignSway() {
    this.runSfx((ctx, out, now) => {
      // 短促金属敲击瞬态
      const tapDur = 0.024;
      const len = Math.floor(ctx.sampleRate * tapDur);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        ch[i] = (Math.random() * 2 - 1) * Math.exp((-i / len) * 8.0);
      }
      const tap = ctx.createBufferSource();
      tap.buffer = buf;
      const hp = ctx.createBiquadFilter();
      hp.type = 'bandpass';
      hp.frequency.setValueAtTime(2400, now);
      hp.Q.value = 2.0;
      const tapGain = ctx.createGain();
      tapGain.gain.value = 0.42;
      tap.connect(hp);
      hp.connect(tapGain);
      tapGain.connect(out);
      tap.start(now);

      // 铁皮站牌多层金属泛音共振（附带轻微摇晃颤音）
      const wobbleGain = ctx.createGain();
      wobbleGain.gain.setValueAtTime(1.0, now);
      wobbleGain.connect(out);

      const lfo = ctx.createOscillator();
      const lfoDepth = ctx.createGain();
      lfo.frequency.setValueAtTime(5.2, now);
      lfoDepth.gain.setValueAtTime(0.18, now);
      lfo.connect(lfoDepth);
      lfoDepth.connect(wobbleGain.gain);
      lfo.start(now);
      lfo.stop(now + 0.65);

      const partials = [
        { f0: 310, f1: 288, amp: 0.22, dur: 0.56, type: 'triangle' as OscillatorType },
        { f0: 545, f1: 525, amp: 0.14, dur: 0.42, type: 'sine' as OscillatorType },
        { f0: 890, f1: 860, amp: 0.09, dur: 0.28, type: 'sine' as OscillatorType },
      ];
      for (const p of partials) {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = p.type;
        osc.frequency.setValueAtTime(p.f0, now);
        osc.frequency.exponentialRampToValueAtTime(p.f1, now + p.dur);
        g.gain.setValueAtTime(0.001, now);
        g.gain.exponentialRampToValueAtTime(p.amp, now + 0.008);
        g.gain.exponentialRampToValueAtTime(0.001, now + p.dur);
        osc.connect(g);
        g.connect(wobbleGain);
        osc.start(now);
        osc.stop(now + p.dur + 0.03);
      }
    });
  }

  /**
   * 3. 点击小龙猫：俏皮软萌「啾啾！」高音奶声 + 轻盈弹性蹦跳音
   */
  public playChibiSqueak() {
    this.runSfx((ctx, out, now) => {
      // 轻盈小弹跳「啵！」
      const hopOsc = ctx.createOscillator();
      const hopGain = ctx.createGain();
      hopOsc.type = 'sine';
      hopOsc.frequency.setValueAtTime(340, now);
      hopOsc.frequency.exponentialRampToValueAtTime(640, now + 0.09);
      hopGain.gain.setValueAtTime(0.001, now);
      hopGain.gain.exponentialRampToValueAtTime(0.20, now + 0.015);
      hopGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      hopOsc.connect(hopGain);
      hopGain.connect(out);
      hopOsc.start(now);
      hopOsc.stop(now + 0.14);

      // 可爱双连软萌叫声「啾—啾！」
      const chirps = [
        { start: 0.02, fStart: 820, fPeak: 1380, fEnd: 1160, dur: 0.15, amp: 0.24 },
        { start: 0.17, fStart: 1020, fPeak: 1560, fEnd: 1340, dur: 0.13, amp: 0.18 },
      ];
      for (const c of chirps) {
        const t0 = now + c.start;
        const osc = ctx.createOscillator();
        const overtone = ctx.createOscillator();
        const g = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(c.fStart, t0);
        osc.frequency.exponentialRampToValueAtTime(c.fPeak, t0 + c.dur * 0.55);
        osc.frequency.exponentialRampToValueAtTime(c.fEnd, t0 + c.dur);

        overtone.type = 'triangle';
        overtone.frequency.setValueAtTime(c.fStart * 1.5, t0);
        overtone.frequency.exponentialRampToValueAtTime(c.fPeak * 1.5, t0 + c.dur * 0.55);

        const ovGain = ctx.createGain();
        ovGain.gain.value = 0.22;

        g.gain.setValueAtTime(0.001, t0);
        g.gain.exponentialRampToValueAtTime(c.amp, t0 + 0.018);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + c.dur);

        osc.connect(g);
        overtone.connect(ovGain);
        ovGain.connect(g);
        g.connect(out);

        osc.start(t0);
        overtone.start(t0);
        osc.stop(t0 + c.dur + 0.02);
        overtone.stop(t0 + c.dur + 0.02);
      }
    });
  }

  /**
   * 4. 点击大龙猫：毛绒圆肚弹性跳起「咚～」+ 憨厚温暖龙猫呲牙呼噜大笑声
   */
  public playTotoroGrinHop() {
    this.runSfx((ctx, out, now) => {
      // 圆滚滚弹跳低音「嘣～」
      const boingOsc = ctx.createOscillator();
      const boingGain = ctx.createGain();
      boingOsc.type = 'sine';
      boingOsc.frequency.setValueAtTime(86, now + 0.06);
      boingOsc.frequency.exponentialRampToValueAtTime(175, now + 0.18);
      boingOsc.frequency.exponentialRampToValueAtTime(108, now + 0.30);
      boingGain.gain.setValueAtTime(0.001, now + 0.06);
      boingGain.gain.exponentialRampToValueAtTime(0.32, now + 0.09);
      boingGain.gain.exponentialRampToValueAtTime(0.001, now + 0.33);
      boingOsc.connect(boingGain);
      boingGain.connect(out);
      boingOsc.start(now + 0.06);
      boingOsc.stop(now + 0.36);

      // 温暖低沉龙猫开心笑声「呜噜—呜噜—哈！」（经低通柔化，圆润憨厚）
      const warmLP = ctx.createBiquadFilter();
      warmLP.type = 'lowpass';
      warmLP.frequency.setValueAtTime(680, now);
      warmLP.Q.value = 1.2;
      warmLP.connect(out);

      const phrases = [
        { t: 0.14, f0: 148, f1: 196, dur: 0.19, amp: 0.28 },
        { t: 0.32, f0: 176, f1: 234, dur: 0.21, amp: 0.30 },
        { t: 0.52, f0: 158, f1: 204, dur: 0.28, amp: 0.25 },
      ];
      for (const ph of phrases) {
        const t0 = now + ph.t;
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const vib = ctx.createOscillator();
        const vibGain = ctx.createGain();
        const g = ctx.createGain();

        osc1.type = 'triangle';
        osc1.frequency.setValueAtTime(ph.f0, t0);
        osc1.frequency.exponentialRampToValueAtTime(ph.f1, t0 + ph.dur * 0.65);
        osc1.frequency.exponentialRampToValueAtTime(ph.f0 * 1.05, t0 + ph.dur);

        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(ph.f0 * 1.5, t0);
        osc2.frequency.exponentialRampToValueAtTime(ph.f1 * 1.5, t0 + ph.dur * 0.65);

        // 轻柔呼噜颤音
        vib.frequency.setValueAtTime(15.0, t0);
        vibGain.gain.setValueAtTime(5.5, t0);
        vib.connect(vibGain);
        vibGain.connect(osc1.frequency);

        const h2Gain = ctx.createGain();
        h2Gain.gain.value = 0.28;

        g.gain.setValueAtTime(0.001, t0);
        g.gain.exponentialRampToValueAtTime(ph.amp, t0 + 0.032);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + ph.dur);

        osc1.connect(g);
        osc2.connect(h2Gain);
        h2Gain.connect(g);
        g.connect(warmLP);

        osc1.start(t0);
        osc2.start(t0);
        vib.start(t0);
        osc1.stop(t0 + ph.dur + 0.03);
        osc2.stop(t0 + ph.dur + 0.03);
        vib.stop(t0 + ph.dur + 0.03);
      }
    });
  }

  /**
   * 5. 点击水洼：清脆空灵的水滴「叮咚」激起涟漪声
   */
  public playWaterPlop() {
    this.runSfx((ctx, out, now) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(1180, now + 0.085);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.24, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.connect(gain);
      gain.connect(out);
      osc.start(now);
      osc.stop(now + 0.16);
    });
  }

  /**
   * 6. 切换雨伞 / 大荷叶：轻快沙沙换叶或开伞清脆声
   */
  public playPropSwap(toLeaf: boolean) {
    this.runSfx((ctx, out, now) => {
      const dur = 0.22;
      const len = Math.floor(ctx.sampleRate * dur);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const env = Math.sin((i / len) * Math.PI);
        ch[i] = (Math.random() * 2 - 1) * env * 0.35;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buf;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(toLeaf ? 1400 : 2100, now);
      filter.frequency.exponentialRampToValueAtTime(toLeaf ? 2800 : 3800, now + dur);

      const nGain = ctx.createGain();
      nGain.gain.value = 0.28;
      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(out);
      noise.start(now);

      const pop = ctx.createOscillator();
      const pGain = ctx.createGain();
      pop.type = 'triangle';
      pop.frequency.setValueAtTime(toLeaf ? 380 : 520, now + 0.02);
      pop.frequency.exponentialRampToValueAtTime(toLeaf ? 660 : 880, now + 0.11);
      pGain.gain.setValueAtTime(0.001, now + 0.02);
      pGain.gain.exponentialRampToValueAtTime(0.18, now + 0.04);
      pGain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      pop.connect(pGain);
      pGain.connect(out);
      pop.start(now + 0.02);
      pop.stop(now + 0.16);
    });
  }

  private ensureBusNodes(ctx: AudioContext, out: GainNode) {
    if (this.busNodesReady) return;
    this.busNodesReady = true;

    // 1. 昭和老式班车低沉暖声柴油/汽油发动机（主频 + 次谐波 + 柔和低通滤波）
    this.busEngineOsc1 = ctx.createOscillator();
    this.busEngineOsc1.type = 'sawtooth';
    this.busEngineOsc1.frequency.value = 46;

    this.busEngineOsc2 = ctx.createOscillator();
    this.busEngineOsc2.type = 'triangle';
    this.busEngineOsc2.frequency.value = 92;

    const osc2Gain = ctx.createGain();
    osc2Gain.gain.value = 0.45;

    this.busEngineFilter = ctx.createBiquadFilter();
    this.busEngineFilter.type = 'lowpass';
    this.busEngineFilter.frequency.value = 180;
    this.busEngineFilter.Q.value = 2.2;

    this.busEngineGain = ctx.createGain();
    this.busEngineGain.gain.value = 0.0;

    this.busEngineOsc1.connect(this.busEngineFilter);
    this.busEngineOsc2.connect(osc2Gain);
    osc2Gain.connect(this.busEngineFilter);
    this.busEngineFilter.connect(this.busEngineGain);
    this.busEngineGain.connect(out);

    this.busEngineOsc1.start();
    this.busEngineOsc2.start();

    // 2. 湿滑公路轮胎滚压水洼「沙沙哗哗」压水声（环状白噪 + 带通滤波随车速变化）
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = last * 0.68 + white * 0.32;
      ch[i] = last * 0.9 + white * 0.25;
    }
    const tireSrc = ctx.createBufferSource();
    tireSrc.buffer = buf;
    tireSrc.loop = true;

    this.busTireFilter = ctx.createBiquadFilter();
    this.busTireFilter.type = 'bandpass';
    this.busTireFilter.frequency.value = 1150;
    this.busTireFilter.Q.value = 0.75;

    this.busTireGain = ctx.createGain();
    this.busTireGain.gain.value = 0.0;

    tireSrc.connect(this.busTireFilter);
    this.busTireFilter.connect(this.busTireGain);
    this.busTireGain.connect(out);
    tireSrc.start();
  }

  /**
   * 7. 实时更新班车发动机轰鸣与轮胎压水声（随距离与车速动态平滑变化）
   * @param active 是否处于进站/停靠/离站过程中
   * @param busX 班车当前世界 X 坐标（站台中心约 4.25）
   * @param speedNorm 归一化车速 [0..1]
   */
  public updateBusSound(active: boolean, busX: number, speedNorm: number) {
    if (!active) {
      if (this.ctx && this.busNodesReady && this.busEngineGain && this.busTireGain) {
        const now = this.ctx.currentTime;
        this.busEngineGain.gain.setTargetAtTime(0.0, now, 0.14);
        this.busTireGain.gain.setTargetAtTime(0.0, now, 0.10);
      }
      return;
    }

    this.runSfx((ctx, out, now) => {
      this.ensureBusNodes(ctx, out);
      if (
        !this.busEngineGain ||
        !this.busEngineOsc1 ||
        !this.busEngineOsc2 ||
        !this.busEngineFilter ||
        !this.busTireGain ||
        !this.busTireFilter
      ) {
        return;
      }

      // 距离站台中心 (X=1.5) 的远近衰减
      const dist = Math.abs(busX - 1.5);
      const distAtten = 1.0 / (1.0 + 0.0085 * dist * dist);

      const spd = Math.max(0, Math.min(1, speedNorm));
      const rpmBase = 40 + spd * 44; // 怠速 40Hz ~ 加速 84Hz
      this.busEngineOsc1.frequency.setTargetAtTime(rpmBase, now, 0.08);
      this.busEngineOsc2.frequency.setTargetAtTime(rpmBase * 2.02, now, 0.08);
      this.busEngineFilter.frequency.setTargetAtTime(150 + spd * 250, now, 0.08);

      const engineVol = (0.075 + spd * 0.12) * distAtten;
      this.busEngineGain.gain.setTargetAtTime(engineVol, now, 0.08);

      // 轮胎压水声仅在车轮滚动时随车速显著响起（停稳时归零）
      const tireVol = Math.pow(spd, 0.72) * 0.28 * distAtten;
      this.busTireFilter.frequency.setTargetAtTime(850 + spd * 1350, now, 0.08);
      this.busTireGain.gain.setTargetAtTime(tireVol, now, 0.06);
    });
  }

  /**
   * 8. 班车靠站刹车气压「噗呲」与车门开合气动声
   */
  public playBusBrakeOrDoor(kind: 'brake' | 'door_open' | 'door_close') {
    this.runSfx((ctx, out, now) => {
      const dur = kind === 'brake' ? 0.42 : 0.34;
      const len = Math.floor(ctx.sampleRate * dur);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const t = i / len;
        const env = kind === 'brake' ? Math.exp(-t * 4.5) * Math.min(t * 14, 1) : Math.sin(t * Math.PI);
        ch[i] = (Math.random() * 2 - 1) * env;
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      if (kind === 'brake') {
        filter.frequency.setValueAtTime(2800, now);
        filter.frequency.exponentialRampToValueAtTime(1200, now + dur);
        filter.Q.value = 1.4;
      } else {
        filter.frequency.setValueAtTime(kind === 'door_open' ? 900 : 1200, now);
        filter.frequency.exponentialRampToValueAtTime(kind === 'door_open' ? 1600 : 650, now + dur);
        filter.Q.value = 1.2;
      }

      const g = ctx.createGain();
      g.gain.value = kind === 'brake' ? 0.16 : 0.12;
      src.connect(filter);
      filter.connect(g);
      g.connect(out);
      src.start(now);
    });
  }

  /**
   * 9. 大龙猫走路沉稳软萌脚步声（泥水地面带湿润水花踩踏声，车厢木地板转为柔和木踏声）
   */
  public playTotoroFootstep(onWoodFloor: boolean) {
    this.runSfx((ctx, out, now) => {
      // 厚实软萌「咚」脚掌落地震动
      const thud = ctx.createOscillator();
      const thudGain = ctx.createGain();
      thud.type = 'sine';
      const fStart = onWoodFloor ? 92 : 76;
      const fEnd = onWoodFloor ? 50 : 40;
      thud.frequency.setValueAtTime(fStart, now);
      thud.frequency.exponentialRampToValueAtTime(fEnd, now + 0.11);
      thudGain.gain.setValueAtTime(0.001, now);
      thudGain.gain.exponentialRampToValueAtTime(onWoodFloor ? 0.24 : 0.28, now + 0.012);
      thudGain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      thud.connect(thudGain);
      thudGain.connect(out);
      thud.start(now);
      thud.stop(now + 0.16);

      // 在站台湿润泥地行走时叠加清脆湿水踩踏「噗呲」声
      if (!onWoodFloor) {
        const dur = 0.12;
        const len = Math.floor(ctx.sampleRate * dur);
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const ch = buf.getChannelData(0);
        for (let i = 0; i < len; i++) {
          const t = i / len;
          ch[i] = (Math.random() * 2 - 1) * Math.exp(-t * 5.2);
        }
        const splash = ctx.createBufferSource();
        splash.buffer = buf;

        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(1900, now);
        bp.frequency.exponentialRampToValueAtTime(3400, now + dur);
        bp.Q.value = 1.1;

        const sg = ctx.createGain();
        sg.gain.value = 0.18;
        splash.connect(bp);
        bp.connect(sg);
        sg.connect(out);
        splash.start(now);
      }
    });
  }

  /**
   * 10. 小白龙猫跟步轻巧小跳脚步声
   */
  public playChibiStep(onWoodFloor: boolean) {
    this.runSfx((ctx, out, now) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(onWoodFloor ? 260 : 220, now);
      osc.frequency.exponentialRampToValueAtTime(onWoodFloor ? 170 : 320, now + 0.06);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.09, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
      osc.connect(gain);
      gain.connect(out);
      osc.start(now);
      osc.stop(now + 0.085);
    });
  }
}
