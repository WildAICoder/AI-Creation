// 8 步谜题链的 3D 实时动画 / 特写交互 / 面板 / 音频与字幕反馈
import * as THREE from 'three';
import { CODES, DRAWER_NAMES } from './GameState.js';
import { UV_UNIFORMS } from '../engine/UVShader.js';

const ease = (k) => (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);

export class Puzzles {
  constructor(ctx) {
    Object.assign(this, ctx); // scene sceneMgr rig interaction audio state inv ui room builder T
    this.anim = [];
    this.timers = [];
    this.uvOn = false;
    this.busy = false;
    this.dialBusy = false;
    this.phonePanelOpen = false;
    this.revealed = {};
    this.wheelVals = { deskBox: [0, 0, 0], supply: [0, 0, 0], door: [0, 0, 0, 0] };
    this.dial = [];
    this.tapePlaying = false;
    this.scopeTimer = 0;
    this.darkMix = -1;
    this._tmp = new THREE.Vector3();
    this._bindState();
  }

  // ---------- 工具 ----------
  after(sec, fn) {
    const id = setTimeout(fn, sec * 1000);
    this.timers.push(id);
    return id;
  }

  tween(dur, fn, done) {
    this.anim.push({ t: 0, dur, fn, done });
  }

  say(text, dur) {
    this.ui.say(text, dur);
  }

  /** 依次播放字幕 */
  seq(lines) {
    let t = 0;
    for (const [text, dur] of lines) {
      this.after(t, () => this.say(text, dur));
      t += dur;
    }
    return t;
  }

  _inspect(pose, then, delay = 0.75) {
    this.rig.enterInspect(this.room.poses[pose]);
    this.ui.setInspectMode(true);
    if (then) this.after(delay, then);
  }

  // ---------- 状态事件 ----------
  _bindState() {
    const S = this.state;
    S.on('lighting', ({ on }) => {
      this.sceneMgr.setMainLight(on);
      this.audio.setLighting(on);
      if (!on) this.say('「啪」——主灯灭了。墙角的应急红灯亮了起来。', 3.5);
      else this.say('主灯重新亮起，嗡嗡的电流声又回来了。', 3);
    });
    S.on('power', ({ on }) => {
      const lamp = this.room.door.lampMat;
      const dl = this.room.door.doorLight;
      if (on) {
        lamp.color.setHex(0x35ff6a);
        dl.color.setHex(0x35ff6a);
        dl.intensity = 1.4;
        this.audio.play('powerOn');
        this.say('主室方向传来一声低沉的嗡鸣——防盗铁门的电磁锁通电了。', 4.5);
        this.state.addClue('power', '电磁锁通电', '配电箱合闸后，主室防盗铁门的电磁锁指示灯由红转绿。');
      } else {
        lamp.color.setHex(0xff2a1a);
        dl.color.setHex(0xff2a1a);
        dl.intensity = 0.5;
      }
    });
  }

  // ---------- 紫外线手电 ----------
  toggleUV() {
    if (!this.state.flags.hasUV) {
      this.say('你手头没有紫外线手电筒。', 2.5);
      return;
    }
    this.uvOn = !this.uvOn;
    this.sceneMgr.setUV(this.uvOn);
    this.audio.play(this.uvOn ? 'uvOn' : 'uvOff');
    this.ui.setUV(this.uvOn);
  }

  _checkUVReveal() {
    if (UV_UNIFORMS.uUvActive.value < 0.6) return;
    const p = UV_UNIFORMS.uUvPos.value;
    const d = UV_UNIFORMS.uUvDir.value;
    const inner = UV_UNIFORMS.uUvCosInner.value;
    for (const t of this.room.uvTargets) {
      if (this.revealed[t.id]) continue;
      const v = this._tmp.copy(t.center).sub(p);
      if (v.length() > 4.8) continue;
      if (v.normalize().dot(d) < inner - 0.004) continue;
      this.revealed[t.id] = true;
      this._onReveal(t.id);
    }
  }

  _onReveal(id) {
    const S = this.state;
    if (id === 'poster') {
      const r = S.readPoster(true);
      this.audio.play('solve');
      this.say(r.text, 5);
    } else if (id === 'mirror') {
      const r = S.readMirror(true);
      this.audio.play('solve');
      this.say(r.text, 5.5);
    } else if (id === 'door') {
      const r = S.readDoorFrame(true);
      this.audio.play('solve');
      this.say(r.text, 5.5);
    } else if (id === 'photo') {
      this.say('照片墙下方的墙皮上，紫外灯下浮出一行字：他们还在听。', 5);
      S.addClue('photo', '照片墙上的荧光字', '紫外灯下，照片墙下方浮出六个字：他们还在听。');
    }
  }

  // ---------- 交互注册 ----------
  registerAll() {
    const I = this.interaction;
    const R = this.room;
    const S = this.state;
    const reg = (obj, def) => I.register(obj, def);

    // 值班登记簿
    reg(R.register, {
      id: 'register',
      label: '值班登记簿',
      maxDistance: 2.4,
      onInteract: () =>
        this._inspect('register', () => {
          this.inv.addDoc('register');
          S.addClue('log', '值班登记簿', '最后一页停在 23:40：主灯故障启用了应急灯，红光下挂历多出一组数字；B 柜后面有东西在响。');
          this.audio.play('paper');
          this.ui.showDoc('register');
        })
    });

    // 三联密码盒
    reg(R.deskBox.group, {
      id: 'deskBox',
      label: () => (S.flags.deskBoxOpen ? '三联密码盒（已打开）' : '三联密码盒'),
      maxDistance: 2.3,
      onInteract: () => {
        if (S.flags.deskBoxOpen) {
          this.say('密码盒已经打开了，里面是空的。', 2.5);
          return;
        }
        this._inspect('deskBox', () => this._openWheelPanel('deskBox'));
      }
    });

    // 值班桌抽屉（内含紫外线手电）
    reg(R.deskDrawer.group, {
      id: 'deskDrawer',
      label: () => (S.flags.drawerOpen && !S.flags.hasUV ? '紫外线手电筒' : '值班桌抽屉'),
      maxDistance: 2.3,
      onInteract: () => {
        if (S.flags.drawerOpen && !S.flags.hasUV) {
          if (S.takeUV().ok) {
            this.audio.play('pickup');
            this.ui.toast('获得：365nm 紫外线手电筒');
            this.say('一支老式铝合金手电筒，镜片泛着紫光。按 F 或点右下角 UV 键打开它。', 5);
            R.deskDrawer.item.visible = false;
          }
          return;
        }
        const r = S.tryDrawer();
        if (r.reason === 'locked') {
          this.audio.play('error');
          this.say('抽屉锁着。钥匙孔是黄铜的。', 3);
          return;
        }
        if (r.reason === 'already') {
          this.say('抽屉已经拉开了。', 2);
          return;
        }
        this.audio.play('drawer');
        const g = R.deskDrawer.group;
        const x0 = g.position.x;
        this.tween(0.5, (k) => (g.position.x = x0 - 0.3 * k), () => {
          R.deskDrawer.item.visible = true;
          this.say('抽屉里躺着一支手电筒。', 3);
        });
        this.ui.toast('使用：桌屉铜钥匙');
      }
    });

    // 《保密守则》
    reg(R.poster, {
      id: 'poster',
      label: '《红星无线电厂保密守则》',
      maxDistance: 2.6,
      onInteract: () => {
        this._inspect('poster', () => {
          if (!this.revealed.poster) {
            const r = S.readPoster(false);
            this.say(r.text, 5);
          }
        });
      }
    });

    // 老式转盘电话
    reg(R.phone.group, {
      id: 'phone',
      label: '老式转盘电话',
      maxDistance: 2.3,
      onInteract: () => {
        if (S.flags.phoneCalled) {
          this.say('听筒里只剩下忙音。', 2.5);
          return;
        }
        this.dial = [];
        this._inspect('phone', () => this._openDialPanel());
      }
    });

    // 铁皮档案柜（柜体 + 9 个暗扣抽屉）
    for (const key of ['cabA', 'cabB', 'cabC']) {
      const cab = R[key];
      reg(cab.group, {
        id: key,
        label: `铁皮档案柜 ${cab.letter}`,
        maxDistance: 2.4,
        onInteract: () => this._enterCabinet(cab)
      });
      for (const d of Object.values(cab.drawers)) {
        reg(d.group, {
          id: 'drawer_' + d.id,
          label: `${DRAWER_NAMES[d.id]}抽屉`,
          maxDistance: 2.4,
          onInteract: () => {
            if (this.rig.mode === 'explore') this._enterCabinet(cab);
            else this._pressLatch(d.id, d.group);
          }
        });
      }
    }

    // 照明总闸
    reg(R.lightSwitch.group, {
      id: 'lightSwitch',
      label: () => (S.flags.mainLightOn ? '照明总闸（开）' : '照明总闸（关）'),
      maxDistance: 2.4,
      onInteract: () => {
        const on = S.toggleMainLight();
        this.audio.play('switch');
        this.tween(0.25, (k) => (R.lightSwitch.lever.rotation.x = (on ? -0.5 : 0.5) * k));
      }
    });

    // 1998 挂历
    reg(R.calendar.mesh, {
      id: 'calendar',
      label: '1998 年挂历',
      maxDistance: 2.6,
      onInteract: () => {
        const r = S.readCalendar();
        this.audio.play('paper');
        this.say(r.text, 4.5);
      }
    });

    // 铁皮备品箱
    reg(R.supply.group, {
      id: 'supply',
      label: () => (S.flags.supplyOpen ? '铁皮备品箱（已打开）' : '铁皮备品箱'),
      maxDistance: 2.3,
      onInteract: () => {
        if (S.flags.supplyOpen) {
          this._inspect('supplyOpen');
          return;
        }
        this._inspect('supply', () => this._openWheelPanel('supply'));
      }
    });
    reg(R.supply.tape, {
      id: 'tapeItem',
      label: '1998 封存磁带',
      maxDistance: 2.3,
      enabled: () => S.flags.supplyOpen && !this.inv.has('tape_1998') && !S.flags.tapePlayed,
      onInteract: () => {
        if (S.takeTape().ok) {
          this.audio.play('pickup');
          this.ui.toast('获得：1998 封存磁带');
          R.supply.tape.visible = false;
          this.say('一盘贴着「1998 · 封存」标签的磁带。', 3);
        }
      }
    });
    reg(R.supply.fuse, {
      id: 'fuseItem',
      label: '陶瓷高压保险丝',
      maxDistance: 2.3,
      enabled: () => S.flags.supplyOpen && !this.inv.has('ceramic_fuse') && !S.flags.fuseInserted,
      onInteract: () => {
        if (S.takeFuse().ok) {
          this.audio.play('pickup');
          this.ui.toast('获得：陶瓷高压保险丝');
          R.supply.fuse.visible = false;
          this.say('一支 10A 陶瓷保险丝，两端是铜帽。', 3);
        }
      }
    });

    // 双卡录音机
    reg(R.recorder.group, {
      id: 'recorder',
      label: '双卡录音机',
      maxDistance: 2.3,
      onInteract: () => this._inspect('recorder', () => this._openRecorderPanel())
    });

    // 暗房：老挂镜
    reg(R.mirror, {
      id: 'mirror',
      label: '老挂镜',
      maxDistance: 2.6,
      enabled: () => S.flags.darkroomOpen,
      onInteract: () =>
        this._inspect('mirror', () => {
          if (!this.revealed.mirror) {
            const r = S.readMirror(false);
            this.say(r.text, 4.5);
          }
        })
    });

    // 暗房：示波器
    reg(R.scope.group, {
      id: 'scope',
      label: '监听台示波器',
      maxDistance: 2.4,
      enabled: () => S.flags.darkroomOpen,
      onInteract: () => this._inspect('scope', () => this._openScopePanel())
    });

    // 暗房：隐藏抽屉
    reg(R.scopeDrawer.group, {
      id: 'scopeDrawer',
      label: '监听台暗格',
      maxDistance: 2.4,
      enabled: () => S.flags.scopeTuned && !S.flags.drawerTaken,
      onInteract: () => {
        if (!S.takeDrawerItems().ok) return;
        this.audio.play('pickup');
        this.ui.toast('获得：404 值班铜钥匙');
        this.say('暗格里有一把刻着「404」的铜钥匙、一张电工接线图，和一份封存档案。', 5);
        this.after(1.2, () => this.ui.showDoc('wiring'));
      }
    });

    // 暗房：配电箱
    reg(R.breaker.group, {
      id: 'breaker',
      label: '配电箱',
      maxDistance: 2.4,
      enabled: () => S.flags.darkroomOpen,
      onInteract: () => {
        const door = R.breaker.door;
        if (door.rotation.y < 0.1) {
          this.audio.play('drawer');
          this.tween(0.7, (k) => (door.rotation.y = 1.9 * k));
        }
        this._inspect('breaker', () => this._openBreakerPanel());
      }
    });

    // 防盗铁门
    reg(R.door.hinge, {
      id: 'door',
      label: () => (S.flags.doorPowered ? '防盗铁门（电磁锁已通电）' : '防盗铁门（电磁锁未通电）'),
      maxDistance: 2.6,
      onInteract: () => {
        if (S.flags.escaped) return;
        this._inspect('door', () => this._openDoorPanel());
      }
    });

    // 遮挡体
    for (const o of R.occluders) I.addOccluder(o);
  }

  // ---------- Step 4：铁皮柜 ----------
  _enterCabinet(cab) {
    const pose = 'cab' + cab.letter;
    this._inspect(pose);
    if (!this._cabHint) {
      this._cabHint = true;
      this.say('柜体上贴着字母牌，抽屉标签写着「上 / 中 / 下」。', 4);
    }
  }

  _pressLatch(id, group) {
    if (this.busy) return;
    const S = this.state;
    const r = S.pressLatch(id);
    const z0 = group.position.z;
    this.tween(0.28, (k) => {
      const d = k < 0.4 ? k / 0.4 : 1 - (k - 0.4) / 0.6;
      group.position.z = z0 - 0.045 * d;
    });
    if (r.ok) {
      this.audio.play('latch');
      if (r.complete) this._openDarkroom();
      else this.say(`「咔哒」——${DRAWER_NAMES[id]}的暗扣缩了进去。（${r.progress}/4）`, 2.6);
      return;
    }
    this.audio.play('error');
    if (r.reason === 'locked') this.say('暗扣被电磁锁吸住，纹丝不动。得先有什么东西松开它。', 3.8);
    else if (r.reason === 'wrong') this.say('「哐」——所有暗扣同时弹回了原位。顺序不对。', 3.8);
    else this.say('暗扣已经全部松开了。', 2.5);
  }

  _openDarkroom() {
    const R = this.room;
    this.busy = true;
    this.audio.play('slide');
    this.say('四枚暗扣同时松开。B 号铁皮柜沿着地面滑轨缓缓移开——', 4.2);
    const g = R.cabB.group;
    const x0 = g.position.x;
    const c = R.colliderByName.cabB;
    this.tween(2.6, (k) => {
      g.position.x = x0 - 1.25 * k;
      c.x0 = -0.55 - 1.25 * k;
      c.x1 = 0.55 - 1.25 * k;
    }, () => {
      R.colliderByName.doorway.enabled = false;
      this.audio.play('thud');
      this.busy = false;
      if (this.rig.saved) {
        const sp = this.rig.saved.pos;
        if (sp.z < -1.72 && sp.x > -2.15 && sp.x < -0.45) {
          sp.z = -1.72;
        }
      }
      this.rig.exitInspect(false);
      this.ui.setInspectMode(false);
      this.state.addClue('darkroom', '柜后的门洞', 'B 号铁皮柜移开后，北墙露出一扇通往 404-B 监听暗房的门洞。');
      this.say('柜子后面，是一扇黑漆漆的门洞。门楣上有个模糊的编号：404-B。', 5);
    });
  }

  // ---------- 通用滚轮密码面板 ----------
  _openWheelPanel(kind) {
    const cfg = {
      deskBox: { title: '三联密码盒', n: 3 },
      supply: { title: '铁皮备品箱 · 密码锁', n: 3 },
      door: { title: '防盗铁门 · 密码盘', n: 4 }
    }[kind];
    const vals = this.wheelVals[kind];
    let html = '<div class="wheels">';
    for (let i = 0; i < cfg.n; i++) {
      html += `<div class="wheel-col"><button class="w-btn" data-i="${i}" data-d="1">▲</button><div class="w-val" data-i="${i}">${vals[i]}</div><button class="w-btn" data-i="${i}" data-d="-1">▼</button></div>`;
    }
    html += '</div><div class="panel-status"></div>';
    if (kind === 'door') {
      html += `<div class="panel-row"><button class="btn" id="keyBtn">插入 404 值班铜钥匙</button></div>`;
    }
    this.ui.openPanel({
      title: cfg.title,
      html,
      onMount: (root) => {
        const status = root.querySelector('.panel-status');
        const refresh = () => {
          if (kind === 'door') {
            if (!this.state.flags.doorPowered) status.textContent = '电磁锁指示灯：红 —— 未通电，钥匙插不进去。';
            else if (!this.state.flags.keyInserted) status.textContent = '电磁锁指示灯：绿 —— 钥匙孔还空着。';
            else status.textContent = '钥匙已插入，转动密码盘。';
          } else {
            status.textContent = '拨动滚轮，密码正确时会自动弹开。';
          }
        };
        refresh();
        root.querySelectorAll('.w-btn').forEach((b) =>
          b.addEventListener('click', () => {
            const i = +b.dataset.i;
            const d = +b.dataset.d;
            vals[i] = (vals[i] + d + 10) % 10;
            root.querySelector(`.w-val[data-i="${i}"]`).textContent = vals[i];
            this.builder.setWheel(this._wheelSet(kind), i, vals[i]);
            this.audio.play('wheel');
            this._checkWheel(kind, status);
          })
        );
        const keyBtn = root.querySelector('#keyBtn');
        if (keyBtn) {
          keyBtn.addEventListener('click', () => {
            const r = this.state.insertMasterKey();
            if (r.ok) {
              this.audio.play('latch');
              this.room.door.keyMesh.visible = true;
              this.say('铜钥匙插进锁孔，「咔」地咬合。', 3);
              refresh();
              this._checkWheel(kind, status);
            } else if (r.reason === 'nokey') {
              this.audio.play('error');
              this.say('钥匙孔是空的。你需要一把刻着「404」的钥匙。', 3);
            } else if (r.reason === 'nopower') {
              this.audio.play('error');
              this.say('电磁锁没电，钥匙插不进去。', 3);
            }
          });
        }
      }
    });
  }

  _wheelSet(kind) {
    return { deskBox: this.room.deskBox.wheels, supply: this.room.supply.wheels, door: this.room.door.wheels }[kind];
  }

  _checkWheel(kind, status) {
    const code = this.wheelVals[kind].join('');
    const S = this.state;
    if (kind === 'deskBox') {
      const r = S.tryDeskBox(code);
      if (!r.ok) return;
      this.audio.play('solve');
      this.audio.play('drawer');
      const lid = this.room.deskBox.lid;
      this.tween(0.6, (k) => (lid.rotation.z = -1.6 * k));
      this.ui.closePanel();
      this.ui.toast('获得：桌屉铜钥匙');
      this.say('「咔哒」——密码盒弹开了。里面是一枚铜钥匙和一张纸条。', 4);
      this.after(1.4, () => this.ui.showDoc('note'));
    } else if (kind === 'supply') {
      const r = S.trySupply(code);
      if (!r.ok) return;
      this.audio.play('solve');
      this.audio.play('drawer');
      const lid = this.room.supply.lid;
      this.tween(0.9, (k) => (lid.rotation.z = 1.5 * k), () => {
        this.room.supply.tape.visible = true;
        this.room.supply.fuse.visible = true;
      });
      this.ui.closePanel();
      this._inspect('supplyOpen');
      this.say('备品箱弹开了。里面躺着一盘磁带和一支陶瓷保险丝。', 4.5);
    } else if (kind === 'door') {
      const r = S.tryDoor(code);
      if (r.ok) {
        this._escape();
      } else if (r.reason === 'code' && code === CODES.DOOR) {
        status.textContent = '密码正确，但钥匙孔还空着。';
      } else if (r.reason === 'code') {
        status.textContent = '密码不对。';
      }
    }
  }

  // ---------- Step 3：拨盘电话 ----------
  _openDialPanel() {
    let html = '<div class="dial-display">— — — —</div><div class="dial-pad">';
    for (const d of ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0']) {
      html += `<button class="d-btn" data-d="${d}">${d}</button>`;
    }
    html += '</div><div class="panel-status">拿起听筒，拨一个内线号码。</div>';
    this.phonePanelOpen = true;
    this.dialBusy = false;
    this.ui.openPanel({
      title: '老式转盘电话',
      html,
      onMount: (root) => {
        const disp = root.querySelector('.dial-display');
        const status = root.querySelector('.panel-status');
        const refresh = () => {
          disp.textContent = [0, 1, 2, 3].map((i) => this.dial[i] ?? '—').join(' ');
        };
        refresh();
        root.querySelectorAll('.d-btn').forEach((b) =>
          b.addEventListener('click', () => {
            if (this.dialBusy || this.state.flags.phoneCalled || this.dial.length >= 4) return;
            const d = +b.dataset.d;
            this.dial.push(d);
            this.audio.play('dial', { n: 1 });
            const disc = this.room.phone.dial;
            const ang = (d === 0 ? 10 : d) * 0.5;
            this.tween(0.5, (k) => {
              disc.rotation.z = k < 0.45 ? -ang * (k / 0.45) : -ang * (1 - (k - 0.45) / 0.55);
            });
            refresh();
            if (this.dial.length === 4) {
              const digits = this.dial.join('');
              this.dialBusy = true;
              this.after(0.7, () => {
                const r = this.state.tryPhone(digits);
                if (r.ok) {
                  if (status.isConnected) status.textContent = '听筒里传来沙沙的电流声……';
                  this.audio.phoneVoice(6);
                  this.sceneMgr.triggerFlicker(0.75, 1.4);
                  this.seq([
                    ['「……滋……404 号室……」', 2.6],
                    ['「请按顺序触碰暗扣：A 上，C 下，A 下，B 中。」', 3.6],
                    ['「重复：A 上，C 下，A 下，B 中。」', 3.2],
                    ['「柜子后面……别看……」', 3]
                  ]);
                  this.dialBusy = false;
                  this.after(12.5, () => {
                    if (this.phonePanelOpen && this.ui.panelOpen) {
                      this.ui.closePanel();
                    }
                  });
                } else {
                  this.audio.play('error');
                  if (status.isConnected) status.textContent = '听筒里只有忙音。号码不对。';
                  this.after(1.3, () => {
                    this.dial = [];
                    if (disp.isConnected) refresh();
                    if (status.isConnected) status.textContent = '拿起听筒，拨一个内线号码。';
                    this.dialBusy = false;
                  });
                }
              });
            }
          })
        );
      },
      onClose: () => {
        this.phonePanelOpen = false;
        this.dialBusy = false;
      }
    });
  }

  // ---------- Step 6：录音机 ----------
  _openRecorderPanel() {
    const S = this.state;
    const html = `<p class="panel-tip">红星 HX-2000 双卡录音机 · 左舱</p>
      <div class="panel-row"><button class="btn" id="recPlay">${
        S.flags.tapePlayed ? '磁带已播放完毕' : '放入磁带并播放'
      }</button></div>
      <div class="panel-status">${
        S.flags.tapePlayed ? '磁带已经播到头了。' : this.inv.has('tape_1998') ? '磁带在手里。' : '左舱是空的，需要一盘磁带。'
      }</div>`;
    this.ui.openPanel({
      title: '双卡录音机',
      html,
      onMount: (root) => {
        const status = root.querySelector('.panel-status');
        const btn = root.querySelector('#recPlay');
        btn.addEventListener('click', () => {
          if (this.tapePlaying) return;
          const r = S.playTape();
          if (r.reason === 'notape') {
            this.audio.play('error');
            this.say('左舱是空的。你需要一盘磁带。', 3);
            return;
          }
          if (r.reason === 'already') {
            this.say('磁带已经播到头了。', 2.5);
            return;
          }
          this.audio.play('tapeClunk');
          this.room.recorder.tape.visible = true;
          this.tapePlaying = true;
          btn.textContent = '播放中……';
          status.textContent = '磁带开始转动。';
          this.after(0.4, () => this.audio.play('tapeHiss', 9));
          const total = this.seq([
            ['【磁带嘶声】……这里是 404 监听台，1998 年 10 月 17 日，23 点 12 分。', 4.2],
            ['「截获频段：74 兆赫，相位 3。重复：74 兆赫，相位 3。」', 4.5],
            ['「……他们来了。我把磁带封进备品箱，密码藏在镜子反面——真言在反。」', 4.8],
            ['（磁带转到头，自动停转。）', 2.6]
          ]);
          this.after(total, () => {
            this.tapePlaying = false;
            if (btn.isConnected) btn.textContent = '磁带已播放完毕';
            if (status.isConnected) status.textContent = '磁带已经播到头了。';
            this.ui.toast('记录：74 兆赫 / 相位 3');
          });
        });
      }
    });
  }

  // ---------- Step 7A：示波器 ----------
  _openScopePanel() {
    const S = this.state;
    const html = `<div class="scope-ctl">
        <div class="ctl-row"><span>频率</span><button class="s-btn" data-k="freq" data-d="-1">－</button><b id="sFreq">${S.scope.freq}</b><button class="s-btn" data-k="freq" data-d="1">＋</button><em>MHz</em></div>
        <div class="ctl-row"><span>相位</span><button class="s-btn" data-k="phase" data-d="-1">－</button><b id="sPhase">${S.scope.phase}</b><button class="s-btn" data-k="phase" data-d="1">＋</button></div>
      </div>
      <div class="panel-status">转动两个旋钮，让实线波与虚线波完全重合。</div>`;
    this.ui.openPanel({
      title: '监听台示波器',
      html,
      onMount: (root) => {
        const status = root.querySelector('.panel-status');
        const apply = () => {
          const r = S.setScope(S.scope.freq, S.scope.phase);
          root.querySelector('#sFreq').textContent = S.scope.freq;
          root.querySelector('#sPhase').textContent = S.scope.phase;
          this._syncKnobs();
          this.audio.scopeTone(true, S.scope.freq, S.scope.phase, r.locked);
          if (r.locked && !this._scopeDone) {
            this._scopeDone = true;
            status.textContent = '波形锁定！监听台的暗格弹开了。';
            this._popScopeDrawer();
          } else if (r.tuned) {
            status.textContent = '波形已锁定。';
          }
        };
        root.querySelectorAll('.s-btn').forEach((b) =>
          b.addEventListener('click', () => {
            const k = b.dataset.k;
            const d = +b.dataset.d;
            if (k === 'freq') S.scope.freq = Math.max(60, Math.min(90, S.scope.freq + d));
            else S.scope.phase = Math.max(0, Math.min(5, S.scope.phase + d));
            this.audio.play('wheel');
            apply();
          })
        );
        this.audio.scopeTone(true, S.scope.freq, S.scope.phase, S.flags.scopeTuned);
      },
      onClose: () => this.audio.scopeTone(false)
    });
  }

  _syncKnobs() {
    const k = this.room.scope.knobs;
    k[0].rotation.y = -((this.state.scope.freq - 60) / 30) * 2.6;
    k[1].rotation.y = -(this.state.scope.phase / 5) * 2.6;
  }

  _popScopeDrawer() {
    this.audio.play('solve');
    this.audio.play('drawer');
    const g = this.room.scopeDrawer.group;
    const x0 = g.position.x;
    this.tween(0.6, (k) => (g.position.x = x0 + 0.27 * k));
    this.say('波形锁定的瞬间，监听台下方「咔」地弹出一只暗格。', 4.5);
  }

  // ---------- Step 7B：配电箱 ----------
  _openBreakerPanel() {
    const S = this.state;
    let html = '<div class="panel-row"><button class="btn" id="fuseBtn">装入陶瓷保险丝</button></div><div class="breaker-list">';
    for (let i = 0; i < 4; i++) {
      html += `<button class="brk" data-i="${i}"><span>${i + 1}</span><b>${S.flags.breakers[i] ? '开' : '关'}</b></button>`;
    }
    html += '</div><div class="panel-status"></div>';
    this.ui.openPanel({
      title: '配电箱',
      html,
      onMount: (root) => {
        const status = root.querySelector('.panel-status');
        const refresh = () => {
          root.querySelectorAll('.brk').forEach((b) => {
            const v = S.flags.breakers[+b.dataset.i];
            b.classList.toggle('on', !!v);
            b.querySelector('b').textContent = v ? '开' : '关';
          });
          root.querySelector('#fuseBtn').textContent = S.flags.fuseInserted ? '保险丝已装入' : '装入陶瓷保险丝';
          status.textContent = S.flags.doorPowered
            ? '四路合闸完成 —— 电磁锁回路已通电。'
            : S.flags.fuseInserted
            ? '保险丝已就位。按接线图拨动四路开关。'
            : '保险丝座是空的。';
        };
        refresh();
        root.querySelector('#fuseBtn').addEventListener('click', () => {
          const r = S.insertFuse();
          if (r.ok) {
            this.room.breaker.fuse.visible = true;
            this.audio.play('spark');
            this.say('「啪」——保险丝卡进铜座，迸出一串火花。', 3);
            refresh();
          } else if (r.reason === 'nofuse') {
            this.audio.play('error');
            this.say('保险丝座是空的。你需要一支陶瓷保险丝。', 3);
          }
        });
        root.querySelectorAll('.brk').forEach((b) =>
          b.addEventListener('click', () => {
            const i = +b.dataset.i;
            const r = S.toggleBreaker(i);
            if (!r.ok) {
              this.audio.play('error');
              this.say('没有保险丝，闸刀合不上。', 3);
              return;
            }
            this.audio.play('switch');
            const sw = this.room.breaker.switches[i];
            const z0 = sw.rotation.z;
            const z1 = r.value ? 0.45 : -0.45;
            this.tween(0.18, (k) => (sw.rotation.z = z0 + (z1 - z0) * k));
            refresh();
          })
        );
      }
    });
  }

  // ---------- Step 8：防盗铁门 ----------
  _openDoorPanel() {
    this._openWheelPanel('door');
  }

  _escape() {
    const R = this.room;
    const S = this.state;
    this.busy = true;
    this.ui.closePanel();
    this.audio.play('doorOpen');
    this.say('钥匙转动，密码盘归位——电磁锁「咔」地弹开。', 4);
    const h = R.door.hinge;
    const sun = R.dawn.sun;
    const fog = this.sceneMgr.scene.fog;
    const c0 = fog.color.clone();
    const c1 = new THREE.Color(0x4a3a26);
    this.tween(2.6, (k) => {
      h.rotation.y = 1.9 * k;
      sun.intensity = 80 * k;
      fog.color.copy(c0).lerp(c1, k);
      this.sceneMgr.renderer.toneMappingExposure = 1.12 + 0.5 * k;
    }, () => {
      this.after(0.9, () => {
        this.ui.showWin({
          rating: S.rating(),
          seconds: S.elapsed,
          hints: S.hintsUsed,
          clues: S.clues.length
        });
      });
    });
  }

  // ---------- 逐帧 ----------
  update(dt, time) {
    for (let i = this.anim.length - 1; i >= 0; i--) {
      const a = this.anim[i];
      a.t += dt;
      const k = Math.min(1, a.t / a.dur);
      a.fn(ease(k));
      if (k >= 1) {
        this.anim.splice(i, 1);
        if (a.done) a.done();
      }
    }

    // 灯具与挂历红光显影
    const sm = this.sceneMgr;
    const k = sm._mainK === undefined ? 1 : sm._mainK;
    const em = sm._emK === undefined ? 0 : sm._emK;
    this.room.tubeMat.color.setRGB(0.07 + 0.86 * k, 0.08 + 0.89 * k, 0.09 + 0.91 * k);
    this.room.emMat.color.setRGB(0.14 + 0.86 * em, 0.02 + 0.1 * em, 0.02 + 0.05 * em);
    this.room.calendar.red.material.opacity = em * 0.92;

    this._checkUVReveal();

    // 示波器屏幕
    this.scopeTimer += dt;
    if (this.scopeTimer > 0.05) {
      this.scopeTimer = 0;
      this.T.scope.draw(this.state.scope.freq, this.state.scope.phase, this.state.flags.scopeTuned, time);
    }

    // 磁带卷轴
    if (this.tapePlaying) {
      for (const r of this.room.recorder.reels) r.rotation.z -= dt * 3.2;
    }

    // 暗房压迫感
    const mix = this.rig.pos.z < -2.6 ? 1 : 0;
    if (mix !== this.darkMix) {
      this.darkMix = mix;
      this.audio.setDarkroom(mix);
    }
  }
}
