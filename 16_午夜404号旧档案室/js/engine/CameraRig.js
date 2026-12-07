// 漫游 + 特写双镜头系统（PC 键鼠 / PointerLock / 移动端摇杆 + 划屏）
import * as THREE from 'three';
import { PLAYER_RADIUS, resolvePosition, stepMove } from './Collision.js';

export const EYE_HEIGHT = 1.62;
export { PLAYER_RADIUS, resolvePosition };

const WALK_SPEED = 2.25;
const SPRINT_SPEED = 3.3;

function easeInOut(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

/**
 * 漫游模式（Explore）：WASD / 方向键移动、鼠标旋转、圆-AABB 平滑碰撞
 * 特写模式（Inspect）：平滑缓动飞入机关专属机位，退出时丝滑退回安全位置
 */
export class CameraRig {
  constructor(camera, dom, colliders) {
    this.camera = camera;
    this.dom = dom;
    this.colliders = colliders;
    camera.rotation.order = 'YXZ';

    this.pos = new THREE.Vector3(0, EYE_HEIGHT, 1.5);
    this.yaw = 0;
    this.pitch = 0;
    this.mode = 'explore';
    this.tween = null;
    this.saved = null;

    this.keys = new Set();
    this.joy = { x: 0, y: 0 };
    this.bobPhase = 0;
    this.bobAmt = 0;
    this.stepAccum = 0;
    this.enabled = true;
    this.touchMode = false;
    this.lookSens = 0.0023;
    this.touchLookSens = 0.0042;
    this.usePointerLock = !window.matchMedia('(pointer: coarse)').matches;

    this.onStep = null;
    this.onTap = null;
    this.onPointerMove = null;
    this.onLockChange = null;

    this._md = null;
    this._dragging = false;
    this._lastMouse = null;
    this._td = null;
    this._bind();
    this._apply(0);
  }

  get busy() {
    return !!this.tween;
  }

  // ---------- 输入 ----------
  _bind() {
    const d = this.dom;

    d.addEventListener('mousedown', (e) => {
      this._md = { x: e.clientX, y: e.clientY, t: performance.now(), moved: 0 };
      this._lastMouse = { x: e.clientX, y: e.clientY };
      this._dragging = true;
    });
    window.addEventListener('mousemove', (e) => {
      const locked = document.pointerLockElement === d;
      if (this._md) {
        const mx = Number.isFinite(e.movementX) ? Math.abs(e.movementX) : 0;
        const my = Number.isFinite(e.movementY) ? Math.abs(e.movementY) : 0;
        const cx = this._lastMouse ? Math.abs(e.clientX - this._lastMouse.x) : 0;
        const cy = this._lastMouse ? Math.abs(e.clientY - this._lastMouse.y) : 0;
        this._md.moved += Math.max(mx + my, cx + cy);
      }
      if (locked) {
        this.addLook(e.movementX, e.movementY);
      } else if (this._dragging && this.mode === 'explore') {
        const dx = this._lastMouse ? e.clientX - this._lastMouse.x : e.movementX;
        const dy = this._lastMouse ? e.clientY - this._lastMouse.y : e.movementY;
        this.addLook(dx, dy);
      } else if (this.mode === 'inspect' && this.onPointerMove) {
        this.onPointerMove(e.clientX, e.clientY);
      }
      this._lastMouse = { x: e.clientX, y: e.clientY };
    });
    window.addEventListener('mouseup', (e) => {
      const md = this._md;
      this._md = null;
      this._dragging = false;
      this._lastMouse = null;
      if (md && md.moved < 8 && performance.now() - md.t < 450 && this.onTap) {
        this.onTap(e.clientX, e.clientY);
      }
    });
    d.addEventListener('contextmenu', (e) => e.preventDefault());

    d.addEventListener(
      'touchstart',
      (e) => {
        if (this._td) return;
        const t = e.changedTouches[0];
        if (!t) return;
        this._td = { id: t.identifier, x: t.clientX, y: t.clientY, t: performance.now(), moved: 0 };
      },
      { passive: true }
    );
    d.addEventListener(
      'touchmove',
      (e) => {
        for (const t of e.changedTouches) {
          if (!this._td || t.identifier !== this._td.id) continue;
          const dx = t.clientX - this._td.x;
          const dy = t.clientY - this._td.y;
          this._td.x = t.clientX;
          this._td.y = t.clientY;
          this._td.moved += Math.abs(dx) + Math.abs(dy);
          if (this.mode === 'explore') this.addLook(dx, dy, true);
          else if (this.onPointerMove) this.onPointerMove(t.clientX, t.clientY);
        }
        e.preventDefault();
      },
      { passive: false }
    );
    const endTouch = (e) => {
      if (!this._td) return;
      for (const t of e.changedTouches) {
        if (t.identifier !== this._td.id) continue;
        const td = this._td;
        this._td = null;
        if (e.type === 'touchend' && td.moved < 14 && performance.now() - td.t < 380 && this.onTap) {
          this.onTap(t.clientX, t.clientY, true);
        }
        break;
      }
    };
    d.addEventListener('touchend', endTouch);
    d.addEventListener('touchcancel', endTouch);

    window.addEventListener('keydown', (e) => {
      this.keys.add(e.code);
    });
    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });
    window.addEventListener('blur', () => {
      this.keys.clear();
      this._dragging = false;
      this._md = null;
      this._td = null;
    });
    document.addEventListener('pointerlockchange', () => {
      const locked = document.pointerLockElement === d;
      if (locked) this._lockFails = 0;
      if (this.onLockChange) this.onLockChange(locked);
    });
    document.addEventListener('pointerlockerror', () => this._lockFail());
  }

  requestLock() {
    if (!this.usePointerLock || this.touchMode || this.mode !== 'explore') return;
    if (document.pointerLockElement === this.dom) return;
    try {
      const p = this.dom.requestPointerLock();
      if (p && p.catch) p.catch(() => {});
    } catch (e) {
      this._lockFail();
    }
  }

  /** 连续多次失败（iframe / 无头环境等）→ 永久退回拖拽旋转 + 点击交互 */
  _lockFail() {
    this._lockFails = (this._lockFails || 0) + 1;
    if (this._lockFails >= 3) this.usePointerLock = false;
    if (this.onLockChange) this.onLockChange(false);
  }

  releaseLock() {
    if (document.pointerLockElement) document.exitPointerLock();
  }

  addLook(dx, dy, touch = false) {
    if (this.busy || this.mode !== 'explore' || !this.enabled) return;
    if (!Number.isFinite(dx) || !Number.isFinite(dy)) return;
    const cx = clamp(dx, -220, 220);
    const cy = clamp(dy, -220, 220);
    const s = touch ? this.touchLookSens : this.lookSens;
    this.yaw -= cx * s;
    this.pitch = clamp(this.pitch - cy * s, -1.35, 1.35);
  }

  setJoystick(x, y) {
    this.joy.x = Number.isFinite(x) ? clamp(x, -1, 1) : 0;
    this.joy.y = Number.isFinite(y) ? clamp(y, -1, 1) : 0;
  }

  // ---------- 碰撞 ----------
  _resolveAll() {
    if (!Number.isFinite(this.pos.x) || !Number.isFinite(this.pos.z)) {
      this.resetSafe();
      return;
    }
    this.pos.y = EYE_HEIGHT;
    resolvePosition(this.pos, this.colliders, PLAYER_RADIUS);
  }

  _move(dx, dz) {
    stepMove(this.pos, dx, dz, this.colliders, PLAYER_RADIUS);
  }

  // ---------- 特写镜头 ----------
  enterInspect(pose) {
    if (this.mode !== 'inspect') {
      this.saved = { pos: this.pos.clone(), yaw: this.yaw, pitch: this.pitch };
      this.lockedBefore = document.pointerLockElement === this.dom;
    }
    this.mode = 'inspect';
    this.releaseLock();
    const m = new THREE.Matrix4().lookAt(pose.pos, pose.look, new THREE.Vector3(0, 1, 0));
    const toQuat = new THREE.Quaternion().setFromRotationMatrix(m);
    this.tween = {
      t: 0,
      dur: 0.8,
      fromPos: this.camera.position.clone(),
      fromQuat: this.camera.quaternion.clone(),
      toPos: pose.pos.clone(),
      toQuat,
      back: false
    };
  }

  exitInspect(relock = true) {
    if (this.mode !== 'inspect' || !this.saved) return;
    this.pos.copy(this.saved.pos);
    this.yaw = this.saved.yaw;
    this.pitch = this.saved.pitch;
    this._resolveAll();
    const toQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(this.pitch, this.yaw, 0, 'YXZ'));
    this.tween = {
      t: 0,
      dur: 0.7,
      fromPos: this.camera.position.clone(),
      fromQuat: this.camera.quaternion.clone(),
      toPos: this.pos.clone(),
      toQuat,
      back: true
    };
    this.mode = 'explore';
    if (relock && this.lockedBefore && !this.touchMode) this.requestLock();
  }

  teleport(x, z, yaw = 0) {
    this.pos.set(x, EYE_HEIGHT, z);
    this.yaw = yaw;
    this.pitch = 0;
    this._resolveAll();
    this._apply();
  }

  /** 将玩家立即恢复到当前房间安全可站立中心 */
  resetSafe() {
    this.tween = null;
    this.mode = 'explore';
    this.saved = null;
    this.pitch = 0;
    const doorway = this.colliders.find((c) => c.name === 'doorway');
    const inDark = this.pos.z < -2.6 && doorway && doorway.enabled === false;
    this.pos.set(0, EYE_HEIGHT, inDark ? -3.5 : 1.5);
    this.yaw = 0;
    this._resolveAll();
    this._apply();
  }

  // ---------- 逐帧 ----------
  update(dt) {
    const cam = this.camera;

    if (this.tween) {
      const tw = this.tween;
      tw.t = Math.min(1, tw.t + dt / tw.dur);
      const k = easeInOut(tw.t);
      cam.position.lerpVectors(tw.fromPos, tw.toPos, k);
      cam.quaternion.slerpQuaternions(tw.fromQuat, tw.toQuat, k);
      if (tw.t >= 1) {
        this.tween = null;
        if (tw.back) this.bobAmt = 0;
      }
      return;
    }

    // 特写模式下保持机位不动（相机已停在特写位姿）
    if (this.mode === 'inspect') return;

    if (this.mode === 'explore' && this.enabled) {
      const k = this.keys;
      let f = (k.has('KeyW') || k.has('ArrowUp') ? 1 : 0) - (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0) + this.joy.y;
      let r = (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0) + this.joy.x;
      const len = Math.hypot(f, r);
      if (len > 1) {
        f /= len;
        r /= len;
      }
      if (len > 0.01) {
        const sprint = k.has('ShiftLeft') || k.has('ShiftRight');
        const speed = (sprint ? SPRINT_SPEED : WALK_SPEED) * Math.min(1, len);
        const sin = Math.sin(this.yaw);
        const cos = Math.cos(this.yaw);
        const dx = (-sin * f + cos * r) * speed * dt;
        const dz = (-cos * f - sin * r) * speed * dt;
        this._move(dx, dz);
        this.bobPhase += dt * (sprint ? 11.5 : 8.5);
        this.bobAmt = Math.min(1, this.bobAmt + dt * 6);
        this.stepAccum += dt * (sprint ? 2.6 : 1.9);
        if (this.stepAccum >= 1) {
          this.stepAccum = 0;
          if (this.onStep) this.onStep();
        }
      } else {
        this._resolveAll();
        this.bobAmt = Math.max(0, this.bobAmt - dt * 5);
      }
    } else {
      this._resolveAll();
      this.bobAmt = Math.max(0, this.bobAmt - dt * 5);
    }

    this._apply(dt);
  }

  _apply() {
    const cam = this.camera;
    const bob = Math.sin(this.bobPhase) * 0.03 * this.bobAmt;
    cam.position.set(this.pos.x, this.pos.y + bob, this.pos.z);
    cam.rotation.set(this.pitch, this.yaw, 0, 'YXZ');
  }
}
