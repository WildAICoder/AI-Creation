// 背包与文本收藏：道具获得 / 选中 / 消耗 + 文档（纯数据 + SVG 图标，可在 Node 中测试）

export const ITEMS = {
  desk_key: {
    name: '桌屉铜钥匙',
    desc: '一枚磨得发亮的黄铜钥匙，齿痕很浅。应该能打开值班桌的抽屉。',
    icon: `<svg viewBox="0 0 48 48"><circle cx="15" cy="24" r="8" fill="none" stroke="#d8b45a" stroke-width="4"/><circle cx="15" cy="24" r="2.5" fill="#d8b45a"/><path d="M23 24h18M36 24v7M31 24v5" stroke="#d8b45a" stroke-width="4" stroke-linecap="round" fill="none"/></svg>`
  },
  uv_light: {
    name: '365nm 紫外线手电筒',
    desc: '一支老式铝合金手电筒，镜片泛着紫光。按 F 或点击图标开关。',
    icon: `<svg viewBox="0 0 48 48"><rect x="8" y="19" width="22" height="10" rx="2" fill="#3a3f44" stroke="#9aa3a8" stroke-width="2"/><path d="M30 17l8-4v22l-8-4z" fill="#6b4bd8" stroke="#b9a2ff" stroke-width="2"/><path d="M38 10l8-4M38 38l8 4M40 24h8" stroke="#b98cff" stroke-width="2.5" stroke-linecap="round"/></svg>`
  },
  tape_1998: {
    name: '1998 封存磁带',
    desc: '一盘贴着「1998 · 封存」标签的磁带，标签上的字迹很急。',
    icon: `<svg viewBox="0 0 48 48"><rect x="5" y="12" width="38" height="24" rx="2" fill="#1d1d1c" stroke="#8f8a78" stroke-width="2"/><rect x="10" y="16" width="28" height="9" fill="#e4dcc4"/><circle cx="17" cy="30" r="4" fill="#d8d2c0"/><circle cx="31" cy="30" r="4" fill="#d8d2c0"/><path d="M13 20h22" stroke="#8e2b20" stroke-width="2"/></svg>`
  },
  ceramic_fuse: {
    name: '陶瓷高压保险丝',
    desc: '一支 10A 陶瓷保险丝，两端是铜帽。配电箱上写着「装入后合闸」。',
    icon: `<svg viewBox="0 0 48 48"><rect x="9" y="18" width="30" height="12" rx="6" fill="#ece6d6" stroke="#9c9585" stroke-width="2"/><rect x="9" y="18" width="8" height="12" rx="3" fill="#b98a3e"/><rect x="31" y="18" width="8" height="12" rx="3" fill="#b98a3e"/><path d="M19 24h10" stroke="#8e2b20" stroke-width="2.5"/></svg>`
  },
  master_key: {
    name: '404 值班铜钥匙',
    desc: '一把沉甸甸的铜钥匙，匙柄上刻着「404」。防盗铁门的钥匙孔正是这个形状。',
    icon: `<svg viewBox="0 0 48 48"><circle cx="14" cy="24" r="9" fill="none" stroke="#e0a94a" stroke-width="4.5"/><path d="M14 19v10M10.5 22h7" stroke="#e0a94a" stroke-width="2.5"/><path d="M23 24h19M38 24v8M33 24v6M28 24v4" stroke="#e0a94a" stroke-width="4.5" stroke-linecap="round" fill="none"/></svg>`
  }
};

export const DOCS = {
  register: {
    title: '值班登记簿',
    html: `<div class="doc doc-register">
      <div class="doc-head"><span>红星无线电厂</span><span>值 班 登 记 簿</span></div>
      <div class="doc-meta">1998 年 10 月 17 日　星期六　　值班员：周德海</div>
      <ol class="log-list">
        <li><b>19:05</b> 接班。档案室封存件清点完毕，共 17 件，与台账相符。</li>
        <li><b>20:40</b> 监听台异常，截获一段不明信号，已录音。</li>
        <li><b>21:30</b> 厂部来电：今晚任何人不得进入 404 室。</li>
        <li><b>22:15</b> 主灯镇流器老化，启用了应急灯。红光下，墙上的挂历多出了一组数字。</li>
        <li><b>23:12</b> 磁带已封存。参数我记在磁带里了。</li>
        <li><b>23:40</b> B 柜后面有东西在响。我把柜子推回原位，锁上了暗扣。</li>
      </ol>
      <p class="doc-foot">（此后的页面被整页撕去）</p>
    </div>`
  },
  note: {
    title: '内线秘录纸条',
    html: `<div class="doc doc-note">
      <p class="hand">厂部通知：</p>
      <p class="hand">一、内线电话仅限夜间值班使用。号码已用荧光漆写在《保密守则》的空白处，须以 365nm 紫外灯查验。</p>
      <p class="hand">二、值班桌抽屉钥匙随本盒保管，抽屉内器材用毕归位。</p>
      <p class="hand">三、夜间若听到铁皮柜异响，不得擅自推动柜体。</p>
      <p class="sign">—— 厂保卫科</p>
    </div>`
  },
  wiring: {
    title: '电工接线图',
    html: `<div class="doc doc-wiring">
      <div class="doc-head"><span>404 室配电箱接线图</span><span>1998.10</span></div>
      <svg viewBox="0 0 420 230" class="wiring">
        <rect x="8" y="8" width="404" height="214" fill="none" stroke="#3b352a" stroke-width="2"/>
        <text x="210" y="34" text-anchor="middle" font-size="16" fill="#2a251d">四路断路开关 · 合闸位置</text>
        <g font-size="15" fill="#2a251d" text-anchor="middle">
          <g transform="translate(60,60)"><rect width="60" height="90" fill="none" stroke="#3b352a" stroke-width="2"/><text x="30" y="24">1</text><path d="M30 76V46" stroke="#8e2b20" stroke-width="5" stroke-linecap="round"/><text x="30" y="112" fill="#8e2b20">开</text></g>
          <g transform="translate(150,60)"><rect width="60" height="90" fill="none" stroke="#3b352a" stroke-width="2"/><text x="30" y="24">2</text><path d="M30 46V76" stroke="#3b352a" stroke-width="5" stroke-linecap="round"/><text x="30" y="112">关</text></g>
          <g transform="translate(240,60)"><rect width="60" height="90" fill="none" stroke="#3b352a" stroke-width="2"/><text x="30" y="24">3</text><path d="M30 76V46" stroke="#8e2b20" stroke-width="5" stroke-linecap="round"/><text x="30" y="112" fill="#8e2b20">开</text></g>
          <g transform="translate(330,60)"><rect width="60" height="90" fill="none" stroke="#3b352a" stroke-width="2"/><text x="30" y="24">4</text><path d="M30 76V46" stroke="#8e2b20" stroke-width="5" stroke-linecap="round"/><text x="30" y="112" fill="#8e2b20">开</text></g>
        </g>
        <text x="210" y="204" text-anchor="middle" font-size="14" fill="#2a251d">先装入陶瓷保险丝，再按图合闸</text>
      </svg>
    </div>`
  },
  truth: {
    title: '1998 真相档案',
    html: `<div class="doc doc-truth">
      <div class="doc-head"><span>封存档案 · 编号 404-17</span><span>绝 密</span></div>
      <p>1998 年 10 月 17 日夜，红星无线电厂 404 档案室值班员周德海，在监听台截获了一段不该存在的信号——有人在用厂里的设备，监听竞争对手的调度频道。</p>
      <p>他把证据录进一盘磁带，封进铁皮备品箱，又把备品箱的密码用荧光漆写在了暗房的镜子上。他以为只要没人看得见，就没人拿得走。</p>
      <p>23:40，B 号铁皮柜后面传来响动。他把柜子推回原位，在值班登记簿上写下最后一行字，又给门楣刷上最后一道密码。</p>
      <p>10 月 18 日凌晨，一辆黑色轿车停在厂门口。此后，再没有人见过 404 室的值班员。</p>
      <p class="doc-foot">—— 档案封存于 1998 年 10 月 20 日　启封人：（空白）</p>
    </div>`
  }
};

export class Inventory {
  constructor() {
    this.items = [];
    this.docs = [];
    this.selected = null;
    this.listeners = [];
  }

  on(fn) {
    this.listeners.push(fn);
    return this;
  }

  _emit() {
    this.listeners.forEach((fn) => fn(this));
  }

  add(id) {
    if (!ITEMS[id] || this.items.includes(id)) return false;
    this.items.push(id);
    this._emit();
    return true;
  }

  has(id) {
    return this.items.includes(id);
  }

  consume(id) {
    const i = this.items.indexOf(id);
    if (i < 0) return false;
    this.items.splice(i, 1);
    if (this.selected === id) this.selected = null;
    this._emit();
    return true;
  }

  select(id) {
    this.selected = this.selected === id ? null : id;
    this._emit();
    return this.selected;
  }

  addDoc(id) {
    if (!DOCS[id] || this.docs.includes(id)) return false;
    this.docs.push(id);
    this._emit();
    return true;
  }

  hasDoc(id) {
    return this.docs.includes(id);
  }
}
