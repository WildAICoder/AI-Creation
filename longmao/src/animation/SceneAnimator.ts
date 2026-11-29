import * as THREE from 'three';
import { BusStopRig } from '../builders/buildBusStop';
import { StreetLampRig } from '../builders/buildStreetLamp';
import { TotoroRig } from '../builders/buildTotoro';
import { UmbrellaRig } from '../builders/buildUmbrella';
import { GlobalShaderUniforms } from '../config/sceneSpec';

const BULB_ON_COLOR = new THREE.Color('#fff9dc');
const BULB_OFF_COLOR = new THREE.Color('#474c52');
const HOOD_ON_COLOR = new THREE.Color('#ffe39a');
const HOOD_OFF_COLOR = new THREE.Color('#2d3338');

function smooth01(t: number): number {
  const x = THREE.MathUtils.clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
}

export class SceneAnimator {
  private totoro: TotoroRig;
  private umbrella: UmbrellaRig;
  private lamp: StreetLampRig;
  private busStop: BusStopRig;
  private globals: GlobalShaderUniforms;

  private baseUmbrellaAnchorY: number;
  private baseUmbrellaQuat: THREE.Quaternion;
  private tempEuler = new THREE.Euler();
  private tempQuat = new THREE.Quaternion();

  private nextBlinkTime = 3.2;
  private blinkTimer = -1;

  private nextEarTime = 4.8;
  private earTimer = -1;
  private activeEar: 'left' | 'right' = 'left';

  private shakeTimer = -1;
  private chibiHopTimer = -1;
  private propSwapTimer = -1;

  // 大龙猫点击跳一下 + 经典呲牙咧嘴大笑动画状态
  private totoroHopTimer = -1;
  private grinPreview = -1;
  private hopPreviewY = 0;

  // 路灯开关平滑钨丝过渡状态
  private lampOn = true;
  private lampLevel = 1.0;

  // 站牌双轴阻尼弹簧摇晃物理状态
  private signAngleZ = 0;
  private signVelZ = 0;
  private signAngleX = 0;
  private signVelX = 0;
  private signSwayDir = 1;

  constructor(
    totoro: TotoroRig,
    umbrella: UmbrellaRig,
    lamp: StreetLampRig,
    busStop: BusStopRig,
    globals: GlobalShaderUniforms
  ) {
    this.totoro = totoro;
    this.umbrella = umbrella;
    this.lamp = lamp;
    this.busStop = busStop;
    this.globals = globals;

    this.baseUmbrellaAnchorY = totoro.umbrellaAnchor.position.y;
    this.baseUmbrellaQuat = umbrella.root.quaternion.clone();
  }

  public triggerUmbrellaShake() {
    this.shakeTimer = 0.0;
  }

  public triggerChibiHop() {
    this.chibiHopTimer = 0.0;
  }

  public triggerPropSwap() {
    this.propSwapTimer = 0.0;
    this.shakeTimer = 0.0;
  }

  public triggerTotoroHopAndGrin() {
    this.totoroHopTimer = 0.0;
    this.shakeTimer = 0.0;
  }

  public setTotoroGrinPreview(open: number, jumpY = 0) {
    this.grinPreview = open;
    this.hopPreviewY = jumpY;
    this.totoroHopTimer = -1;
    this.totoro.grinMaterial.uniforms.uGrinOpen.value = Math.max(0, open);
    this.totoro.root.position.y = jumpY;
  }

  public isLampOn(): boolean {
    return this.lampOn;
  }

  public toggleLamp(): boolean {
    this.lampOn = !this.lampOn;
    return this.lampOn;
  }

  public setLampOn(on: boolean, instant = false) {
    this.lampOn = on;
    if (instant) {
      this.lampLevel = on ? 1.0 : 0.0;
    }
  }

  public triggerSignSway(strength = 1.0) {
    this.signSwayDir = -this.signSwayDir;
    this.signVelZ = THREE.MathUtils.clamp(
      this.signVelZ + this.signSwayDir * 3.15 * strength,
      -4.2,
      4.2
    );
    this.signVelX = THREE.MathUtils.clamp(
      this.signVelX + (this.signSwayDir > 0 ? 1.05 : -0.82) * strength,
      -1.8,
      1.8
    );
  }

  public setSignSwayPreview(angleZ: number, angleX = 0.04) {
    this.signAngleZ = angleZ;
    this.signAngleX = angleX;
    this.signVelZ = 0;
    this.signVelX = 0;
    this.busStop.swayPivot.rotation.set(this.signAngleX, 0, this.signAngleZ);
  }

  public getSignAngle(): number {
    return this.signAngleZ;
  }

  public update(elapsed: number, dt: number, qaFreeze = false, busControlling = false) {
    this.globals.uTime.value = elapsed;

    // 1. 温柔呼吸节律（基础值，后续与大龙猫跳跃挤压拉伸融合）
    const breathPhase = Math.sin(elapsed * ((Math.PI * 2) / 3.8));
    const breathXZ = 1.0 + breathPhase * 0.011;
    const breathY = 1.0 - breathPhase * 0.007;
    this.totoro.umbrellaAnchor.position.y = this.baseUmbrellaAnchorY + breathPhase * 0.008;

    // 2. 头顶小绿叶随风轻晃
    this.totoro.headLeafPivot.rotation.z = -0.02 + Math.sin(elapsed * 2.1) * 0.032;
    this.totoro.headLeafPivot.rotation.x = 0.20 + Math.cos(elapsed * 1.7) * 0.022;

    // 3. 路灯开关平滑钨丝渐变 + 温柔 ±3% 呼吸微闪
    if (!qaFreeze) {
      const target = this.lampOn ? 1.0 : 0.0;
      const speed = this.lampOn ? 11.0 : 7.5;
      this.lampLevel += (target - this.lampLevel) * (1 - Math.exp(-speed * dt));
      if (Math.abs(target - this.lampLevel) < 0.002) {
        this.lampLevel = target;
      }
    }

    const flicker =
      1.0 +
      Math.sin(elapsed * 3.7) * 0.018 +
      Math.sin(elapsed * 11.3) * 0.009 +
      Math.cos(elapsed * 23.0) * 0.004;
    const effectiveLamp = flicker * this.lampLevel;

    this.globals.uLampIntensity.value = effectiveLamp;
    this.lamp.spotLight.intensity = 20.0 * effectiveLamp;
    this.lamp.fillPointLight.intensity = 7.8 * effectiveLamp;
    this.lamp.haloSprite.material.opacity = 0.46 * effectiveLamp;
    this.lamp.bulbMaterial.uniforms.uEmissiveIntensity.value = 2.35 * effectiveLamp;
    this.lamp.bulbMaterial.uniforms.uBaseColor.value
      .copy(BULB_OFF_COLOR)
      .lerp(BULB_ON_COLOR, this.lampLevel);
    this.lamp.hoodInnerMat.uniforms.uEmissiveIntensity.value = 1.05 * effectiveLamp;
    this.lamp.hoodInnerMat.uniforms.uBaseColor.value
      .copy(HOOD_OFF_COLOR)
      .lerp(HOOD_ON_COLOR, this.lampLevel);

    // 4. 红色站牌双轴阻尼弹簧摇晃物理（弹性清脆、摆幅鲜明自然）
    if (!qaFreeze) {
      const stepDt = Math.min(dt, 0.04);
      const accZ = -28.0 * this.signAngleZ - 1.85 * this.signVelZ;
      this.signVelZ += accZ * stepDt;
      this.signAngleZ += this.signVelZ * stepDt;

      const accX = -36.0 * this.signAngleX - 2.35 * this.signVelX;
      this.signVelX += accX * stepDt;
      this.signAngleX += this.signVelX * stepDt;

      const windRipple = Math.sin(elapsed * 1.55) * 0.0035;
      this.busStop.swayPivot.rotation.set(this.signAngleX, 0, this.signAngleZ + windRipple);
    } else {
      this.busStop.swayPivot.rotation.set(this.signAngleX, 0, this.signAngleZ);
    }

    if (qaFreeze) {
      this.totoro.breathGroup.scale.set(breathXZ, breathY, breathXZ);
      this.totoro.leftEyelid.rotation.x = -1.48;
      this.totoro.rightEyelid.rotation.x = -1.48;
      this.totoro.leftEarPivot.rotation.set(-0.04, 0.06, 0.08);
      this.totoro.rightEarPivot.rotation.set(-0.04, -0.06, -0.08);
      this.totoro.grinMaterial.uniforms.uGrinOpen.value = this.grinPreview >= 0 ? this.grinPreview : 0.0;
      if (!busControlling) {
        this.totoro.root.position.y = this.grinPreview >= 0 ? this.hopPreviewY : 0.0;
        this.umbrella.root.quaternion.copy(this.baseUmbrellaQuat);
        this.totoro.chibiGroup.position.y = 0.0;
        this.totoro.chibiGroup.rotation.y = 0.24;
      }
      return;
    }

    // 5. 大龙猫点击跳一下 + 呲牙咧嘴大笑（蓄力微蹲 -> 开心蹦起 -> 落地软弹 + 露大白牙咧嘴笑 -> 柔和收笑）
    let squashXZ = 1.0;
    let squashY = 1.0;
    let grinOpen = 0.0;
    let hopEarPerk = 0.0;

    if (busControlling) {
      this.totoroHopTimer = -1;
      this.totoro.grinMaterial.uniforms.uGrinOpen.value = 0.0;
    } else if (this.totoroHopTimer >= 0) {
      this.totoroHopTimer += dt;
      const dur = 1.95;
      if (this.totoroHopTimer >= dur) {
        this.totoroHopTimer = -1;
        this.totoro.root.position.y = 0.0;
        this.totoro.root.rotation.z = 0.0;
      } else {
        const t = this.totoroHopTimer;
        if (t < 0.14) {
          // 蓄力微蹲，嘴角开始咧开
          const c = smooth01(t / 0.14);
          this.totoro.root.position.y = 0.0;
          this.totoro.root.rotation.z = 0.0;
          squashXZ = 1.0 + 0.065 * c;
          squashY = 1.0 - 0.085 * c;
          grinOpen = THREE.MathUtils.lerp(0.0, 0.55, c);
        } else if (t < 0.70) {
          // 欢快原地跳起 + 呲牙咧嘴大笑！
          const airT = (t - 0.14) / 0.56;
          const arc = Math.sin(airT * Math.PI);
          this.totoro.root.position.y = arc * 0.36;
          this.totoro.root.rotation.z = Math.sin(airT * Math.PI * 2) * 0.042;
          squashXZ = 1.0 - 0.042 * arc;
          squashY = 1.0 + 0.062 * arc;
          grinOpen = THREE.MathUtils.lerp(0.55, 1.0, smooth01(airT / 0.24));
          hopEarPerk = arc * 0.15;
        } else if (t < 1.56) {
          // 软绵绵着陆回弹，保持经典呆萌呲牙大笑
          const landT = (t - 0.70) / 0.86;
          const bounce = Math.exp(-landT * 5.6) * Math.sin(landT * Math.PI * 2.2);
          this.totoro.root.position.y = 0.0;
          this.totoro.root.rotation.z = 0.0;
          squashXZ = 1.0 + bounce * 0.075;
          squashY = 1.0 - bounce * 0.085;
          grinOpen = 1.0;
          hopEarPerk = Math.max(0, bounce) * 0.10;
        } else {
          // 笑意渐收，回到温柔等车神情
          const closeT = smooth01((t - 1.56) / (dur - 1.56));
          this.totoro.root.position.y = 0.0;
          this.totoro.root.rotation.z = 0.0;
          grinOpen = 1.0 - closeT;
        }
      }
      this.totoro.grinMaterial.uniforms.uGrinOpen.value = grinOpen;
    } else {
      this.totoro.root.position.y = 0.0;
      this.totoro.root.rotation.z = 0.0;
      this.totoro.grinMaterial.uniforms.uGrinOpen.value = 0.0;
    }

    this.totoro.breathGroup.scale.set(breathXZ * squashXZ, breathY * squashY, breathXZ * squashXZ);

    // 6. 自然眨眼（呲牙大笑时保持呆萌大圆眼，还原参考图神韵）
    if (this.blinkTimer < 0 && elapsed >= this.nextBlinkTime && grinOpen < 0.05) {
      this.blinkTimer = 0;
      this.nextBlinkTime = elapsed + 4.5 + ((Math.sin(elapsed * 12.7) + 1) * 0.5) * 4.0;
    }
    let lidRot = -1.48;
    if (this.blinkTimer >= 0) {
      this.blinkTimer += dt;
      const dur = 0.22;
      if (this.blinkTimer >= dur) {
        this.blinkTimer = -1;
      } else {
        const p = Math.sin((this.blinkTimer / dur) * Math.PI);
        lidRot = THREE.MathUtils.lerp(-1.48, 0.16, p);
      }
    }
    if (grinOpen > 0.1) {
      lidRot = -1.48;
    }
    this.totoro.leftEyelid.rotation.x = lidRot;
    this.totoro.rightEyelid.rotation.x = lidRot;

    // 7. 随机单耳轻抖
    if (this.earTimer < 0 && elapsed >= this.nextEarTime) {
      this.earTimer = 0;
      this.activeEar = this.activeEar === 'left' ? 'right' : 'left';
      this.nextEarTime = elapsed + 6.0 + ((Math.cos(elapsed * 9.3) + 1) * 0.5) * 5.0;
    }

    let leftEarOffset = hopEarPerk;
    let rightEarOffset = -hopEarPerk;
    if (this.earTimer >= 0) {
      this.earTimer += dt;
      const dur = 0.55;
      if (this.earTimer >= dur) {
        this.earTimer = -1;
      } else {
        const env = Math.sin((this.earTimer / dur) * Math.PI);
        const w = Math.sin(this.earTimer * 28.0) * 0.11 * env;
        if (this.activeEar === 'left') leftEarOffset += w;
        else rightEarOffset += w;
      }
    }

    // 8. 点击甩伞水花动画
    let umbrellaRoll = 0;
    let umbrellaPitch = 0;
    if (this.shakeTimer >= 0) {
      this.shakeTimer += dt;
      const dur = 0.85;
      if (this.shakeTimer >= dur) {
        this.shakeTimer = -1;
      } else {
        const t = this.shakeTimer / dur;
        const env = Math.sin(t * Math.PI) * (1 - t * 0.35);
        umbrellaRoll = Math.sin(this.shakeTimer * 22.0) * 0.16 * env;
        umbrellaPitch = Math.cos(this.shakeTimer * 18.0) * 0.08 * env;
        leftEarOffset += Math.sin(this.shakeTimer * 24.0) * 0.10 * env;
        rightEarOffset -= Math.sin(this.shakeTimer * 24.0) * 0.10 * env;
      }
    }

    this.totoro.leftEarPivot.rotation.set(-0.04, 0.06, 0.08 + leftEarOffset);
    this.totoro.rightEarPivot.rotation.set(-0.04, -0.06, -0.08 + rightEarOffset);

    if (busControlling) {
      return;
    }

    this.tempEuler.set(umbrellaPitch, 0, umbrellaRoll);
    this.tempQuat.setFromEuler(this.tempEuler);
    this.umbrella.root.quaternion.copy(this.baseUmbrellaQuat).multiply(this.tempQuat);

    // 换伞 / 换荷叶弹性弹出动画
    if (this.propSwapTimer >= 0) {
      this.propSwapTimer += dt;
      const dur = 0.42;
      if (this.propSwapTimer >= dur) {
        this.propSwapTimer = -1;
        this.umbrella.canopyGroup.scale.set(1, 1, 1);
      } else {
        const t = this.propSwapTimer / dur;
        const pop = 1.0 - Math.exp(-t * 8.5) * Math.cos(t * Math.PI * 3.0) * 0.42;
        this.umbrella.canopyGroup.scale.set(pop, 0.85 + 0.15 * pop, pop);
      }
    }

    // 9. 小白龙猫轻摇 & 点击欢快蹦跳旋转
    if (this.chibiHopTimer >= 0) {
      this.chibiHopTimer += dt;
      const dur = 0.72;
      if (this.chibiHopTimer >= dur) {
        this.chibiHopTimer = -1;
        this.totoro.chibiGroup.position.y = 0;
        this.totoro.chibiGroup.rotation.y = 0.24;
      } else {
        const t = this.chibiHopTimer / dur;
        this.totoro.chibiGroup.position.y = Math.sin(t * Math.PI) * 0.26;
        this.totoro.chibiGroup.rotation.y = 0.24 + t * Math.PI * 2;
      }
    } else {
      this.totoro.chibiGroup.position.y = Math.max(0, Math.sin(elapsed * 2.2) * 0.005);
      this.totoro.chibiGroup.rotation.y = 0.24 + Math.sin(elapsed * 1.4) * 0.04;
    }
  }
}
