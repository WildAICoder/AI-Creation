export type SceneDef = {id: string; s: number; e: number; world: 'obsidian'|'cream'|'pastel'|'aurora'|'red'|'pop1'|'pop2'|'pop3'|'pop4'; code: string; zh: string; hud: null | {k: string; v: (p: number) => string; cap: string; max: number}; chrome: boolean; line?: {text: string; key: string}};
const sec = (s: number) => Math.round(s * 30);
const mk = (id: string, s: number, e: number, world: SceneDef['world'], code: string, zh: string, hud: SceneDef['hud'], line?: {text: string; key: string}, chrome = true): SceneDef => ({id, s: sec(s), e: sec(e), world, code, zh, hud, chrome, line});
const n = (a: number, b: number, unit = '', d = 0) => (p: number) => (a + (b - a) * p).toFixed(d) + unit;

export const SCENES: SceneDef[] = [
  mk('title', 0, 2.0, 'pop4', '', '', null, undefined, false),
  mk('v1a', 2.0, 5.92, 'pop4', 'EXAM DAY', '考完先别对答案', {k: '自信指数 · CONFIDENCE', v: n(60, 999, '%'), cap: '猜的全对，不用看', max: 999}, {text: '考完先别对答案，猜的全对不用看', key: '猜的全对'}),
  mk('v1b', 5.92, 9.84, 'pop4', 'XING CE · SHEN LUN', '行测涂卡 · 申论冒烟', {k: '笔温 · PEN TEMP', v: n(36, 480, '°C'), cap: '笔都写出烟来了', max: 480}, {text: '行测涂卡喜气添，申论写到笔生烟', key: '笔生烟'}),
  mk('v1c', 9.84, 13.76, 'pop4', 'GATE', '考场门口 · 风都是甜的', {k: '心情 · MOOD', v: n(40, 100, '% 甜'), cap: '脚步轻快像过年', max: 100}, {text: '考场门口风都甜，脚步轻快像过年', key: '像过年'}),
  mk('v1d', 13.76, 17.68, 'pop4', 'PARTY', '庆功宴 · 提前开席', {k: '体重 · WEIGHT', v: n(60, 75, ' kg'), cap: '烤串奶茶，先吃为敬', max: 75}, {text: '烤串奶茶庆功宴，从此你是公务员', key: '公务员'}),
  mk('sp1', 17.68, 23.96, 'pop4', '', '', null, undefined, false),
  mk('v2a', 23.96, 27.84, 'cream', 'GOOD NEWS', '好运已送达', {k: '快递 · PARCEL', v: n(0, 100, '%'), cap: '好运签收中…', max: 100}, {text: '哎呀未来新科员，好运签收在今天', key: '好运签收'}),
  mk('v2b', 27.84, 31.88, 'pastel', 'SCORE', '查分页面 · 刷新', {k: '分数 · SCORE', v: n(0, 168, ' 分'), cap: '高到离谱，没悬念', max: 168}, {text: '查分页面刚一点，高到离谱没悬念', key: '没悬念'}),
  mk('v2c', 31.88, 35.8, 'pop2', 'FINAL CHECK', '面试 · 体检 · 政审', {k: '通过率 · PASS', v: n(0, 100, '%'), cap: '稳稳过线', max: 100}, {text: '面试考官夸上天，体检政审稳过线', key: '稳过线'}),
  mk('v2d', 35.8, 39.68, 'cream', 'RED LIST', '红榜张贴 · 全家转发', {k: '转发 · SHARES', v: n(0, 9999, '+'), cap: '朋友圈已刷屏', max: 9999}, {text: '你的名字红榜见，全家转发朋友圈', key: '朋友圈'}),
  mk('c1a', 39.68, 43.66, 'pop1', 'CHORUS', '岸 岸 岸', {k: '上岸 · LANDED', v: n(0, 100, '%'), cap: '今年必须上岸', max: 100}, {text: '哦，岸，岸岸岸，今年上岸笑开颜', key: '上岸'}),
  mk('c1b', 43.66, 47.6, 'pop2', 'CHORUS', '编 编 编', {k: '编制 · HEADCOUNT', v: n(0, 1, ' 个', 0), cap: '幸福编制在眼前', max: 1}, {text: '哦，编，编编编，幸福编制在眼前', key: '编制'}),
  mk('c1c', 47.6, 51.5, 'pastel', 'FUTURE', '前程似锦 · 服务人民', {k: '前程 · FUTURE', v: n(0, 100, '% 似锦'), cap: '天地宽，记心间', max: 100}, {text: '前程似锦天地宽，服务人民记心间', key: '服务人民'}),
  mk('c1d', 51.5, 55.38, 'pop3', 'CANDY', '喜糖备好 · 别嫌早', {k: '喜糖 · CANDY', v: n(0, 99, ' 包'), cap: '你注定是公务员', max: 99}, {text: '喜糖备好别嫌早，你注定是公务员', key: '公务员'}),
  mk('sp2a', 55.38, 57.98, 'pop4', '', '', null, undefined, false),
  mk('sp2b', 57.98, 62.32, 'cream', '', '', null, undefined, false),
  mk('f1', 62.32, 65.98, 'pop3', 'FINAL', '编编编编', {k: '录取 · OFFER', v: n(0, 100, '%'), cap: '你注定是公务员', max: 100}, {text: '哦，编，编编编，你注定是公务员', key: '公务员'}),
  mk('f2', 65.98, 70.08, 'pop2', 'FINAL', '圆圆圆圆', {k: '团圆 · REUNION', v: n(0, 100, '%'), cap: '好梦成真都团圆', max: 100}, {text: '哦，圆，圆圆圆，好梦成真都团圆', key: '团圆'}),
  mk('outro', 70.08, 75.2, 'cream', '', '', null, undefined, false),
];
export const sceneAt = (f: number) => SCENES.find(s => f >= s.s && f < s.e) ?? SCENES[SCENES.length - 1];
