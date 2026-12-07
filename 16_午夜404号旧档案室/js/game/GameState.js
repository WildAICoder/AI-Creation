// 集中式状态机 + 事件总线 + 线索手记 + 三段式渐进提示引擎
// 纯逻辑实现（不依赖 DOM / THREE），可在 Node 中直接自动化测试

export const CODES = {
  DESK_BOX: '174',
  PHONE: '4048',
  CABINET_SEQ: ['A1', 'C3', 'A3', 'B2'], // A上 → C下 → A下 → B中
  SUPPLY: '529',
  SCOPE_FREQ: 74,
  SCOPE_PHASE: 3,
  BREAKERS: [1, 0, 1, 1], // 开-关-开-开
  DOOR: '2340'
};

export const DRAWER_NAMES = {
  A1: 'A 柜 · 上层',
  A2: 'A 柜 · 中层',
  A3: 'A 柜 · 下层',
  B1: 'B 柜 · 上层',
  B2: 'B 柜 · 中层',
  B3: 'B 柜 · 下层',
  C1: 'C 柜 · 上层',
  C2: 'C 柜 · 中层',
  C3: 'C 柜 · 下层'
};

/** 13 个阶段：按依赖顺序排列，提示引擎指向「最早未完成」的一步 */
const STEPS = [
  {
    key: 'light',
    done: (f) => f.calendarRevealed || f.deskBoxOpen,
    objective: '弄清值班登记簿里「红光下才看得清」指的是什么',
    hints: [
      '值班登记簿最后一页写着：主灯镇流器老化，启用了应急灯。',
      '去南墙找到照明总闸，把主灯关掉。',
      '关掉主灯后应急红光亮起，再去看南墙那本 1998 年挂历。'
    ]
  },
  {
    key: 'deskBox',
    done: (f) => f.deskBoxOpen,
    objective: '打开东墙值班桌上的三联密码盒',
    hints: ['值班桌上有一只三联密码盒。', '密码写在挂历上，只有在应急红光下才显现。', '密码盒密码是 174。']
  },
  {
    key: 'uv',
    done: (f) => f.hasUV,
    objective: '用铜钥匙打开值班桌的抽屉',
    hints: ['密码盒里有东西。', '用盒里的铜钥匙打开值班桌的抽屉。', '拿到紫外线手电筒后，按 F 或点道具栏的图标开关它。']
  },
  {
    key: 'poster',
    done: (f) => f.posterRead || f.phoneCalled,
    objective: '找出内线电话号码',
    hints: ['秘录纸条说：号码用荧光漆写在《保密守则》上。', '打开紫外线手电筒，照西墙那张《保密守则》。', '紫外灯下显影的内线号码是 4048。']
  },
  {
    key: 'phone',
    done: (f) => f.phoneCalled,
    objective: '用值班桌上的转盘电话拨通内线',
    hints: ['需要打一通内线电话。', '用值班桌上的老式转盘电话拨打 4048。', '依次拨 4-0-4-8，听听语音说了什么。']
  },
  {
    key: 'cabinet',
    done: (f) => f.darkroomOpen,
    objective: '按语音提示的顺序触碰铁皮柜暗扣',
    hints: ['语音里念了一串铁皮柜的顺序。', '顺序是：A 上 → C 下 → A 下 → B 中。', '依次点击 A 柜上层、C 柜下层、A 柜下层、B 柜中层。']
  },
  {
    key: 'mirror',
    done: (f) => f.mirrorRead || f.supplyOpen,
    objective: '在暗房里找出备品箱的密码',
    hints: ['暗房北墙有面老挂镜，镜面上用白漆写着「真言在反」。', '用紫外灯照镜子，把反写的数字左右翻转过来读。', '镜中显影的是反写的 925，真实密码是 529。']
  },
  {
    key: 'supply',
    done: (f) => f.supplyOpen,
    objective: '打开主室西墙的铁皮备品箱',
    hints: ['主室西墙有一只铁皮备品箱。', '密码来自暗房那面镜子。', '备品箱密码是 529。']
  },
  {
    key: 'tape',
    done: (f) => f.tapePlayed,
    objective: '播放备品箱里的 1998 封存磁带',
    hints: ['备品箱里有一盘磁带和一支保险丝。', '把磁带放进西墙工具架上的双卡录音机。', '播放磁带，记住里面的「74 兆赫、相位 3」。']
  },
  {
    key: 'scope',
    done: (f) => f.scopeTuned,
    objective: '在暗房监听台上调准示波器',
    hints: ['暗房监听台的示波器需要调频。', '按磁带里的参数转动两个旋钮，让实线波与虚线波重合。', '频率调到 74，相位调到 3。']
  },
  {
    key: 'breaker',
    done: (f) => f.doorPowered,
    objective: '给主室防盗铁门的电磁锁恢复供电',
    hints: ['主室铁门的电磁锁还断着电。', '暗房东墙的配电箱：先装入陶瓷保险丝，再按接线图拨开关。', '装入保险丝后，把四路开关拨成 开-关-开-开。']
  },
  {
    key: 'doorCode',
    done: (f) => f.doorCodeRead || f.escaped,
    objective: '找出防盗铁门的最后一道密码',
    hints: ['还差最后一道门。', '用紫外线手电筒照南墙铁门的门框。', '门楣上显影的数字是 2340 —— 正是值班簿停下的 23:40。']
  },
  {
    key: 'exit',
    done: (f) => f.escaped,
    objective: '插入值班铜钥匙，输入密码，离开 404 室',
    hints: ['钥匙和密码都齐了。', '在铁门面板上插入钥匙，再输入门楣上的数字。', '插入 404 值班铜钥匙，输入 2340。']
  }
];

export class GameState {
  constructor(inventory) {
    this.inv = inventory;
    this.flags = {
      mainLightOn: true,
      calendarRevealed: false,
      deskBoxOpen: false,
      drawerOpen: false,
      hasUV: false,
      posterRead: false,
      phoneCalled: false,
      cabinetProgress: 0,
      darkroomOpen: false,
      mirrorRead: false,
      supplyOpen: false,
      tapePlayed: false,
      scopeTuned: false,
      drawerTaken: false,
      fuseInserted: false,
      breakers: [0, 0, 0, 0],
      doorPowered: false,
      doorCodeRead: false,
      keyInserted: false,
      escaped: false
    };
    this.scope = { freq: 60, phase: 0 };
    this.clues = [];
    this.hintsUsed = 0;
    this.listeners = {};
    this.startTime = Date.now();
    this.endTime = null;
  }

  // ---------- 事件总线 ----------
  on(evt, fn) {
    (this.listeners[evt] ||= []).push(fn);
    return this;
  }

  emit(evt, data) {
    (this.listeners[evt] || []).forEach((fn) => fn(data));
  }

  _set(key, value) {
    if (this.flags[key] === value) return;
    this.flags[key] = value;
    this.emit('flag', { key, value });
  }

  get elapsed() {
    return Math.floor(((this.endTime ?? Date.now()) - this.startTime) / 1000);
  }

  addClue(id, title, text) {
    if (this.clues.some((c) => c.id === id)) return false;
    const clue = { id, title, text, t: this.elapsed };
    this.clues.push(clue);
    this.emit('clue', clue);
    return true;
  }

  // ---------- Step 1：照明与挂历 ----------
  toggleMainLight() {
    this._set('mainLightOn', !this.flags.mainLightOn);
    this.emit('lighting', { on: this.flags.mainLightOn });
    return this.flags.mainLightOn;
  }

  readCalendar() {
    if (this.flags.mainLightOn) {
      return { revealed: false, text: '一本 1998 年 10 月的挂历，10 月 17 日被红笔圈出。纸面发皱，像是被人用特殊墨水处理过。' };
    }
    this._set('calendarRevealed', true);
    this.addClue('calendar', '挂历上的红字', '应急红光下，1998 年 10 月挂历上浮现出一组数字：174。');
    return { revealed: true, text: '红光下，挂历的画上浮现出一组鲜红的数字：174。' };
  }

  // ---------- Step 1b：三联密码盒 ----------
  tryDeskBox(code) {
    if (this.flags.deskBoxOpen) return { ok: false, reason: 'already' };
    if (code !== CODES.DESK_BOX) return { ok: false, reason: 'code' };
    this._set('deskBoxOpen', true);
    this.inv.add('desk_key');
    this.inv.addDoc('note');
    this.emit('solved', { step: 'deskBox' });
    return { ok: true };
  }

  // ---------- Step 2：桌屉 → 紫外线手电 ----------
  tryDrawer() {
    if (this.flags.drawerOpen) return { ok: false, reason: 'already' };
    if (!this.inv.has('desk_key')) return { ok: false, reason: 'locked' };
    this.inv.consume('desk_key');
    this._set('drawerOpen', true);
    return { ok: true };
  }

  takeUV() {
    if (!this.flags.drawerOpen || this.flags.hasUV) return { ok: false };
    this._set('hasUV', true);
    this.inv.add('uv_light');
    this.emit('solved', { step: 'uv' });
    return { ok: true };
  }

  // ---------- Step 2b：海报荧光号码 ----------
  readPoster(revealed) {
    if (!revealed) return { revealed: false, text: '《红星无线电厂保密守则》。第三条写着：内线号码以荧光漆书于空白处，须用 365nm 紫外灯查验。' };
    this._set('posterRead', true);
    this.addClue('poster', '保密守则上的荧光号码', '紫外灯下，《保密守则》空白处显影出一组数字：4048（内线）。');
    return { revealed: true, text: '紫外灯下，守则空白处浮现出荧光数字：4048。' };
  }

  // ---------- Step 3：拨盘电话 ----------
  tryPhone(digits) {
    if (this.flags.phoneCalled) return { ok: false, reason: 'already' };
    if (digits !== CODES.PHONE) return { ok: false, reason: 'wrong' };
    this._set('phoneCalled', true);
    this.addClue('phone', '听筒里的电流语音', '「……A 上，C 下，A 下，B 中……重复：A 上，C 下，A 下，B 中……柜子后面，别看。」');
    this.emit('solved', { step: 'phone' });
    return { ok: true };
  }

  // ---------- Step 4：铁皮柜暗扣序列 ----------
  pressLatch(id) {
    if (this.flags.darkroomOpen) return { ok: false, reason: 'done' };
    if (!this.flags.phoneCalled) return { ok: false, reason: 'locked' };
    const expect = CODES.CABINET_SEQ[this.flags.cabinetProgress];
    if (id === expect) {
      this.flags.cabinetProgress++;
      this.emit('flag', { key: 'cabinetProgress', value: this.flags.cabinetProgress });
      if (this.flags.cabinetProgress >= CODES.CABINET_SEQ.length) {
        this._set('darkroomOpen', true);
        this.emit('solved', { step: 'cabinet' });
        return { ok: true, progress: this.flags.cabinetProgress, complete: true };
      }
      return { ok: true, progress: this.flags.cabinetProgress, complete: false };
    }
    this.flags.cabinetProgress = 0;
    this.emit('flag', { key: 'cabinetProgress', value: 0 });
    return { ok: false, reason: 'wrong', progress: 0 };
  }

  // ---------- Step 5：挂镜镜像密码 ----------
  readMirror(revealed) {
    if (!revealed) return { revealed: false, text: '一面老挂镜。镜面上用白漆写着四个字：真言在反。' };
    this._set('mirrorRead', true);
    this.addClue('mirror', '镜中的反写数字', '紫外灯下，镜面浮现出一串左右反写的数字「925」。按「真言在反」还原，真实密码为 529。');
    return { revealed: true, text: '紫外灯下，镜面浮现出一串反写的数字——925。把它翻转过来读，是 529。' };
  }

  // ---------- Step 5b：铁皮备品箱 ----------
  trySupply(code) {
    if (this.flags.supplyOpen) return { ok: false, reason: 'already' };
    if (code !== CODES.SUPPLY) return { ok: false, reason: 'code' };
    this._set('supplyOpen', true);
    this.emit('solved', { step: 'supply' });
    return { ok: true };
  }

  takeTape() {
    if (!this.flags.supplyOpen || this.inv.has('tape_1998') || this.flags.tapePlayed) return { ok: false };
    this.inv.add('tape_1998');
    return { ok: true };
  }

  takeFuse() {
    if (!this.flags.supplyOpen || this.inv.has('ceramic_fuse') || this.flags.fuseInserted) return { ok: false };
    this.inv.add('ceramic_fuse');
    return { ok: true };
  }

  // ---------- Step 6：播放磁带 ----------
  playTape() {
    if (this.flags.tapePlayed) return { ok: false, reason: 'already' };
    if (!this.inv.has('tape_1998')) return { ok: false, reason: 'notape' };
    this.inv.consume('tape_1998');
    this._set('tapePlayed', true);
    this.addClue('tape', '磁带里的监听记录', '「截获频段：74 兆赫，相位 3。重复：74 兆赫，相位 3。」');
    this.emit('solved', { step: 'tape' });
    return { ok: true };
  }

  // ---------- Step 7A：示波器调频 ----------
  setScope(freq, phase) {
    this.scope.freq = freq;
    this.scope.phase = phase;
    const locked = freq === CODES.SCOPE_FREQ && phase === CODES.SCOPE_PHASE;
    if (locked && !this.flags.scopeTuned) {
      this._set('scopeTuned', true);
      this.emit('solved', { step: 'scope' });
    }
    return { locked, tuned: this.flags.scopeTuned };
  }

  takeDrawerItems() {
    if (!this.flags.scopeTuned || this.flags.drawerTaken) return { ok: false };
    this._set('drawerTaken', true);
    this.inv.add('master_key');
    this.inv.addDoc('wiring');
    this.inv.addDoc('truth');
    this.emit('solved', { step: 'drawer' });
    return { ok: true };
  }

  // ---------- Step 7B：配电箱 ----------
  insertFuse() {
    if (this.flags.fuseInserted) return { ok: false, reason: 'already' };
    if (!this.inv.has('ceramic_fuse')) return { ok: false, reason: 'nofuse' };
    this.inv.consume('ceramic_fuse');
    this._set('fuseInserted', true);
    this._checkPower();
    return { ok: true };
  }

  toggleBreaker(i) {
    if (!this.flags.fuseInserted) return { ok: false, reason: 'nofuse' };
    const b = this.flags.breakers.slice();
    b[i] = b[i] ? 0 : 1;
    this.flags.breakers = b;
    this.emit('flag', { key: 'breakers', value: b });
    this._checkPower();
    return { ok: true, value: b[i] };
  }

  _checkPower() {
    const on = this.flags.fuseInserted && this.flags.breakers.every((v, i) => v === CODES.BREAKERS[i]);
    if (on !== this.flags.doorPowered) {
      this._set('doorPowered', on);
      this.emit('power', { on });
      if (on) this.emit('solved', { step: 'breaker' });
    }
  }

  // ---------- Step 8：防盗铁门 ----------
  readDoorFrame(revealed) {
    if (!revealed) return { revealed: false, text: '厚重的绿色防盗铁门，门楣上方似乎有被涂改过的痕迹。' };
    this._set('doorCodeRead', true);
    this.addClue('door', '门楣上的荧光数字', '紫外灯下，铁门门楣显影出一组数字：2340 —— 正是值班登记簿停下的 23:40。');
    return { revealed: true, text: '紫外灯下，门楣上浮现出荧光数字：2340。' };
  }

  insertMasterKey() {
    if (this.flags.keyInserted) return { ok: false, reason: 'already' };
    if (!this.inv.has('master_key')) return { ok: false, reason: 'nokey' };
    if (!this.flags.doorPowered) return { ok: false, reason: 'nopower' };
    this.inv.consume('master_key');
    this._set('keyInserted', true);
    return { ok: true };
  }

  tryDoor(code) {
    if (this.flags.escaped) return { ok: false, reason: 'already' };
    if (!this.flags.doorPowered) return { ok: false, reason: 'nopower' };
    if (!this.flags.keyInserted) return { ok: false, reason: 'nokey' };
    if (code !== CODES.DOOR) return { ok: false, reason: 'code' };
    this._set('escaped', true);
    this.endTime = Date.now();
    this.emit('solved', { step: 'exit' });
    return { ok: true };
  }

  // ---------- 提示引擎 ----------
  stepIndex() {
    const f = this.flags;
    for (let i = 0; i < STEPS.length; i++) if (!STEPS[i].done(f)) return i;
    return STEPS.length - 1;
  }

  currentStep() {
    return STEPS[this.stepIndex()];
  }

  objective() {
    if (this.flags.escaped) return '铁门开了。';
    return this.currentStep().objective;
  }

  /** 三段式渐进提示：level 1 方向 → 2 线索关联 → 3 具体答案 */
  getHint(level) {
    const step = this.currentStep();
    const lv = Math.max(1, Math.min(3, level));
    return { step: step.key, level: lv, text: step.hints[lv - 1], objective: step.objective };
  }

  useHint() {
    this.hintsUsed++;
    return this.hintsUsed;
  }

  // ---------- 评级 ----------
  rating() {
    const min = this.elapsed / 60;
    if (min <= 20 && this.hintsUsed <= 2) return 'S';
    if (min <= 35 && this.hintsUsed <= 6) return 'A';
    return 'B';
  }
}

export { STEPS };
