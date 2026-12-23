export const FPS = 30;
export const TOTAL_FRAMES = 8094; // 269.80s @ 30fps

export const sec = (s: number): number => Math.round(s * FPS);

export type SubtitleCue = {
  startSec: number;
  endSec: number;
  text: string;
  highlight?: string;
};

/**
 * 116 frame-exact single-clause spoken subtitles.
 * Strictly zero Chinese punctuation marks; one crisp sentence/clause per cue.
 */
export const SUBTITLE_CUES: SubtitleCue[] = [
  // 01 Opening
  { startSec: 1.15, endSec: 2.75, text: "我问 GPT 6.3", highlight: "GPT 6.3" },
  { startSec: 3.08, endSec: 4.25, text: "人这一生" },
  { startSec: 4.42, endSec: 5.75, text: "到底该怎么过", highlight: "怎么过" },
  { startSec: 6.32, endSec: 7.80, text: "沉默了几秒之后" },
  { startSec: 8.10, endSec: 9.75, text: "它给了我一段话" },

  // 02 Waiting for Life
  { startSec: 11.48, endSec: 12.60, text: "它说" },
  { startSec: 13.00, endSec: 14.58, text: "大多数人活到一半" },
  { startSec: 14.70, endSec: 16.48, text: "才会突然反应过来" },
  { startSec: 16.72, endSec: 18.75, text: "我们根本不是在过日子", highlight: "过日子" },
  { startSec: 18.92, endSec: 20.85, text: "我们一直在等日子", highlight: "等日子" },
  { startSec: 21.22, endSec: 22.50, text: "等考完试" },
  { startSec: 22.58, endSec: 23.68, text: "等升了职" },
  { startSec: 23.82, endSec: 24.80, text: "等攒够钱" },
  { startSec: 24.90, endSec: 26.10, text: "等忙完这一阵" },
  { startSec: 26.22, endSec: 27.62, text: "再好好生活", highlight: "好好生活" },
  { startSec: 28.25, endSec: 29.75, text: "可你回头看看" },
  { startSec: 30.08, endSec: 32.32, text: "哪一次不是这一阵刚熬过去" },
  { startSec: 32.45, endSec: 34.65, text: "下一阵马上又顶上来了", highlight: "下一阵" },
  { startSec: 35.85, endSec: 37.55, text: "人这辈子最冤的事" },
  { startSec: 37.75, endSec: 39.75, text: "就是总把今天当彩排", highlight: "当彩排" },
  { startSec: 40.55, endSec: 43.25, text: "等哪天突然闲下来才发现" },
  { startSec: 43.60, endSec: 45.45, text: "原来当年以为的彩排" },
  { startSec: 45.78, endSec: 48.50, text: "其实就是正片本身", highlight: "正片本身" },

  // 03 Midnight & Self-Forgiveness
  { startSec: 50.50, endSec: 51.82, text: "你有没有发现" },
  { startSec: 51.88, endSec: 53.88, text: "很多人深夜舍不得睡", highlight: "深夜舍不得睡" },
  { startSec: 54.12, endSec: 56.35, text: "根本不是手机有多好玩" },
  { startSec: 57.18, endSec: 58.95, text: "只是白天全给了工作" },
  { startSec: 59.15, endSec: 60.05, text: "给了别人" },
  { startSec: 60.20, endSec: 61.78, text: "给了数不清的应该", highlight: "应该" },
  { startSec: 62.20, endSec: 63.25, text: "只有关了灯", highlight: "关了灯" },
  { startSec: 63.42, endSec: 65.10, text: "没人叫你名字的时候" },
  { startSec: 65.48, endSec: 66.40, text: "你才觉得" },
  { startSec: 66.75, endSec: 68.52, text: "今天总算有一会儿" },
  { startSec: 68.56, endSec: 70.12, text: "是属于自己的", highlight: "属于自己的" },
  { startSec: 71.22, endSec: 72.92, text: "我们活得太紧绷了", highlight: "太紧绷了" },
  { startSec: 72.98, endSec: 74.80, text: "总觉得慢一步就会输" },
  { startSec: 74.92, endSec: 76.15, text: "错一次就完了" },
  { startSec: 76.95, endSec: 78.68, text: "可谁都是第一次当人", highlight: "第一次当人" },
  { startSec: 78.82, endSec: 80.60, text: "谁手里也没有剧本" },
  { startSec: 81.48, endSec: 83.12, text: "别总拿现在的眼光" },
  { startSec: 83.28, endSec: 86.15, text: "去审判当年那个手足无措的自己", highlight: "手足无措" },
  { startSec: 86.95, endSec: 88.10, text: "那时候的你" },
  { startSec: 88.25, endSec: 90.48, text: "已经用尽手里仅有的见识" },
  { startSec: 90.62, endSec: 92.35, text: "在尽量往前走了" },
  { startSec: 93.35, endSec: 94.58, text: "那些摔过的跤" },
  { startSec: 94.72, endSec: 95.62, text: "走错的路" },
  { startSec: 95.75, endSec: 96.78, text: "流过的眼泪" },
  { startSec: 96.98, endSec: 98.90, text: "从来不是人生的废片", highlight: "不是人生的废片" },
  { startSec: 99.42, endSec: 100.65, text: "它们最后" },
  { startSec: 100.75, endSec: 103.75, text: "都会长成你骨头里的底气", highlight: "骨头里的底气" },

  // 04 Cherish People
  { startSec: 105.55, endSec: 106.92, text: "还有一件事" },
  { startSec: 107.08, endSec: 109.05, text: "越长大越觉得残忍", highlight: "残忍" },
  { startSec: 109.78, endSec: 111.75, text: "我们总把最好的脾气", highlight: "最好的脾气" },
  { startSec: 111.78, endSec: 114.55, text: "给了下周就忘了名字的陌生人" },
  { startSec: 114.78, endSec: 116.52, text: "却把最敷衍的语气" },
  { startSec: 116.55, endSec: 118.50, text: "留给了最亲近的人", highlight: "最亲近的人" },
  { startSec: 119.22, endSec: 121.32, text: "总以为以后还有很多顿饭" },
  { startSec: 121.45, endSec: 122.58, text: "很多个过年" },
  { startSec: 122.95, endSec: 124.55, text: "可父母走路变慢", highlight: "走路变慢" },
  { startSec: 124.75, endSec: 126.28, text: "老朋友渐渐走散" },
  { startSec: 126.45, endSec: 128.65, text: "从来都不会提前打招呼", highlight: "不会提前打招呼" },
  { startSec: 129.70, endSec: 130.65, text: "趁来得及", highlight: "趁来得及" },
  { startSec: 130.82, endSec: 132.22, text: "去见想见的人" },
  { startSec: 132.42, endSec: 135.10, text: "好好吃几顿不赶时间的饭吧", highlight: "不赶时间的饭" },
  { startSec: 135.80, endSec: 138.45, text: "这一生不需要被全世界理解" },
  { startSec: 138.68, endSec: 141.18, text: "有两三个见过你最狼狈的样子" },
  { startSec: 141.30, endSec: 144.80, text: "却还是愿意坐在一张桌上陪你吃顿饭的人", highlight: "陪你吃顿饭" },
  { startSec: 145.10, endSec: 147.60, text: "就已经是顶大的福气", highlight: "顶大的福气" },

  // 05 How to Live
  { startSec: 149.48, endSec: 151.35, text: "所以如果真要问我" },
  { startSec: 151.45, endSec: 153.60, text: "人这一生该怎么过" },
  { startSec: 154.20, endSec: 157.15, text: "别把它过成一场向别人交差的比赛", highlight: "交差的比赛" },
  { startSec: 157.45, endSec: 161.15, text: "把它过成一场你自己亲身尝过味道的体验", highlight: "亲身尝过味道" },
  { startSec: 161.92, endSec: 162.80, text: "饿了" },
  { startSec: 163.05, endSec: 165.25, text: "认真吃一顿冒热气的饭", highlight: "冒热气的饭" },
  { startSec: 165.58, endSec: 167.12, text: "累了别硬扛" },
  { startSec: 167.40, endSec: 169.25, text: "踏踏实实睡个好觉", highlight: "睡个好觉" },
  { startSec: 169.72, endSec: 171.15, text: "傍晚起风的时候" },
  { startSec: 171.35, endSec: 172.85, text: "把手机放进兜里" },
  { startSec: 172.98, endSec: 174.30, text: "抬头看一眼天", highlight: "抬头看一眼天" },
  { startSec: 174.88, endSec: 176.92, text: "给自己留一点没用的热爱", highlight: "没用的热爱" },
  { startSec: 177.00, endSec: 178.25, text: "不为了赚钱" },
  { startSec: 178.30, endSec: 179.52, text: "不为了炫耀" },
  { startSec: 179.65, endSec: 181.75, text: "只为了让你眼睛亮一下", highlight: "眼睛亮一下" },
  { startSec: 182.35, endSec: 185.80, text: "一辈子轰轰烈烈的日子加起来没几天" },
  { startSec: 186.28, endSec: 188.18, text: "能把这些寻常的周二", highlight: "寻常的周二" },
  { startSec: 188.40, endSec: 190.20, text: "普通的傍晚过暖了" },
  { startSec: 190.82, endSec: 192.28, text: "这一生的大半" },
  { startSec: 192.60, endSec: 194.30, text: "就已经稳了", highlight: "就已经稳了" },

  // 06 Golden Hour Reflection
  { startSec: 196.48, endSec: 197.70, text: "到了最后" },
  { startSec: 197.85, endSec: 200.00, text: "衡量这一生值不值得的" },
  { startSec: 200.20, endSec: 202.92, text: "从来不是账户上剩了多少零", highlight: "多少零" },
  { startSec: 203.15, endSec: 205.55, text: "也不是别人嘴里怎么评价你" },
  { startSec: 206.10, endSec: 207.55, text: "而是老了以后" },
  { startSec: 207.70, endSec: 209.45, text: "某个晒着太阳的下午", highlight: "晒着太阳的下午" },
  { startSec: 209.65, endSec: 211.85, text: "你闭上眼睛回想这辈子" },
  { startSec: 212.25, endSec: 214.85, text: "能平平静静地对自己说一句" },
  { startSec: 215.65, endSec: 217.95, text: "甜的我尝过了", highlight: "尝过了" },
  { startSec: 218.18, endSec: 220.25, text: "苦的我也扛下来了" },
  { startSec: 220.65, endSec: 222.35, text: "怕过哭过" },
  { startSec: 222.60, endSec: 224.02, text: "但也真的大笑过" },
  { startSec: 224.15, endSec: 225.25, text: "认真爱过", highlight: "认真爱过" },
  { startSec: 225.85, endSec: 227.30, text: "这一趟不好走" },
  { startSec: 227.48, endSec: 229.60, text: "但我没闭着眼糊弄过去" },
  { startSec: 230.08, endSec: 231.22, text: "我是睁着眼" },
  { startSec: 231.42, endSec: 232.18, text: "踩着地" },
  { startSec: 232.42, endSec: 233.25, text: "一步一步", highlight: "一步一步" },
  { startSec: 233.48, endSec: 234.95, text: "自己走完的" },
  { startSec: 235.75, endSec: 236.95, text: "如果能这样" },
  { startSec: 237.35, endSec: 238.28, text: "这一生" },
  { startSec: 238.65, endSec: 240.30, text: "就值了", highlight: "就值了" },

  // 07 Outro
  { startSec: 241.65, endSec: 243.35, text: "看到最后一句的时候" },
  { startSec: 243.45, endSec: 245.75, text: "我盯着屏幕愣了很久", highlight: "愣了很久" },
  { startSec: 246.15, endSec: 247.78, text: "明明它没有体温", highlight: "没有体温" },
  { startSec: 248.05, endSec: 249.60, text: "没吃过一顿热饭" },
  { startSec: 249.75, endSec: 251.95, text: "也没熬过凌晨两点的夜" },
  { startSec: 252.45, endSec: 254.28, text: "却用最温柔的方式" },
  { startSec: 254.30, endSec: 256.25, text: "提醒了我们" },
  { startSec: 256.55, endSec: 259.10, text: "该怎么好好活着", highlight: "好好活着" },
];
