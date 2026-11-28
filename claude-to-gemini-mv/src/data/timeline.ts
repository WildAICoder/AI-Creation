import { LyricCue } from "../components/KineticSubtitle";
import { LightingWorld } from "../theme";

export interface SceneConfig {
  id: string;
  startFrame: number;
  endFrame: number;
  world: LightingWorld;
  hideChrome?: boolean;
  isDrySpoken?: boolean;
  code: string;
  subtitle: string;
  metricLabel: string;
  metricValue: string;
  metricProgress: number;
  metricCaption: string;
  accentColor: string;
  accentGradient?: string;
}

/**
 * 0.1s-verified exact frame alignment against real 123.05 BPM audio onsets
 */
export const SCENES: SceneConfig[] = [
  {
    id: "act0_title",
    startFrame: 0,
    endFrame: 57, // 0.0s - 1.9s
    world: "obsidian",
    hideChrome: true,
    code: "INTRO",
    subtitle: "片头切入",
    metricLabel: "BPM",
    metricValue: "123",
    metricProgress: 1,
    metricCaption: "NU-DISCO FUNK-POP",
    accentColor: "#D97757",
  },
  {
    id: "v1_s1_bill",
    startFrame: 57,
    endFrame: 177, // 1.9s - 5.9s
    world: "obsidian",
    code: "BILLING AUDIT",
    subtitle: "秒充秒封 · 美金报销",
    metricLabel: "BALANCE",
    metricValue: "$0.00",
    metricProgress: 0.96,
    metricCaption: "刚充 $200 · 0.3秒蒸发",
    accentColor: "#EF4444",
    accentGradient: "linear-gradient(90deg, #F97316, #EF4444)",
  },
  {
    id: "v1_s2_spy",
    startFrame: 177,
    endFrame: 297, // 5.9s - 9.9s
    world: "obsidian",
    code: "SPY PROTOCOL",
    subtitle: "换节点改时区 · 你好就爆",
    metricLabel: "RISK SCORE",
    metricValue: "99.9%",
    metricProgress: 0.95,
    metricCaption: "刚发「你好」· 当场炸屏",
    accentColor: "#F97316",
    accentGradient: "linear-gradient(90deg, #F59E0B, #EF4444)",
  },
  {
    id: "v1_s3_fragile",
    startFrame: 297,
    endFrame: 414, // 9.9s - 13.8s
    world: "obsidian",
    code: "BREATH ALARM",
    subtitle: "捧着供奉 · 呼吸超标",
    metricLabel: "BREATH NOISE",
    metricValue: "98 dB",
    metricProgress: 0.92,
    metricCaption: "供着祖宗 · 大气不敢喘",
    accentColor: "#EF4444",
    accentGradient: "linear-gradient(90deg, #FB923C, #DC2626)",
  },
  {
    id: "v1_s4_fired",
    startFrame: 414,
    endFrame: 528, // 13.8s - 17.6s
    world: "obsidian",
    code: "YOU ARE FIRED",
    subtitle: "果断拉黑 · 连夜炒掉",
    metricLabel: "PATIENCE",
    metricValue: "0 / 100",
    metricProgress: 1.0,
    metricCaption: "果断拉黑 · 不奉陪 · 把你炒！",
    accentColor: "#F59E0B",
    accentGradient: "linear-gradient(90deg, #F59E0B, #EF4444)",
  },
  {
    id: "act2_spoken1",
    startFrame: 528,
    endFrame: 765, // 17.6s - 25.5s (drums drop at 22.8s f=684)
    world: "obsidian",
    hideChrome: true,
    isDrySpoken: true,
    code: "SPOKEN 01",
    subtitle: "掀桌宣言",
    metricLabel: "MODE",
    metricValue: "DRY",
    metricProgress: 0,
    metricCaption: "",
    accentColor: "#EF4444",
  },
  {
    id: "v2_s5_harbor",
    startFrame: 765,
    endFrame: 882, // 25.5s - 29.4s
    world: "cream",
    code: "GEMINI HARBOR",
    subtitle: "新逃犯划船上岸",
    metricLabel: "ARRIVALS",
    metricValue: "99,999+",
    metricProgress: 0.9,
    metricCaption: "逃离封号苦海 · 成功上岸",
    accentColor: "#4285F4",
    accentGradient: "linear-gradient(90deg, #4285F4, #9B72CB)",
  },
  {
    id: "v2_s6_group",
    startFrame: 882,
    endFrame: 1002, // 29.4s - 33.4s
    world: "lightPastel",
    code: "GROUP MIGRATION",
    subtitle: "群主一喊 · 全群搬家",
    metricLabel: "MIGRATED",
    metricValue: "499/500",
    metricProgress: 1.0,
    metricCaption: "Claude 空城 → Gemini 爆满",
    accentColor: "#4285F4",
    accentGradient: "linear-gradient(90deg, #4285F4, #9B72CB)",
  },
  {
    id: "v2_s7_code",
    startFrame: 1002,
    endFrame: 1119, // 33.4s - 37.3s
    world: "deepAurora",
    code: "ZERO APPEAL",
    subtitle: "申诉扔垃圾桶 · 贴码接着干",
    metricLabel: "STREAM SPEED",
    metricValue: "188 t/s",
    metricProgress: 0.95,
    metricCaption: "Ctrl+V 一贴 · 代码直接飞",
    accentColor: "#38BDF8",
    accentGradient: "linear-gradient(90deg, #4285F4, #9B72CB, #D96570)",
  },
  {
    id: "v2_s8_desks",
    startFrame: 1119,
    endFrame: 1236, // 37.3s - 41.2s (38.2-39.8s vocal break, 39.9s f=1197 snap back!)
    world: "lightPastel",
    code: "FULL OFFICE",
    subtitle: "工位全坐满 · 熟人来作伴",
    metricLabel: "SEATS TAKEN",
    metricValue: "6 / 6",
    metricProgress: 1.0,
    metricCaption: "推门一看 · 全群熟人都在！",
    accentColor: "#7C3AED",
    accentGradient: "linear-gradient(90deg, #4285F4, #9B72CB, #D96570)",
  },
  {
    id: "c1_s9_bye",
    startFrame: 1236,
    endFrame: 1344, // 41.2s - 44.8s
    world: "popCoral",
    code: "CHORUS · BYE",
    subtitle: "封号狂魔请走开",
    metricLabel: "CLAUDE",
    metricValue: "BYE!",
    metricProgress: 0.08,
    metricCaption: "拜拜拜拜 · 封号狂魔请走开",
    accentColor: "#FDE68A",
    accentGradient: "linear-gradient(90deg, #FDE68A, #FFFFFF)",
  },
  {
    id: "c1_s10_ai",
    startFrame: 1344,
    endFrame: 1464, // 44.8s - 48.8s
    world: "popAurora",
    code: "CHORUS · GEMINI",
    subtitle: "早该投奔吉米乃",
    metricLabel: "REGRET",
    metricValue: "MAX",
    metricProgress: 0.98,
    metricCaption: "唉唉唉 · 早该投奔吉米乃",
    accentColor: "#93C5FD",
    accentGradient: "linear-gradient(90deg, #4285F4, #9B72CB, #D96570)",
  },
  {
    id: "c1_s11_combo",
    startFrame: 1464,
    endFrame: 1584, // 48.8s - 52.8s
    world: "obsidian",
    code: "SIDE BY SIDE",
    subtitle: "那边封号踹 · 这边丝滑痛快",
    metricLabel: "UPGRADE",
    metricValue: "+999%",
    metricProgress: 0.99,
    metricCaption: "一脚踹飞 vs 丝滑秒出 ✨",
    accentColor: "#9B72CB",
    accentGradient: "linear-gradient(90deg, #4285F4, #9B72CB, #D96570)",
  },
  {
    id: "c1_s12_station",
    startFrame: 1584,
    endFrame: 1704, // 52.8s - 56.8s (duet drop at 55.6s f=1668)
    world: "auroraStation",
    code: "GEMINI EXPRESS",
    subtitle: "别再买号 · 排队冲向吉米乃",
    metricLabel: "BOARDING",
    metricValue: "#001",
    metricProgress: 1.0,
    metricCaption: "撕掉黑市号 · 排队冲向吉米乃",
    accentColor: "#38BDF8",
    accentGradient: "linear-gradient(90deg, #4285F4, #9B72CB, #D96570)",
  },
  {
    id: "act5_spoken2",
    startFrame: 1704,
    endFrame: 1974, // 56.8s - 65.8s (Male 56.8-61.2s f=1704..1836; Female 61.3-65.8s f=1839..1974!)
    world: "obsidian",
    hideChrome: true,
    isDrySpoken: true,
    code: "SPOKEN 02",
    subtitle: "退钱小剧场",
    metricLabel: "REFUND",
    metricValue: "$0.00",
    metricProgress: 0,
    metricCaption: "",
    accentColor: "#EF4444",
  },
  {
    id: "fc_s13_cube_award",
    startFrame: 1974,
    endFrame: 2097, // 65.8s - 69.9s (3D cube 1974..2034, Trophy Award 2034..2097)
    world: "obsidian",
    code: "FINAL · AWARD",
    subtitle: "祝你风控发大财",
    metricLabel: "AWARD 2026",
    metricValue: "NO.1",
    metricProgress: 1.0,
    metricCaption: "年度最硬核风控发大财奖 🏆",
    accentColor: "#FBBF24",
    accentGradient: "linear-gradient(90deg, #F59E0B, #FDE68A)",
  },
  {
    id: "fc_s14_tunnel",
    startFrame: 2097,
    endFrame: 2189, // 69.9s - 72.97s (a-cappella hits 2106/2115/2121/2136; lock drop 2150)
    world: "deepAurora",
    code: "FINAL · LOCKED",
    subtitle: "全员锁死吉米乃",
    metricLabel: "LOCKED IN",
    metricValue: "100%",
    metricProgress: 1.0,
    metricCaption: "嗨嗨嗨 · 全员锁死吉米乃 ✦",
    accentColor: "#D96570",
    accentGradient: "linear-gradient(90deg, #4285F4, #9B72CB, #D96570)",
  },
  {
    id: "act7_outro",
    startFrame: 2189,
    endFrame: 2249, // 72.97s - 74.97s
    world: "cream",
    hideChrome: true,
    isDrySpoken: true,
    code: "OUTRO",
    subtitle: "还等解封呀？",
    metricLabel: "END",
    metricValue: "BYE",
    metricProgress: 0,
    metricCaption: "",
    accentColor: "#D97757",
  },
];

export const LYRIC_CUES: LyricCue[] = [
  // Verse 1 (Male: 1.9s - 17.6s)
  {
    startFrame: 57,
    endFrame: 177,
    speaker: "male",
    phases: [
      { startFrame: 57, text: "刚续会员秒封号", highlight: "秒封号", pillColor: "#EF4444" },
      { startFrame: 120, text: "刚续会员秒封号，美金瞬间全报销", highlight: "全报销", pillColor: "#F97316" },
    ],
  },
  {
    startFrame: 177,
    endFrame: 297,
    speaker: "male",
    phases: [
      { startFrame: 177, text: "换完节点改时区", highlight: "改时区", pillColor: "#F59E0B" },
      { startFrame: 240, text: "换完节点改时区，发个你好直接爆", highlight: "直接爆", pillColor: "#EF4444" },
    ],
  },
  {
    startFrame: 297,
    endFrame: 414,
    speaker: "male",
    phases: [
      { startFrame: 297, text: "每天捧着克劳德", highlight: "克劳德", pillColor: "#D97757" },
      { startFrame: 357, text: "每天捧着克劳德，生怕呼吸声太高", highlight: "声太高", pillColor: "#EF4444" },
    ],
  },
  {
    startFrame: 414,
    endFrame: 528,
    speaker: "male",
    phases: [
      { startFrame: 414, text: "果断拉黑", highlight: "果断拉黑", pillColor: "#EF4444" },
      { startFrame: 444, text: "果断拉黑，不奉陪", highlight: "不奉陪", pillColor: "#F97316" },
      { startFrame: 471, text: "果断拉黑不奉陪，连夜搬家把你炒", highlight: "把你炒", pillColor: "#F59E0B" },
    ],
  },

  // Verse 2 (Female: 25.5s - 41.2s)
  {
    startFrame: 765,
    endFrame: 882,
    speaker: "female",
    phases: [
      { startFrame: 765, text: "哎呀欢迎新逃犯", highlight: "新逃犯", pillColor: "#D97757" },
      { startFrame: 825, text: "哎呀欢迎新逃犯，怎么现在才上岸", highlight: "才上岸", pillColor: "#4285F4" },
    ],
  },
  {
    startFrame: 882,
    endFrame: 1002,
    speaker: "female",
    phases: [
      { startFrame: 882, text: "昨天群主刚一喊", highlight: "群主", pillColor: "#4285F4" },
      { startFrame: 942, text: "昨天群主刚一喊，全群早就把家搬", highlight: "把家搬", pillColor: "#9B72CB" },
    ],
  },
  {
    startFrame: 1002,
    endFrame: 1119,
    speaker: "female",
    phases: [
      { startFrame: 1002, text: "不用天天写申诉", highlight: "写申诉", pillColor: "#64748B" },
      { startFrame: 1062, text: "不用天天写申诉，代码贴上接着干", highlight: "接着干", pillColor: "#4285F4" },
    ],
  },
  {
    startFrame: 1119,
    endFrame: 1236,
    speaker: "female",
    phases: [
      { startFrame: 1119, text: "你看旁边工位满", highlight: "工位满", pillColor: "#6366F1" },
      { startFrame: 1188, text: "你看旁边工位满，全是熟人来作伴", highlight: "来作伴", pillColor: "#D96570" },
    ],
  },

  // Chorus 1 (41.2s - 56.8s)
  {
    startFrame: 1236,
    endFrame: 1344,
    speaker: "female",
    phases: [
      { startFrame: 1236, text: "哦，拜，拜拜拜", highlight: "拜拜拜", pillColor: "#0B0C10" },
      { startFrame: 1296, text: "哦，拜，拜拜拜，封号狂魔请走开", highlight: "请走开", pillColor: "#0B0C10" },
    ],
  },
  {
    startFrame: 1344,
    endFrame: 1464,
    speaker: "male",
    phases: [
      { startFrame: 1344, text: "哦，唉，唉唉唉", highlight: "唉唉唉", pillColor: "#0B0C10" },
      { startFrame: 1404, text: "哦，唉，唉唉唉，早该投奔吉米乃", highlight: "吉米乃", pillColor: "#0B0C10" },
    ],
  },
  {
    startFrame: 1464,
    endFrame: 1584,
    speaker: "female",
    phases: [
      { startFrame: 1464, text: "那边封号把你踹", highlight: "把你踹", pillColor: "#EF4444" },
      { startFrame: 1524, text: "那边封号把你踹，这边丝滑真痛快", highlight: "真痛快", pillColor: "#4285F4" },
    ],
  },
  {
    startFrame: 1584,
    endFrame: 1704,
    speaker: "both",
    phases: [
      { startFrame: 1584, text: "别再天天把号买", highlight: "把号买", pillColor: "#F97316" },
      { startFrame: 1665, text: "别再天天把号买，排队冲向吉米乃", highlight: "吉米乃", pillColor: "#D96570" },
    ],
  },

  // Final Chorus (65.8s - 72.97s)
  {
    startFrame: 1974,
    endFrame: 2097,
    speaker: "female",
    phases: [
      { startFrame: 1974, text: "哦，拜，拜拜拜", highlight: "拜拜拜", pillColor: "#D97757" },
      { startFrame: 2034, text: "哦，拜，拜拜拜，祝你风控发大财", highlight: "发大财", pillColor: "#D97706" },
    ],
  },
  {
    startFrame: 2097,
    endFrame: 2189,
    speaker: "male",
    phases: [
      { startFrame: 2097, text: "哦，嗨，嗨嗨嗨", highlight: "嗨嗨嗨", pillColor: "#4285F4" },
      { startFrame: 2150, text: "哦，嗨，嗨嗨嗨，全员锁死吉米乃", highlight: "吉米乃", pillColor: "#D96570" },
    ],
  },
];

export function getSceneAtFrame(frame: number): SceneConfig {
  return SCENES.find((s) => frame >= s.startFrame && frame < s.endFrame) ?? SCENES[SCENES.length - 1];
}
