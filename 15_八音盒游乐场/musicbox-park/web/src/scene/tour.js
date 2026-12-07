import * as THREE from 'three';
import { RIDES, rideAnchor, rideScreenPos } from '../interact.js';
import { TL, clamp01, smoother } from '../timeline.js';
import { VIEWS } from './camera.js';

/**
 * Unhurried, lullaby-paced Guided Showcase & Auto-Tour Director (~91 seconds).
 * Runs identically in live interactive "漫游" mode and deterministic 60fps video export.
 *
 * Flow:
 *  Act 1 (0.0 - 13.5s)  : Closed box on candlelit table -> click key -> slow lid reveal
 *  Act 2 (13.5 - 21.5s) : Smooth 8s panoramic sweep across the entire rotating Christmas park
 *  Act 3 (21.5 - 59.55s): Slowly click each of the 6 attractions with velvety 2s glides & macro holds
 *  Act 4 (59.55 - 73.8s): Smooth upward glide to rotating lid Polaroids -> hover -> lightbox -> return
 *  Act 5a (73.8 - 80.2s): Starry night-lamp panoramic pull-back across the candlelit music box
 *  Act 5b (80.2 - 91.0s): Finale descent into the glowing crystal window showcasing the internal brass mechanism
 */
export const SHOWCASE_DURATION = 91.0;

export const T_START = 2.1;
const T_INTRO_END = T_START + TL.introEnd; // 13.5s
const T_PAN_END = 21.5;

// Exact slow-paced windows for all 6 attractions (1.55s pullback, 0.80s aim, 2.00s glide-in, 2.20s macro dwell)
const RIDE_SCHEDULE = [
  { start: 21.50, pullback: 0.00, aim: 0.85, end: 26.80 }, // 01 摩天轮 (already on mid-park)
  { start: 26.80, pullback: 1.55, aim: 0.80, end: 33.35 }, // 02 旋转木马
  { start: 33.35, pullback: 1.55, aim: 0.80, end: 39.90 }, // 03 旋转飞椅
  { start: 39.90, pullback: 1.55, aim: 0.80, end: 46.45 }, // 04 海盗船
  { start: 46.45, pullback: 1.55, aim: 0.80, end: 53.00 }, // 05 转转杯
  { start: 53.00, pullback: 1.55, aim: 0.80, end: 59.55 }, // 06 圣诞小火车
];
const T_RIDES_END = RIDE_SCHEDULE[RIDE_SCHEDULE.length - 1].end; // 59.55s

// Rotating photo album showcase (59.55 -> 73.8s)
const T_ALBUM_ARRIVE = 62.15; // 2.60s slow upward glide
const T_PHOTO_HOVER = 66.55;  // 4.40s pure unobstructed spinning album
const T_PHOTO_CLICK = 68.15;  // 1.60s gentle aim + hover lift
const T_PHOTO_CLOSE = 72.30;  // 4.15s warm lightbox hold (incl smooth fades)
const T_ALBUM_END = 73.80;    // 1.50s spinning linger after closing lightbox

// Starry night-lamp panoramic finale -> final music box interior mechanism showcase (73.80 -> 91.0s)
const T_NIGHT_HOLD_END = 80.20; // 2.9s pull-back + 3.5s calm night panorama
const T_MECH_ARRIVE = 83.20;    // 3.0s slow velvety descent to the crystal mechanism window
const T_FINALE_END = SHOWCASE_DURATION; // 7.8s slow macro pan across brass cylinder & plucking comb teeth

const MID_PARK_P = new THREE.Vector3(0.02, 0.37, 0.50);
const MID_PARK_Q = new THREE.Vector3(0.0, 0.165, 0.0);

// Music box interior showcase camera endpoints (slightly elevated so BOTH cylinder pins & comb teeth gleam)
const MECH_START_P = new THREE.Vector3(-0.070, 0.104, 0.312);
const MECH_START_Q = new THREE.Vector3(-0.010, 0.056, 0.112);
const MECH_END_P = new THREE.Vector3(0.072, 0.096, 0.294);
const MECH_END_Q = new THREE.Vector3(0.012, 0.055, 0.112);

export class ShowcaseDirector {
  constructor({ model, camera, dom, rig, photos, ui, onNight }) {
    this.model = model;
    this.camera = camera;
    this.dom = dom;
    this.rig = rig;
    this.photos = photos;
    this.ui = ui;
    this.onNight = onNight;
    this.reset();
  }

  reset() {
    this.active = false;
    this.t = 0;
    this._stage = '';
    this._clickedStart = false;
    this._rideClicked = new Set();
    this._photoIdx = 2;
    this._pickedPhoto = false;
    this._photoOpened = false;
    this._photoClosed = false;
    this._nightSet = false;
    this._lastCursor = null;
    this._aimStart = null;
    this.hoveredPhoto = -1;
  }

  start() {
    this.reset();
    this.active = true;
  }

  stop() {
    this.active = false;
    this.hoveredPhoto = -1;
    this.ui.setCursor(false, 0, 0, false);
    this.ui.setCustomCaption?.('', 0);
  }

  /** Pick whichever Polaroid card is closest to the upper-center of the lid right now. */
  _pickFrontPhotoIndex() {
    let best = 0;
    let bestScore = -Infinity;
    const w = new THREE.Vector3();
    for (let i = 0; i < this.photos.cards.length; i++) {
      const c = this.photos.cards[i];
      c.updateWorldMatrix(true, false);
      w.setFromMatrixPosition(c.matrixWorld).project(this.camera);
      const score = -Math.abs(w.x) * 1.4 - Math.abs(w.y - 0.12);
      if (score > bestScore) {
        bestScore = score;
        best = i;
      }
    }
    return best;
  }

  _photoScreenPos(index) {
    const c = this.photos.cards[index];
    if (!c) return [window.innerWidth * 0.5, window.innerHeight * 0.45];
    c.updateWorldMatrix(true, false);
    const p = new THREE.Vector3().setFromMatrixPosition(c.matrixWorld).project(this.camera);
    const r = this.dom.getBoundingClientRect();
    return [r.left + (p.x * 0.5 + 0.5) * r.width, r.top + (-p.y * 0.5 + 0.5) * r.height];
  }

  _startBtnPos() {
    const el = document.querySelector('#start');
    if (!el) return [window.innerWidth * 0.5, window.innerHeight * 0.82];
    const r = el.getBoundingClientRect();
    return [r.left + r.width / 2, r.top + r.height / 2];
  }

  _clampScreen(x, y) {
    const W = window.innerWidth, H = window.innerHeight;
    return [Math.max(60, Math.min(W - 60, x)), Math.max(60, Math.min(H - 60, y))];
  }

  /**
   * Advance the deterministic showcase by `dt` seconds.
   * Calls `syncModel(musicT)` before camera/ray projections so moving rides have zero frame lag.
   */
  step(dt, deterministicUI = false, syncModel = null) {
    this.t += dt;
    const t = this.t;
    const W = window.innerWidth;
    const H = window.innerHeight;

    let cursorShow = false;
    let cursorX = W * 0.5;
    let cursorY = H * 0.5;
    let cursorPress = false;
    this.hoveredPhoto = -1;

    // --------------------------------------------------- Act 1a: Closed box & click start button
    if (t < T_START) {
      syncModel?.(0);
      this.rig.idle(t);
      const [bx, by] = this._startBtnPos();
      const k = smoother((t - 0.55) / 1.35);
      cursorShow = t > 0.45;
      cursorX = THREE.MathUtils.lerp(W * 0.68, bx, k);
      cursorY = THREE.MathUtils.lerp(H * 0.68, by, k);
      cursorPress = t > T_START - 0.12;
      document.querySelector('#start')?.classList.toggle('sim-hover', t > 1.55);
      if (deterministicUI) {
        this.ui.syncDeterministic({ introAlpha: 1, hudAlpha: 0, brandAlpha: 0, rideAlpha: 0, lightboxAlpha: 0 });
      }
      this.ui.setCursor(cursorShow, cursorX, cursorY, cursorPress);
      return { started: false, musicT: 0, hoveredPhoto: -1 };
    }

    if (!this._clickedStart) {
      this._clickedStart = true;
      const [bx, by] = this._startBtnPos();
      this.ui.spawnRipple(bx, by);
      this.ui.onStart();
    }

    const musicT = t - T_START;
    syncModel?.(musicT);

    // --------------------------------------------------- Act 1b: Winding key + slow majestic lid opening
    if (t < T_INTRO_END) {
      this.rig.intro(musicT);
      if (t < T_START + 0.65) {
        const [bx, by] = this._startBtnPos();
        cursorShow = true;
        cursorX = bx;
        cursorY = by;
      }
      if (deterministicUI) {
        const introFade = 1 - smoother((t - T_START) / 1.15);
        const uiIn = smoother((t - (T_START + 0.85)) / 1.1);
        this.ui.syncDeterministic({ introAlpha: introFade, hudAlpha: uiIn, brandAlpha: uiIn, rideAlpha: 0, lightboxAlpha: 0 });
      }
      this.ui.setCursor(cursorShow, cursorX, cursorY, false);
      return { started: true, musicT, hoveredPhoto: -1 };
    }

    // --------------------------------------------------- Act 2: Slow 8-second panoramic sweep over the entire park
    if (t < T_PAN_END) {
      if (this._stage !== 'pan') {
        this._stage = 'pan';
        this._panFromP = this.camera.position.clone();
        this._panFromQ = this.rig.controls.target.clone();
      }
      const u = clamp01((t - T_INTRO_END) / (T_PAN_END - T_INTRO_END));
      const k = smoother(u);
      // Graceful curved panoramic arc from Hero straight into MID_PARK_P (zero discontinuity at either end!)
      const p = new THREE.Vector3().lerpVectors(this._panFromP, MID_PARK_P, k);
      const arc = Math.sin(u * Math.PI);
      p.x += arc * 0.28;
      p.y += arc * 0.035;
      p.z += arc * 0.02;
      const q = new THREE.Vector3().lerpVectors(this._panFromQ, MID_PARK_Q, k);
      this.camera.position.copy(p);
      this.rig.controls.target.copy(q);
      this.camera.lookAt(q);
      this.rig.focusPoint.copy(q);
      if (deterministicUI) {
        this.ui.syncDeterministic({ introAlpha: 0, hudAlpha: 1, brandAlpha: 1, rideAlpha: 0, lightboxAlpha: 0 });
      }
      this.ui.setCursor(false, 0, 0, false);
      return { started: true, musicT, hoveredPhoto: -1 };
    }

    // --------------------------------------------------- Act 3: Slowly click each of the 6 attractions sequentially
    if (t < T_RIDES_END) {
      let idx = 0;
      for (let i = 0; i < RIDE_SCHEDULE.length; i++) {
        if (t < RIDE_SCHEDULE[i].end) { idx = i; break; }
      }
      const win = RIDE_SCHEDULE[idx];
      const slotDur = win.end - win.start;
      const localT = t - win.start;
      const ride = RIDES[idx];

      const T_PULLBACK = win.pullback;
      const T_CLICK = T_PULLBACK + win.aim;

      if (T_PULLBACK > 0 && localT < T_PULLBACK) {
        if (this._stage !== `pull_${idx}`) {
          this._stage = `pull_${idx}`;
          this.ui.hideRide();
          this.rig.glideTo(MID_PARK_P, MID_PARK_Q, T_PULLBACK, 0.028);
        }
        this.rig.update(dt);
      } else if (localT < T_CLICK) {
        this.rig.update(dt);
        const target = rideScreenPos(ride, this.model, this.camera, this.dom) || [W * 0.5, H * 0.5];
        const [tx, ty] = this._clampScreen(target[0], target[1]);
        if (this._stage !== `aim_${idx}`) {
          this._stage = `aim_${idx}`;
          this._aimStart = this._lastCursor ? [...this._lastCursor] : [W * 0.52, H * 0.52];
        }
        const k = smoother((localT - T_PULLBACK) / win.aim);
        cursorShow = true;
        cursorX = THREE.MathUtils.lerp(this._aimStart[0], tx, k);
        cursorY = THREE.MathUtils.lerp(this._aimStart[1], ty, k);
        cursorPress = localT > T_CLICK - 0.10;
        this._lastCursor = [cursorX, cursorY];
      } else {
        if (!this._rideClicked.has(idx)) {
          this._rideClicked.add(idx);
          const pos = rideScreenPos(ride, this.model, this.camera, this.dom) || [W * 0.5, H * 0.5];
          const [cx, cy] = this._clampScreen(pos[0], pos[1]);
          this._lastCursor = [cx, cy];
          this.ui.spawnRipple(cx, cy);
          const anchor = rideAnchor(ride, this.model);
          // Velvety 2.0s glide right into the curated macro framing
          if (anchor) this.rig.focus(anchor, 2.0);
          this.ui.showRide(ride);
        }
        this.rig.update(dt);
        if (localT < T_CLICK + 0.45 && this._lastCursor) {
          cursorShow = true;
          [cursorX, cursorY] = this._lastCursor;
        }
      }

      if (deterministicUI) {
        let rideAlpha = 0;
        if (localT >= T_CLICK + 0.30) {
          const fadeIn = smoother((localT - (T_CLICK + 0.30)) / 0.65);
          const fadeOut = 1 - smoother((localT - (slotDur - 0.55)) / 0.50);
          rideAlpha = fadeIn * fadeOut;
        }
        this.ui.syncDeterministic({ introAlpha: 0, hudAlpha: 1, brandAlpha: 1, rideAlpha, lightboxAlpha: 0 });
      }
      this.ui.setCursor(cursorShow, cursorX, cursorY, cursorPress);
      return { started: true, musicT, hoveredPhoto: -1 };
    }

    // --------------------------------------------------- Act 4: Showcase the rotating photo wheel inside the lid
    if (t < T_ALBUM_END) {
      if (this._stage !== 'album') {
        this._stage = 'album';
        this.ui.hideRide();
        this.rig.setView('album', false, T_ALBUM_ARRIVE - T_RIDES_END);
      }
      this.rig.update(dt);

      let lightboxAlpha = 0;
      if (t >= T_PHOTO_HOVER && t < T_PHOTO_CLICK) {
        if (!this._pickedPhoto) {
          this._pickedPhoto = true;
          this._photoIdx = this._pickFrontPhotoIndex();
          this._aimStart = this._lastCursor || [W * 0.62, H * 0.58];
        }
        const [px, py] = this._clampScreen(...this._photoScreenPos(this._photoIdx));
        const k = smoother((t - T_PHOTO_HOVER) / 1.05);
        cursorShow = true;
        cursorX = THREE.MathUtils.lerp(this._aimStart[0], px, k);
        cursorY = THREE.MathUtils.lerp(this._aimStart[1], py, k);
        cursorPress = t > T_PHOTO_CLICK - 0.12;
        this._lastCursor = [cursorX, cursorY];
        if (k > 0.72) this.hoveredPhoto = this._photoIdx;
      } else if (t >= T_PHOTO_CLICK && t < T_PHOTO_CLOSE) {
        if (!this._photoOpened) {
          this._photoOpened = true;
          const [px, py] = this._clampScreen(...this._photoScreenPos(this._photoIdx));
          this.ui.spawnRipple(px, py);
          const card = this.photos.cards[this._photoIdx];
          if (card) this.ui.openLightbox(card.userData.photo);
        }
        const lbIn = smoother((t - T_PHOTO_CLICK) / 0.65);
        const lbOut = 1 - smoother((t - (T_PHOTO_CLOSE - 0.65)) / 0.65);
        lightboxAlpha = lbIn * lbOut;
      } else if (t >= T_PHOTO_CLOSE) {
        if (!this._photoClosed) {
          this._photoClosed = true;
          this.ui.closeLightbox();
        }
      }

      if (deterministicUI) {
        this.ui.syncDeterministic({ introAlpha: 0, hudAlpha: 1, brandAlpha: 1, rideAlpha: 0, lightboxAlpha });
      }
      this.ui.setCursor(cursorShow, cursorX, cursorY, cursorPress);
      return { started: true, musicT, hoveredPhoto: this.hoveredPhoto };
    }

    // --------------------------------------------------- Act 5a: Calm Starry Night-Lamp Panorama
    if (t < T_NIGHT_HOLD_END) {
      if (!this._nightSet) {
        this._nightSet = true;
        this.onNight(true);
        this.rig.glideTo(new THREE.Vector3(...VIEWS.hero.p), new THREE.Vector3(...VIEWS.hero.q), 2.9, 0.045);
      }
      if (this.rig._tween) {
        this.rig.update(dt);
      } else {
        const u = clamp01((t - (T_ALBUM_END + 2.9)) / Math.max(0.1, T_NIGHT_HOLD_END - (T_ALBUM_END + 2.9)));
        const angle = -0.14 * smoother(u);
        const r = THREE.MathUtils.lerp(0.96, 0.90, smoother(u));
        const y = THREE.MathUtils.lerp(0.51, 0.47, smoother(u));
        const q = new THREE.Vector3(...VIEWS.hero.q);
        this.camera.position.set(Math.sin(angle) * r, y, Math.cos(angle) * r);
        this.camera.lookAt(q);
        this.rig.controls.target.copy(q);
        this.rig.focusPoint.copy(q);
      }
      if (deterministicUI) {
        this.ui.syncDeterministic({ introAlpha: 0, hudAlpha: 1, brandAlpha: 1, rideAlpha: 0, lightboxAlpha: 0 });
      }
      this.ui.setCursor(false, 0, 0, false);
      return { started: true, musicT, hoveredPhoto: -1 };
    }

    // --------------------------------------------------- Act 5b: Finale — Music Box Internal Brass Mechanism!
    if (t < T_MECH_ARRIVE) {
      if (this._stage !== 'mech_enter') {
        this._stage = 'mech_enter';
        this.rig.glideTo(MECH_START_P, MECH_START_Q, T_MECH_ARRIVE - T_NIGHT_HOLD_END, -0.01);
        document.querySelector('#hud [data-view="mech"]')?.classList.add('on');
      }
      this.rig.update(dt);
    } else {
      // Ultra-slow silky lateral pan across the crystal window revealing the rotating brass cylinder,
      // steel pins, 18 fluttering comb teeth, spring barrel, and meshing crown gear
      const u = clamp01((t - T_MECH_ARRIVE) / Math.max(0.1, T_FINALE_END - T_MECH_ARRIVE));
      const k = smoother(u);
      const p = new THREE.Vector3().lerpVectors(MECH_START_P, MECH_END_P, k);
      // Slight gentle outward bow so distance to the curved walnut drum stays evenly framed
      p.z += Math.sin(u * Math.PI) * 0.012;
      const q = new THREE.Vector3().lerpVectors(MECH_START_Q, MECH_END_Q, k);
      this.camera.position.copy(p);
      this.rig.controls.target.copy(q);
      this.camera.lookAt(q);
      this.rig.focusPoint.copy(q);
    }

    // Warm closing caption describing the internal music box watchwork
    const capIn = smoother((t - 82.4) / 0.9);
    const capOut = 1 - smoother((t - 89.2) / 1.2);
    this.ui.setCustomCaption?.('八音盒内部机芯 · 十八音黄铜音筒与音梳', capIn * capOut);

    if (deterministicUI) {
      this.ui.syncDeterministic({ introAlpha: 0, hudAlpha: 1, brandAlpha: 1, rideAlpha: 0, lightboxAlpha: 0 });
    }
    this.ui.setCursor(false, 0, 0, false);

    if (t >= T_FINALE_END && !deterministicUI) {
      document.querySelector('#hud [data-view="mech"]')?.classList.remove('on');
      this.stop();
    }
    return { started: true, musicT, hoveredPhoto: -1 };
  }
}
