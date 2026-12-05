import * as THREE from "three";

const MAX_SPARKS = 160;
const MAX_DEBRIS = 80;
const MAX_SMOKE = 56;

const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

function _makeSoftSmokeTexture() {
  const size = 128;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(size * 0.5, size * 0.5, size * 0.05, size * 0.5, size * 0.5, size * 0.5);
  g.addColorStop(0.0, "rgba(220, 228, 238, 0.82)");
  g.addColorStop(0.45, "rgba(190, 200, 214, 0.36)");
  g.addColorStop(0.78, "rgba(160, 172, 188, 0.10)");
  g.addColorStop(1.0, "rgba(140, 152, 168, 0.0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Lightweight GPU-instanced crash particle system (metallic sparks, fine tumbling debris, soft billboard smoke)
 * plus synthesized WebAudio crash crunch sound effects.
 */
export class CrashEffectsSystem {
  constructor(scene) {
    this.scene = scene;
    this.audioCtx = null;
    this.muted = false;
    this.volume = 0.72;

    // 1. Incandescent Metallic Sparks
    const sparkGeo = new THREE.BoxGeometry(0.026, 0.026, 0.34);
    const sparkMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      toneMapped: false,
    });
    this.sparkMesh = new THREE.InstancedMesh(sparkGeo, sparkMat, MAX_SPARKS);
    this.sparkMesh.frustumCulled = false;
    this.sparkMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.scene.add(this.sparkMesh);
    this.sparks = Array.from({ length: MAX_SPARKS }, () => ({
      life: 0,
      maxLife: 1,
      pos: new THREE.Vector3(),
      vel: new THREE.Vector3(),
    }));
    this.sparkCursor = 0;

    // 2. Fine Tumbling Dark Metallic / Carbon / Glass Debris Slivers
    const debrisGeo = new THREE.BoxGeometry(0.105, 0.024, 0.135);
    const debrisMat = new THREE.MeshStandardMaterial({
      color: 0x22262e,
      metalness: 0.76,
      roughness: 0.28,
    });
    this.debrisMesh = new THREE.InstancedMesh(debrisGeo, debrisMat, MAX_DEBRIS);
    this.debrisMesh.frustumCulled = false;
    this.debrisMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.scene.add(this.debrisMesh);
    this.debris = Array.from({ length: MAX_DEBRIS }, () => ({
      life: 0,
      maxLife: 1,
      pos: new THREE.Vector3(),
      vel: new THREE.Vector3(),
      rot: new THREE.Euler(),
      ang: new THREE.Vector3(),
      scale: 1,
    }));
    this.debrisCursor = 0;

    // 3. Soft Volumetric-Look Radial Smoke Billboards (zero polygon facets!)
    const smokeGeo = new THREE.PlaneGeometry(1.4, 1.4);
    const smokeMat = new THREE.MeshBasicMaterial({
      map: _makeSoftSmokeTexture(),
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.smokeMesh = new THREE.InstancedMesh(smokeGeo, smokeMat, MAX_SMOKE);
    this.smokeMesh.frustumCulled = false;
    this.smokeMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.scene.add(this.smokeMesh);
    this.smokes = Array.from({ length: MAX_SMOKE }, () => ({
      life: 0,
      maxLife: 1,
      pos: new THREE.Vector3(),
      vel: new THREE.Vector3(),
      baseScale: 0.6,
    }));
    this.smokeCursor = 0;

    this._hideAll();
  }

  _hideAll() {
    _dummy.position.set(0, -500, 0);
    _dummy.scale.set(0, 0, 0);
    _dummy.updateMatrix();
    for (let i = 0; i < MAX_SPARKS; i++) this.sparkMesh.setMatrixAt(i, _dummy.matrix);
    for (let i = 0; i < MAX_DEBRIS; i++) this.debrisMesh.setMatrixAt(i, _dummy.matrix);
    for (let i = 0; i < MAX_SMOKE; i++) this.smokeMesh.setMatrixAt(i, _dummy.matrix);
    this.sparkMesh.instanceMatrix.needsUpdate = true;
    this.debrisMesh.instanceMatrix.needsUpdate = true;
    this.smokeMesh.instanceMatrix.needsUpdate = true;
  }

  setAudioContext(ctx) {
    if (ctx) this.audioCtx = ctx;
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
  }

  setVolume(vol) {
    this.volume = Math.max(0, Math.min(1, Number(vol) || 0));
  }

  unlockAudio() {
    if (!this.audioCtx && typeof window !== "undefined") {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        try {
          this.audioCtx = new AC();
        } catch {
          // Ignore blocked AudioContext
        }
      }
    }
    if (this.audioCtx && this.audioCtx.state === "suspended") {
      this.audioCtx.resume().catch(() => {});
    }
  }

  playCrashSound(severity = 1.0, isSecondaryBounce = false) {
    if (this.muted || this.volume <= 0.01) return;
    if (!this.audioCtx || this.audioCtx.state !== "running") return;
    try {
      const now = this.audioCtx.currentTime;
      const volMul = Math.min(1.15, 0.35 + this.volume * 0.85);
      const gainScale = Math.min(1.0, Math.max(0.18, severity * (isSecondaryBounce ? 0.35 : 0.75))) * volMul;

      // Sub-bass chassis thump
      const osc = this.audioCtx.createOscillator();
      const oscGain = this.audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(isSecondaryBounce ? 95 : 115, now);
      osc.frequency.exponentialRampToValueAtTime(26, now + (isSecondaryBounce ? 0.14 : 0.28));
      oscGain.gain.setValueAtTime(0.42 * gainScale, now);
      oscGain.gain.exponentialRampToValueAtTime(0.001, now + (isSecondaryBounce ? 0.16 : 0.32));
      osc.connect(oscGain).connect(this.audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.34);

      // Metallic crunch & glass scatter noise burst
      const dur = isSecondaryBounce ? 0.18 : 0.42;
      const bufSize = Math.floor(this.audioCtx.sampleRate * dur);
      const buffer = this.audioCtx.createBuffer(1, bufSize, this.audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufSize; i++) {
        const env = Math.pow(1.0 - i / bufSize, 1.6);
        data[i] = (Math.random() * 2 - 1) * env;
      }
      const noise = this.audioCtx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.audioCtx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(isSecondaryBounce ? 1100 : 880, now);
      filter.Q.setValueAtTime(0.9, now);

      const nGain = this.audioCtx.createGain();
      nGain.gain.setValueAtTime(0.38 * gainScale, now);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + dur);

      noise.connect(filter).connect(nGain).connect(this.audioCtx.destination);
      noise.start(now);
    } catch {
      // Ignore audio errors cleanly
    }
  }

  spawnImpact(point, baseVel, severity = 1.0, isGroundBounce = false) {
    const clamped = Math.min(2.4, Math.max(0.35, severity));
    const sparkCount = Math.round((isGroundBounce ? 14 : 34) * clamped);
    const debrisCount = isGroundBounce ? Math.round(5 * clamped) : Math.round(16 * clamped);
    const smokeCount = isGroundBounce ? 4 : Math.round(9 * clamped);

    for (let i = 0; i < sparkCount; i++) {
      const sp = this.sparks[this.sparkCursor];
      this.sparkCursor = (this.sparkCursor + 1) % MAX_SPARKS;
      sp.maxLife = 0.35 + Math.random() * 0.55;
      sp.life = sp.maxLife;
      sp.pos.set(
        point.x + (Math.random() - 0.5) * 0.9,
        Math.max(0.12, point.y + Math.random() * 0.65),
        point.z + (Math.random() - 0.5) * 1.1
      );
      const spread = (6.5 + clamped * 9.5) * (0.4 + Math.random() * 0.9);
      const ang = Math.random() * Math.PI * 2;
      sp.vel.set(
        baseVel.x * 0.45 + Math.cos(ang) * spread,
        2.5 + Math.random() * (6.5 + clamped * 6.0),
        baseVel.z * 0.55 + Math.sin(ang) * spread
      );
    }

    for (let i = 0; i < debrisCount; i++) {
      const db = this.debris[this.debrisCursor];
      this.debrisCursor = (this.debrisCursor + 1) % MAX_DEBRIS;
      db.maxLife = 1.4 + Math.random() * 1.4;
      db.life = db.maxLife;
      db.pos.set(
        point.x + (Math.random() - 0.5) * 1.1,
        Math.max(0.25, point.y + 0.3 + Math.random() * 0.7),
        point.z + (Math.random() - 0.5) * 1.2
      );
      const spread = (4.0 + clamped * 7.0) * (0.4 + Math.random() * 0.85);
      const ang = Math.random() * Math.PI * 2;
      db.vel.set(
        baseVel.x * 0.55 + Math.cos(ang) * spread,
        3.5 + Math.random() * (7.5 + clamped * 6.5),
        baseVel.z * 0.65 + Math.sin(ang) * spread
      );
      db.rot.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
      db.ang.set((Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14);
      db.scale = 0.55 + Math.random() * 1.15;
    }

    for (let i = 0; i < smokeCount; i++) {
      const sm = this.smokes[this.smokeCursor];
      this.smokeCursor = (this.smokeCursor + 1) % MAX_SMOKE;
      sm.maxLife = 0.85 + Math.random() * 0.85;
      sm.life = sm.maxLife;
      sm.pos.set(
        point.x + (Math.random() - 0.5) * 1.4,
        Math.max(0.25, point.y + 0.25 + Math.random() * 0.5),
        point.z + (Math.random() - 0.5) * 1.4
      );
      sm.vel.set(
        baseVel.x * 0.2 + (Math.random() - 0.5) * 4.2,
        1.2 + Math.random() * 2.6,
        baseVel.z * 0.25 + (Math.random() - 0.5) * 4.2
      );
      sm.baseScale = 0.55 + Math.random() * 0.65 * Math.min(1.4, clamped);
    }

    this.playCrashSound(clamped, isGroundBounce);
  }

  /** Dramatic ocean water splash plume when a launched vehicle plunges into the sea! */
  spawnWaterSplash(point, severity = 1.2) {
    const count = Math.round(18 * Math.min(1.8, Math.max(0.6, severity)));
    for (let i = 0; i < count; i++) {
      const sm = this.smokes[this.smokeCursor];
      this.smokeCursor = (this.smokeCursor + 1) % MAX_SMOKE;
      sm.maxLife = 1.1 + Math.random() * 0.9;
      sm.life = sm.maxLife;
      const ang = Math.random() * Math.PI * 2;
      const rad = 0.5 + Math.random() * 2.2;
      sm.pos.set(point.x + Math.cos(ang) * rad, 0.35 + Math.random() * 0.8, point.z + Math.sin(ang) * rad);
      sm.vel.set(Math.cos(ang) * (2.5 + Math.random() * 5.0), 5.5 + Math.random() * 7.5, Math.sin(ang) * (2.5 + Math.random() * 5.0));
      sm.baseScale = 1.15 + Math.random() * 1.1;
    }
    this.playCrashSound(severity * 0.65, true);
  }

  update(dt, camera = null) {
    let anySpark = false;
    for (let i = 0; i < MAX_SPARKS; i++) {
      const sp = this.sparks[i];
      if (sp.life <= 0) {
        _dummy.position.set(0, -500, 0);
        _dummy.scale.set(0, 0, 0);
        _dummy.updateMatrix();
        this.sparkMesh.setMatrixAt(i, _dummy.matrix);
        continue;
      }
      anySpark = true;
      sp.life -= dt;
      sp.vel.y -= 22.0 * dt;
      sp.pos.addScaledVector(sp.vel, dt);
      if (sp.pos.y < 0.04) {
        sp.pos.y = 0.04;
        sp.vel.y = Math.abs(sp.vel.y) * 0.45;
        sp.vel.x *= 0.78;
        sp.vel.z *= 0.78;
      }
      const t = Math.max(0, sp.life / sp.maxLife);
      _dummy.position.copy(sp.pos);
      const speed = sp.vel.length();
      if (speed > 0.2) {
        _dummy.lookAt(sp.pos.x + sp.vel.x, sp.pos.y + sp.vel.y, sp.pos.z + sp.vel.z);
      }
      const stretch = Math.min(3.4, Math.max(0.45, speed * 0.075));
      _dummy.scale.set(t * 0.9, t * 0.9, stretch * t);
      _dummy.updateMatrix();
      this.sparkMesh.setMatrixAt(i, _dummy.matrix);

      // Hot white-gold to deep ember-orange gradient
      _color.setRGB(3.6 * t, 1.8 * t * t + 0.4 * t, 0.35 * t * t * t);
      this.sparkMesh.setColorAt(i, _color);
    }
    this.sparkMesh.instanceMatrix.needsUpdate = true;
    if (this.sparkMesh.instanceColor) this.sparkMesh.instanceColor.needsUpdate = true;

    let anyDebris = false;
    for (let i = 0; i < MAX_DEBRIS; i++) {
      const db = this.debris[i];
      if (db.life <= 0) {
        _dummy.position.set(0, -500, 0);
        _dummy.scale.set(0, 0, 0);
        _dummy.updateMatrix();
        this.debrisMesh.setMatrixAt(i, _dummy.matrix);
        continue;
      }
      anyDebris = true;
      db.life -= dt;
      db.vel.y -= 23.0 * dt;
      db.pos.addScaledVector(db.vel, dt);
      if (db.pos.y < 0.05) {
        db.pos.y = 0.05;
        db.vel.y = Math.abs(db.vel.y) * 0.38;
        db.vel.x *= 0.72;
        db.vel.z *= 0.72;
        db.ang.multiplyScalar(0.75);
      }
      db.rot.x += db.ang.x * dt;
      db.rot.y += db.ang.y * dt;
      db.rot.z += db.ang.z * dt;
      const fade = Math.min(1, db.life * 2.5);
      _dummy.position.copy(db.pos);
      _dummy.rotation.copy(db.rot);
      _dummy.scale.setScalar(db.scale * fade);
      _dummy.updateMatrix();
      this.debrisMesh.setMatrixAt(i, _dummy.matrix);
    }
    if (anyDebris || this._hadDebris) {
      this.debrisMesh.instanceMatrix.needsUpdate = true;
    }
    this._hadDebris = anyDebris;

    let anySmoke = false;
    for (let i = 0; i < MAX_SMOKE; i++) {
      const sm = this.smokes[i];
      if (sm.life <= 0) {
        _dummy.position.set(0, -500, 0);
        _dummy.scale.set(0, 0, 0);
        _dummy.updateMatrix();
        this.smokeMesh.setMatrixAt(i, _dummy.matrix);
        continue;
      }
      anySmoke = true;
      sm.life -= dt;
      sm.vel.multiplyScalar(Math.exp(-1.8 * dt));
      sm.pos.addScaledVector(sm.vel, dt);
      const progress = 1.0 - Math.max(0, sm.life / sm.maxLife);
      const env = Math.sin(progress * Math.PI);
      const sc = sm.baseScale * (0.75 + progress * 2.2) * env;
      _dummy.position.copy(sm.pos);
      if (camera) {
        _dummy.quaternion.copy(camera.quaternion);
      } else {
        _dummy.rotation.set(0, 0, progress * 1.2);
      }
      _dummy.scale.setScalar(Math.max(0.001, sc));
      _dummy.updateMatrix();
      this.smokeMesh.setMatrixAt(i, _dummy.matrix);
    }
    if (anySmoke || this._hadSmoke) {
      this.smokeMesh.instanceMatrix.needsUpdate = true;
    }
    this._hadSmoke = anySmoke;
  }

  reset() {
    for (const sp of this.sparks) sp.life = 0;
    for (const db of this.debris) db.life = 0;
    for (const sm of this.smokes) sm.life = 0;
    this._hideAll();
  }
}
