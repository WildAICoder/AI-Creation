// 主引导：初始化引擎 → 搭建双室场景 → 挂载双端控制与谜题回调 → requestAnimationFrame 主循环
import { SceneManager } from './engine/SceneManager.js';
import { CameraRig } from './engine/CameraRig.js';
import { InteractionSystem } from './engine/InteractionSystem.js';
import { AudioEngine } from './engine/AudioEngine.js';
import { createTextures } from './assets/Textures.js';
import { RoomBuilder } from './assets/RoomBuilder.js';
import { GameState } from './game/GameState.js';
import { Inventory } from './game/Inventory.js';
import { UI } from './game/UI.js';
import { Puzzles } from './game/Puzzles.js';

const canvas = document.getElementById('scene');

// ---------- 引擎与场景 ----------
const sceneMgr = new SceneManager(canvas);
const T = createTextures();
const builder = new RoomBuilder(sceneMgr, T);
const room = builder.build();
const rig = new CameraRig(sceneMgr.camera, canvas, room.colliders);
const interaction = new InteractionSystem(sceneMgr.camera, sceneMgr.scene);
const audio = new AudioEngine();
const inv = new Inventory();
const state = new GameState(inv);

let started = false;
let touchMode = sceneMgr.isMobile;
let hintLevel = 1;
let hintStep = '';
let lastLabel = null;
let modalLocked = false;

// ---------- UI ----------
const ui = new UI({
  onStart: () => {
    started = true;
    rig.enabled = true;
    rig.touchMode = touchMode;
    interaction.active = true;
    audio.init();
    audio.setLighting(state.flags.mainLightOn);
    ui.setTouch(touchMode);
    ui.renderInventory(inv);
    ui.setObjective(state.objective());
    ui.setLockHint(rig.usePointerLock && !touchMode);
    ui.say('1998 年 10 月 17 日，夜。404 号档案室的日光灯嗡嗡作响。', 5);
    if (touchMode) ui.say('左下角摇杆移动，右侧划屏转动视角，点触物体即可交互。', 5);
  },
  onJournal: () => {
    if (!started) return;
    ui.openJournal(state, inv);
  },
  onHint: () => {
    if (!started) return;
    const key = state.currentStep().key;
    if (key !== hintStep) {
      hintStep = key;
      hintLevel = 1;
    }
    const n = state.useHint();
    ui.openHint(state, state.getHint(hintLevel), n);
  },
  onHintMore: () => {
    hintLevel = Math.min(3, hintLevel + 1);
    const n = state.useHint();
    ui.openHint(state, state.getHint(hintLevel), n);
  },
  onMute: () => {
    audio.setMuted(!audio.muted);
    ui.setMuted(audio.muted);
  },
  onHelp: () => {
    if (!started) return;
    ui.openHelp();
  },
  onUnstuck: () => {
    if (!started) return;
    if (ui.panelOpen) ui.closePanel();
    ui.closeModal();
    ui.setInspectMode(false);
    rig.resetSafe();
    ui.toast('已回到当前房间安全位置');
  },
  onTouchToggle: () => {
    touchMode = !touchMode;
    rig.touchMode = touchMode;
    ui.setTouch(touchMode);
    ui.setLockHint(rig.usePointerLock && !touchMode && !document.pointerLockElement);
    if (touchMode) rig.releaseLock();
  },
  onToggleUV: () => {
    if (started) puzzles.toggleUV();
  },
  onInteract: () => {
    if (started) handleInteract();
  },
  onExit: () => exitInspect(),
  onJoystick: (x, y) => rig.setJoystick(x, y),
  onItem: (id) => {
    inv.select(id);
  },
  onPanelClose: () => {
    ui.closePanel();
    exitInspect();
  },
  onModalOpen: () => {
    // 模态框打开时必须释放鼠标锁定，否则按钮点不到
    modalLocked = document.pointerLockElement === canvas;
    rig.releaseLock();
  },
  onModalClose: () => {
    if (rig.mode === 'inspect' && !ui.panelOpen) exitInspect();
    else if (modalLocked) rig.requestLock();
    modalLocked = false;
  }
});

const puzzles = new Puzzles({
  scene: sceneMgr.scene,
  sceneMgr,
  rig,
  interaction,
  audio,
  state,
  inv,
  ui,
  room,
  builder,
  T
});
puzzles.registerAll();

inv.on(() => ui.renderInventory(inv));
state.on('flag', () => ui.setObjective(state.objective()));
state.on('solved', () => ui.setObjective(state.objective()));

// ---------- 交互 ----------
function exitInspect() {
  if (ui.panelOpen) ui.closePanel();
  if (rig.mode === 'inspect') rig.exitInspect();
  ui.setInspectMode(false);
  interaction.setHover(null);
  ui.setLockHint(rig.usePointerLock && !touchMode && !document.pointerLockElement);
}

function handleInteract() {
  if (!started || ui.modalOpen || ui.panelOpen || puzzles.busy) return;
  if (rig.mode === 'inspect') interaction.activate(interaction.pointer);
  else interaction.activate(interaction.center);
}

rig.onTap = (x, y, isTouch) => {
  if (!started || ui.modalOpen || ui.panelOpen) return;
  const locked = document.pointerLockElement === canvas;
  if (rig.mode === 'explore' && rig.usePointerLock && !touchMode && !isTouch && !locked) {
    rig.requestLock();
    return;
  }
  if (locked) {
    interaction.activate(interaction.center);
    return;
  }
  interaction.hoverAt(x, y, canvas);
  interaction.activate(interaction.pointer);
};

rig.onPointerMove = (x, y) => {
  if (!started || rig.mode !== 'inspect' || ui.panelOpen) return;
  interaction.hoverAt(x, y, canvas);
};

rig.onStep = () => audio.play('step');
rig.onLockChange = (locked) => {
  if (started) ui.setLockHint(!locked && rig.mode === 'explore' && rig.usePointerLock && !touchMode);
};

window.addEventListener('keydown', (e) => {
  if (!started) return;
  const k = e.code;
  if (k === 'KeyF') puzzles.toggleUV();
  else if (k === 'KeyJ') ui.openJournal(state, inv);
  else if (k === 'KeyH') ui.openHint(state, state.getHint((hintLevel = 1)), state.useHint());
  else if (k === 'KeyM') {
    audio.setMuted(!audio.muted);
    ui.setMuted(audio.muted);
  } else if (k === 'KeyE' || k === 'Enter' || k === 'Space') {
    e.preventDefault();
    handleInteract();
  } else if (k === 'Escape') {
    if (ui.modalOpen) ui.closeModal();
    else if (ui.panelOpen) {
      ui.closePanel();
      exitInspect();
    } else exitInspect();
  }
});

// ---------- 主循环 ----------
rig.enabled = false;
interaction.active = false;

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, Math.max(0.0001, (now - last) / 1000));
  last = now;
  const time = now / 1000;

  rig.update(dt);
  interaction.update(rig.mode);

  const h = interaction.hover;
  const label = h ? (typeof h.def.label === 'function' ? h.def.label() : h.def.label) : null;
  if (label !== lastLabel) {
    lastLabel = label;
    ui.setTarget(label);
  }

  puzzles.update(dt, time);
  builder.animateWheels(dt);
  sceneMgr.update(dt, time);
  sceneMgr.renderer.render(sceneMgr.scene, sceneMgr.camera);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// 调试入口（浏览器控制台可用）
window.__room404 = { sceneMgr, rig, state, inv, puzzles, room, interaction };
