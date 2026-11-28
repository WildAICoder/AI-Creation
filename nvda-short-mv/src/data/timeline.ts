import { interpolate } from 'remotion';
import { LyricCue } from '../components/KineticSubtitle';
import { HudTelemetry } from '../components/TopHUD';
import { TOTAL_FRAMES, WorldTheme } from '../theme';

export type SceneId =
  | 'intro'
  | 'v1_drop125'
  | 'v1_board_hunt'
  | 'v1_earnings_crash'
  | 'v1_short_allin'
  | 'spoken1'
  | 'v2_11days'
  | 'v2_jacket_flip'
  | 'v2_vertical_candle'
  | 'v2_trillion_smoke'
  | 'c1_hai_pop'
  | 'c1_ai_pop'
  | 'c1_double_kill'
  | 'c1_rooftop_queue'
  | 'spoken2'
  | 'fc_3d_cube'
  | 'fc_charity_award'
  | 'fc_neon_tunnel'
  | 'outro';

export interface SceneDef {
  id: SceneId;
  startFrame: number;
  endFrame: number;
  theme: WorldTheme;
  hideChrome?: boolean;
  customGlow?: string;
  spectrumColors?: [string, string];
}

export const SCENES: SceneDef[] = [
  { id: 'intro', startFrame: 0, endFrame: 44, theme: 'obsidian', hideChrome: true, customGlow: 'rgba(118, 185, 0, 0.22)' },

  // Act 1: Verse 1 (Male Lead - Obsidian Dark Grid)
  { id: 'v1_drop125', startFrame: 44, endFrame: 168, theme: 'obsidian', customGlow: 'rgba(239, 68, 68, 0.18)' },
  { id: 'v1_board_hunt', startFrame: 168, endFrame: 282, theme: 'obsidian', customGlow: 'rgba(245, 158, 11, 0.16)' },
  { id: 'v1_earnings_crash', startFrame: 282, endFrame: 404, theme: 'obsidian', customGlow: 'rgba(239, 68, 68, 0.20)' },
  { id: 'v1_short_allin', startFrame: 404, endFrame: 528, theme: 'obsidian', customGlow: 'rgba(249, 115, 22, 0.20)' },

  // Act 2: Spoken Break 1 (Dry Silence - Zero Chrome)
  { id: 'spoken1', startFrame: 528, endFrame: 769, theme: 'obsidian', hideChrome: true, customGlow: 'rgba(239, 68, 68, 0.24)' },

  // Act 3: Verse 2 (Female Sweet Reversal - Sharp Polarity Flips)
  { id: 'v2_11days', startFrame: 769, endFrame: 894, theme: 'cream', customGlow: 'rgba(232, 93, 74, 0.14)' },
  { id: 'v2_jacket_flip', startFrame: 894, endFrame: 1012, theme: 'lightPastel', customGlow: 'rgba(118, 185, 0, 0.16)' },
  { id: 'v2_vertical_candle', startFrame: 1012, endFrame: 1125, theme: 'obsidian', customGlow: 'rgba(34, 197, 94, 0.22)', spectrumColors: ['#22C55E', '#BEF264'] },
  { id: 'v2_trillion_smoke', startFrame: 1125, endFrame: 1240, theme: 'deepAurora', customGlow: 'rgba(118, 185, 0, 0.20)' },

  // Act 4: Chorus 1 (Full-Bleed Pop + Combo + Arctic Rooftop)
  { id: 'c1_hai_pop', startFrame: 1240, endFrame: 1358, theme: 'popGreen' },
  { id: 'c1_ai_pop', startFrame: 1358, endFrame: 1474, theme: 'popCrimson' },
  { id: 'c1_double_kill', startFrame: 1474, endFrame: 1590, theme: 'obsidian', customGlow: 'rgba(239, 68, 68, 0.20)' },
  { id: 'c1_rooftop_queue', startFrame: 1590, endFrame: 1716, theme: 'arcticMood' },

  // Act 5: Spoken Break 2 (Duet Skit - Zero Chrome; theme handled inside for Dark->Cream flip)
  { id: 'spoken2', startFrame: 1716, endFrame: 2004, theme: 'obsidian', hideChrome: true },

  // Act 6: Final Chorus (3-Beat Peak Climax)
  { id: 'fc_3d_cube', startFrame: 2004, endFrame: 2064, theme: 'deepAurora', customGlow: 'rgba(232, 93, 74, 0.24)' },
  { id: 'fc_charity_award', startFrame: 2064, endFrame: 2124, theme: 'obsidian', customGlow: 'rgba(250, 204, 21, 0.22)' },
  { id: 'fc_neon_tunnel', startFrame: 2124, endFrame: 2238, theme: 'deepAurora', customGlow: 'rgba(118, 185, 0, 0.22)' },

  // Act 7: Warm Cream Interactive Button-Cancel Outro + 4-Corner Stamp Storm
  { id: 'outro', startFrame: 2238, endFrame: TOTAL_FRAMES, theme: 'cream', hideChrome: true },
];

export function getActiveScene(frame: number): SceneDef {
  for (let i = 0; i < SCENES.length; i++) {
    if (frame >= SCENES[i].startFrame && frame < SCENES[i].endFrame) {
      return SCENES[i];
    }
  }
  return SCENES[SCENES.length - 1];
}

/**
 * Progressive 2-phase clause-level lyric cues synced to exact Whisper + audio timestamps.
 */
export const LYRIC_CUES: LyricCue[] = [
  // Verse 1
  {
    id: 'v1_1',
    startFrame: 44,
    endFrame: 168,
    speaker: 'male',
    pillColor: '#EF4444',
    phases: [
      {
        startFrame: 44,
        segments: [
          { text: '老黄辞职刚' },
          { text: '跑路', highlight: true },
        ],
      },
      {
        startFrame: 105,
        segments: [
          { text: '老黄辞职刚跑路，英伟达砸到' },
          { text: '一二五', highlight: true },
        ],
      },
    ],
  },
  {
    id: 'v1_2',
    startFrame: 168,
    endFrame: 282,
    speaker: 'male',
    pillColor: '#F59E0B',
    pillTextColor: '#0B0C10',
    phases: [
      {
        startFrame: 168,
        segments: [
          { text: '董事放话' },
          { text: '绝不请', highlight: true },
        ],
      },
      {
        startFrame: 232,
        segments: [
          { text: '董事放话绝不请，猎头满街' },
          { text: '找替补', highlight: true },
        ],
      },
    ],
  },
  {
    id: 'v1_3',
    startFrame: 282,
    endFrame: 404,
    speaker: 'male',
    pillColor: '#EF4444',
    phases: [
      {
        startFrame: 282,
        segments: [
          { text: '千亿财报', highlight: true },
          { text: '扛不住' },
        ],
      },
      {
        startFrame: 337,
        segments: [
          { text: '千亿财报扛不住，连跌几天' },
          { text: '真离谱', highlight: true },
        ],
      },
    ],
  },
  {
    id: 'v1_4',
    startFrame: 404,
    endFrame: 522,
    speaker: 'male',
    pillColor: '#F97316',
    phases: [
      {
        startFrame: 404,
        segments: [
          { text: '割肉清仓', highlight: true },
          { text: '反手赌' },
        ],
      },
      {
        startFrame: 458,
        segments: [
          { text: '割肉清仓反手赌，做空这波' },
          { text: '稳暴富', highlight: true },
        ],
      },
    ],
  },

  // Verse 2
  {
    id: 'v2_1',
    startFrame: 778,
    endFrame: 894,
    speaker: 'female',
    pillColor: '#E85D4A',
    phases: [
      {
        startFrame: 778,
        segments: [
          { text: '哎呀恭喜' },
          { text: '大空头', highlight: true },
        ],
      },
      {
        startFrame: 840,
        segments: [
          { text: '哎呀恭喜大空头，才过短短' },
          { text: '十一天', highlight: true },
        ],
      },
    ],
  },
  {
    id: 'v2_2',
    startFrame: 894,
    endFrame: 1012,
    speaker: 'female',
    pillColor: '#65A30D',
    phases: [
      {
        startFrame: 894,
        segments: [
          { text: '脱了皮衣换' },
          { text: '夹克', highlight: true },
        ],
      },
      {
        startFrame: 949,
        segments: [
          { text: '脱了皮衣换夹克，' },
          { text: '全票请回', highlight: true },
          { text: '打肿脸' },
        ],
      },
    ],
  },
  {
    id: 'v2_3',
    startFrame: 1012,
    endFrame: 1125,
    speaker: 'female',
    pillColor: '#22C55E',
    pillTextColor: '#052E16',
    phases: [
      {
        startFrame: 1012,
        segments: [
          { text: '单日暴涨' },
          { text: '三十一', highlight: true },
        ],
      },
      {
        startFrame: 1070,
        segments: [
          { text: '单日暴涨三十一，一根' },
          { text: '垂直大阳线', highlight: true },
        ],
      },
    ],
  },
  {
    id: 'v2_4',
    startFrame: 1125,
    endFrame: 1238,
    speaker: 'female',
    pillColor: '#76B900',
    pillTextColor: '#0A0D0A',
    phases: [
      {
        startFrame: 1125,
        segments: [
          { text: '市值飙升' },
          { text: '近万亿', highlight: true },
        ],
      },
      {
        startFrame: 1186,
        segments: [
          { text: '市值飙升近万亿，你的空单' },
          { text: '化成烟', highlight: true },
        ],
      },
    ],
  },

  // Chorus 1
  {
    id: 'c1_1',
    startFrame: 1242,
    endFrame: 1358,
    speaker: 'female',
    pillColor: '#BEF264',
    pillTextColor: '#0A0D0A',
    phases: [
      {
        startFrame: 1242,
        segments: [
          { text: '哦，' },
          { text: '嗨，嗨嗨嗨', highlight: true },
        ],
      },
      {
        startFrame: 1301,
        segments: [
          { text: '哦，嗨，嗨嗨嗨，老黄' },
          { text: '闪现杀回来', highlight: true },
        ],
      },
    ],
  },
  {
    id: 'c1_2',
    startFrame: 1360,
    endFrame: 1474,
    speaker: 'male',
    pillColor: '#FDE047',
    pillTextColor: '#18181B',
    phases: [
      {
        startFrame: 1360,
        segments: [
          { text: '哦，' },
          { text: '唉，唉唉唉', highlight: true },
        ],
      },
      {
        startFrame: 1418,
        segments: [
          { text: '哦，唉，唉唉唉，割肉做空' },
          { text: '彻底栽', highlight: true },
        ],
      },
    ],
  },
  {
    id: 'c1_3',
    startFrame: 1474,
    endFrame: 1590,
    speaker: 'duet',
    pillColor: '#EF4444',
    phases: [
      {
        startFrame: 1474,
        segments: [
          { text: '一二五块', highlight: true },
          { text: '全甩卖' },
        ],
      },
      {
        startFrame: 1534,
        segments: [
          { text: '一二五块全甩卖，' },
          { text: '一六五块', highlight: true },
          { text: '把你埋' },
        ],
      },
    ],
  },
  {
    id: 'c1_4',
    startFrame: 1590,
    endFrame: 1712,
    speaker: 'duet',
    pillColor: '#38BDF8',
    pillTextColor: '#08142E',
    phases: [
      {
        startFrame: 1590,
        segments: [
          { text: '霸总短剧', highlight: true },
          { text: '不敢拍' },
        ],
      },
      {
        startFrame: 1649,
        segments: [
          { text: '霸总短剧不敢拍，空军排队' },
          { text: '上天台', highlight: true },
        ],
      },
    ],
  },

  // Final Chorus
  {
    id: 'fc_1',
    startFrame: 2005,
    endFrame: 2124,
    speaker: 'female',
    pillColor: '#E85D4A',
    phases: [
      {
        startFrame: 2005,
        segments: [
          { text: '哦，' },
          { text: '拜，拜拜拜', highlight: true },
        ],
      },
      {
        startFrame: 2068,
        segments: [
          { text: '哦，拜，拜拜拜，' },
          { text: '感谢空头送大财', highlight: true },
        ],
      },
    ],
  },
  {
    id: 'fc_2',
    startFrame: 2125,
    endFrame: 2236,
    speaker: 'duet',
    pillColor: '#FDE047',
    pillTextColor: '#0B0C10',
    phases: [
      {
        startFrame: 2125,
        segments: [
          { text: '哦，' },
          { text: '栽，栽栽栽', highlight: true },
        ],
      },
      {
        startFrame: 2184,
        segments: [
          { text: '哦，栽，栽栽栽，做空老黄' },
          { text: '我是菜', highlight: true },
        ],
      },
    ],
  },
];

export function getActiveLyricCue(frame: number): LyricCue | undefined {
  return LYRIC_CUES.find((c) => frame >= c.startFrame && frame < c.endFrame);
}

/**
 * Comedic top-right telemetry narrator tailored dynamically to each scene!
 */
export function getSceneHud(scene: SceneDef, frame: number): HudTelemetry {
  const local = frame - scene.startFrame;
  const dur = Math.max(1, scene.endFrame - scene.startFrame);
  const t = Math.max(0, Math.min(1, local / dur));

  switch (scene.id) {
    case 'v1_drop125': {
      const price = interpolate(t, [0, 0.7, 1], [148.2, 125.0, 125.0]);
      return {
        code: 'NVDA · NOV 12',
        sectionLabel: '老黄辞职闪崩现场',
        metricLabel: 'NVDA LIVE',
        metricValue: `$${price.toFixed(2)}`,
        metricAccent: '#EF4444',
        progress: 1 - t * 0.65,
        caption: '连夜扛皮衣跑路？空军狂喜',
      };
    }
    case 'v1_board_hunt':
      return {
        code: 'BOARD MEMO · 11.17',
        sectionLabel: '董事会嘴硬名场面',
        metricLabel: 'HEADHUNTER',
        metricValue: '0 / 99',
        metricAccent: '#F59E0B',
        progress: 0.15 + t * 0.7,
        caption: 'Flag 立得越狠，脸打得越响',
      };
    case 'v1_earnings_crash': {
      const bp = Math.round(165 + t * 115);
      return {
        code: 'Q3 REPORT · $115.8B',
        sectionLabel: '炸裂财报照跌不误',
        metricLabel: 'CONFUSION',
        metricValue: `${bp} mmHg`,
        metricAccent: '#EF4444',
        progress: 0.55 + t * 0.45,
        caption: '营收 +103% 还连跌，离大谱',
      };
    }
    case 'v1_short_allin':
      return {
        code: 'SHORT 10X · ALL-IN',
        sectionLabel: '散户自信反手做空',
        metricLabel: 'EGO LEVEL',
        metricValue: '999%',
        metricAccent: '#F97316',
        progress: 0.35 + t * 0.65,
        caption: '卖在地板，空在山脚，稳了！',
      };
    case 'v2_11days': {
      const day = Math.min(11, Math.max(1, Math.round(1 + t * 11)));
      return {
        code: 'PLOT TWIST · 11 DAYS',
        sectionLabel: '甜妹客服发来贺电',
        metricLabel: 'COUNTDOWN',
        metricValue: `DAY ${day}/11`,
        metricAccent: '#E85D4A',
        progress: day / 11,
        caption: '恭喜大空头喜提限时体验卡',
      };
    }
    case 'v2_jacket_flip':
      return {
        code: 'UNANIMOUS · 11.23',
        sectionLabel: '行政夹克战神回归',
        metricLabel: 'BOARD VOTE',
        metricValue: '100% YES',
        metricAccent: '#65A30D',
        progress: Math.min(1, t * 1.4),
        caption: '脱下皮衣换夹克，脸已肿胀',
      };
    case 'v2_vertical_candle': {
      const pct = interpolate(local, [34, 72], [0.8, 31.48], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      return {
        code: 'SHORT SQUEEZE',
        sectionLabel: '垂直大阳线直插云霄',
        metricLabel: '1D SURGE',
        metricValue: `+${pct.toFixed(2)}%`,
        metricAccent: '#22C55E',
        progress: Math.min(1, pct / 31.48),
        caption: '收报 $165.05，空单当场汽化',
      };
    }
    case 'v2_trillion_smoke': {
      const cap = Math.round(interpolate(t, [0, 0.75, 1], [1200, 9520, 9520]));
      return {
        code: 'HISTORIC +$952B',
        sectionLabel: '单日市值飙升近万亿',
        metricLabel: 'MKT CAP Δ',
        metricValue: `+$${cap}亿`,
        metricAccent: '#76B900',
        progress: Math.min(1, cap / 9520),
        caption: '你的保证金已化成一缕青烟',
      };
    }
    case 'c1_hai_pop':
      return {
        code: 'CHORUS · RETURN',
        sectionLabel: '老黄闪现杀回来',
        metricLabel: 'NVDA CLOSE',
        metricValue: '$165.05',
        metricAccent: '#BEF264',
        progress: 1,
        caption: '嗨嗨嗨！休完年假回来上班',
      };
    case 'c1_ai_pop':
      return {
        code: 'MARGIN CALL',
        sectionLabel: '空军彻底栽跟头',
        metricLabel: 'SHORT P&L',
        metricValue: '-100.0%',
        metricAccent: '#FDE047',
        progress: 1,
        caption: '唉唉唉！一键强平丝滑如德芙',
      };
    case 'c1_double_kill':
      return {
        code: 'DOUBLE KILL',
        sectionLabel: '多空双杀教科书',
        metricLabel: 'DAMAGE',
        metricValue: '2x CRIT',
        metricAccent: '#EF4444',
        progress: 0.96,
        caption: '$125 全甩卖 → $165 把你埋',
      };
    case 'c1_rooftop_queue':
      return {
        code: 'ROOFTOP · #001',
        sectionLabel: '空军排队上天台',
        metricLabel: 'ALTITUDE',
        metricValue: '-18°C',
        metricAccent: '#38BDF8',
        progress: 0.88,
        caption: '前方还有 9,999 位大聪明',
      };
    case 'fc_3d_cube':
      return {
        code: 'FINALE · BYE',
        sectionLabel: '感谢空头大善人',
        metricLabel: 'SHORT FAREWELL',
        metricValue: 'BYE BYE!',
        metricAccent: '#E85D4A',
        progress: 1,
        caption: '你慢慢做空，我先收大财 😎',
      };
    case 'fc_charity_award':
      return {
        code: 'WALL ST AWARD',
        sectionLabel: '华尔街年度慈善家',
        metricLabel: 'DONATION',
        metricValue: '100% ALL',
        metricAccent: '#FACC15',
        progress: 1,
        caption: '年度燃料奖：助推万亿市值',
      };
    case 'fc_neon_tunnel':
      return {
        code: 'FINAL VERDICT',
        sectionLabel: '做空老黄我是菜',
        metricLabel: 'SKILL ISSUE',
        metricValue: '菜 MAX',
        metricAccent: '#76B900',
        progress: 1,
        caption: '永远别跟穿皮衣的男人对赌',
      };
    default:
      return {
        code: 'NVDA MV',
        sectionLabel: '做空老黄我是菜',
        metricLabel: 'STATUS',
        metricValue: 'LIVE',
        metricAccent: '#76B900',
        progress: 1,
        caption: '123 BPM',
      };
  }
}
