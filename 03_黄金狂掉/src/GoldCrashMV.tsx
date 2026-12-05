import React from 'react';
import {
  AbsoluteFill,
  Audio,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { FPS, clampInterpolate, getBeatPulse } from './theme';
import { SCENES, getActiveCue } from './data/timeline';
import { BgTheme, GridBackground } from './components/GridBackground';
import { HudConfig, TopHUD } from './components/TopHUD';
import { SpectrumBar, SpectrumPalette } from './components/SpectrumBar';
import { KineticSubtitle } from './components/KineticSubtitle';
import { SceneTransitionFlash } from './components/KineticFX';
import { Scene0ColdOpen } from './scenes/Scene0ColdOpen';
import { Scene1Chorus1 } from './scenes/Scene1Chorus1';
import { Scene2Verse1 } from './scenes/Scene2Verse1';
import { Scene3Spoken1 } from './scenes/Scene3Spoken1';
import { Scene4Chorus2 } from './scenes/Scene4Chorus2';
import { Scene5Verse2 } from './scenes/Scene5Verse2';
import { Scene6Spoken2 } from './scenes/Scene6Spoken2';
import { Scene7FinalChorus } from './scenes/Scene7FinalChorus';
import { Scene8Outro } from './scenes/Scene8Outro';

function getSceneVisualMeta(frame: number): {
  bgTheme: BgTheme;
  glowColor?: string;
  calmMode?: boolean;
  flashColor?: string;
  hud: HudConfig;
  spectrumVisible: boolean;
  spectrumPalette: SpectrumPalette;
  subtitleLightMode: boolean;
  subtitleVividMode: boolean;
} {
  const t = frame / FPS;

  if (frame < SCENES.coldOpen.end) {
    const showHud = t >= 0.94;
    const dropPct = Math.round(clampInterpolate(t, [1.0, 2.9], [0, 37]));
    return {
      bgTheme: 'dark',
      glowColor: 'rgba(239, 68, 68, 0.16)',
      flashColor: '#F5B841',
      hud: {
        visible: showHud,
        dotColor: '#EF4444',
        sectionCode: 'GOLD ALERT',
        sectionLabel: '暴跌现场直击',
        metricTitle: 'XAU/USD · 回撤预警',
        metricValue: `-${dropPct}%`,
        metricColor: '#F87171',
        progress: Math.max(12, dropPct * 2.5),
        barGradient: 'linear-gradient(90deg, #F5B841, #EF4444)',
        microNote: t < 3.2 ? '高点 $5,598 断崖下坠...' : '金戒指账单核算中...',
      },
      spectrumVisible: true,
      spectrumPalette: 'fire',
      subtitleLightMode: false,
      subtitleVividMode: false,
    };
  }

  if (frame < SCENES.chorus1.end) {
    const ct = t - 6.1;
    if (ct < 1.96) {
      return {
        bgTheme: 'coral',
        flashColor: '#FFE58F',
        hud: {
          visible: true,
          vividMode: true,
          dotColor: '#FFE58F',
          sectionCode: 'HOOK · DROP',
          sectionLabel: '金价往下掉',
          metricTitle: 'EVAPORATED · 蒸发',
          metricValue: '-$2,096',
          metricColor: '#FFE58F',
          progress: 92,
          barGradient: 'linear-gradient(90deg, #FDE047, #FFFFFF)',
          microNote: '5598 → 3502 自由落体中',
        },
        spectrumVisible: true,
        spectrumPalette: 'white',
        subtitleLightMode: false,
        subtitleVividMode: true,
      };
    }
    if (ct < 3.85) {
      return {
        bgTheme: 'dark',
        glowColor: 'rgba(236, 72, 153, 0.22)',
        flashColor: '#EC4899',
        hud: {
          visible: true,
          dotColor: '#EC4899',
          sectionCode: 'HOOK · PULSE',
          sectionLabel: '心跳跟着跳',
          metricTitle: 'HEARTBEAT · 心率',
          metricValue: '168 BPM',
          metricColor: '#F472B6',
          progress: 95,
          barGradient: 'linear-gradient(90deg, #EC4899, #A855F7)',
          microNote: '盯盘心态极速拉升...',
        },
        spectrumVisible: true,
        spectrumPalette: 'aurora',
        subtitleLightMode: false,
        subtitleVividMode: true,
      };
    }
    if (ct < 5.78) {
      return {
        bgTheme: 'coral',
        flashColor: '#FACC15',
        hud: {
          visible: true,
          vividMode: true,
          dotColor: '#FDE047',
          sectionCode: 'HOOK · SPIKE',
          sectionLabel: '血压直接飙',
          metricTitle: 'PRESSURE · 血压',
          metricValue: 'MAX !',
          metricColor: '#FDE047',
          progress: 100,
          barGradient: 'linear-gradient(90deg, #F59E0B, #FEF08A)',
          microNote: '情绪警报灯疯狂闪烁',
        },
        spectrumVisible: true,
        spectrumPalette: 'white',
        subtitleLightMode: false,
        subtitleVividMode: true,
      };
    }
    if (ct < 7.64) {
      return {
        bgTheme: 'aurora',
        flashColor: '#00E5FF',
        hud: {
          visible: true,
          vividMode: true,
          dotColor: '#00E5FF',
          sectionCode: 'HOOK · SHRINK',
          sectionLabel: '账面数字少',
          metricTitle: 'BALANCE · 市值回撤',
          metricValue: '-37.4%',
          metricColor: '#A5F3FC',
          progress: 82,
          barGradient: 'linear-gradient(90deg, #00E5FF, #F472B6)',
          microNote: '账面数字肉眼可见缩水',
        },
        spectrumVisible: true,
        spectrumPalette: 'white',
        subtitleLightMode: false,
        subtitleVividMode: true,
      };
    }
    if (ct < 11.82) {
      const trappedCount = ct < 8.9 ? 1 : ct < 9.4 ? 2 : 3;
      return {
        bgTheme: 'dark',
        glowColor: 'rgba(239, 68, 68, 0.16)',
        flashColor: '#EF4444',
        hud: {
          visible: true,
          dotColor: '#EF4444',
          sectionCode: 'POSITION AUDIT',
          sectionLabel: '高点站岗实录',
          metricTitle: 'TRAPPED · 套牢计数',
          metricValue: `${trappedCount} / 3`,
          metricColor: '#F87171',
          progress: (trappedCount / 3) * 100,
          barGradient: 'linear-gradient(90deg, #F97316, #EF4444)',
          microNote: '高点上车 · 全员山顶站岗',
        },
        spectrumVisible: true,
        spectrumPalette: 'fire',
        subtitleLightMode: false,
        subtitleVividMode: false,
      };
    }
    return {
      bgTheme: 'deepAurora',
      flashColor: '#00E5FF',
      hud: {
        visible: true,
        dotColor: '#00E5FF',
        sectionCode: 'RISK PROTOCOL',
        sectionLabel: '冷静别慌第一条',
        metricTitle: 'RISK SHIELD · 防御',
        metricValue: 'ACTIVE',
        metricColor: '#00E5FF',
        progress: 100,
        barGradient: 'linear-gradient(90deg, #00E5FF, #8B5CF6, #EC4899)',
        microNote: '不追高 · 不乱抄 · 稳节奏',
      },
      spectrumVisible: true,
      spectrumPalette: 'aurora',
      subtitleLightMode: false,
      subtitleVividMode: false,
    };
  }

  if (frame < SCENES.verse1.end) {
    const vt = t - 21.75;
    const isSlide = vt >= 7.65;
    const dd = isSlide ? 37 : Math.round(clampInterpolate(vt, [4.8, 7.1], [0, 37]));
    return {
      bgTheme: 'dark',
      glowColor: isSlide ? 'rgba(236, 72, 153, 0.14)' : 'rgba(245, 184, 65, 0.14)',
      flashColor: '#F5B841',
      hud: {
        visible: true,
        dotColor: isSlide ? '#EC4899' : '#F5B841',
        sectionCode: isSlide ? 'PRICE SLIDE' : 'TIMELINE AUDIT',
        sectionLabel: isSlide ? '品牌金饰与单周跳水' : '1月冲顶 vs 11月跳水',
        metricTitle: isSlide ? 'WEEKLY · 单周跌近' : 'DRAWDOWN · 回撤',
        metricValue: isSlide ? '-8.9%' : `-${dd}%`,
        metricColor: isSlide ? '#F472B6' : '#F5B841',
        progress: isSlide ? 89 : Math.max(16, dd * 2.6),
        barGradient: isSlide
          ? 'linear-gradient(90deg, #EF4444, #EC4899)'
          : 'linear-gradient(90deg, #F5B841, #EF4444)',
        microNote: isSlide ? '连破五道关口 · 丝滑像滑梯' : '1.29 $5598 → 11.20 $3502',
      },
      spectrumVisible: true,
      spectrumPalette: 'goldRed',
      subtitleLightMode: false,
      subtitleVividMode: false,
    };
  }

  if (frame < SCENES.spoken1.end) {
    return {
      bgTheme: 'dark',
      glowColor: 'rgba(59, 130, 246, 0.1)',
      calmMode: true,
      flashColor: '#38BDF8',
      hud: {
        visible: false,
        dotColor: '#F5B841',
        sectionCode: '',
        sectionLabel: '',
        metricTitle: '',
        metricValue: '',
        metricColor: '',
        progress: 0,
        barGradient: '',
        microNote: '',
      },
      spectrumVisible: false,
      spectrumPalette: 'fire',
      subtitleLightMode: false,
      subtitleVividMode: false,
    };
  }

  if (frame < SCENES.chorus2.end) {
    const ct = t - 43.95;
    if (ct < 7.83) {
      return {
        bgTheme: 'light',
        flashColor: '#8B5CF6',
        hud: {
          visible: true,
          lightMode: true,
          dotColor: '#7C3AED',
          sectionCode: 'LIVE BENTO',
          sectionLabel: '行情情绪四连击',
          metricTitle: 'VOLATILITY · 波动率',
          metricValue: 'HIGH',
          metricColor: '#7C3AED',
          progress: clampInterpolate(ct, [0, 7.6], [25, 100]),
          barGradient: 'linear-gradient(90deg, #3B82F6, #8B5CF6, #EC4899)',
          microNote: '掉 · 跳 · 飙 · 少 实时追踪',
        },
        spectrumVisible: true,
        spectrumPalette: 'lightAurora',
        subtitleLightMode: true,
        subtitleVividMode: false,
      };
    }
    return {
      bgTheme: 'deepAurora',
      flashColor: '#00E5FF',
      hud: {
        visible: true,
        dotColor: '#00E5FF',
        sectionCode: 'RISK CONTROL',
        sectionLabel: '稳住节奏第一条',
        metricTitle: 'DISCIPLINE · 冷静值',
        metricValue: 'MAX',
        metricColor: '#00E5FF',
        progress: 100,
        barGradient: 'linear-gradient(90deg, #00E5FF, #8B5CF6)',
        microNote: '拒绝情绪化追涨杀跌',
      },
      spectrumVisible: true,
      spectrumPalette: 'aurora',
      subtitleLightMode: false,
      subtitleVividMode: false,
    };
  }

  if (frame < SCENES.verse2.end) {
    const vt = t - 59.75;
    const isDomino = vt >= 7.6;
    return {
      bgTheme: 'dark',
      glowColor: isDomino ? 'rgba(0, 229, 255, 0.14)' : 'rgba(139, 92, 246, 0.14)',
      flashColor: '#A855F7',
      hud: {
        visible: true,
        dotColor: isDomino ? '#00E5FF' : '#A855F7',
        sectionCode: 'MACRO ENGINE',
        sectionLabel: isDomino ? '美股回调与流动性踩踏' : '加息预期与资金换赛场',
        metricTitle: isDomino ? 'SHOP GOLD · 金饰价' : 'USD / UST · 强度',
        metricValue: isDomino ? '¥1,080' : 'SURGE ↑',
        metricColor: isDomino ? '#00E5FF' : '#C084FC',
        progress: isDomino ? 96 : 86,
        barGradient: 'linear-gradient(90deg, #3B82F6, #A855F7, #EC4899)',
        microNote: isDomino ? '三大主因全链条复盘' : '联储放鹰 · 美元美债双强',
      },
      spectrumVisible: true,
      spectrumPalette: 'aurora',
      subtitleLightMode: false,
      subtitleVividMode: false,
    };
  }

  if (frame < SCENES.spoken2.end) {
    return {
      bgTheme: 'dark',
      glowColor: t >= 81.8 ? 'rgba(239, 68, 68, 0.2)' : 'rgba(245, 184, 65, 0.1)',
      calmMode: t < 81.8,
      flashColor: '#EF4444',
      hud: {
        visible: false,
        dotColor: '#EF4444',
        sectionCode: '',
        sectionLabel: '',
        metricTitle: '',
        metricValue: '',
        metricColor: '',
        progress: 0,
        barGradient: '',
        microNote: '',
      },
      spectrumVisible: false,
      spectrumPalette: 'fire',
      subtitleLightMode: false,
      subtitleVividMode: false,
    };
  }

  if (frame < SCENES.finalChorus.end) {
    const ft = t - 86.1;
    const isTunnel = ft >= 4.0;
    return {
      bgTheme: isTunnel ? 'deepAurora' : 'dark',
      glowColor: isTunnel ? undefined : 'rgba(223, 90, 63, 0.24)',
      flashColor: isTunnel ? '#00E5FF' : '#F59E0B',
      hud: {
        visible: true,
        dotColor: isTunnel ? '#00E5FF' : '#DF5A3F',
        sectionCode: isTunnel ? 'LOCKED IN' : 'FINAL HOOK',
        sectionLabel: isTunnel ? '守住仓位第一条' : '别被心情牵着跑',
        metricTitle: isTunnel ? 'POSITION · 仓位管控' : 'EMOTION · 情绪防线',
        metricValue: isTunnel ? 'RULE #1' : 'ALERT',
        metricColor: isTunnel ? '#00E5FF' : '#F5B841',
        progress: 100,
        barGradient: isTunnel
          ? 'linear-gradient(90deg, #00E5FF, #8B5CF6, #EC4899)'
          : 'linear-gradient(90deg, #DF5A3F, #F5B841)',
        microNote: isTunnel ? '稳住仓位 · 静待下一次反转' : '理性看待大起大落',
      },
      spectrumVisible: true,
      spectrumPalette: isTunnel ? 'aurora' : 'fire',
      subtitleLightMode: false,
      subtitleVividMode: false,
    };
  }

  const isFunkGroove = t >= 103.3 && t < 110.8;
  return {
    bgTheme: 'cream',
    calmMode: !isFunkGroove,
    flashColor: '#FFFFFF',
    hud: {
      visible: false,
      lightMode: true,
      dotColor: '#7C3AED',
      sectionCode: '',
      sectionLabel: '',
      metricTitle: '',
      metricValue: '',
      metricColor: '',
      progress: 0,
      barGradient: '',
      microNote: '',
    },
    spectrumVisible: isFunkGroove,
    spectrumPalette: 'lightAurora',
    subtitleLightMode: true,
    subtitleVividMode: false,
  };
}

export const GoldCrashMV: React.FC = () => {
  const frame = useCurrentFrame();
  const meta = getSceneVisualMeta(frame);
  const activeCue = getActiveCue(frame, FPS);
  const pulse = meta.calmMode ? 0 : getBeatPulse(frame);

  const fontCss = `
    @font-face {
      font-family: 'NotoSansSC';
      src: url('${staticFile('fonts/NotoSansSC-VF.ttf')}') format('truetype');
      font-weight: 100 900;
      font-style: normal;
      font-display: block;
    }
    @font-face {
      font-family: 'CascadiaCode';
      src: url('${staticFile('fonts/CascadiaCode.ttf')}') format('truetype');
      font-weight: 200 900;
      font-style: normal;
      font-display: block;
    }
    * { box-sizing: border-box; }
  `;

  let sceneEl: React.ReactNode = null;
  let sceneLocalFrame = 0;

  if (frame < SCENES.coldOpen.end) {
    sceneLocalFrame = frame - SCENES.coldOpen.start;
    sceneEl = <Scene0ColdOpen frame={frame} localFrame={sceneLocalFrame} />;
  } else if (frame < SCENES.chorus1.end) {
    sceneLocalFrame = frame - SCENES.chorus1.start;
    sceneEl = <Scene1Chorus1 frame={frame} localFrame={sceneLocalFrame} />;
  } else if (frame < SCENES.verse1.end) {
    sceneLocalFrame = frame - SCENES.verse1.start;
    sceneEl = <Scene2Verse1 frame={frame} localFrame={sceneLocalFrame} />;
  } else if (frame < SCENES.spoken1.end) {
    sceneLocalFrame = frame - SCENES.spoken1.start;
    sceneEl = <Scene3Spoken1 frame={frame} localFrame={sceneLocalFrame} />;
  } else if (frame < SCENES.chorus2.end) {
    sceneLocalFrame = frame - SCENES.chorus2.start;
    sceneEl = <Scene4Chorus2 frame={frame} localFrame={sceneLocalFrame} />;
  } else if (frame < SCENES.verse2.end) {
    sceneLocalFrame = frame - SCENES.verse2.start;
    sceneEl = <Scene5Verse2 frame={frame} localFrame={sceneLocalFrame} />;
  } else if (frame < SCENES.spoken2.end) {
    sceneLocalFrame = frame - SCENES.spoken2.start;
    sceneEl = <Scene6Spoken2 frame={frame} localFrame={sceneLocalFrame} />;
  } else if (frame < SCENES.finalChorus.end) {
    sceneLocalFrame = frame - SCENES.finalChorus.start;
    sceneEl = <Scene7FinalChorus frame={frame} localFrame={sceneLocalFrame} />;
  } else {
    sceneLocalFrame = frame - SCENES.outro.start;
    sceneEl = <Scene8Outro frame={frame} localFrame={sceneLocalFrame} />;
  }

  // Master Beat Camera Groove: subtle crisp zoom & micro-sway synced to every kick drum!
  const camScale = meta.calmMode ? 1 : 1 + pulse * 0.018;
  const camRot = meta.calmMode ? 0 : Math.sin(frame * 0.15) * 0.35;

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <style>{fontCss}</style>

      {/* Master Audio Track */}
      <Audio src={staticFile('audio.mp3')} />

      {/* Animated Parallax Background + Floating Particles */}
      <GridBackground
        theme={meta.bgTheme}
        frame={frame}
        glowColor={meta.glowColor}
        calmMode={meta.calmMode}
      />

      {/* Active Scene Stage wrapped in Beat-Synced Master Camera */}
      <AbsoluteFill
        style={{
          transform: `scale(${camScale}) rotate(${camRot}deg)`,
          transformOrigin: 'center center',
        }}
      >
        {sceneEl}
      </AbsoluteFill>

      {/* Crisp Kinetic Flash / Light-Sweep on Scene Cuts */}
      {frame > 5 && (
        <SceneTransitionFlash localFrame={sceneLocalFrame} color={meta.flashColor} />
      )}

      {/* Persistent Top Telemetry HUD */}
      <TopHUD config={meta.hud} frame={frame} />

      {/* Bottom Kinetic Subtitles with Beat-Bouncing Keyword Pill */}
      <KineticSubtitle
        cue={activeCue}
        frame={frame}
        lightMode={meta.subtitleLightMode}
        vividMode={meta.subtitleVividMode}
      />

      {/* Bottom Real-Time 28-Band FFT Audio Spectrum with Peak-Hold Dots */}
      <SpectrumBar
        frame={frame}
        visible={meta.spectrumVisible}
        palette={meta.spectrumPalette}
      />
    </AbsoluteFill>
  );
};
