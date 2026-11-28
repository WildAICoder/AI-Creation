import { HudState } from '../components/TopHUD';
import { LyricCue } from '../components/KineticSubtitle';
import { SpectrumPalette, TOTAL_FRAMES, WorldTheme } from '../theme';

export type SceneId =
  | 'title'
  | 'v1_hongyun'
  | 'v1_score'
  | 'v1_pen'
  | 'v1_bell'
  | 'spoken1'
  | 'v2_harbor'
  | 'v2_easy'
  | 'v2_shenlun'
  | 'v2_pass'
  | 'c1_lai'
  | 'c1_hai'
  | 'c1_bloom'
  | 'c1_glory'
  | 'spoken2'
  | 'fc_top'
  | 'fc_kuai'
  | 'outro';

export interface SceneDef {
  id: SceneId;
  startFrame: number;
  endFrame: number;
  theme: WorldTheme;
  spectrumPalette: SpectrumPalette;
  showChrome: boolean;
  activeMusic: boolean;
  hud: HudState;
}

export const SCENES: SceneDef[] = [
  {
    id: 'title',
    startFrame: 0,
    endFrame: 54,
    theme: 'imperialCrimson',
    spectrumPalette: 'solarFlame',
    showChrome: false,
    activeMusic: true,
    hud: {
      code: 'GUOKAO 2027',
      subtitle: '上岸祝福企划',
      metricLabel: 'LUCK STATUS',
      metricValue: '大吉',
      metricProgress: 1,
      caption: '2027 国考鸿运开考',
      accent: 'gold',
    },
  },
  // === ACT 1: VERSE 1 (100% 吉利高燃红金开局) ===
  {
    id: 'v1_hongyun',
    startFrame: 54,
    endFrame: 175,
    theme: 'imperialCrimson',
    spectrumPalette: 'solarFlame',
    showChrome: true,
    activeMusic: true,
    hud: {
      code: 'GUOKAO · 今日大吉',
      subtitle: '鸿运当头精神好',
      metricLabel: 'ENERGY LEVEL',
      metricValue: '100% 满格',
      metricProgress: 1,
      caption: '迎着朝阳，红运开局！',
      accent: 'gold',
    },
  },
  {
    id: 'v1_score',
    startFrame: 175,
    endFrame: 294,
    theme: 'lacquerDark',
    spectrumPalette: 'crimsonGold',
    showChrome: true,
    activeMusic: true,
    hud: {
      code: 'MOCK SCORE UP',
      subtitle: '模考飙分记超牢',
      metricLabel: 'SCORE BOOST',
      metricValue: '91.5 分 ↗',
      metricProgress: 0.96,
      caption: '高频考点刻进 DNA！',
      accent: 'gold',
    },
  },
  {
    id: 'v1_pen',
    startFrame: 294,
    endFrame: 413,
    theme: 'imperialCrimson',
    spectrumPalette: 'solarFlame',
    showChrome: true,
    activeMusic: true,
    hud: {
      code: 'GOLDEN FLOW',
      subtitle: '下笔如飞思路妙',
      metricLabel: 'HIT RATE',
      metricValue: '100% 正解',
      metricProgress: 1,
      caption: '标准答案一眼全锁定！',
      accent: 'jade',
    },
  },
  {
    id: 'v1_bell',
    startFrame: 413,
    endFrame: 538,
    theme: 'blessingDawn',
    spectrumPalette: 'solarFlame',
    showChrome: true,
    activeMusic: true,
    hud: {
      code: 'EXAM HALL BELL',
      subtitle: '胸有成竹自信笑',
      metricLabel: 'CONFIDENCE',
      metricValue: 'MAX 胜券',
      metricProgress: 1,
      caption: '铃声一响，旗开得胜！',
      accent: 'gold',
    },
  },
  // === ACT 2: SPOKEN BREAK 1 (DRY SILENCE · ZERO CHROME) ===
  {
    id: 'spoken1',
    startFrame: 538,
    endFrame: 795,
    theme: 'imperialCrimson',
    spectrumPalette: 'solarFlame',
    showChrome: false,
    activeMusic: false,
    hud: {
      code: 'DEPARTURE',
      subtitle: '出发宣言',
      metricLabel: 'KOI LUCK',
      metricValue: 'MAX',
      metricProgress: 1,
      caption: '稳稳上岸！',
      accent: 'gold',
    },
  },
  // === ACT 3: VERSE 2 (WARM GOLD CREAM -> FESTIVAL GOLD) ===
  {
    id: 'v2_harbor',
    startFrame: 795,
    endFrame: 922,
    theme: 'warmGoldCream',
    spectrumPalette: 'goldRed',
    showChrome: true,
    activeMusic: true,
    hud: {
      code: 'KOI BLESSING',
      subtitle: '锦鲤赞叹好风范',
      metricLabel: 'LUCK BOOST',
      metricValue: '+999%',
      metricProgress: 0.95,
      caption: '今天顺风直达上岸码头',
      accent: 'gold',
    },
  },
  {
    id: 'v2_easy',
    startFrame: 922,
    endFrame: 1041,
    theme: 'warmGoldCream',
    spectrumPalette: 'goldRed',
    showChrome: true,
    activeMusic: true,
    hud: {
      code: 'X-RAY VISION',
      subtitle: '图推资料秒拿捏',
      metricLabel: 'ACCURACY',
      metricValue: '100.0%',
      metricProgress: 1,
      caption: '规律一眼看穿，贼简单',
      accent: 'jade',
    },
  },
  {
    id: 'v2_shenlun',
    startFrame: 1041,
    endFrame: 1159,
    theme: 'festivalGold',
    spectrumPalette: 'goldRed',
    showChrome: true,
    activeMusic: true,
    hud: {
      code: 'ESSAY MASTER',
      subtitle: '申论满点一类文',
      metricLabel: 'ESSAY SCORE',
      metricValue: '88.5 分',
      metricProgress: 0.96,
      caption: '阅卷老师当场拍手赞',
      accent: 'red',
    },
  },
  {
    id: 'v2_pass',
    startFrame: 1159,
    endFrame: 1281,
    theme: 'festivalGold',
    spectrumPalette: 'jadeGold',
    showChrome: true,
    activeMusic: true,
    hud: {
      code: 'ALL CLEAR',
      subtitle: '会做瞎猜全过关',
      metricLabel: 'PASS RATE',
      metricValue: 'ALL ✓',
      metricProgress: 1,
      caption: '神之一手，不留遗憾！',
      accent: 'jade',
    },
  },
  // === ACT 4: CHORUS 1 (FULL-BLEED RED <-> GOLD POP!) ===
  {
    id: 'c1_lai',
    startFrame: 1281,
    endFrame: 1404,
    theme: 'popVermilion',
    spectrumPalette: 'popWhite',
    showChrome: true,
    activeMusic: true,
    hud: {
      code: 'CHORUS · 红运当头',
      subtitle: '上岸好运排成排',
      metricLabel: 'KOI QUEUE',
      metricValue: '8,888 条',
      metricProgress: 1,
      caption: '金色锦鲤列队来报到！',
      accent: 'gold',
    },
  },
  {
    id: 'c1_hai',
    startFrame: 1404,
    endFrame: 1514,
    theme: 'popSunGold',
    spectrumPalette: 'popCrimson',
    showChrome: true,
    activeMusic: true,
    hud: {
      code: 'CHORUS · 金榜摘星',
      subtitle: '笔试高分我来摘',
      metricLabel: 'RANK TARGET',
      metricValue: 'NO. 1',
      metricProgress: 1,
      caption: '笔试第一名直接拿下！',
      accent: 'red',
    },
  },
  {
    id: 'c1_bloom',
    startFrame: 1514,
    endFrame: 1626,
    theme: 'imperialCrimson',
    spectrumPalette: 'solarFlame',
    showChrome: true,
    activeMusic: true,
    hud: {
      code: 'TRAP BREAKER',
      subtitle: '陷阱清零笔生花',
      metricLabel: 'TRAPS CLEARED',
      metricValue: '100% 清空',
      metricProgress: 1,
      caption: '所有题坑通通闪开！',
      accent: 'gold',
    },
  },
  {
    id: 'c1_glory',
    startFrame: 1626,
    endFrame: 1746,
    theme: 'blessingDawn',
    spectrumPalette: 'solarFlame',
    showChrome: true,
    activeMusic: true,
    hud: {
      code: 'HALL OF FAME',
      subtitle: '全员上岸笑开怀',
      metricLabel: 'JOY INDEX',
      metricValue: 'MAX 🎊',
      metricProgress: 1,
      caption: '2027 全员金榜题名！',
      accent: 'gold',
    },
  },
  // === ACT 5: SPOKEN BREAK 2 (DRY SILENCE · FLIP AT f=1860) ===
  {
    id: 'spoken2',
    startFrame: 1746,
    endFrame: 2050,
    theme: 'imperialCrimson',
    spectrumPalette: 'crimsonGold',
    showChrome: false,
    activeMusic: false,
    hud: {
      code: 'SKIT',
      subtitle: '考场捷报',
      metricLabel: 'INTERVIEW',
      metricValue: 'NO.1',
      metricProgress: 1,
      caption: '第一名早就留好位子啦',
      accent: 'gold',
    },
  },
  // === ACT 6: FINAL CHORUS (3D CUBE -> AWARD -> RED-GOLD TUNNEL "快快快来") ===
  {
    id: 'fc_top',
    startFrame: 2050,
    endFrame: 2156,
    theme: 'imperialCrimson',
    spectrumPalette: 'solarFlame',
    showChrome: true,
    activeMusic: true,
    hud: {
      code: 'FINAL · 2027',
      subtitle: '二零二七夺头彩',
      metricLabel: 'HONOR ROLL',
      metricValue: '状元红榜',
      metricProgress: 1,
      caption: '喜气红金，拔得头筹！',
      accent: 'gold',
    },
  },
  {
    id: 'fc_kuai',
    startFrame: 2156,
    endFrame: 2278,
    theme: 'blessingDawn',
    spectrumPalette: 'solarFlame',
    showChrome: true,
    activeMusic: true,
    hud: {
      code: 'FINAL · 捷报速达',
      subtitle: '上岸喜讯马上来',
      metricLabel: 'OFFER SPEED',
      metricValue: '光速送达',
      metricProgress: 1,
      caption: '政审体检一路绿灯！',
      accent: 'gold',
    },
  },
  // === ACT 7: WARM GOLD CREAM INTERACTIVE OUTRO + STAMP STORM ===
  {
    id: 'outro',
    startFrame: 2278,
    endFrame: TOTAL_FRAMES,
    theme: 'warmGoldCream',
    spectrumPalette: 'goldRed',
    showChrome: false,
    activeMusic: false,
    hud: {
      code: 'OUTRO',
      subtitle: '接好运稳过',
      metricLabel: 'BLESSING',
      metricValue: '稳过',
      metricProgress: 1,
      caption: '祝 2027 国考全员上岸',
      accent: 'red',
    },
  },
];

export const SCENE_CUT_FRAMES = SCENES.filter((s) => s.startFrame > 0).map((s) => s.startFrame);

export const SPOKEN2_FLIP_FRAME = 1860; // Male finishes "这把稳进面吧——！" at f=1853, Female begins "嘻嘻嘻~" at f=1864

export const LYRIC_CUES: LyricCue[] = [
  // Verse 1 (全八连押全正向吉利版!)
  {
    id: 'v1-1',
    startFrame: 54,
    endFrame: 175,
    speaker: 'male',
    prefix: '2027 迎国考，鸿运当头',
    highlight: '精神好',
    pillColor: '#FFD65A',
    pillTextColor: '#5C0B0E',
  },
  {
    id: 'v1-2',
    startFrame: 175,
    endFrame: 294,
    speaker: 'male',
    prefix: '真题模考分数飙，高频考点',
    highlight: '记超牢',
    pillColor: '#F5B82E',
    pillTextColor: '#2A0A08',
  },
  {
    id: 'v1-3',
    startFrame: 294,
    endFrame: 413,
    speaker: 'male',
    prefix: '下笔如飞思路妙，标准答案',
    highlight: '全找到',
    pillColor: '#FFD65A',
    pillTextColor: '#5C0B0E',
  },
  {
    id: 'v1-4',
    startFrame: 413,
    endFrame: 538,
    speaker: 'male',
    prefix: '考场铃声刚一敲，胸有成竹',
    highlight: '自信笑',
    pillColor: '#FFD65A',
    pillTextColor: '#5C0B0E',
  },
  // Verse 2
  {
    id: 'v2-1',
    startFrame: 795,
    endFrame: 922,
    speaker: 'female',
    prefix: '哎呀考生好风范，今天顺风',
    highlight: '稳上岸',
    pillColor: '#D92626',
    pillTextColor: '#FFFDF8',
  },
  {
    id: 'v2-2',
    startFrame: 922,
    endFrame: 1041,
    speaker: 'female',
    prefix: '图推一眼全看穿，资料拿捏',
    highlight: '贼简单',
    pillColor: '#E63928',
    pillTextColor: '#FFFDF8',
  },
  {
    id: 'v2-3',
    startFrame: 1041,
    endFrame: 1159,
    speaker: 'female',
    prefix: '申论观点踩满点，阅卷老师',
    highlight: '拍手赞',
    pillColor: '#D92626',
    pillTextColor: '#FFFDF8',
  },
  {
    id: 'v2-4',
    startFrame: 1159,
    endFrame: 1281,
    speaker: 'female',
    prefix: '会的全对没遗憾，不会瞎猜',
    highlight: '也过关',
    pillColor: '#10B981',
    pillTextColor: '#FFFFFF',
  },
  // Chorus 1
  {
    id: 'c1-1',
    startFrame: 1281,
    endFrame: 1404,
    speaker: 'female',
    prefix: '哦，来，来来来，上岸好运',
    highlight: '排成排',
    pillColor: '#FFD65A',
    pillTextColor: '#5C0B0E',
  },
  {
    id: 'c1-2',
    startFrame: 1404,
    endFrame: 1514,
    speaker: 'male',
    prefix: '哦，嗨，嗨嗨嗨，笔试高分',
    highlight: '我来摘',
    pillColor: '#B8141E',
    pillTextColor: '#FFFDF8',
  },
  {
    id: 'c1-3',
    startFrame: 1514,
    endFrame: 1626,
    speaker: 'female',
    prefix: '所有陷阱快走开，笔下生花',
    highlight: '放光彩',
    pillColor: '#FFD65A',
    pillTextColor: '#3B080A',
  },
  {
    id: 'c1-4',
    startFrame: 1626,
    endFrame: 1746,
    speaker: 'both',
    prefix: '考场封神真痛快，全员上岸',
    highlight: '笑开怀',
    pillColor: '#FFD65A',
    pillTextColor: '#5C0B0E',
  },
  // Final Chorus
  {
    id: 'fc-1',
    startFrame: 2050,
    endFrame: 2156,
    speaker: 'female',
    prefix: '哦，来，来来来，2027 ',
    highlight: '夺头彩',
    pillColor: '#FFD65A',
    pillTextColor: '#4A080C',
  },
  {
    id: 'fc-2',
    startFrame: 2156,
    endFrame: 2278,
    speaker: 'both',
    prefix: '哦，快，快快快，上岸喜讯',
    highlight: '马上来',
    pillColor: '#E63928',
    pillTextColor: '#FFFDF8',
  },
];

export function getActiveScene(frame: number): SceneDef {
  for (const s of SCENES) {
    if (frame >= s.startFrame && frame < s.endFrame) {
      return s;
    }
  }
  return SCENES[SCENES.length - 1];
}
