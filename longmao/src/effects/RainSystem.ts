import * as THREE from 'three';
import { UmbrellaRig } from '../builders/buildUmbrella';
import { GlobalShaderUniforms } from '../config/sceneSpec';
import { createRainStreakMaterial } from '../shaders/rainShader';

export type RainLevel = 'light' | 'medium' | 'heavy';

interface SplashSlot {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  maxLife: number;
  size: number;
}

function createRng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export class RainSystem {
  public readonly group = new THREE.Group();
  private streakMat: THREE.ShaderMaterial;
  private canopySplashMesh: THREE.InstancedMesh;
  private canopySplashData: { angle: number; rNorm: number; phase: number; speed: number }[] = [];
  private ribDropMesh: THREE.InstancedMesh;
  private ribDropData: { angle: number; startR: number; phase: number; speed: number }[] = [];
  private groundSplashMesh: THREE.InstancedMesh;
  private groundSplashData: { x: number; z: number; phase: number; speed: number }[] = [];
  private burstMesh: THREE.InstancedMesh;
  private burstSlots: SplashSlot[] = [];

  private umbrellaRig: UmbrellaRig;
  private dummy = new THREE.Object3D();
  private tempVec = new THREE.Vector3();
  private rainLevel: RainLevel = 'light';

  constructor(globals: GlobalShaderUniforms, umbrellaRig: UmbrellaRig) {
    this.group.name = 'RainSystem';
    this.umbrellaRig = umbrellaRig;
    const rng = createRng(7474);

    // 1. 覆盖 360° 林间公路的三层视差 GPU 实例化雨丝（共 2,200 根）
    const totalStreaks = 2200;
    const baseQuad = new THREE.PlaneGeometry(1, 1);
    const instGeom = new THREE.InstancedBufferGeometry();
    instGeom.index = baseQuad.index;
    instGeom.attributes.position = baseQuad.attributes.position;
    instGeom.attributes.uv = baseQuad.attributes.uv;

    const offsets = new Float32Array(totalStreaks * 3);
    const params = new Float32Array(totalStreaks * 4);

    for (let i = 0; i < totalStreaks; i++) {
      const layerRoll = rng();
      let z: number;
      let speed: number;
      let len: number;
      let width: number;

      if (layerRoll < 0.30) {
        // 公路前方近景层
        z = 2.0 + rng() * 7.5;
        speed = 5.4 + rng() * 1.4;
        len = 0.24 + rng() * 0.14;
        width = 0.0052;
      } else if (layerRoll < 0.72) {
        // 站台与路面中景核心层
        z = -2.2 + rng() * 4.2;
        speed = 4.6 + rng() * 1.2;
        len = 0.20 + rng() * 0.12;
        width = 0.0046;
      } else {
        // 森林深处远景层
        z = -8.0 + rng() * 5.8;
        speed = 3.8 + rng() * 0.9;
        len = 0.18 + rng() * 0.10;
        width = 0.0040;
      }

      const xRange = 10.5;
      offsets[i * 3] = (rng() - 0.5) * 2 * xRange;
      offsets[i * 3 + 1] = rng() * 5.4;
      offsets[i * 3 + 2] = z;

      params[i * 4] = speed;
      params[i * 4 + 1] = len;
      params[i * 4 + 2] = width;
      params[i * 4 + 3] = rng();
    }

    instGeom.setAttribute('aOffset', new THREE.InstancedBufferAttribute(offsets, 3));
    instGeom.setAttribute('aParams', new THREE.InstancedBufferAttribute(params, 4));
    instGeom.instanceCount = totalStreaks;

    this.streakMat = createRainStreakMaterial(globals);
    const streakMesh = new THREE.Mesh(instGeom, this.streakMat);
    streakMesh.name = 'RainStreaks';
    streakMesh.frustumCulled = false;
    streakMesh.raycast = () => {};
    this.group.add(streakMesh);

    // 2. 伞顶曲面弹跳微水花 (36 组，纤细微雾质感)
    const splashMat = new THREE.MeshBasicMaterial({
      color: '#cfe3ea',
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });
    const splashGeom = new THREE.SphereGeometry(0.0042, 6, 5);
    const canopyCount = 36;
    this.canopySplashMesh = new THREE.InstancedMesh(splashGeom, splashMat, canopyCount);
    this.canopySplashMesh.frustumCulled = false;
    this.canopySplashMesh.raycast = () => {};
    for (let i = 0; i < canopyCount; i++) {
      this.canopySplashData.push({
        angle: rng() * Math.PI * 2,
        rNorm: 0.12 + rng() * 0.82,
        phase: rng(),
        speed: 1.8 + rng() * 1.6,
      });
    }
    this.group.add(this.canopySplashMesh);

    // 3. 伞面/荷叶表面滑落水珠（沿伞骨与荷叶脉络从伞面滑向边缘再垂落，36 粒）
    const dropMat = new THREE.MeshBasicMaterial({
      color: '#eef9ff',
      transparent: true,
      opacity: 0.84,
      depthWrite: false,
    });
    const dropGeom = new THREE.SphereGeometry(0.0074, 7, 7);
    dropGeom.scale(0.85, 1.35, 0.85);
    const ribDropCount = 36;
    this.ribDropMesh = new THREE.InstancedMesh(dropGeom, dropMat, ribDropCount);
    this.ribDropMesh.frustumCulled = false;
    this.ribDropMesh.raycast = () => {};
    const ribCount = Math.max(1, umbrellaRig.ribTipLocalPositions.length);
    for (let i = 0; i < ribDropCount; i++) {
      const baseAngle =
        i < 24
          ? ((i % ribCount) / ribCount) * Math.PI * 2 + (rng() - 0.5) * 0.08
          : rng() * Math.PI * 2;
      this.ribDropData.push({
        angle: baseAngle,
        startR: 0.18 + rng() * 0.30,
        phase: rng(),
        speed: 0.42 + rng() * 0.28,
      });
    }
    this.group.add(this.ribDropMesh);

    // 4. 公路与候车肩地面水洼微溅射水花 (64 粒)
    const groundSplashCount = 64;
    this.groundSplashMesh = new THREE.InstancedMesh(splashGeom, splashMat, groundSplashCount);
    this.groundSplashMesh.frustumCulled = false;
    this.groundSplashMesh.raycast = () => {};
    for (let i = 0; i < groundSplashCount; i++) {
      this.groundSplashData.push({
        x: -4.2 + rng() * 8.4,
        z: -0.6 + rng() * 5.2,
        phase: rng(),
        speed: 1.5 + rng() * 1.4,
      });
    }
    this.group.add(this.groundSplashMesh);

    // 5. 互动甩水爆发粒子池 (84 粒)
    const burstCount = 84;
    const burstMat = new THREE.MeshBasicMaterial({
      color: '#eef6f8',
      transparent: true,
      opacity: 0.82,
      depthWrite: false,
    });
    this.burstMesh = new THREE.InstancedMesh(dropGeom, burstMat, burstCount);
    this.burstMesh.frustumCulled = false;
    this.burstMesh.raycast = () => {};
    for (let i = 0; i < burstCount; i++) {
      this.burstSlots.push({
        x: 0,
        y: -10,
        z: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        life: 0,
        maxLife: 1,
        size: 0,
      });
      this.dummy.position.set(0, -10, 0);
      this.dummy.scale.set(0, 0, 0);
      this.dummy.updateMatrix();
      this.burstMesh.setMatrixAt(i, this.dummy.matrix);
    }
    this.burstMesh.instanceMatrix.needsUpdate = true;
    this.group.add(this.burstMesh);
    this.setLevel('light');
  }

  public setLevel(level: RainLevel) {
    this.rainLevel = level;
    this.streakMat.uniforms.uRainDensity.value =
      level === 'light' ? 0.45 : level === 'medium' ? 0.78 : 1.0;
  }

  public getLevel(): RainLevel {
    return this.rainLevel;
  }

  /**
   * 触发伞沿甩出一圈飞溅水珠（点击龙猫/雨伞互动）
   */
  public triggerUmbrellaBurst() {
    this.umbrellaRig.root.updateWorldMatrix(true, false);
    const tips = this.umbrellaRig.ribTipLocalPositions;
    for (let i = 0; i < this.burstSlots.length; i++) {
      const tip = tips[i % tips.length];
      this.tempVec.copy(tip).applyMatrix4(this.umbrellaRig.canopyGroup.matrixWorld);
      const radialDir = new THREE.Vector3(
        this.tempVec.x - 0.0,
        0,
        this.tempVec.z - 0.05
      ).normalize();

      const jitter = (Math.sin(i * 12.9898) * 43758.5453) % 1;
      const spd = 1.15 + Math.abs(jitter) * 1.45;
      const slot = this.burstSlots[i];
      slot.x = this.tempVec.x;
      slot.y = this.tempVec.y;
      slot.z = this.tempVec.z;
      slot.vx = radialDir.x * spd + Math.cos(i) * 0.25;
      slot.vy = 0.45 + Math.abs(Math.sin(i * 3.1)) * 0.75;
      slot.vz = radialDir.z * spd + Math.sin(i) * 0.25;
      slot.maxLife = 0.65 + (i % 5) * 0.08;
      slot.life = slot.maxLife;
      slot.size = 0.9 + (i % 3) * 0.35;
    }
  }

  public update(elapsed: number, dt: number) {
    this.umbrellaRig.canopyGroup.updateWorldMatrix(true, false);
    const densityMult = this.rainLevel === 'light' ? 0.5 : this.rainLevel === 'medium' ? 0.8 : 1.0;

    // 伞面水花弹跳
    for (let i = 0; i < this.canopySplashData.length; i++) {
      const s = this.canopySplashData[i];
      const active = i / this.canopySplashData.length <= densityMult;
      const cycle = (elapsed * s.speed + s.phase) % 1;
      if (!active || cycle > 0.35) {
        this.dummy.scale.set(0, 0, 0);
        this.dummy.position.set(0, -10, 0);
      } else {
        const t = cycle / 0.35;
        const local = this.umbrellaRig.sampleCanopyTopLocal(s.angle, s.rNorm);
        local.applyMatrix4(this.umbrellaRig.canopyGroup.matrixWorld);
        const hop = Math.sin(t * Math.PI) * 0.055;
        const sc = (1 - t * 0.6) * 0.9;
        this.dummy.position.set(local.x, local.y + hop, local.z);
        this.dummy.scale.set(sc, sc * 1.2, sc);
      }
      this.dummy.updateMatrix();
      this.canopySplashMesh.setMatrixAt(i, this.dummy.matrix);
    }
    this.canopySplashMesh.instanceMatrix.needsUpdate = true;

    // 伞面/荷叶表面滑落水珠 -> 边缘蓄积 -> 滴落
    for (let i = 0; i < this.ribDropData.length; i++) {
      const d = this.ribDropData[i];
      const cycle = (elapsed * d.speed + d.phase) % 1;
      if (cycle < 0.62) {
        // 阶段一：沿伞面或荷叶曲面顺滑向下滑落
        const slideT = cycle / 0.62;
        const rNorm = d.startR + (1.0 - d.startR) * Math.pow(slideT, 1.32);
        const local = this.umbrellaRig.sampleCanopyTopLocal(d.angle, rNorm);
        this.tempVec.copy(local).applyMatrix4(this.umbrellaRig.canopyGroup.matrixWorld);
        this.dummy.position.set(this.tempVec.x, this.tempVec.y + 0.004, this.tempVec.z);
        const sx = 0.72 + slideT * 0.42;
        this.dummy.scale.set(sx, 0.85 + slideT * 0.35, sx);
      } else if (cycle < 0.74) {
        // 阶段二：抵达伞尖/荷叶边缘微颤蓄积成珠
        const hangT = (cycle - 0.62) / 0.12;
        const local = this.umbrellaRig.sampleCanopyTopLocal(d.angle, 1.0);
        this.tempVec.copy(local).applyMatrix4(this.umbrellaRig.canopyGroup.matrixWorld);
        this.dummy.position.set(this.tempVec.x, this.tempVec.y - 0.014 * hangT, this.tempVec.z);
        const swell = 1.12 + Math.sin(hangT * Math.PI) * 0.22;
        this.dummy.scale.setScalar(swell);
      } else {
        // 阶段三：脱离边缘自由下坠
        const fallT = cycle - 0.74;
        const local = this.umbrellaRig.sampleCanopyTopLocal(d.angle, 1.0);
        this.tempVec.copy(local).applyMatrix4(this.umbrellaRig.canopyGroup.matrixWorld);
        const dropY = this.tempVec.y - 0.014 - fallT * fallT * 3.8;
        if (dropY > 0.03) {
          this.dummy.position.set(this.tempVec.x, dropY, this.tempVec.z);
          this.dummy.scale.set(0.85, 1.55, 0.85);
        } else {
          this.dummy.position.set(0, -10, 0);
          this.dummy.scale.set(0, 0, 0);
        }
      }
      this.dummy.updateMatrix();
      this.ribDropMesh.setMatrixAt(i, this.dummy.matrix);
    }
    this.ribDropMesh.instanceMatrix.needsUpdate = true;

    // 地面水洼弹跳水花
    for (let i = 0; i < this.groundSplashData.length; i++) {
      const g = this.groundSplashData[i];
      const active = i / this.groundSplashData.length <= densityMult;
      const cycle = (elapsed * g.speed + g.phase) % 1;
      if (!active || cycle > 0.28) {
        this.dummy.position.set(0, -10, 0);
        this.dummy.scale.set(0, 0, 0);
      } else {
        const t = cycle / 0.28;
        const hop = Math.sin(t * Math.PI) * 0.048;
        const sc = (1 - t * 0.5) * 0.78;
        this.dummy.position.set(g.x, 0.01 + hop, g.z);
        this.dummy.scale.set(sc, sc * 1.4, sc);
      }
      this.dummy.updateMatrix();
      this.groundSplashMesh.setMatrixAt(i, this.dummy.matrix);
    }
    this.groundSplashMesh.instanceMatrix.needsUpdate = true;

    // 互动甩水爆发粒子更新
    let anyBurstUpdated = false;
    for (let i = 0; i < this.burstSlots.length; i++) {
      const slot = this.burstSlots[i];
      if (slot.life > 0) {
        anyBurstUpdated = true;
        slot.life = Math.max(0, slot.life - dt);
        slot.vy -= 5.8 * dt;
        slot.x += slot.vx * dt;
        slot.y += slot.vy * dt;
        slot.z += slot.vz * dt;
        if (slot.y <= 0.01) {
          slot.life = 0;
        }
        const sc = slot.life > 0 ? (slot.life / slot.maxLife) * slot.size : 0;
        this.dummy.position.set(slot.x, slot.y, slot.z);
        this.dummy.scale.setScalar(sc);
        this.dummy.updateMatrix();
        this.burstMesh.setMatrixAt(i, this.dummy.matrix);
      }
    }
    if (anyBurstUpdated) {
      this.burstMesh.instanceMatrix.needsUpdate = true;
    }
  }
}
