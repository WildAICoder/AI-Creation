import { LyricCue } from '../components/KineticSubtitle';
import { secToFrame } from '../theme';

export const SCENES = {
  coldOpen: { start: secToFrame(0), end: secToFrame(6.1) },
  chorus1: { start: secToFrame(6.1), end: secToFrame(21.75) },
  verse1: { start: secToFrame(21.75), end: secToFrame(37.2) },
  spoken1: { start: secToFrame(37.2), end: secToFrame(43.95) },
  chorus2: { start: secToFrame(43.95), end: secToFrame(59.75) },
  verse2: { start: secToFrame(59.75), end: secToFrame(75.15) },
  spoken2: { start: secToFrame(75.15), end: secToFrame(86.1) },
  finalChorus: { start: secToFrame(86.1), end: secToFrame(95.1) },
  outro: { start: secToFrame(95.1), end: 3358 },
} as const;

const PILL_RED = 'linear-gradient(135deg, #EF4444, #F97316)';
const PILL_GOLD = 'linear-gradient(135deg, #F59E0B, #EA580C)';
const PILL_AURORA = 'linear-gradient(135deg, #3B82F6, #8B5CF6)';
const PILL_PINK = 'linear-gradient(135deg, #8B5CF6, #EC4899)';
const PILL_CYAN = 'linear-gradient(135deg, #06B6D4, #3B82F6)';
const PILL_EMERALD = 'linear-gradient(135deg, #10B981, #0EA5E9)';
const PILL_BRIGHT_GOLD = 'linear-gradient(135deg, #FACC15, #F59E0B)';

/**
 * Word-level Whisper verified subtitle cues aligned to uploaded MP3.
 * Spoken interludes render their own giant center-stage kinetic typography,
 * so hideBottomSubtitle is true during dry spoken sections.
 */
export const LYRIC_CUES: LyricCue[] = [
  // Cold Open (0:00 - 0:06.10)
  {
    startSec: 0.95,
    endSec: 3.15,
    prefix: '哎！黄金狂掉',
    highlight: '两千多刀啦',
    highlightDelaySec: 0.45,
    pillBg: PILL_RED,
    speaker: 'female',
  },
  {
    startSec: 3.18,
    endSec: 6.08,
    prefix: '你的金戒指，还敢',
    highlight: '算账吗？',
    highlightDelaySec: 1.5,
    pillBg: PILL_GOLD,
    speaker: 'female',
  },

  // Chorus 1 (0:06.10 - 0:21.75)
  {
    startSec: 6.1,
    endSec: 8.06,
    prefix: '金价往下',
    highlight: '掉，掉，掉！',
    highlightDelaySec: 0.65,
    pillBg: PILL_BRIGHT_GOLD,
    pillText: '#111827',
    speaker: 'female',
  },
  {
    startSec: 8.06,
    endSec: 9.95,
    prefix: '心跳跟着',
    highlight: '跳，跳，跳！',
    highlightDelaySec: 0.5,
    pillBg: PILL_RED,
    speaker: 'female',
  },
  {
    startSec: 9.95,
    endSec: 11.88,
    prefix: '血压直接',
    highlight: '飙，飙，飙！',
    highlightDelaySec: 0.55,
    pillBg: PILL_BRIGHT_GOLD,
    pillText: '#111827',
    speaker: 'female',
  },
  {
    startSec: 11.88,
    endSec: 13.74,
    prefix: '账面数字',
    highlight: '少，少，少！',
    highlightDelaySec: 0.6,
    pillBg: PILL_PINK,
    speaker: 'female',
  },
  {
    startSec: 13.74,
    endSec: 15.82,
    prefix: '眨眼摔掉',
    highlight: '两千多刀',
    highlightDelaySec: 0.65,
    pillBg: PILL_RED,
    speaker: 'female',
  },
  {
    startSec: 15.82,
    endSec: 17.92,
    prefix: '高点上车',
    highlight: '全套牢！',
    highlightDelaySec: 0.6,
    pillBg: PILL_GOLD,
    speaker: 'female',
  },
  {
    startSec: 17.92,
    endSec: 19.95,
    prefix: '别追高，',
    highlight: '别乱抄',
    highlightDelaySec: 0.75,
    pillBg: PILL_AURORA,
    speaker: 'female',
  },
  {
    startSec: 19.95,
    endSec: 21.75,
    prefix: '冷静别慌',
    highlight: '第一条！',
    highlightDelaySec: 0.65,
    pillBg: PILL_CYAN,
    speaker: 'female',
  },

  // Verse 1 (0:21.75 - 0:37.20)
  {
    startSec: 21.75,
    endSec: 25.55,
    prefix: '回看1月29，5598',
    highlight: '冲五千六',
    highlightDelaySec: 1.8,
    pillBg: PILL_GOLD,
    speaker: 'female',
  },
  {
    startSec: 25.55,
    endSec: 27.32,
    prefix: '避险王牌',
    highlight: '抢到手',
    highlightDelaySec: 0.8,
    pillBg: PILL_GOLD,
    speaker: 'female',
  },
  {
    startSec: 27.32,
    endSec: 29.4,
    prefix: '十个月后',
    highlight: '全颤抖！',
    highlightDelaySec: 0.85,
    pillBg: PILL_RED,
    speaker: 'female',
  },
  {
    startSec: 29.4,
    endSec: 31.18,
    prefix: '年初金饰',
    highlight: '一千七',
    highlightDelaySec: 0.7,
    pillBg: PILL_GOLD,
    speaker: 'female',
  },
  {
    startSec: 31.18,
    endSec: 33.15,
    prefix: '3502',
    highlight: '砸出新低！',
    highlightDelaySec: 0.7,
    pillBg: PILL_RED,
    speaker: 'female',
  },
  {
    startSec: 33.15,
    endSec: 34.62,
    prefix: '累计回撤',
    highlight: '三十七',
    highlightDelaySec: 0.45,
    pillBg: PILL_RED,
    speaker: 'female',
  },
  {
    startSec: 34.62,
    endSec: 37.2,
    prefix: '单周跌近9个点',
    highlight: '像滑梯！',
    highlightDelaySec: 1.15,
    pillBg: PILL_PINK,
    speaker: 'female',
  },

  // Spoken 1 (0:37.20 - 0:43.95) - Center stage handles visuals directly
  {
    startSec: 37.2,
    endSec: 43.95,
    prefix: '',
    highlight: '',
    hideBottomSubtitle: true,
  },

  // Chorus 2 (0:43.95 - 0:59.75)
  {
    startSec: 43.95,
    endSec: 46.1,
    prefix: '金价往下',
    highlight: '掉，掉，掉！',
    highlightDelaySec: 0.7,
    pillBg: PILL_RED,
    speaker: 'female',
  },
  {
    startSec: 46.1,
    endSec: 48.0,
    prefix: '心跳跟着',
    highlight: '跳，跳，跳！',
    highlightDelaySec: 0.65,
    pillBg: PILL_PINK,
    speaker: 'female',
  },
  {
    startSec: 48.0,
    endSec: 49.9,
    prefix: '血压直接',
    highlight: '飙，飙，飙！',
    highlightDelaySec: 0.55,
    pillBg: PILL_GOLD,
    speaker: 'female',
  },
  {
    startSec: 49.9,
    endSec: 51.78,
    prefix: '账面数字',
    highlight: '少，少，少！',
    highlightDelaySec: 0.65,
    pillBg: PILL_AURORA,
    speaker: 'female',
  },
  {
    startSec: 51.78,
    endSec: 53.85,
    prefix: '眨眼摔掉',
    highlight: '两千多刀',
    highlightDelaySec: 0.75,
    pillBg: PILL_RED,
    speaker: 'female',
  },
  {
    startSec: 53.85,
    endSec: 55.58,
    prefix: '高点上车',
    highlight: '全套牢！',
    highlightDelaySec: 0.65,
    pillBg: PILL_GOLD,
    speaker: 'female',
  },
  {
    startSec: 55.58,
    endSec: 57.75,
    prefix: '别追高，',
    highlight: '别乱抄',
    highlightDelaySec: 0.8,
    pillBg: PILL_AURORA,
    speaker: 'female',
  },
  {
    startSec: 57.75,
    endSec: 59.75,
    prefix: '冷静别慌',
    highlight: '第一条！',
    highlightDelaySec: 0.7,
    pillBg: PILL_CYAN,
    speaker: 'female',
  },

  // Verse 2 (0:59.75 - 1:15.15)
  {
    startSec: 59.75,
    endSec: 61.7,
    prefix: '联储放鹰',
    highlight: '利率涨',
    highlightDelaySec: 0.75,
    pillBg: PILL_RED,
    speaker: 'female',
  },
  {
    startSec: 61.7,
    endSec: 63.55,
    prefix: '美元美债',
    highlight: '全走强',
    highlightDelaySec: 0.75,
    pillBg: PILL_EMERALD,
    speaker: 'female',
  },
  {
    startSec: 63.55,
    endSec: 65.45,
    prefix: '黄金无息',
    highlight: '太受伤',
    highlightDelaySec: 0.75,
    pillBg: PILL_GOLD,
    speaker: 'female',
  },
  {
    startSec: 65.45,
    endSec: 67.35,
    prefix: '资金全线',
    highlight: '换赛场！',
    highlightDelaySec: 0.75,
    pillBg: PILL_AURORA,
    speaker: 'female',
  },
  {
    startSec: 67.35,
    endSec: 69.25,
    prefix: '美股回调',
    highlight: '急变现',
    highlightDelaySec: 0.75,
    pillBg: PILL_RED,
    speaker: 'female',
  },
  {
    startSec: 69.25,
    endSec: 71.15,
    prefix: '抛金补仓',
    highlight: '去换钱',
    highlightDelaySec: 0.75,
    pillBg: PILL_GOLD,
    speaker: 'female',
  },
  {
    startSec: 71.15,
    endSec: 73.05,
    prefix: '踩踏带崩',
    highlight: '金饰店',
    highlightDelaySec: 0.75,
    pillBg: PILL_PINK,
    speaker: 'female',
  },
  {
    startSec: 73.05,
    endSec: 75.15,
    prefix: '一零八零',
    highlight: '在眼前！',
    highlightDelaySec: 0.75,
    pillBg: PILL_CYAN,
    speaker: 'female',
  },

  // Spoken 2 (1:15.15 - 1:26.10) - Center stage handles visuals
  {
    startSec: 75.15,
    endSec: 86.1,
    prefix: '',
    highlight: '',
    hideBottomSubtitle: true,
  },

  // Final Chorus (1:26.10 - 1:35.10)
  {
    startSec: 86.1,
    endSec: 87.85,
    prefix: '哦，',
    highlight: '掉，掉，掉！',
    highlightDelaySec: 0.35,
    pillBg: PILL_RED,
    speaker: 'female',
  },
  {
    startSec: 87.85,
    endSec: 90.1,
    prefix: '别被心情',
    highlight: '牵着跑！',
    highlightDelaySec: 0.9,
    pillBg: PILL_GOLD,
    speaker: 'female',
  },
  {
    startSec: 90.1,
    endSec: 91.95,
    prefix: '哦，',
    highlight: '跳，跳，跳！',
    highlightDelaySec: 0.35,
    pillBg: PILL_PINK,
    speaker: 'female',
  },
  {
    startSec: 91.95,
    endSec: 95.1,
    prefix: '守住仓位',
    highlight: '第一条！',
    highlightDelaySec: 0.75,
    pillBg: PILL_AURORA,
    speaker: 'female',
  },

  // Outro (1:35.10 - 1:51.92) - Center stage handles typography
  {
    startSec: 95.1,
    endSec: 112.0,
    prefix: '',
    highlight: '',
    hideBottomSubtitle: true,
  },
];

export function getActiveCue(frame: number, fps = 30): LyricCue | null {
  const t = frame / fps;
  for (const cue of LYRIC_CUES) {
    if (t >= cue.startSec && t < cue.endSec) {
      return cue;
    }
  }
  return null;
}
