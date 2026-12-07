// 场景管理器：渲染器 / 全局光照系统 / 尘埃粒子 / 紫外线聚光灯
import * as THREE from 'three';
import { UV_UNIFORMS } from './UVShader.js';

export class SceneManager {
  constructor(canvas) {
    this.canvas = canvas;
    this.isMobile =
      window.matchMedia('(pointer: coarse)').matches || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    const renderer = (this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance'
    }));
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.isMobile ? 2 : 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = (this.scene = new THREE.Scene());
    scene.background = new THREE.Color(0x040506);
    scene.fog = new THREE.FogExp2(0x06080a, 0.058);

    this.camera = new THREE.PerspectiveCamera(68, 1, 0.05, 40);
    this.camera.rotation.order = 'YXZ';
    scene.add(this.camera);

    // ---------- 光照 ----------
    this.hemi = new THREE.HemisphereLight(0x93a7bd, 0x2a231b, 0.1);
    scene.add(this.hemi);

    // 主室双管日光灯（主投影光源 + 两盏补光）
    this.mainSpot = new THREE.SpotLight(0xe6f2ff, 0, 14, 1.02, 0.6, 1.1);
    this.mainSpot.position.set(0, 3.02, 0);
    this.mainSpot.target.position.set(0, 0, 0);
    this.mainSpot.castShadow = true;
    const sm = this.isMobile ? 512 : 1024;
    this.mainSpot.shadow.mapSize.set(sm, sm);
    this.mainSpot.shadow.bias = -0.0006;
    this.mainSpot.shadow.normalBias = 0.03;
    this.mainSpot.shadow.camera.near = 0.3;
    this.mainSpot.shadow.camera.far = 9;
    scene.add(this.mainSpot, this.mainSpot.target);

    this.fillA = new THREE.PointLight(0xdbe8ff, 0, 10, 1.4);
    this.fillA.position.set(-1.9, 2.55, 0.9);
    this.fillB = new THREE.PointLight(0xdbe8ff, 0, 10, 1.4);
    this.fillB.position.set(1.9, 2.55, -0.9);
    scene.add(this.fillA, this.fillB);

    // 应急红光
    this.emergency = new THREE.PointLight(0xff2413, 0, 11, 1.25);
    this.emergency.position.set(0, 2.45, 0.5);
    scene.add(this.emergency);

    // 东墙高窗月光
    this.moon = new THREE.SpotLight(0x9cb6ff, 16, 11, 0.42, 0.7, 1.0);
    this.moon.position.set(4.4, 3.0, 0);
    this.moon.target.position.set(1.1, 0, 0.15);
    scene.add(this.moon, this.moon.target);

    // 暗房：暗红洗片安全灯 + 示波器绿光
    this.darkRed = new THREE.PointLight(0xff1c10, 4.5, 8, 1.4);
    this.darkRed.position.set(0, 2.6, -4.4);
    scene.add(this.darkRed);

    this.scopeGreen = new THREE.PointLight(0x3cff7a, 0.9, 3.2, 1.6);
    this.scopeGreen.position.set(-1.35, 1.15, -4.75);
    scene.add(this.scopeGreen);

    // 手持 365nm 紫外线聚光灯（挂在相机上）
    this.uvSpot = new THREE.SpotLight(0x8b4bff, 0, 7, 0.42, 0.5, 1.0);
    this.uvSpot.position.set(0.22, -0.18, 0);
    this.uvSpot.target.position.set(0, 0, -4);
    this.camera.add(this.uvSpot, this.uvSpot.target);

    // 状态
    this.mainOn = true;
    this.mainLevel = 1;
    this.uvTarget = 0;
    this.uvLevel = 0;
    this.flick = { next: 3 + Math.random() * 4, t: 0, dur: 0, depth: 0, active: false };
    this.onFlicker = null;
    this.flickerEnabled = true;

    this.dust = null;
    this._tmpA = new THREE.Vector3();
    this._tmpB = new THREE.Vector3();

    this.resize();
    window.addEventListener('resize', () => this.resize());
    window.addEventListener('orientationchange', () => setTimeout(() => this.resize(), 120));
  }

  setMainLight(on) {
    this.mainOn = on;
    if (on) this.flick.next = 2 + Math.random() * 4;
  }

  setUV(on) {
    this.uvTarget = on ? 1 : 0;
  }

  /** 触发一次「滋啦」频闪（用于来电演出等） */
  triggerFlicker(depth = 0.7, dur = 0.9) {
    this.flick.active = true;
    this.flick.t = 0;
    this.flick.dur = dur;
    this.flick.depth = depth;
    if (this.onFlicker) this.onFlicker();
  }

  resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.renderer.setSize(w, h, false);
    const aspect = w / Math.max(1, h);
    this.camera.aspect = aspect;
    this.camera.fov = aspect < 0.75 ? 86 : aspect < 1.15 ? 76 : 68;
    this.camera.updateProjectionMatrix();
  }

  addDust(texture, regions) {
    const pts = [];
    const meta = [];
    for (const r of regions) {
      const n = r.count;
      for (let i = 0; i < n; i++) {
        pts.push(
          r.x0 + Math.random() * (r.x1 - r.x0),
          r.y0 + Math.random() * (r.y1 - r.y0),
          r.z0 + Math.random() * (r.z1 - r.z0)
        );
        meta.push({ r, sp: 0.01 + Math.random() * 0.03, ph: Math.random() * 6.28 });
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    const mat = new THREE.PointsMaterial({
      map: texture,
      size: 0.028,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
      color: 0xcfd8e6
    });
    this.dust = new THREE.Points(geo, mat);
    this.dust.frustumCulled = false;
    this.dustMeta = meta;
    this.scene.add(this.dust);
  }

  update(dt, time) {
    // --- 日光灯电压频闪状态机（微弱、非突发） ---
    const f = this.flick;
    let level = 1;
    if (this.mainOn && this.flickerEnabled) {
      f.next -= dt;
      if (f.next <= 0 && !f.active) {
        f.active = true;
        f.t = 0;
        f.dur = 0.12 + Math.random() * 0.35;
        f.depth = 0.25 + Math.random() * 0.4;
        if (this.onFlicker) this.onFlicker();
      }
    }
    if (f.active) {
      f.t += dt;
      level = 1 - f.depth * (0.5 + 0.5 * Math.sin(f.t * 85)) * (1 - f.t / f.dur);
      if (f.t >= f.dur) {
        f.active = false;
        f.next = 2.5 + Math.random() * 6;
      }
    }
    this.mainLevel += (level - this.mainLevel) * Math.min(1, dt * 30);

    const target = this.mainOn ? this.mainLevel : 0;
    this._mainK = this._mainK === undefined ? 1 : this._mainK;
    this._mainK += (target - this._mainK) * Math.min(1, dt * 7);
    const k = this._mainK;
    this.mainSpot.intensity = 34 * k;
    this.fillA.intensity = 8 * k;
    this.fillB.intensity = 8 * k;
    this.hemi.intensity = 0.04 + 0.05 * k;

    // --- 应急红光 ---
    const emTarget = this.mainOn ? 0 : 1;
    this._emK = this._emK === undefined ? 0 : this._emK;
    this._emK += (emTarget - this._emK) * Math.min(1, dt * 5);
    this.emergency.intensity = 9.5 * this._emK * (0.94 + 0.06 * Math.sin(time * 2.1));

    // --- 紫外线手电 ---
    this.uvLevel += (this.uvTarget - this.uvLevel) * Math.min(1, dt * 9);
    this.uvSpot.intensity = 22 * this.uvLevel;
    this.uvSpot.getWorldPosition(this._tmpA);
    this.uvSpot.target.getWorldPosition(this._tmpB);
    UV_UNIFORMS.uUvPos.value.copy(this._tmpA);
    UV_UNIFORMS.uUvDir.value.copy(this._tmpB).sub(this._tmpA).normalize();
    UV_UNIFORMS.uUvActive.value = this.uvLevel;
    UV_UNIFORMS.uTime.value = time;

    // --- 尘埃漂浮 ---
    if (this.dust) {
      const pos = this.dust.geometry.attributes.position;
      const meta = this.dustMeta;
      for (let i = 0; i < meta.length; i++) {
        const m = meta[i];
        let y = pos.getY(i) + m.sp * dt;
        if (y > m.r.y1) y = m.r.y0;
        const x = pos.getX(i) + Math.sin(time * 0.4 + m.ph) * 0.004;
        pos.setXYZ(i, x, y, pos.getZ(i));
      }
      pos.needsUpdate = true;
    }
  }
}
