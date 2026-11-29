import * as THREE from 'three';
import { BusRig } from '../builders/buildBus';
import { TotoroRig } from '../builders/buildTotoro';
import { UmbrellaRig } from '../builders/buildUmbrella';
import {
  getRoadCenterZ,
  getRoadTangentAngle,
  GlobalShaderUniforms,
  SCENE_SPEC,
} from '../config/sceneSpec';

export type BusState =
  | 'idle'
  | 'approaching'
  | 'door_opening'
  | 'boarding'
  | 'door_closing'
  | 'departing'
  | 'departed';

export interface BusStateListener {
  onStateChange?: (state: BusState) => void;
  onBusSoundUpdate?: (active: boolean, busX: number, speedNorm: number) => void;
  onBusBrakeOrDoor?: (kind: 'brake' | 'door_open' | 'door_close') => void;
  onTotoroStep?: (onWoodFloor: boolean) => void;
  onChibiStep?: (onWoodFloor: boolean) => void;
}

const BUS_START_X = 28.0;
const BUS_STOP_X = 4.65;
const BUS_END_X = -32.0;
const WHEEL_RADIUS = 0.40;
const BUS_SCALE = 1.24;

// 挂载到缩放 1.24 倍的班车后，本地缩放设为 1/1.24 以保证大龙猫与小白龙猫在世界空间中保持 100% 原始大小不变！
const TOTORO_SEAT_LOCAL = new THREE.Vector3(-0.22, 0.0, 0.04);
const TOTORO_SEAT_YAW = -0.22;
const TOTORO_BUS_LOCAL_SCALE = 1.0 / BUS_SCALE;

const CHIBI_SEAT_LOCAL = new THREE.Vector3(0.62, 0.30, 0.56);
const CHIBI_SEAT_YAW = -0.15;
const CHIBI_BUS_LOCAL_SCALE = 1.0 / BUS_SCALE;

function smootherstep(t: number): number {
  const x = THREE.MathUtils.clamp(t, 0, 1);
  return x * x * x * (x * (x * 6 - 15) + 10);
}

function lerpAngle(a: number, b: number, t: number): number {
  const twoPi = Math.PI * 2;
  let diff = ((b - a + Math.PI) % twoPi + twoPi) % twoPi - Math.PI;
  if (diff < -Math.PI) diff += twoPi;
  return a + diff * THREE.MathUtils.clamp(t, 0, 1);
}

/**
 * 控制温馨昭和班车进站、双折门开合、龙猫与小白龙猫丝滑登车（单条 C2 连续样条轨迹 + 无缝挂载）、离站与暖光联动
 */
export class BusController {
  private scene: THREE.Scene;
  private bus: BusRig;
  private totoro: TotoroRig;
  private umbrella: UmbrellaRig;
  private globals: GlobalShaderUniforms;
  private listener: BusStateListener;

  private state: BusState = 'idle';
  private stateTime = 0;
  private currentBusX = BUS_START_X;
  private doorOpenAmount = 0;
  private boarded = false;
  private lastTotoroStepIdx = -1;
  private lastChibiStepIdx = -1;
  private brakeHissed = false;

  private totoroCurve: THREE.CatmullRomCurve3 | null = null;
  private chibiCurve: THREE.CatmullRomCurve3 | null = null;

  private baseUmbrellaQuat: THREE.Quaternion;
  private foldedUmbrellaQuat = new THREE.Quaternion().setFromEuler(
    new THREE.Euler(0.26, 0.0, 0.08)
  );
  private tempQuat = new THREE.Quaternion();
  private tempPos = new THREE.Vector3();
  private tempTan = new THREE.Vector3();

  constructor(
    scene: THREE.Scene,
    bus: BusRig,
    totoro: TotoroRig,
    umbrella: UmbrellaRig,
    globals: GlobalShaderUniforms,
    listener: BusStateListener = {}
  ) {
    this.scene = scene;
    this.bus = bus;
    this.totoro = totoro;
    this.umbrella = umbrella;
    this.globals = globals;
    this.listener = listener;
    this.baseUmbrellaQuat = umbrella.root.quaternion.clone();
    this.syncBusLightUniforms(false);
  }

  public getState(): BusState {
    return this.state;
  }

  public isControllingCharacters(): boolean {
    return (
      this.state === 'boarding' ||
      this.state === 'door_closing' ||
      this.state === 'departing' ||
      this.state === 'departed'
    );
  }

  public isChibiOnGround(): boolean {
    return this.state === 'idle' || this.state === 'approaching' || this.state === 'door_opening';
  }

  public startArrival() {
    if (this.state !== 'idle') return;
    this.currentBusX = BUS_START_X;
    this.doorOpenAmount = 0;
    this.boarded = false;
    this.lastTotoroStepIdx = -1;
    this.lastChibiStepIdx = -1;
    this.brakeHissed = false;
    this.totoroCurve = null;
    this.chibiCurve = null;
    this.bus.root.visible = true;
    this.bus.setLightsActive(true);
    this.bus.setBraking(false);
    this.bus.setDoorOpenAmount(0);
    this.placeBusAlongRoad(BUS_START_X, 0, 0);
    this.syncBusLightUniforms(true);
    this.setState('approaching');
  }

  public reset() {
    if (this.totoro.root.parent !== this.scene) {
      this.scene.add(this.totoro.root);
    }
    if (this.totoro.chibiGroup.parent !== this.scene) {
      this.scene.add(this.totoro.chibiGroup);
    }

    this.totoro.root.position.set(...SCENE_SPEC.anchors.totoroPos);
    this.totoro.root.rotation.set(0, SCENE_SPEC.anchors.totoroRotY, 0);
    this.totoro.root.scale.setScalar(1.0);
    this.totoro.root.visible = true;

    this.totoro.chibiGroup.position.set(...SCENE_SPEC.anchors.chibiTotoroPos);
    this.totoro.chibiGroup.rotation.set(0, 0.24, 0);
    this.totoro.chibiGroup.scale.setScalar(1.0);
    this.totoro.chibiGroup.visible = true;

    this.umbrella.canopyGroup.scale.set(1, 1, 1);
    this.umbrella.root.scale.set(1, 1, 1);
    this.umbrella.root.quaternion.copy(this.baseUmbrellaQuat);

    this.bus.root.visible = false;
    this.bus.bodyGroup.position.set(0, 0, 0);
    this.bus.bodyGroup.rotation.set(0, 0, 0);
    this.bus.setLightsActive(false);
    this.bus.setBraking(false);
    this.bus.setDoorOpenAmount(0);
    this.doorOpenAmount = 0;
    this.currentBusX = BUS_START_X;
    this.boarded = false;
    this.lastTotoroStepIdx = -1;
    this.lastChibiStepIdx = -1;
    this.brakeHissed = false;
    this.totoroCurve = null;
    this.chibiCurve = null;
    this.syncBusLightUniforms(false);
    this.listener.onBusSoundUpdate?.(false, BUS_START_X, 0);
    this.setState('idle');
  }

  /**
   * 供 QA 快捷跳转至特定动画节点截图验证
   */
  public jumpToSnapshot(snapshot: 'bus_stop' | 'bus_board' | 'bus_depart') {
    this.reset();
    this.bus.root.visible = true;
    this.bus.setLightsActive(true);
    if (snapshot === 'bus_stop') {
      this.placeBusAlongRoad(BUS_STOP_X, 0, 0);
      this.bus.setBraking(true);
      this.doorOpenAmount = 1;
      this.bus.setDoorOpenAmount(1);
      this.syncBusLightUniforms(true);
      this.setState('door_opening');
      this.stateTime = 0.9;
    } else if (snapshot === 'bus_board') {
      this.placeBusAlongRoad(BUS_STOP_X, 0, 0);
      this.bus.setBraking(true);
      this.doorOpenAmount = 1;
      this.bus.setDoorOpenAmount(1);
      this.syncBusLightUniforms(true);
      this.buildBoardingCurves();
      this.setState('boarding');
      this.applyBoardingPose(0.50);
    } else if (snapshot === 'bus_depart') {
      this.placeBusAlongRoad(BUS_STOP_X, 0, 0);
      this.attachCharactersToBus();
      this.doorOpenAmount = 0;
      this.bus.setDoorOpenAmount(0);
      this.bus.setBraking(false);
      this.setState('departing');
      this.placeBusAlongRoad(-0.5, 0, 0);
      this.syncBusLightUniforms(true);
    }
  }

  private setState(next: BusState) {
    this.state = next;
    this.stateTime = 0;
    this.listener.onStateChange?.(next);
  }

  private syncBusLightUniforms(active: boolean) {
    if (!active || !this.bus.root.visible) {
      this.globals.uBusCabinIntensity.value = 0.0;
      this.globals.uBusHeadIntensity.value = 0.0;
      this.globals.uBusDoorGlow.value = 0.0;
      return;
    }

    this.bus.root.updateMatrixWorld(true);
    this.globals.uBusCabinPos.value
      .set(-0.25, 1.78, 0.0)
      .applyMatrix4(this.bus.root.matrixWorld);
    this.globals.uBusCabinIntensity.value = 1.0 + this.doorOpenAmount * 0.22;

    this.globals.uBusHeadPos.value
      .set(-3.22, 0.86, 0.0)
      .applyMatrix4(this.bus.root.matrixWorld);
    this.globals.uBusHeadDir.value
      .set(-1.0, -0.09, 0.0)
      .transformDirection(this.bus.root.matrixWorld)
      .normalize();
    this.globals.uBusHeadIntensity.value = 0.88;

    this.globals.uBusDoorPos.value
      .set(-2.05, 0.72, -1.26)
      .applyMatrix4(this.bus.root.matrixWorld);
    this.globals.uBusDoorGlow.value = this.doorOpenAmount * 0.92;
  }

  private placeBusAlongRoad(x: number, pitchZ: number, heaveY: number) {
    const prevX = this.currentBusX;
    this.currentBusX = x;
    const roadZ = getRoadCenterZ(x);
    const tangent = getRoadTangentAngle(x);

    // 北侧靠站车道 (roadZ - 0.85，适配 1.24 倍真实巴士车宽，站台留足充裕空间)
    this.bus.root.position.set(x, 0, roadZ - 0.85);
    this.bus.root.rotation.set(0, -tangent, 0);
    this.bus.bodyGroup.position.y = heaveY;
    this.bus.bodyGroup.rotation.z = pitchZ;

    // 按真实行驶距离滚动车轮
    const dx = x - prevX;
    const dAngle = -dx / WHEEL_RADIUS;
    for (const w of this.bus.wheels) {
      w.rotation.z += dAngle;
    }

    this.bus.root.updateMatrixWorld(true);
    this.syncBusLightUniforms(true);
  }

  private buildBoardingCurves() {
    this.bus.root.updateMatrixWorld(true);
    const busWorld = this.bus.root.matrixWorld;
    const toWorld = (x: number, y: number, z: number) =>
      new THREE.Vector3(x, y, z).applyMatrix4(busWorld);

    const totoroFinalWorld = this.bus.passengerAnchor.localToWorld(TOTORO_SEAT_LOCAL.clone());
    const chibiFinalWorld = this.bus.passengerAnchor.localToWorld(CHIBI_SEAT_LOCAL.clone());

    // 大龙猫单条 C2 向心 Catmull-Rom 丝滑登车路径（保持 100% 原始大小，穿过宽敞 1.74m 车门零穿模！）
    this.totoroCurve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(...SCENE_SPEC.anchors.totoroPos),
        new THREE.Vector3(1.10, 0.0, 0.45),
        toWorld(-2.02, 0.0, -1.95),
        toWorld(-2.02, 0.28, -0.95),
        toWorld(-1.85, 0.48, -0.05),
        toWorld(-1.15, 0.48, 0.08),
        totoroFinalWorld,
      ],
      false,
      'centripetal',
      0.5
    );

    // 小白龙猫紧随其后，轻盈顺滑跳入温暖车厢窗边软座
    this.chibiCurve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(...SCENE_SPEC.anchors.chibiTotoroPos),
        new THREE.Vector3(-0.35, 0.0, 0.65),
        toWorld(-2.05, 0.0, -1.92),
        toWorld(-2.02, 0.28, -0.92),
        toWorld(-1.32, 0.52, 0.14),
        chibiFinalWorld,
      ],
      false,
      'centripetal',
      0.5
    );
  }

  private attachCharactersToBus() {
    if (this.boarded) return;
    this.boarded = true;

    this.bus.passengerAnchor.add(this.totoro.root);
    this.totoro.root.position.copy(TOTORO_SEAT_LOCAL);
    this.totoro.root.rotation.set(0, TOTORO_SEAT_YAW, 0);
    this.totoro.root.scale.setScalar(TOTORO_BUS_LOCAL_SCALE);

    this.umbrella.canopyGroup.scale.set(0.14, 0.92, 0.14);
    this.umbrella.root.scale.set(0.76, 0.66, 0.76);
    this.umbrella.root.quaternion.copy(this.foldedUmbrellaQuat);

    this.bus.passengerAnchor.add(this.totoro.chibiGroup);
    this.totoro.chibiGroup.position.copy(CHIBI_SEAT_LOCAL);
    this.totoro.chibiGroup.rotation.set(0, CHIBI_SEAT_YAW, 0);
    this.totoro.chibiGroup.scale.setScalar(CHIBI_BUS_LOCAL_SCALE);
  }

  private applyBoardingPose(p: number) {
    if (!this.totoroCurve || !this.chibiCurve) {
      this.buildBoardingCurves();
    }
    const totoroCurve = this.totoroCurve!;
    const chibiCurve = this.chibiCurve!;
    const busWorldYaw = this.bus.root.rotation.y;

    // 1. 柔顺收伞（与起步平滑重叠，拒绝生硬分段停顿）
    const foldP = smootherstep(p / 0.32);
    const radialScale = THREE.MathUtils.lerp(1.0, 0.14, foldP);
    this.umbrella.canopyGroup.scale.set(
      radialScale,
      THREE.MathUtils.lerp(1.0, 0.92, foldP),
      radialScale
    );
    this.umbrella.root.scale.set(
      THREE.MathUtils.lerp(1.0, 0.76, foldP),
      THREE.MathUtils.lerp(1.0, 0.66, foldP),
      THREE.MathUtils.lerp(1.0, 0.76, foldP)
    );
    this.tempQuat.copy(this.baseUmbrellaQuat).slerp(this.foldedUmbrellaQuat, foldP);
    this.umbrella.root.quaternion.copy(this.tempQuat);

    if (p >= 0.995) {
      this.attachCharactersToBus();
      return;
    }

    // 2. 大龙猫丝滑 C2 弧长均速缓动步态（起停柔和、过门轻低头、入座无缝对齐）
    const walkLinear = THREE.MathUtils.clamp((p - 0.06) / 0.88, 0, 1);
    const u = smootherstep(walkLinear);
    totoroCurve.getPointAt(u, this.tempPos);
    totoroCurve.getTangentAt(u, this.tempTan);

    // 柔和包络步态：起走与入座处抖动平滑淡入淡出至 0，无任何突兀顿挫
    const walkEnv = Math.pow(Math.sin(walkLinear * Math.PI), 0.75);
    const stepPhase = walkLinear * Math.PI * 9.0;
    const smoothBounce = (0.5 - 0.5 * Math.cos(stepPhase * 2.0)) * 0.044 * walkEnv;
    const waddleRoll = Math.sin(stepPhase) * 0.042 * walkEnv;
    // 穿过车门框时的俏皮轻低头
    const doorDuck = Math.sin(THREE.MathUtils.clamp((u - 0.44) / 0.24, 0, 1) * Math.PI) * 0.085;

    const pathYaw = Math.atan2(this.tempTan.x, this.tempTan.z);
    const startYaw = SCENE_SPEC.anchors.totoroRotY;
    const finalWorldYaw = busWorldYaw + TOTORO_SEAT_YAW;

    let yaw = pathYaw;
    if (walkLinear < 0.16) {
      yaw = lerpAngle(startYaw, pathYaw, smootherstep(walkLinear / 0.16));
    } else if (walkLinear > 0.74) {
      yaw = lerpAngle(pathYaw, finalWorldYaw, smootherstep((walkLinear - 0.74) / 0.26));
    }

    this.totoro.root.position.set(this.tempPos.x, this.tempPos.y + smoothBounce, this.tempPos.z);
    this.totoro.root.rotation.set(0.028 * walkEnv + doorDuck, yaw, waddleRoll);

    // 龙猫始终保持 100% 原始大小不变！
    this.totoro.root.scale.setScalar(1.0);

    // 3. 小白龙猫紧随轻跳登车（丝滑连跳包络，保持原始大小不变）
    const chibiLinear = THREE.MathUtils.clamp((p - 0.14) / 0.82, 0, 1);
    const cu = smootherstep(chibiLinear);
    chibiCurve.getPointAt(cu, this.tempPos);
    chibiCurve.getTangentAt(cu, this.tempTan);

    const chibiEnv = Math.pow(Math.sin(chibiLinear * Math.PI), 0.68);
    const hopSin = Math.sin(chibiLinear * Math.PI * 6.0);
    const chibiHopY = hopSin * hopSin * 0.19 * chibiEnv;
    const chibiPathYaw = Math.atan2(this.tempTan.x, this.tempTan.z);
    const chibiFinalYaw = busWorldYaw + CHIBI_SEAT_YAW;

    let chibiYaw = chibiPathYaw;
    if (chibiLinear < 0.14) {
      chibiYaw = lerpAngle(0.24, chibiPathYaw, smootherstep(chibiLinear / 0.14));
    } else if (chibiLinear > 0.74) {
      chibiYaw = lerpAngle(chibiPathYaw, chibiFinalYaw, smootherstep((chibiLinear - 0.74) / 0.26));
    }

    this.totoro.chibiGroup.position.set(
      this.tempPos.x,
      this.tempPos.y + chibiHopY,
      this.tempPos.z
    );
    this.totoro.chibiGroup.rotation.set(
      0.06 * chibiEnv,
      chibiYaw,
      Math.cos(chibiLinear * Math.PI * 6.0) * 0.07 * chibiEnv
    );
    this.totoro.chibiGroup.scale.setScalar(1.0);
  }

  public update(dt: number) {
    if (this.state === 'idle' || this.state === 'departed') {
      this.listener.onBusSoundUpdate?.(false, this.currentBusX, 0);
      return;
    }
    this.stateTime += dt;

    if (this.state === 'approaching') {
      const dur = 4.6;
      const p = Math.min(this.stateTime / dur, 1);
      // 丝滑柔和减速进站（Quartic Ease-Out）
      const eased = 1 - Math.pow(1 - p, 3.2);
      const x = THREE.MathUtils.lerp(BUS_START_X, BUS_STOP_X, eased);
      const braking = p > 0.65;
      this.bus.setBraking(braking);
      if (p > 0.86 && !this.brakeHissed) {
        this.brakeHissed = true;
        this.listener.onBusBrakeOrDoor?.('brake');
      }
      const pitch = p > 0.74 ? -Math.sin(smootherstep((p - 0.74) / 0.26) * Math.PI) * 0.020 : 0;
      const heave = Math.sin(this.stateTime * 7.0) * 0.006 * (1 - p);
      this.placeBusAlongRoad(x, pitch, heave);

      // 实时驱动发动机减速声与湿滑公路轮胎压水声
      const speedNorm = Math.pow(1 - p, 2.2);
      this.listener.onBusSoundUpdate?.(true, x, speedNorm);

      if (p >= 1) {
        this.bus.bodyGroup.position.y = 0;
        this.bus.bodyGroup.rotation.z = 0;
        this.listener.onBusBrakeOrDoor?.('door_open');
        this.setState('door_opening');
      }
    } else if (this.state === 'door_opening') {
      const dur = 0.90;
      const p = Math.min(this.stateTime / dur, 1);
      this.doorOpenAmount = smootherstep(p);
      this.bus.setDoorOpenAmount(this.doorOpenAmount);
      this.syncBusLightUniforms(true);
      this.listener.onBusSoundUpdate?.(true, this.currentBusX, 0);
      if (p >= 1) {
        this.lastTotoroStepIdx = -1;
        this.lastChibiStepIdx = -1;
        this.buildBoardingCurves();
        this.setState('boarding');
      }
    } else if (this.state === 'boarding') {
      const dur = 5.2;
      const p = Math.min(this.stateTime / dur, 1);
      this.bus.root.updateMatrixWorld(true);
      this.applyBoardingPose(p);

      // 触发大龙猫与小白龙猫脚步声（站台泥水期带踩水声，踏上车厢后转为木地板脚步声）
      const walkLinear = THREE.MathUtils.clamp((p - 0.06) / 0.88, 0, 1);
      if (walkLinear > 0.02 && walkLinear < 0.96) {
        const stepIdx = Math.floor(walkLinear * 9.0);
        if (stepIdx > this.lastTotoroStepIdx) {
          this.lastTotoroStepIdx = stepIdx;
          this.listener.onTotoroStep?.(walkLinear >= 0.45);
        }
      }
      const chibiLinear = THREE.MathUtils.clamp((p - 0.14) / 0.82, 0, 1);
      if (chibiLinear > 0.03 && chibiLinear < 0.95) {
        const cStepIdx = Math.floor(chibiLinear * 6.0);
        if (cStepIdx > this.lastChibiStepIdx) {
          this.lastChibiStepIdx = cStepIdx;
          this.listener.onChibiStep?.(chibiLinear >= 0.50);
        }
      }

      // 龙猫踏上车厢时车身轻微温暖下沉回弹，更显重量与真实感
      const stepDip = Math.sin(THREE.MathUtils.clamp((p - 0.42) / 0.25, 0, 1) * Math.PI) * -0.024;
      this.bus.bodyGroup.position.y = stepDip;
      this.syncBusLightUniforms(true);
      this.listener.onBusSoundUpdate?.(true, this.currentBusX, 0);

      if (p >= 1) {
        this.bus.bodyGroup.position.y = 0;
        this.attachCharactersToBus();
        this.listener.onBusBrakeOrDoor?.('door_close');
        this.setState('door_closing');
      }
    } else if (this.state === 'door_closing') {
      const dur = 0.85;
      const p = Math.min(this.stateTime / dur, 1);
      this.doorOpenAmount = 1 - smootherstep(p);
      this.bus.setDoorOpenAmount(this.doorOpenAmount);
      this.syncBusLightUniforms(true);
      this.listener.onBusSoundUpdate?.(true, this.currentBusX, 0);
      if (p >= 1) {
        this.bus.setBraking(false);
        this.setState('departing');
      }
    } else if (this.state === 'departing') {
      const dur = 5.8;
      const p = Math.min(this.stateTime / dur, 1);
      const eased = Math.pow(p, 2.25);
      const x = THREE.MathUtils.lerp(BUS_STOP_X, BUS_END_X, eased);
      const accelPitch = p < 0.26 ? Math.sin(smootherstep(p / 0.26) * Math.PI) * 0.015 : 0;
      const heave = Math.sin(this.stateTime * 6.5) * 0.006 * Math.min(p * 3.0, 1.0);
      this.placeBusAlongRoad(x, accelPitch, heave);

      const speedNorm = Math.min(1.0, Math.pow(p, 1.25) * 1.15);
      this.listener.onBusSoundUpdate?.(true, x, speedNorm);

      if (p >= 1) {
        this.bus.root.visible = false;
        this.bus.setLightsActive(false);
        this.syncBusLightUniforms(false);
        this.listener.onBusSoundUpdate?.(false, x, 0);
        this.setState('departed');
      }
    }
  }
}
