// HUD / 模态 / 特写交互面板的 DOM 层
import { ITEMS, DOCS } from './Inventory.js';

const $ = (id) => document.getElementById(id);

export class UI {
  constructor(handlers) {
    this.h = handlers;
    this.el = {
      hud: $('hud'),
      crosshair: $('crosshair'),
      target: $('targetLabel'),
      objective: $('objective'),
      subtitle: $('subtitle'),
      toast: $('toast'),
      inventory: $('inventory'),
      itemCard: $('itemCard'),
      panel: $('panel'),
      panelTitle: document.querySelector('#panel .panel-title'),
      panelBody: document.querySelector('#panel .panel-body'),
      modal: $('modal'),
      modalCard: document.querySelector('#modal .modal-card'),
      start: $('start'),
      win: $('win'),
      touch: $('touch'),
      joy: $('joystick'),
      knob: $('joyKnob'),
      uvVignette: $('uvVignette'),
      lockHint: $('lockHint')
    };
    this._subTimer = null;
    this._toastTimer = null;
    this.overlayOpen = false;
    this._bind();
  }

  _bind() {
    const h = this.h;
    $('btnStart').addEventListener('click', () => {
      this.el.start.classList.add('hidden');
      this.el.hud.classList.remove('hidden');
      h.onStart();
    });
    $('btnJournal').addEventListener('click', () => h.onJournal());
    $('btnHint').addEventListener('click', () => h.onHint());
    $('btnMute').addEventListener('click', () => h.onMute());
    $('btnHelp').addEventListener('click', () => h.onHelp());
    $('btnTouch').addEventListener('click', () => h.onTouchToggle());
    $('tUV').addEventListener('click', () => h.onToggleUV());
    $('tAct').addEventListener('click', () => h.onInteract());
    $('tExit').addEventListener('click', () => h.onExit());
    document.querySelector('#panel .panel-close').addEventListener('click', () => h.onPanelClose());
    this.el.modal.addEventListener('click', (e) => {
      if (e.target === this.el.modal) this.closeModal();
    });

    // 虚拟摇杆（Pointer Events，按实际直径动态计算行程，兼容竖屏/横屏尺寸）
    const joy = this.el.joy;
    const knob = this.el.knob;
    let R = 36;
    let pid = null;
    let cx = 0;
    let cy = 0;
    const move = (e) => {
      let dx = e.clientX - cx;
      let dy = e.clientY - cy;
      const len = Math.hypot(dx, dy);
      if (len > R) {
        dx = (dx / len) * R;
        dy = (dy / len) * R;
      }
      knob.style.transform = `translate(${dx}px,${dy}px)`;
      h.onJoystick(dx / R, -dy / R);
    };
    joy.addEventListener('pointerdown', (e) => {
      pid = e.pointerId;
      joy.setPointerCapture(pid);
      const r = joy.getBoundingClientRect();
      R = Math.max(22, (r.width - knob.offsetWidth) / 2);
      cx = r.left + r.width / 2;
      cy = r.top + r.height / 2;
      move(e);
    });
    joy.addEventListener('pointermove', (e) => {
      if (e.pointerId === pid) move(e);
    });
    const end = (e) => {
      if (e.pointerId !== pid) return;
      pid = null;
      knob.style.transform = '';
      h.onJoystick(0, 0);
    };
    joy.addEventListener('pointerup', end);
    joy.addEventListener('pointercancel', end);

    this.el.inventory.addEventListener('click', (e) => {
      const slot = e.target.closest('.slot');
      if (slot && slot.dataset.id) h.onItem(slot.dataset.id);
    });
    window.addEventListener('resize', () => {
      if (this._lastInv) this.renderInventory(this._lastInv);
    });
  }

  // ---------- HUD ----------
  say(text, dur = 3.6) {
    const s = this.el.subtitle;
    s.textContent = text;
    s.classList.add('show');
    clearTimeout(this._subTimer);
    this._subTimer = setTimeout(() => s.classList.remove('show'), dur * 1000);
  }

  toast(text) {
    const t = this.el.toast;
    t.textContent = text;
    t.classList.add('show');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  }

  setObjective(text) {
    this.el.objective.textContent = text;
  }

  setTarget(label) {
    this.el.target.textContent = label || '';
    this.el.target.classList.toggle('show', !!label);
    this.el.crosshair.classList.toggle('active', !!label);
  }

  setUV(on) {
    this.el.uvVignette.classList.toggle('on', on);
    $('tUV').classList.toggle('active', on);
  }

  setMuted(m) {
    $('btnMute').classList.toggle('active', m);
    $('btnMute').textContent = m ? '已静音' : '静音';
  }

  setTouch(on) {
    this.el.touch.classList.toggle('hidden', !on);
    document.body.classList.toggle('touch', on);
    $('btnTouch').classList.toggle('active', on);
    if (this._lastInv) this.renderInventory(this._lastInv);
  }

  setLockHint(show) {
    this.el.lockHint.classList.toggle('hidden', !show);
  }

  setInspectMode(on) {
    this.el.crosshair.classList.toggle('hidden', on);
    document.body.classList.toggle('inspect', on);
    if (on) this.setTarget(null);
  }

  renderInventory(inv) {
    this._lastInv = inv;
    const box = this.el.inventory;
    const compact = document.body.classList.contains('touch') || window.innerWidth <= 760 || window.innerHeight <= 540;
    const count = compact ? Math.max(5, inv.items.length) : 8;
    let html = '';
    for (let i = 0; i < count; i++) {
      const id = inv.items[i];
      const it = id ? ITEMS[id] : null;
      html += `<div class="slot${it ? ' filled' : ''}${inv.selected === id && id ? ' selected' : ''}" ${
        it ? `data-id="${id}" title="${it.name}"` : ''
      }>${it ? it.icon : ''}</div>`;
    }
    box.innerHTML = html;
    box.classList.toggle('empty-bar', inv.items.length === 0);

    const card = this.el.itemCard;
    const sel = inv.selected ? ITEMS[inv.selected] : null;
    if (sel) {
      card.classList.remove('hidden');
      card.querySelector('.ic-name').textContent = sel.name;
      card.querySelector('.ic-desc').textContent = sel.desc;
      const btn = card.querySelector('#icAct');
      if (inv.selected === 'uv_light') {
        btn.classList.remove('hidden');
        btn.textContent = '开 / 关紫外灯';
        btn.onclick = () => this.h.onToggleUV();
      } else {
        btn.classList.add('hidden');
      }
    } else {
      card.classList.add('hidden');
    }
  }

  // ---------- 面板（特写交互） ----------
  openPanel({ title, html, onMount, onClose }) {
    this.el.panelTitle.textContent = title;
    this.el.panelBody.innerHTML = html;
    this.el.panel.classList.remove('hidden');
    document.body.classList.add('panel-open');
    this.overlayOpen = true;
    this._panelClose = onClose || null;
    if (onMount) onMount(this.el.panelBody);
  }

  closePanel() {
    if (this.el.panel.classList.contains('hidden')) return;
    this.el.panel.classList.add('hidden');
    document.body.classList.remove('panel-open');
    this.overlayOpen = false;
    const cb = this._panelClose;
    this._panelClose = null;
    if (cb) cb();
  }

  get panelOpen() {
    return !this.el.panel.classList.contains('hidden');
  }

  // ---------- 模态（文档 / 手记 / 提示 / 帮助） ----------
  openModal(html, cls = '') {
    if (this.h.onModalOpen) this.h.onModalOpen();
    this.el.modalCard.className = 'modal-card ' + cls;
    this.el.modalCard.innerHTML = html;
    this.el.modal.classList.remove('hidden');
    this.overlayOpen = true;
    this.el.modalCard.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => this.closeModal()));
    this.el.modalCard.querySelectorAll('[data-doc]').forEach((b) =>
      b.addEventListener('click', () => this.showDoc(b.dataset.doc))
    );
  }

  closeModal() {
    if (this.el.modal.classList.contains('hidden')) return;
    this.el.modal.classList.add('hidden');
    this.overlayOpen = false;
    if (this.h.onModalClose) this.h.onModalClose();
  }

  get modalOpen() {
    return !this.el.modal.classList.contains('hidden');
  }

  showDoc(id) {
    const d = DOCS[id];
    if (!d) return;
    this.openModal(`<div class="doc-wrap">${d.html}</div><div class="modal-actions"><button class="btn" data-close>合上</button></div>`, 'paper');
  }

  openJournal(state, inv) {
    const clues = state.clues
      .map((c) => `<li><b>${c.title}</b><p>${c.text}</p></li>`)
      .join('');
    const docs = inv.docs
      .map((id) => `<button class="btn ghost" data-doc="${id}">${DOCS[id].title}</button>`)
      .join('');
    this.openModal(
      `<h2>线索手记</h2>
       <div class="journal">
         <h3>已收集的线索</h3>
         <ul class="clue-list">${clues || '<li class="empty">还没有线索。先看看值班桌上的登记簿。</li>'}</ul>
         <h3>随身文档</h3>
         <div class="doc-btns">${docs || '<span class="empty">暂无</span>'}</div>
       </div>
       <div class="modal-actions"><button class="btn" data-close>合上手记</button></div>`,
      'journal-card'
    );
  }

  openHint(state, hint, used) {
    this.openModal(
      `<h2>提示 <span class="lv">第 ${hint.level} 级 / 共 3 级</span></h2>
       <p class="hint-obj">当前目标：${hint.objective}</p>
       <p class="hint-text">${hint.text}</p>
       <p class="hint-note">已使用提示 ${used} 次。评级会参考提示次数。</p>
      <div class="modal-actions">
        <button class="btn ghost" id="hintMore" ${hint.level >= 3 ? 'style="display:none"' : ''}>更具体一点</button>
        <button class="btn" data-close>知道了</button>
      </div>`,
      'hint-card'
    );
    const more = document.getElementById('hintMore');
    if (more) more.addEventListener('click', () => this.h.onHintMore());
  }

  openHelp() {
    this.openModal(
      `<h2>操作说明</h2>
       <div class="help">
         <h3>电脑（键鼠）</h3>
         <ul>
           <li><b>W A S D</b> / 方向键：移动　<b>Shift</b>：快走</li>
           <li><b>点击画面</b>：锁定鼠标视角；也可用鼠标拖拽旋转</li>
           <li><b>点击</b>准星对准的物体 / <b>E</b>：交互</li>
           <li><b>F</b>：开关紫外线手电　<b>Esc</b>：退出特写 / 释放鼠标</li>
           <li><b>J</b> 手记　<b>H</b> 提示　<b>M</b> 静音</li>
         </ul>
         <h3>手机 / 平板（触控）</h3>
         <ul>
           <li>左下角<b>摇杆</b>：移动　右侧<b>划屏</b>：转动视角</li>
           <li><b>点触</b>场景中的物体即可交互</li>
           <li>右下角：<b>UV</b> 手电 / <b>交互</b> / <b>退出</b>特写</li>
         </ul>
         <h3>提示</h3>
         <ul>
           <li>特写模式下可直接点触 3D 机关；也可使用屏幕上的辅助面板。</li>
           <li>卡住时点右上角「提示」，会按三段式逐级给出方向。</li>
         </ul>
       </div>
       <div class="modal-actions">
         <button class="btn ghost" id="btnUnstuck">位置复位</button>
         <button class="btn" data-close>明白了</button>
       </div>`,
      'help-card'
    );
    const unstuck = document.getElementById('btnUnstuck');
    if (unstuck) {
      unstuck.addEventListener('click', () => {
        if (this.h.onUnstuck) this.h.onUnstuck();
      });
    }
  }

  showWin({ rating, seconds, hints, clues }) {
    const m = Math.floor(seconds / 60);
    const s = String(seconds % 60).padStart(2, '0');
    this.el.win.innerHTML = `
      <div class="win-card">
        <div class="win-light"></div>
        <div class="stamp">启封</div>
        <h1>铁门开了</h1>
        <p class="win-sub">1998 年 10 月 18 日　清晨</p>
        <p class="win-text">晨光从走廊涌进来。404 室的日光灯还在响，只是再也没有人值夜班了。</p>
        <div class="win-stats">
          <div><span>用时</span><b>${m} 分 ${s} 秒</b></div>
          <div><span>提示</span><b>${hints} 次</b></div>
          <div><span>线索</span><b>${clues} 条</b></div>
          <div class="rating"><span>评级</span><b>${rating}</b></div>
        </div>
        <button class="btn" id="btnAgain">再进一次 404 室</button>
      </div>`;
    this.el.win.classList.remove('hidden');
    $('btnAgain').addEventListener('click', () => location.reload());
  }
}
