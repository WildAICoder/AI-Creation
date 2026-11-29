import * as THREE from 'three';

export type QAViewId = 'V1' | 'V2' | 'V3' | 'V4' | 'V5' | 'V6';

export interface CameraViewSpec {
  id: QAViewId;
  label: string;
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
}

export const ROAD_HALF_WIDTH = 2.15;

/**
 * 穿过森林的东西向微弯乡间柏油公路中心线 Z 坐标
 * 在 X=0 处中心位于 Z=+3.55，路面覆盖 Z∈[+1.40, +5.70]，在龙猫脚前留出充裕的站台候车空间
 */
export function getRoadCenterZ(x: number): number {
  return 3.55 + Math.sin(x * 0.08) * 1.05;
}

/**
 * 公路中心线斜率 dz/dx，用于护桩与护栏朝向对齐
 */
export function getRoadTangentAngle(x: number): number {
  const dzdx = Math.cos(x * 0.08) * 1.05 * 0.08;
  return Math.atan2(dzdx, 1);
}

/**
 * 全局场景坐标、尺度、色板与镜头规范（1 unit = 1 meter，地面与站台基准 Y = 0）
 */
export const SCENE_SPEC = {
  // 默认跨公路电影视角 (V1，完整框住弧形路灯顶弯、龙猫雨伞、红色站牌及面前公路水洼)
  camera: {
    fov: 40,
    near: 0.1,
    far: 120,
    position: [0.0, 1.78, 7.85] as [number, number, number],
    target: [0.0, 1.66, 0.35] as [number, number, number],
  },

  // 核心世界锚点（自左至右严格对应参考图构图）
  anchors: {
    totoroPos: [0.0, 0.0, 0.0] as [number, number, number],
    totoroRotY: 0.0,
    busStopPos: [-2.28, 0.0, 0.18] as [number, number, number],
    busStopRotY: 0.10,
    chibiTotoroPos: [-1.92, 0.0, 0.36] as [number, number, number],
    lampPolePos: [-1.52, 0.0, 0.12] as [number, number, number],
    lampBulbPos: [0.06, 3.46, 0.18] as [number, number, number],
    mossMoundPos: [2.85, 0.0, 0.02] as [number, number, number],
    leftTreePos: [-3.85, 0.0, -1.85] as [number, number, number],
    rightTreePos: [2.75, 0.0, -1.80] as [number, number, number],
  },

  // 梦幻柔和深靛暮夜色板（参考吉卜力雨夜视频：深蓝暮雾与暖金路灯形成治愈反差）
  colors: {
    skyTop: '#0d192b',
    skyMist: '#233b5b',
    skyBottom: '#0b1422',
    fog: '#182840',
    fogDensity: 0.038,

    skyLight: '#688cb8',
    skyAmbient: '#223654',
    lampCore: '#fff8d4',
    lampWarm: '#ffc85a',
    lampBounce: '#eba644',

    totoroFur: '#585049',
    totoroFurShadow: '#2a2b36',
    totoroBelly: '#d5c9b2',
    totoroBellyShadow: '#9b9184',
    totoroChevron: '#524b44',
    totoroEyeWhite: '#f5f2e8',
    totoroPupil: '#141518',
    totoroNose: '#1b1b1e',
    totoroWhisker: '#141517',
    totoroClaw: '#242224',
    totoroLeaf: '#526f3c',
    chibiWhite: '#e8e4d4',

    umbrellaOuter: '#272c36',
    umbrellaInner: '#181c24',
    umbrellaShaft: '#6e523a',
    umbrellaHandle: '#563c28',

    signRed: '#8c2420',
    signRedDark: '#5b1715',
    signCream: '#f0ead8',
    poleBronze: '#38463c',
    concrete: '#6e706c',

    mudDryWarm: '#4b3f31',
    mudWetDark: '#161b22',
    asphaltDry: '#21232c',
    asphaltWet: '#14161e',
    roadLineWhite: '#b2b0a4',
    puddleSkyReflect: '#283e5c',
    puddleLampReflect: '#f2b855',

    foliageDeep: '#122422',
    foliageMid: '#24452e',
    foliageLit: '#547338',
    mossMound: '#26401e',
    barkRedBrown: '#3a2924',
    distantTrunk: '#121c2c',

    inkOutline: '#161b19',
  },

  // 6 视角 QA 验收机位矩阵
  qaViews: {
    V1: {
      id: 'V1',
      label: '梦幻柔和 3D 电影主视角（默认）',
      position: [0.0, 1.78, 7.85],
      target: [0.0, 1.66, 0.35],
      fov: 40,
    },
    V2: {
      id: 'V2',
      label: '大龙猫与半透明雨伞近景特写',
      position: [0.02, 1.36, 2.55],
      target: [0.0, 1.28, 0.0],
      fov: 38,
    },
    V3: {
      id: 'V3',
      label: '红色稲荷前站牌、小白龙猫与灯柱特写',
      position: [-1.85, 1.02, 2.65],
      target: [-1.92, 0.88, 0.25],
      fov: 40,
    },
    V4: {
      id: 'V4',
      label: '沿林间公路斜望站台与右侧青苔花丘',
      position: [3.8, 1.65, 3.8],
      target: [-0.2, 1.25, 0.2],
      fov: 42,
    },
    V5: {
      id: 'V5',
      label: '360° 背面森林环绕检视',
      position: [-2.6, 2.05, -3.75],
      target: [0.0, 1.15, 1.4],
      fov: 44,
    },
    V6: {
      id: 'V6',
      label: '高空斜俯瞰弯曲林间公路全景',
      position: [4.8, 4.8, 7.2],
      target: [0.0, 0.7, 1.4],
      fov: 44,
    },
  } as Record<QAViewId, CameraViewSpec>,
};

export interface GlobalShaderUniforms {
  uTime: { value: number };
  uSkyLightDir: { value: THREE.Vector3 };
  uLampPos: { value: THREE.Vector3 };
  uLampColor: { value: THREE.Color };
  uLampIntensity: { value: number };
  uFogColor: { value: THREE.Color };
  uFogDensity: { value: number };
  uWindStrength: { value: number };
  uBusCabinPos: { value: THREE.Vector3 };
  uBusCabinColor: { value: THREE.Color };
  uBusCabinIntensity: { value: number };
  uBusHeadPos: { value: THREE.Vector3 };
  uBusHeadDir: { value: THREE.Vector3 };
  uBusHeadIntensity: { value: number };
  uBusDoorPos: { value: THREE.Vector3 };
  uBusDoorGlow: { value: number };
  /** 4 个交互水洼涟漪槽位 (x, z, triggerTime, strength) */
  uClickRipples: { value: THREE.Vector4[] };
}

export function createGlobalShaderUniforms(): GlobalShaderUniforms {
  return {
    uTime: { value: 0 },
    uSkyLightDir: { value: new THREE.Vector3(-0.35, 0.88, 0.35).normalize() },
    uLampPos: { value: new THREE.Vector3(...SCENE_SPEC.anchors.lampBulbPos) },
    uLampColor: { value: new THREE.Color(SCENE_SPEC.colors.lampWarm) },
    uLampIntensity: { value: 1.0 },
    uFogColor: { value: new THREE.Color(SCENE_SPEC.colors.fog) },
    uFogDensity: { value: SCENE_SPEC.colors.fogDensity },
    uWindStrength: { value: 1.0 },
    uBusCabinPos: { value: new THREE.Vector3(28, 1.75, 2.0) },
    uBusCabinColor: { value: new THREE.Color('#ffaa3c') },
    uBusCabinIntensity: { value: 0.0 },
    uBusHeadPos: { value: new THREE.Vector3(24.8, 0.9, 2.0) },
    uBusHeadDir: { value: new THREE.Vector3(-1, -0.1, 0).normalize() },
    uBusHeadIntensity: { value: 0.0 },
    uBusDoorPos: { value: new THREE.Vector3(26, 0.7, 0.8) },
    uBusDoorGlow: { value: 0.0 },
    uClickRipples: {
      value: [
        new THREE.Vector4(0, 0, -99, 0),
        new THREE.Vector4(0, 0, -99, 0),
        new THREE.Vector4(0, 0, -99, 0),
        new THREE.Vector4(0, 0, -99, 0),
      ],
    },
  };
}
