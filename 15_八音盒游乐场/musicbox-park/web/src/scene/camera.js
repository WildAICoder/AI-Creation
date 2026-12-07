import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { TL, smooth, smoother } from '../timeline.js';

const KEYS = [
  { t: 0.0, p: [0.72, 0.30, 1.00], q: [0.0, 0.118, 0.0] },      // closed walnut box on candlelit table
  { t: 2.9, p: [0.60, 0.33, 0.86], q: [0.0, 0.132, 0.0] },      // gently lean in as brass key winds
  { t: 6.4, p: [0.24, 0.49, 0.90], q: [0.015, 0.208, -0.035] }, // majestic arc as lid opens slowly
  { t: TL.introEnd, p: [0.0, 0.51, 0.96], q: [0.0, 0.198, -0.025] },
];

export const VIEWS = {
  hero: { p: [0.0, 0.51, 0.96], q: [0.0, 0.198, -0.025] },
  park: { p: [0.05, 0.35, 0.45], q: [0.0, 0.165, 0.0] },
  top: { p: [0.0, 0.78, 0.16], q: [0.0, 0.13, -0.01] },
  key: { p: [0.37, 0.10, 0.17], q: [0.19, 0.05, 0.0] },
  mech: { p: [0.025, 0.102, 0.31], q: [0.0, 0.056, 0.112] },
  side: { p: [0.62, 0.34, 0.30], q: [0.0, 0.16, -0.02] },
  lid: { p: [-0.12, 0.34, 0.50], q: [0.0, 0.27, -0.19] },
  album: { p: [0.0, 0.425, 0.22], q: [0.0, 0.236, -0.340] },
};

const _v = new THREE.Vector3();
const _s = new THREE.Spherical();
const _t = new THREE.Vector3();
const _d = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);

export class CameraRig {
  constructor(camera, dom) {
    this.camera = camera;
    this.focusPoint = new THREE.Vector3(0, 0.17, 0);
    this.pathP = new THREE.CatmullRomCurve3(KEYS.map((k) => new THREE.Vector3(...k.p)), false, 'centripetal');
    this.pathQ = new THREE.CatmullRomCurve3(KEYS.map((k) => new THREE.Vector3(...k.q)), false, 'centripetal');
    this.controls = new OrbitControls(camera, dom);
    const c = this.controls;
    c.enableDamping = true;
    c.dampingFactor = 0.055;
    c.enablePan = false;
    c.minDistance = 0.24;
    c.maxDistance = 1.75;
    c.minPolarAngle = 0.12;
    c.maxPolarAngle = Math.PI / 2 - 0.03;
    c.autoRotateSpeed = 0.34;
    c.target.set(0, 0.198, -0.025);
    c.enabled = false;
    this.userMoved = false;
    this._userOrbitedFocus = false;
    c.addEventListener('start', () => {
      this.userMoved = true;
      if (this.focusRide) this._userOrbitedFocus = true;
    });
    this.handedOver = false;
    this.autoRotate = true;
    this._focusAge = 0;
  }

  _u(t) {
    const n = KEYS.length;
    if (t <= KEYS[0].t) return 0;
    for (let i = 0; i < n - 1; i++) {
      if (t <= KEYS[i + 1].t) {
        const f = (t - KEYS[i].t) / (KEYS[i + 1].t - KEYS[i].t);
        return (i + f) / (n - 1);
      }
    }
    return 1;
  }

  /** Slow breathing drift around the closed box before the visitor winds the key. */
  idle(time) {
    const a = 0.60 + 0.16 * Math.sin(time * 0.22);
    const r = 1.24;
    this.camera.position.set(Math.sin(a) * r, 0.295 + 0.024 * Math.sin(time * 0.18), Math.cos(a) * r);
    this._idleP = (this._idleP || new THREE.Vector3()).copy(this.camera.position);
    this._idleQ = (this._idleQ || new THREE.Vector3()).set(0, 0.118, 0);
    this.camera.lookAt(this._idleQ);
    this.focusPoint.copy(this._idleQ);
  }

  intro(t) {
    const u = this._u(t);
    this.pathP.getPoint(u, this.camera.position);
    this.pathQ.getPoint(u, _v);
    if (t < 1.8 && this._idleP) {
      // velvet-smooth quintic handoff from idle drift into the intro spline
      const k = smoother(t / 1.8);
      this.camera.position.lerpVectors(this._idleP, this.camera.position, k);
      _v.lerpVectors(this._idleQ, _v, k);
    }
    this.camera.lookAt(_v);
    this.controls.target.copy(_v);
    this.focusPoint.copy(_v);
  }

  orbit(t, dt) {
    if (!this.handedOver) {
      this.handedOver = true;
      this.controls.enabled = true;
      this.controls.update();
    }
    const c = this.controls;
    this.focusPoint.copy(c.target);
    c.autoRotate = this.autoRotate && !this.userMoved;
    if (!this.userMoved) {
      // gentle continuous push-in after the reveal
      const k = smoother((t - TL.introEnd) / 14);
      const dist = THREE.MathUtils.lerp(1.035, 0.72, k);
      _s.setFromVector3(_v.copy(this.camera.position).sub(c.target));
      _s.radius = dist;
      this.camera.position.setFromSpherical(_s).add(c.target);
    }
    c.update(dt);
  }

  /** Move to a named view. Glides smoothly by default; pass instant=true for headless single-frame shots. */
  setView(name, instant = false, dur = 2.1) {
    const v = VIEWS[name] || VIEWS.hero;
    if (instant) {
      this._cancel();
      this.camera.position.set(...v.p);
      this.controls.target.set(...v.q);
      this.camera.lookAt(this.controls.target);
      this.focusPoint.copy(this.controls.target);
      if (this.controls.enabled) this.controls.update();
      return;
    }
    this.glideTo(new THREE.Vector3(...v.p), new THREE.Vector3(...v.q), dur);
  }

  /** Silky quintic camera glide to an arbitrary world position & look-at target. */
  glideTo(p, q, dur = 2.1, arcLift = 0.02) {
    this.focusRide = null;
    this._saved = null;
    this._userOrbitedFocus = false;
    this.controls.minDistance = 0.24;
    this._from = { p: this.camera.position.clone(), q: this.controls.target.clone() };
    this._to = { p: p.clone(), q: q.clone() };
    this._tween = { t: 0, dur, dir: null, dist: 0, arcLift };
    this.controls.enabled = false;
  }

  reset() {
    this._cancel();
    this.handedOver = false;
    this.userMoved = false;
    this.controls.enabled = false;
  }

  /** True while a ride is framed or the camera is travelling. */
  get busy() {
    return !!this.focusRide || !!this._tween;
  }

  /**
   * Compute a smart, unobstructed viewing direction for a ride anchor:
   * - Ferris wheel: aligns cleanly at a heroic 3/4 angle to the wheel's live face normal (never edge-on!)
   * - Other perimeter rides: views radially outward from park center so no inner ride blocks the lens,
   *   and automatically steers clear if the tall Ferris wheel lies near the sightline!
   * - Always stays safely on the open front hemisphere (clear of the opened walnut lid).
   */
  _computeRideDir(anchor, rideCam = {}) {
    const worldPos = anchor.node.localToWorld(_t.copy(anchor.point));
    const elev = rideCam.elev ?? 0.50;
    const azimBias = rideCam.azimBias ?? 0.0;

    if (rideCam.followTrack) {
      const rx = worldPos.x * 1.15;
      const rz = Math.max(0.11, worldPos.z + 0.14);
      _dir.set(rx, 0, rz).normalize();
    } else if (anchor.ride?.id === 'ferris' && anchor.faceNormal) {
      // Face the Ferris wheel at a gorgeous 3/4 angle (~28 deg off its front normal)
      const fn = anchor.faceNormal.clone();
      fn.y = 0;
      if (fn.lengthSq() < 1e-6) fn.set(0, 0, 1);
      fn.normalize();
      if (fn.z < 0) fn.negate(); // choose whichever wheel face points toward the open front of the box
      // Rotate ~26 deg toward whichever side has more open front clearance
      const yaw = fn.x >= 0 ? 0.42 : -0.42;
      fn.applyAxisAngle(_up, yaw);
      if (fn.z < 0.36) { fn.z = 0.36; fn.normalize(); }
      _dir.copy(fn);
    } else {
      // Choose the cleanest front-hemisphere angle closest to outward radial with ZERO tall-obstacle occlusion
      const rx = worldPos.x;
      const rz = worldPos.z;
      const len = Math.hypot(rx, rz);
      const prefA = len > 0.015 ? Math.atan2(rx, rz) + azimBias * 0.25 : azimBias;
      const dist = rideCam.dist || 0.18;
      const obs = anchor.obstacles || [];

      let bestDir = new THREE.Vector3(0, 0, 1);
      let bestScore = -Infinity;
      // Search candidate azimuths across the open front hemisphere (-72 deg .. +72 deg)
      for (let i = -12; i <= 12; i++) {
        const a = (i / 12) * 1.26;
        const dx = Math.sin(a), dz = Math.cos(a);
        // Angular closeness to ideal outward radial direction
        let dAng = Math.abs(Math.atan2(Math.sin(a - prefA), Math.cos(a - prefA)));
        let score = -dAng * 0.9;
        // Strongly penalize any tall obstacle (Ferris wheel, Christmas tree, Swing/Carousel canopy) near sightline
        for (const ob of obs) {
          const ox = ob.pos.x - worldPos.x;
          const oz = ob.pos.z - worldPos.z;
          const proj = ox * dx + oz * dz;
          if (proj > -0.01 && proj < dist + 0.03) {
            const perp = Math.abs(ox * dz - oz * dx);
            const margin = ob.r + 0.022;
            if (perp < margin) score -= 12.0 * Math.pow(1 - perp / margin, 2);
          }
        }
        if (score > bestScore) {
          bestScore = score;
          bestDir.set(dx, 0, dz);
        }
      }
      _dir.copy(bestDir);
    }
    return new THREE.Vector3(_dir.x, elev, _dir.z).normalize();
  }

  /**
   * Frame a moving ride: `anchor` is { node, point, radius, ride }.
   * Glides cleanly with quintic S-curve & gentle arc lift, then tracks & softly micro-orbits.
   */
  focus(anchor, dur = 2.0) {
    const wasFocused = !!this.focusRide;
    if (!this._saved) {
      this._saved = {
        p: this.camera.position.clone(),
        q: this.controls.target.clone(),
        autoRotate: this.autoRotate,
        userMoved: this.userMoved,
      };
    }
    const camCfg = anchor.ride?.cam || {};
    this.focusRide = anchor;
    this._userOrbitedFocus = false;
    this._focusAge = 0;
    this._dir = this._computeRideDir(anchor, camCfg);
    this._dist = camCfg.dist ?? THREE.MathUtils.clamp(
      (anchor.radius / Math.sin(THREE.MathUtils.degToRad(this.camera.fov) / 2)) * 1.15, 0.14, 0.48,
    );
    this._start(this._dir, this._dist, dur, null, null, wasFocused ? 0.032 : 0.016);
    this.controls.minDistance = 0.09;
    this.autoRotate = false;
    this.userMoved = true;
  }

  /** Glide back to where the camera was before the last focus. */
  clearFocus(dur = 1.9) {
    if (!this.busy) return;
    const s = this._saved || {
      p: new THREE.Vector3(...VIEWS.hero.p),
      q: new THREE.Vector3(...VIEWS.hero.q),
      autoRotate: true,
      userMoved: false,
    };
    this.focusRide = null;
    this._saved = null;
    this._userOrbitedFocus = false;
    this._start(null, 0, dur, s.p, s.q, 0.02);
    this.controls.minDistance = 0.24;
    this.autoRotate = s.autoRotate;
    this.userMoved = s.userMoved;
  }

  _start(dir, dist, dur, p = null, q = null, arcLift = 0.02) {
    this._from = { p: this.camera.position.clone(), q: this.controls.target.clone() };
    this._to = { p, q };
    this._tween = { t: 0, dur, dir, dist, arcLift };
    this.controls.enabled = false;
  }

  _cancel() {
    if (this._saved) {
      this.autoRotate = this._saved.autoRotate;
      this.userMoved = this._saved.userMoved;
      this._saved = null;
    }
    this.focusRide = null;
    this._tween = null;
    this._userOrbitedFocus = false;
    this.controls.minDistance = 0.24;
    if (this.handedOver) this.controls.enabled = true;
  }

  /** Drives silky quintic glides and smooth live tracking + subtle breathing orbit on focused rides. */
  update(dt) {
    const c = this.controls;
    if (this.focusRide) {
      this.focusRide.node.localToWorld(_t.copy(this.focusRide.point));
    } else if (this._to?.q) {
      _t.copy(this._to.q);
    } else {
      _t.copy(c.target);
    }

    if (this._tween) {
      const tw = this._tween;
      tw.t = Math.min(1, tw.t + dt / tw.dur);
      const k = smoother(tw.t);
      const p1 = tw.dir ? _d.copy(_t).addScaledVector(tw.dir, tw.dist) : this._to.p;
      this.camera.position.lerpVectors(this._from.p, p1, k);
      if (tw.arcLift) this.camera.position.y += Math.sin(Math.PI * k) * tw.arcLift;
      c.target.lerpVectors(this._from.q, _t, k);
      this.camera.lookAt(c.target);
      if (tw.t >= 1) {
        this._tween = null;
        c.enabled = true;
        this.handedOver = true;
      }
    } else if (this.focusRide) {
      this._focusAge += dt;
      // Follow moving ride seamlessly
      _d.copy(_t).sub(c.target);
      this.camera.position.add(_d);
      c.target.copy(_t);
      // Velvet-smooth micro-orbit while inspecting so detail shots feel alive & cinematic
      if (!this._userOrbitedFocus) {
        const offset = _v.copy(this.camera.position).sub(c.target);
        const camCfg = this.focusRide.ride?.cam || {};
        if (camCfg.followTrack) {
          // Gently steer around the train's live radial direction without sudden jumps
          const desiredDir = this._computeRideDir(this.focusRide, camCfg);
          const desired = _d.copy(desiredDir).multiplyScalar(this._dist);
          offset.lerp(desired, Math.min(1, dt * 1.6));
          this.camera.position.copy(c.target).add(offset);
        } else {
          // Gentle oscillatory jib sweep (+-14 deg) staying safely in the front hemisphere
          const sweepSpeed = 0.14 * Math.cos(this._focusAge * 0.48) * dt;
          offset.applyAxisAngle(_up, sweepSpeed);
          if (offset.z > 0.04) this.camera.position.copy(c.target).add(offset);
        }
      }
      c.update(dt);
    }
    this.focusPoint.copy(c.target);
  }

  focusDistance() {
    return this.camera.position.distanceTo(this.focusPoint);
  }
}
