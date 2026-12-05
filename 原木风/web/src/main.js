import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import './style.css';

// =========================================================================
// Room Dimensions (Blender meters: spacious 3.15 x 3.25 x 2.85m + 0.75m bay)
// Coordinate helper: Blender (X, Y, Z_up) -> Three.js glTF Y-up (X, Z, -Y)
// =========================================================================
const ROOM_W = 3.15;
const ROOM_D = 3.25;
const ROOM_H = 2.85;

function b2t(bx, by, bz) {
  return new THREE.Vector3(bx, bz, -by);
}

// =========================================================================
// 9 Reference-Matched & Exterior Cutaway Camera Presets
// =========================================================================
const CAMERA_PRESETS = {
  wide: {
    pos: b2t(1.58, 0.10, 2.12),
    target: b2t(1.58, 2.52, 0.96),
    fov: 62,
  },
  deskAngle: {
    pos: b2t(1.86, 0.30, 1.50),
    target: b2t(0.40, 2.02, 1.12),
    fov: 50,
  },
  deskFront: {
    pos: b2t(2.76, 1.62, 1.46),
    target: b2t(0.18, 1.62, 1.18),
    fov: 58,
  },
  rightDesk: {
    pos: b2t(1.36, 1.68, 1.38),
    target: b2t(0.24, 2.66, 0.98),
    fov: 46,
  },
  window3d: {
    pos: b2t(1.54, 1.24, 1.50),
    target: b2t(2.26, 3.15, 0.58),
    fov: 54,
  },
  pegboard: {
    pos: b2t(1.16, 1.88, 1.58),
    target: b2t(3.10, 2.75, 1.56),
    fov: 54,
  },
  doorway: {
    pos: b2t(1.78, -0.82, 1.40),
    target: b2t(1.90, 2.42, 1.05),
    fov: 48,
  },
  outside: {
    pos: b2t(5.65, -3.15, 4.75),
    target: b2t(1.58, 1.72, 0.72),
    fov: 42,
  },
  plan: {
    pos: b2t(1.58, 1.62, 8.35),
    target: b2t(1.58, 1.76, 0.0),
    fov: 35,
  },
};

// =========================================================================
// 3D Dimension Spec Annotations (scaled to spacious 3150 x 3250 x 2850 mm)
// =========================================================================
const DIMENSIONS = [
  { p1: b2t(0.68, 0.02, 0.76), p2: b2t(0.68, 3.23, 0.76), label: '3250 mm', sub: '悬浮榉木桌' },
  { p1: b2t(0.37, 2.15, 1.78), p2: b2t(0.37, 2.15, 2.52), label: '740 mm', sub: '暖白PET吊柜' },
  { p1: b2t(0.34, 1.18, 1.47), p2: b2t(0.34, 1.18, 1.78), label: '310 mm', sub: '生态板开放格' },
  { p1: b2t(0.34, 1.18, 0.76), p2: b2t(0.34, 1.18, 1.47), label: '710 mm', sub: '桌面操作高度' },
  { p1: b2t(0.69, 1.62, 0.00), p2: b2t(0.69, 1.62, 0.70), label: '700 mm', sub: '桌底净空' },
  { p1: b2t(1.00, 2.91, 0.60), p2: b2t(2.83, 2.91, 0.60), label: '1830 mm', sub: '飘窗矮柜 (三格通排)' },
  { p1: b2t(1.00, 2.91, 0.00), p2: b2t(1.00, 2.91, 0.60), label: '600 mm', sub: '矮柜高度' },
  { p1: b2t(0.02, 2.74, 0.04), p2: b2t(1.00, 2.74, 0.04), label: '1000 mm', sub: '主机 + 垃圾桶区' },
  { p1: b2t(2.12, 0.64, 0.38), p2: b2t(2.12, 2.22, 0.38), label: '1580 mm', sub: '奶油沙发长度' },
  { p1: b2t(2.13, 0.64, 0.38), p2: b2t(3.14, 0.64, 0.38), label: '1010 mm', sub: '沙发进深' },
  { p1: b2t(3.11, 2.28, 2.52), p2: b2t(3.11, 3.22, 2.52), label: '940 × 1860 mm', sub: '原木洞洞板' },
  { p1: b2t(1.05, 0.04, 2.17), p2: b2t(2.95, 0.04, 2.17), label: '1900 × 2150 mm', sub: '长虹玻璃移门' },
];

// =========================================================================
// 7 Curated Interactive Hotspots with Material & Color Specs + Wall Binding
// =========================================================================
const HOTSPOTS = [
  {
    id: 'leftDesk',
    label: '奶油白电竞位',
    wall: null,
    pos: b2t(0.36, 0.80, 1.08),
    cam: { pos: b2t(1.68, 0.78, 1.26), target: b2t(0.24, 0.80, 1.02), fov: 46 },
    kicker: 'ZONE 01 · LEFT WORKSTATION',
    title: '奶油白双人电竞主位（左）',
    spec: '32寸显示器 · 白色海景房主机 · 奶咖缝线皮椅',
    desc: '左侧主打治愈奶白与暖燕麦系桌面：海景房白主机搭载冰蓝水冷 RGB 与前部旋钮屏，32寸显示器配 HALO 音箱条与护眼挂灯，搭配奶白机械键盘、深灰毛毡垫及暖奶咖色缝线皮质转椅。',
    swatches: [
      { name: '榉木原木色', hex: '#DC8E4E' },
      { name: '暖白海景房', hex: '#F2F0EC' },
      { name: '炭灰毛毡垫', hex: '#464448' },
      { name: '暖奶咖皮椅', hex: '#DFD0BC' },
    ],
  },
  {
    id: 'rightDesk',
    label: '橙色潮流桌搭',
    wall: null,
    pos: b2t(0.36, 2.42, 1.06),
    cam: { pos: b2t(1.36, 1.68, 1.38), target: b2t(0.24, 2.66, 0.98), fov: 46 },
    kicker: 'ZONE 02 · RIGHT PRO DESK',
    title: '橙黑极客桌搭 + 仿生人体工学椅（右）',
    spec: '漫步者白音箱 · RELAXED / HOPE 灯 · 银灰网布工学椅',
    desc: '右侧融合高饱和复古橙绿潮玩元素：成对白色漫步者监听音箱、RELAXED 翡翠绿氛围灯、橙白赛博键盘、三层胡桃木露营架（Times Frame / TRETTITRE / HOPE），配珠光白与银灰透气网布仿生脊椎工学椅。',
    swatches: [
      { name: '复古橙键盘', hex: '#EA5E10' },
      { name: '翡翠绿氛围', hex: '#16944C' },
      { name: '银灰透气网', hex: '#C6CED8' },
      { name: '珠光白骨架', hex: '#EAEFF4' },
    ],
  },
  {
    id: 'upperShelf',
    label: '通顶吊柜 & 手办格',
    wall: 'left',
    pos: b2t(0.30, 1.78, 1.68),
    cam: { pos: b2t(1.98, 1.62, 1.66), target: b2t(0.22, 1.66, 1.70), fov: 50 },
    kicker: 'ZONE 03 · OVERHEAD STORAGE',
    title: '通顶暖白 PET 吊柜 + 开放展示格',
    spec: '3250 mm 通长 · 740 mm 吊柜 + 310 mm 开放格',
    desc: '8 扇无拉手暖白 PET 吊柜隐藏海量杂物，下方 310mm 竖纹原木生态板开放格陈列褶皱台灯、麦当劳 M 灯、艺术画册、高达模型及乐高保时捷 911 RSR，底部嵌入通长暖色灯带。',
    swatches: [
      { name: '暖白 PET', hex: '#F4F2EE' },
      { name: '竖纹原木板', hex: '#DCBA8E' },
      { name: '麦当劳金黄', hex: '#FAB804' },
    ],
  },
  {
    id: 'printer3d',
    label: '3D 打印飘窗区',
    wall: null,
    pos: b2t(2.22, 3.38, 0.94),
    cam: { pos: b2t(1.54, 1.24, 1.50), target: b2t(2.26, 3.15, 0.58), fov: 54 },
    kicker: 'ZONE 04 · MAKER BAY WINDOW',
    title: '飘窗 3D 打印工作站 & 藤编收纳',
    spec: '1830 mm 宽 · 750+320 mm 深 · 600 mm 高',
    desc: '充分利用 750mm 飘窗进深外拓 320mm 矮柜，通铺奶油羊羔绒垫，摆放多色 CFS 耗材烘干箱与龙门 3D 打印机（4 根弧形导料管衔接）；下方三格收纳书籍、两只栗棕藤编筐及乐高路虎卫士。',
    swatches: [
      { name: '奶油羊羔绒', hex: '#ECE5DB' },
      { name: '栗棕藤编筐', hex: '#925226' },
      { name: '橘色蘑菇灯', hex: '#DC7606' },
      { name: '日夜蜂巢帘', hex: '#E4EFF7' },
    ],
  },
  {
    id: 'pegboard',
    label: '洞洞板战术装备墙',
    wall: 'right',
    pos: b2t(3.06, 2.76, 1.54),
    cam: { pos: b2t(1.16, 1.88, 1.58), target: b2t(3.10, 2.75, 1.56), fov: 54 },
    kicker: 'ZONE 05 · GEAR PEGBOARD',
    title: '940 × 1860 mm 原木洞洞板展示墙',
    spec: '940 × 1860 mm 桦木洞洞板 · 630 mm 转角矮柜',
    desc: '顶天立地浅蜂蜜桦木洞洞板收纳 POPEYE 杂志、土星五号火箭蓝图、壁挂绿萝、三只公仔挂件、4 把哑黑/黑白模型发射器与两把客制化机械键盘；下方矮柜摆放耗材卷、橘猫毛绒玩偶与胡桃木锥形台灯。',
    swatches: [
      { name: '浅蜂蜜桦木', hex: '#E2BA8C' },
      { name: '哑光战术黑', hex: '#202124' },
      { name: '红褐胡桃木', hex: '#763A1C' },
    ],
  },
  {
    id: 'sofa',
    label: '奶油沙发 / 客卧',
    wall: null,
    pos: b2t(2.64, 1.54, 0.72),
    cam: { pos: b2t(1.12, 0.42, 1.44), target: b2t(2.62, 1.52, 0.62), fov: 52 },
    kicker: 'ZONE 06 · LOUNGE & GUEST BED',
    title: '1.58m 奶油云朵沙发（兼临时客卧）',
    spec: '1580 × 1010 mm · 1.45m 宽敞中央过道 · 实木边几',
    desc: '宽大蓬松的燕麦奶油色绒布沙发配拉点厚坐垫、双靠包与腰枕，搭一条焦糖肉桂色针织盖毯；与书桌间留足 1.45m 充裕活动空间，旁配实木边几与复古粉三脚架小风扇 UEJ-01。',
    swatches: [
      { name: '燕麦奶油绒', hex: '#E8D6BE' },
      { name: '焦糖肉桂毯', hex: '#A05224' },
      { name: '复古粉风扇', hex: '#EBC4BA' },
    ],
  },
  {
    id: 'door',
    label: '长虹玻璃移门',
    wall: 'front',
    pos: b2t(2.38, 0.02, 1.18),
    cam: { pos: b2t(1.78, -0.82, 1.40), target: b2t(1.90, 2.42, 1.05), fov: 48 },
    kicker: 'ZONE 07 · ENTRANCE SLIDING DOOR',
    title: '极窄黑框双扇长虹玻璃移门',
    spec: '门洞 1900 × 2150 mm · 移门扇 913 mm',
    desc: '极窄哑黑铝合金门框配「右固定 + 左滑移」双扇竖纹长虹玻璃，透光不透影；点击门扇或顶部按钮可实时滑动体验无缝闭合效果。',
    swatches: [
      { name: '哑黑极窄框', hex: '#202023' },
      { name: '竖纹长虹玻', hex: '#E8EDF0' },
      { name: '蜂蜜原木板', hex: '#DAAE80' },
    ],
  },
];

// =========================================================================
// Lighting Mood Presets (calibrated for NeutralToneMapping)
// =========================================================================
const MOOD_CONFIGS = {
  day: {
    bg: 0xebe4db,
    exposure: 1.0,
    envIntensity: 0.50,
    hemi: { sky: 0xfaf6f0, ground: 0xcfc2b2, intensity: 0.72 },
    windowKey: { color: 0xe3f1ff, intensity: 1.72 },
    ceilingFill: { color: 0xfff0dc, intensity: 1.12 },
    deskWarm: { color: 0xffcb85, intensity: 1.20 },
    tableLamp: { color: 0xffc074, intensity: 0.72 },
    mushroomLamp: { color: 0xff9832, intensity: 0.44 },
    hallwayFill: { color: 0xfff0dc, intensity: 0.75 },
    blindsEmissive: 0.44,
    blindsColor: 0xffffff,
    accentEmissive: 1.0,
    screenEmissive: 0.85,
  },
  dusk: {
    bg: 0xd2bfab,
    exposure: 0.95,
    envIntensity: 0.34,
    hemi: { sky: 0xf4cfb0, ground: 0xa4744c, intensity: 0.46 },
    windowKey: { color: 0xffb470, intensity: 1.10 },
    ceilingFill: { color: 0xffddb4, intensity: 0.55 },
    deskWarm: { color: 0xffb85e, intensity: 1.80 },
    tableLamp: { color: 0xffa644, intensity: 1.55 },
    mushroomLamp: { color: 0xff8216, intensity: 1.05 },
    hallwayFill: { color: 0xffd7ac, intensity: 0.36 },
    blindsEmissive: 0.28,
    blindsColor: 0xffd9b3,
    accentEmissive: 1.65,
    screenEmissive: 1.18,
  },
  night: {
    bg: 0x0f0d0c,
    exposure: 0.90,
    envIntensity: 0.06,
    hemi: { sky: 0x3b4d74, ground: 0x261a12, intensity: 0.11 },
    windowKey: { color: 0x284378, intensity: 0.14 },
    ceilingFill: { color: 0xffc482, intensity: 0.08 },
    deskWarm: { color: 0xffae4a, intensity: 2.65 },
    tableLamp: { color: 0xff9a36, intensity: 2.25 },
    mushroomLamp: { color: 0xff7810, intensity: 1.65 },
    hallwayFill: { color: 0x3a322b, intensity: 0.08 },
    blindsEmissive: 0.05,
    blindsColor: 0x2b3d66,
    accentEmissive: 2.20,
    screenEmissive: 1.42,
  },
};

// =========================================================================
// URL Query Params for Deterministic QA & Deep Linking
// =========================================================================
const urlParams = new URLSearchParams(window.location.search);
const paramCam = urlParams.get('cam');
const paramPos = urlParams.get('pos');
const paramTarget = urlParams.get('target');
const paramFov = urlParams.get('fov');
const paramMood = urlParams.get('mood');
const paramHud = urlParams.get('hud');
const paramCut = urlParams.get('cut');
window.__ROOM_READY__ = false;

// =========================================================================
// Main Application Setup
// =========================================================================
const container = document.getElementById('canvas-wrap');
const overlayLayer = document.getElementById('overlay-layer');
const loaderEl = document.getElementById('loader');
const loaderBar = document.getElementById('loader-bar');
const loaderText = document.getElementById('loader-text');

const scene = new THREE.Scene();
scene.background = new THREE.Color(MOOD_CONFIGS.day.bg);

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.toneMappingExposure = MOOD_CONFIGS.day.exposure;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement);

const pmrem = new THREE.PMREMGenerator(renderer);
const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environment = envTex;
scene.environmentIntensity = MOOD_CONFIGS.day.envIntensity;

// Camera & Smooth OrbitControls
const camera = new THREE.PerspectiveCamera(CAMERA_PRESETS.wide.fov, window.innerWidth / window.innerHeight, 0.05, 45);
camera.position.copy(CAMERA_PRESETS.wide.pos);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.copy(CAMERA_PRESETS.wide.target);
controls.enableDamping = true;
controls.dampingFactor = 0.065;
controls.maxDistance = 12;
controls.minDistance = 0.45;
controls.maxPolarAngle = Math.PI * 0.86;
controls.minPolarAngle = 0.08;
controls.update();

// =========================================================================
// Physically Balanced Lighting Rig
// =========================================================================
const hemiLight = new THREE.HemisphereLight(
  MOOD_CONFIGS.day.hemi.sky,
  MOOD_CONFIGS.day.hemi.ground,
  MOOD_CONFIGS.day.hemi.intensity
);
scene.add(hemiLight);

const windowKey = new THREE.DirectionalLight(MOOD_CONFIGS.day.windowKey.color, MOOD_CONFIGS.day.windowKey.intensity);
windowKey.position.copy(b2t(1.88, 4.15, 2.20));
windowKey.target.position.copy(b2t(1.45, 1.35, 0.65));
windowKey.castShadow = true;
windowKey.shadow.mapSize.set(2048, 2048);
windowKey.shadow.camera.near = 0.4;
windowKey.shadow.camera.far = 12.0;
windowKey.shadow.camera.left = -4.5;
windowKey.shadow.camera.right = 4.5;
windowKey.shadow.camera.top = 4.5;
windowKey.shadow.camera.bottom = -4.5;
windowKey.shadow.bias = -0.0005;
windowKey.shadow.normalBias = 0.015;
scene.add(windowKey, windowKey.target);

const ceilingFill = new THREE.PointLight(MOOD_CONFIGS.day.ceilingFill.color, MOOD_CONFIGS.day.ceilingFill.intensity, 8.5, 1.35);
ceilingFill.position.copy(b2t(1.58, 1.62, 2.62));
ceilingFill.castShadow = true;
ceilingFill.shadow.mapSize.set(1024, 1024);
ceilingFill.shadow.bias = -0.0008;
scene.add(ceilingFill);

const deskWarm1 = new THREE.PointLight(MOOD_CONFIGS.day.deskWarm.color, MOOD_CONFIGS.day.deskWarm.intensity, 3.4, 1.5);
deskWarm1.position.copy(b2t(0.34, 0.92, 1.40));
const deskWarm2 = new THREE.PointLight(MOOD_CONFIGS.day.deskWarm.color, MOOD_CONFIGS.day.deskWarm.intensity, 3.4, 1.5);
deskWarm2.position.copy(b2t(0.34, 2.34, 1.40));
scene.add(deskWarm1, deskWarm2);

const tableLampLight = new THREE.PointLight(MOOD_CONFIGS.day.tableLamp.color, MOOD_CONFIGS.day.tableLamp.intensity, 3.0, 1.6);
tableLampLight.position.copy(b2t(2.90, 2.43, 0.88));
const mushroomLampLight = new THREE.PointLight(MOOD_CONFIGS.day.mushroomLamp.color, MOOD_CONFIGS.day.mushroomLamp.intensity, 2.2, 1.6);
mushroomLampLight.position.copy(b2t(1.26, 3.10, 0.86));
const hallwayFill = new THREE.PointLight(MOOD_CONFIGS.day.hallwayFill.color, MOOD_CONFIGS.day.hallwayFill.intensity, 4.8, 1.4);
hallwayFill.position.copy(b2t(1.78, -0.68, 2.42));
scene.add(tableLampLight, mushroomLampLight, hallwayFill);

// Soft radial architectural plinth contact shadow (clean diorama look, zero harsh diagonal cutoff!)
function createSoftPlinthShadow() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  const grad = ctx.createRadialGradient(256, 256, 95, 256, 256, 252);
  grad.addColorStop(0, 'rgba(65, 50, 36, 0.24)');
  grad.addColorStop(0.58, 'rgba(65, 50, 36, 0.14)');
  grad.addColorStop(0.84, 'rgba(65, 50, 36, 0.04)');
  grad.addColorStop(1, 'rgba(65, 50, 36, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);
  const tex = new THREE.CanvasTexture(c);
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 7.2), mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(ROOM_W * 0.5, -0.062, -(ROOM_D * 0.5 + 0.35));
  return mesh;
}
scene.add(createSoftPlinthShadow());

// =========================================================================
// 360-Degree Omnidirectional Smart Wall Cutaway System
// Whichever wall/face stands between the camera and the room automatically hides!
// =========================================================================
let roomModel = null;
let slidingDoorLeaf = null;
let hangingMobile = null;
let printerHead = null;
let printerHeadBaseX = 0;

let activePresetKey = 'wide';
let cutawayEnabled = true;
const cutawayMeshes = [];
const hiddenWalls = { left: false, right: false, front: false, back: false, top: false };

function tagCutawayRoles(name) {
  // 1) Left Wall & opaque left wall-mounted upper cabinets, open shelf & white pegboard
  if (
    name === 'Wall_Left' ||
    name === 'Baseboard_Left' ||
    name.startsWith('UpperCab_') ||
    name.startsWith('OpenShelf_') ||
    name === 'LED_UnderShelf_Strip' ||
    name.startsWith('Shelf_') ||
    name.startsWith('ShelfBooks_') ||
    name === 'Lamp_Pleated_Shelf' ||
    name === 'Lamp_McDonalds_M' ||
    name.startsWith('Porsche_') ||
    name.startsWith('Pegboard_DeskWhite_') ||
    name.startsWith('Peg_WoodBox_') ||
    name.startsWith('Peg_FigShelf_') ||
    name.startsWith('Peg_Chibi_') ||
    name.startsWith('Peg_Cup_') ||
    name.startsWith('Peg_Gamepad_') ||
    name.startsWith('Peg_Headphone_') ||
    name.startsWith('Switch_') ||
    name === 'Peg_CableCup'
  ) {
    return ['left'];
  }

  // 2) Right Wall & right wall-mounted artworks, birch pegboard, posters, blasters & wall keyboards
  if (
    name === 'Wall_Right' ||
    name === 'Baseboard_Right' ||
    name.startsWith('WallArt') ||
    name.startsWith('Pegboard_Right_') ||
    name.startsWith('Peg_Popeye_') ||
    name.startsWith('Peg_SaturnV_') ||
    name.startsWith('Peg_Plant') ||
    name.startsWith('Peg_KeyStrap_') ||
    name.startsWith('Peg_Plush') ||
    name.startsWith('Blaster') ||
    name.startsWith('Peg_KB_')
  ) {
    return ['right'];
  }

  // 3) Front Entrance Wall, return pegboard, AND Changhong sliding door frame/panels
  if (
    name === 'Wall_Front_Left' ||
    name === 'Wall_Front_Right' ||
    name === 'Wall_Front_Header' ||
    name === 'Baseboard_FrontLeft' ||
    name.startsWith('Pegboard_LeftReturn_') ||
    name.startsWith('LeftPeg_') ||
    name.startsWith('DoorFrame_') ||
    name.startsWith('DoorFixed_') ||
    name.startsWith('DoorLeaf_') ||
    name === 'SlidingDoor_Leaf'
  ) {
    return ['front'];
  }

  // 4) Back Wall, Bay Window sides/blinds, Xiaomi AC, retro wall lamp & hanging mobile
  // (Keep Wall_Back_UnderBay knee-wall visible as structural plinth under bouclé mat & 3D printer)
  if (
    name === 'Wall_Back_Left' ||
    name === 'Wall_Back_Right' ||
    name === 'Wall_Back_Header' ||
    name === 'Bay_SideLeft' ||
    name === 'Bay_SideRight' ||
    name === 'Bay_BackFrameTop' ||
    name === 'Blinds_Headrail' ||
    name === 'Blinds_BottomBar' ||
    name === 'Window_Blinds_Panel' ||
    name.startsWith('AC_') ||
    name.startsWith('Lamp_Wall_') ||
    name.startsWith('WallLamp_Chibi_') ||
    name.startsWith('Mobile_') ||
    name === 'Hanging_Mobile'
  ) {
    return ['back'];
  }

  // 5) Shared Ceiling/Wall soffits & crown moldings (hide if EITHER ceiling OR parent wall hides)
  if (name === 'Soffit_LeftCabinets' || name === 'Crown_Left') {
    return ['top', 'left'];
  }
  if (name === 'Bay_Ceiling' || name === 'Soffit_BackBeam' || name === 'Crown_Back') {
    return ['top', 'back'];
  }
  if (name === 'Crown_Right') {
    return ['top', 'right'];
  }

  // 6) Main Ceiling & spotlights
  if (name === 'Ceiling_Main' || name.startsWith('CeilingSpot_')) {
    return ['top'];
  }

  return null;
}

function updateCutawayVisibility() {
  if (!cutawayMeshes.length) return;
  if (!cutawayEnabled) {
    hiddenWalls.left = hiddenWalls.right = hiddenWalls.front = hiddenWalls.back = hiddenWalls.top = false;
    for (let i = 0; i < cutawayMeshes.length; i++) {
      cutawayMeshes[i].visible = true;
    }
    return;
  }

  // Convert Three.js Y-up camera position back to Blender coords (bx=x, by=-z, bz=y)
  const bx = camera.position.x;
  const by = -camera.position.z;
  const bz = camera.position.y;

  const isOutside =
    bx < -0.04 || bx > ROOM_W + 0.04 || by < -0.04 || by > ROOM_D + 0.04 || bz > ROOM_H - 0.08;

  // Keep front wall + Changhong door visible ONLY in dedicated eye-level doorway framing
  const keepDoorway =
    activePresetKey === 'doorway' && by > -1.45 && by < 0.15 && bz < 2.15 && bx > 0.5 && bx < ROOM_W;

  const hideLeft = bx < 0.04;
  const hideRight = bx > ROOM_W - 0.04;
  const hideBack = by > ROOM_D + 0.04;
  const hideFront = by < -0.04 && !keepDoorway;
  const hideTop = bz > ROOM_H - 0.08 || (isOutside && bz > 2.35);

  hiddenWalls.left = hideLeft;
  hiddenWalls.right = hideRight;
  hiddenWalls.front = hideFront;
  hiddenWalls.back = hideBack;
  hiddenWalls.top = hideTop;

  for (let i = 0; i < cutawayMeshes.length; i++) {
    const m = cutawayMeshes[i];
    const roles = m.userData.cutRoles;
    let hide = false;
    for (let r = 0; r < roles.length; r++) {
      if (hiddenWalls[roles[r]]) {
        hide = true;
        break;
      }
    }
    m.visible = !hide;
  }
}

// =========================================================================
// Load Blender GLB Scene + Enhance Materials & Interactive Hooks
// =========================================================================
const emissiveGroups = {
  blinds: [],
  accents: [],
  screens: [],
};

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let doorClosed = false;
let doorTargetX = 0.0;

const loader = new GLTFLoader();
loader.load(
  './models/gaming_room.glb?v=7',
  (gltf) => {
    roomModel = gltf.scene;

    roomModel.traverse((obj) => {
      const oName = obj.name || '';
      const cutRoles = tagCutawayRoles(oName);
      if (cutRoles) {
        obj.userData.cutRoles = cutRoles;
        cutawayMeshes.push(obj);
      }

      if (obj.isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;

        const mat = obj.material;
        const mName = mat?.name || '';

        if (
          oName.startsWith('Wall_') ||
          oName.startsWith('Ceiling_') ||
          oName.startsWith('Bay_') ||
          oName.includes('Blinds') ||
          oName.includes('Glass') ||
          oName.includes('Floor_') ||
          oName.includes('Rug_')
        ) {
          obj.castShadow = false;
        }

        if (mName.includes('ChanghongFluted')) {
          if ('transmission' in mat) mat.transmission = 0;
          mat.transparent = true;
          mat.opacity = 0.56;
          mat.roughness = 0.20;
          mat.metalness = 0.08;
          if ('clearcoat' in mat) {
            mat.clearcoat = 1.0;
            mat.clearcoatRoughness = 0.14;
          }
          if (mat.normalScale) mat.normalScale.set(1.6, 0.2);
          mat.depthWrite = false;
          mat.side = THREE.DoubleSide;
        } else if (mName.includes('Glass_Clear')) {
          if ('transmission' in mat) mat.transmission = 0;
          mat.transparent = true;
          mat.opacity = 0.15;
          mat.roughness = 0.06;
          mat.depthWrite = false;
        } else if (mName.includes('Glass_TintedDark')) {
          if ('transmission' in mat) mat.transmission = 0;
          mat.transparent = true;
          mat.opacity = 0.72;
          mat.roughness = 0.08;
        }

        if (mName.includes('HoneycombBlinds')) {
          emissiveGroups.blinds.push({ mat, base: mat.emissiveIntensity || 1.0 });
        } else if (
          mName.includes('Screen_') ||
          mName.includes('Monitor') ||
          mName.includes('TimesFrame') ||
          mName.includes('XiaomiClock') ||
          mName.includes('SoundbarHalo')
        ) {
          emissiveGroups.screens.push({ mat, base: mat.emissiveIntensity || 1.0 });
        } else if (
          mName.includes('LED_') ||
          mName.includes('Sign_') ||
          mName.includes('RGB_') ||
          mName.includes('LinenShade') ||
          mName.includes('OrangeMushroom') ||
          mName.includes('McDonaldsYellow')
        ) {
          emissiveGroups.accents.push({ mat, base: mat.emissiveIntensity || 1.0 });
        }

        if (mat?.map) {
          mat.map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
        }
      }
    });

    scene.add(roomModel);

    slidingDoorLeaf = roomModel.getObjectByName('SlidingDoor_Leaf');
    hangingMobile = roomModel.getObjectByName('Hanging_Mobile');
    printerHead = roomModel.getObjectByName('Printer3D_Head');
    if (printerHead) {
      printerHeadBaseX = printerHead.position.x;
    }

    buildDimensionRig();
    buildHotspotPins();

    const initialMood = paramMood && MOOD_CONFIGS[paramMood] ? paramMood : 'day';
    applyMood(initialMood, true);

    if (paramPos && paramTarget) {
      const ps = paramPos.split(',').map(Number);
      const ts = paramTarget.split(',').map(Number);
      if (ps.length === 3 && ts.length === 3 && ps.every(Number.isFinite) && ts.every(Number.isFinite)) {
        activePresetKey = 'free';
        camera.position.copy(b2t(ps[0], ps[1], ps[2]));
        controls.target.copy(b2t(ts[0], ts[1], ts[2]));
        if (paramFov && Number.isFinite(Number(paramFov))) {
          camera.fov = Number(paramFov);
          camera.updateProjectionMatrix();
        }
        controls.update();
        camAnim = null;
        document.querySelectorAll('.cam-btn').forEach((b) => b.classList.remove('active'));
      }
    } else if (paramCam && CAMERA_PRESETS[paramCam]) {
      activePresetKey = paramCam;
      const p = CAMERA_PRESETS[paramCam];
      camera.position.copy(p.pos);
      controls.target.copy(p.target);
      camera.fov = p.fov;
      camera.updateProjectionMatrix();
      controls.update();
      camAnim = null;
      document.querySelectorAll('.cam-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.cam === paramCam);
      });
    }
    if (paramCut === '0' || paramCut === '1') {
      setCutaway(paramCut === '1');
    }
    if (paramHud === '0') {
      document.body.classList.add('hud-hidden');
      btnRestoreHud.classList.remove('hidden');
      loaderEl.style.display = 'none';
    } else {
      loaderBar.style.width = '100%';
      loaderText.textContent = '3D 空间就绪 · 高清模型已加载';
      setTimeout(() => loaderEl.classList.add('fade-out'), 320);
    }
    updateCutawayVisibility();
  },
  (xhr) => {
    if (xhr.total > 0) {
      const pct = Math.min(96, Math.round((xhr.loaded / xhr.total) * 100));
      loaderBar.style.width = `${pct}%`;
      loaderText.textContent = `正在加载 Blender 3D 场景… ${pct}%`;
    }
  },
  (err) => {
    console.error('Failed to load GLB:', err);
    loaderText.textContent = '模型加载失败，请检查控制台日志';
  }
);

// =========================================================================
// 3D Dimension Blueprint Lines + Projected Badges
// =========================================================================
const dimGroup = new THREE.Group();
dimGroup.visible = false;
scene.add(dimGroup);

const dimBadges = [];

function buildDimensionRig() {
  const lineMat = new THREE.LineDashedMaterial({
    color: 0xd47328,
    dashSize: 0.045,
    gapSize: 0.03,
    depthTest: false,
    transparent: true,
    opacity: 0.92,
  });
  const dotGeo = new THREE.SphereGeometry(0.016, 12, 12);
  const dotMat = new THREE.MeshBasicMaterial({ color: 0xffffff, depthTest: false });

  DIMENSIONS.forEach((d) => {
    const geo = new THREE.BufferGeometry().setFromPoints([d.p1, d.p2]);
    const line = new THREE.Line(geo, lineMat);
    line.computeLineDistances();
    line.renderOrder = 999;
    dimGroup.add(line);

    const s1 = new THREE.Mesh(dotGeo, dotMat);
    s1.position.copy(d.p1);
    s1.renderOrder = 1000;
    const s2 = new THREE.Mesh(dotGeo, dotMat);
    s2.position.copy(d.p2);
    s2.renderOrder = 1000;
    dimGroup.add(s1, s2);

    const el = document.createElement('div');
    el.className = 'dim-badge';
    el.innerHTML = `${d.label}<span class="dim-sub">${d.sub}</span>`;
    el.style.display = 'none';
    overlayLayer.appendChild(el);

    const mid = new THREE.Vector3().addVectors(d.p1, d.p2).multiplyScalar(0.5);
    dimBadges.push({ el, pos: mid });
  });
}

// =========================================================================
// Interactive Hotspot Pins & Editorial Card
// =========================================================================
let hotspotsVisible = true;
const hotspotPins = [];

const detailCard = document.getElementById('detail-card');
const detailKicker = document.getElementById('detail-kicker');
const detailTitle = document.getElementById('detail-title');
const detailSpec = document.getElementById('detail-spec');
const detailDesc = document.getElementById('detail-desc');
const detailSwatches = document.getElementById('detail-swatches');

function openDetailCard(hs) {
  detailKicker.textContent = hs.kicker;
  detailTitle.textContent = hs.title;
  detailSpec.textContent = hs.spec;
  detailDesc.textContent = hs.desc;
  detailSwatches.innerHTML = hs.swatches
    .map(
      (s) =>
        `<span class="swatch-chip"><span class="swatch-dot" style="background:${s.hex}"></span>${s.name}</span>`
    )
    .join('');
  detailCard.classList.remove('hidden');
  activePresetKey = hs.id === 'door' ? 'doorway' : hs.id;
  flyToCamera(hs.cam.pos, hs.cam.target, hs.cam.fov);
}

document.getElementById('detail-close').addEventListener('click', () => {
  detailCard.classList.add('hidden');
});

function buildHotspotPins() {
  HOTSPOTS.forEach((hs) => {
    const el = document.createElement('button');
    el.className = 'hotspot-pin';
    el.innerHTML = `<span class="hotspot-dot"></span><span>${hs.label}</span>`;
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      openDetailCard(hs);
    });
    overlayLayer.appendChild(el);
    hotspotPins.push({ el, pos: hs.pos, wall: hs.wall });
  });
}

// =========================================================================
// Smooth Camera Flight Controller
// =========================================================================
let camAnim = null;

function flyToCamera(pos, target, fov = 50, duration = 0.68) {
  camAnim = {
    startPos: camera.position.clone(),
    endPos: pos.clone(),
    startTarget: controls.target.clone(),
    endTarget: target.clone(),
    startFov: camera.fov,
    endFov: fov,
    t: 0,
    duration,
  };
}

controls.addEventListener('start', () => {
  camAnim = null;
  if (activePresetKey === 'doorway') {
    activePresetKey = 'free';
  }
});

function selectPreset(key) {
  const p = CAMERA_PRESETS[key];
  if (!p) return;
  activePresetKey = key;
  flyToCamera(p.pos, p.target, p.fov);
  document.querySelectorAll('.cam-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.cam === key);
  });
}

document.querySelectorAll('.cam-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    detailCard.classList.add('hidden');
    selectPreset(btn.dataset.cam);
  });
});

// =========================================================================
// Smooth Lighting Mood Switcher (Day / Dusk / Night)
// =========================================================================
let currentMood = 'day';
let moodLerpTarget = MOOD_CONFIGS.day;

function applyMood(moodKey, immediate = false) {
  const cfg = MOOD_CONFIGS[moodKey];
  if (!cfg) return;
  currentMood = moodKey;
  moodLerpTarget = cfg;
  document.body.setAttribute('data-mood', moodKey);
  document.querySelectorAll('.seg-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.mood === moodKey);
  });

  if (immediate) {
    scene.background.setHex(cfg.bg);
    renderer.toneMappingExposure = cfg.exposure;
    scene.environmentIntensity = cfg.envIntensity;
    hemiLight.color.setHex(cfg.hemi.sky);
    hemiLight.groundColor.setHex(cfg.hemi.ground);
    hemiLight.intensity = cfg.hemi.intensity;
    windowKey.color.setHex(cfg.windowKey.color);
    windowKey.intensity = cfg.windowKey.intensity;
    ceilingFill.color.setHex(cfg.ceilingFill.color);
    ceilingFill.intensity = cfg.ceilingFill.intensity;
    deskWarm1.color.setHex(cfg.deskWarm.color);
    deskWarm1.intensity = cfg.deskWarm.intensity;
    deskWarm2.color.setHex(cfg.deskWarm.color);
    deskWarm2.intensity = cfg.deskWarm.intensity;
    tableLampLight.color.setHex(cfg.tableLamp.color);
    tableLampLight.intensity = cfg.tableLamp.intensity;
    mushroomLampLight.color.setHex(cfg.mushroomLamp.color);
    mushroomLampLight.intensity = cfg.mushroomLamp.intensity;
    hallwayFill.color.setHex(cfg.hallwayFill.color);
    hallwayFill.intensity = cfg.hallwayFill.intensity;
    updateEmissives(cfg, 1.0);
  }
}

const blindsTintColor = new THREE.Color();
function updateEmissives(cfg, k) {
  blindsTintColor.setHex(cfg.blindsColor);
  emissiveGroups.blinds.forEach((item) => {
    item.mat.emissiveIntensity = THREE.MathUtils.lerp(item.mat.emissiveIntensity, item.base * cfg.blindsEmissive, k);
    item.mat.color.lerp(blindsTintColor, k);
  });
  emissiveGroups.accents.forEach((item) => {
    item.mat.emissiveIntensity = THREE.MathUtils.lerp(item.mat.emissiveIntensity, item.base * cfg.accentEmissive, k);
  });
  emissiveGroups.screens.forEach((item) => {
    item.mat.emissiveIntensity = THREE.MathUtils.lerp(item.mat.emissiveIntensity, item.base * cfg.screenEmissive, k);
  });
}

document.querySelectorAll('.seg-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyMood(btn.dataset.mood));
});

// =========================================================================
// Interactive Toggles: Dimensions, Hotspots, Cutaway, Sliding Door, Clean HUD
// =========================================================================
const btnDims = document.getElementById('btn-dims');
btnDims.addEventListener('click', () => {
  dimGroup.visible = !dimGroup.visible;
  btnDims.classList.toggle('active', dimGroup.visible);
});

const btnHotspots = document.getElementById('btn-hotspots');
btnHotspots.addEventListener('click', () => {
  hotspotsVisible = !hotspotsVisible;
  btnHotspots.classList.toggle('active', hotspotsVisible);
});

const btnCutaway = document.getElementById('btn-cutaway');
function setCutaway(enabled) {
  cutawayEnabled = !!enabled;
  btnCutaway.classList.toggle('active', cutawayEnabled);
  updateCutawayVisibility();
}
btnCutaway.addEventListener('click', () => setCutaway(!cutawayEnabled));

const btnDoor = document.getElementById('btn-door');
const doorLabel = document.getElementById('door-label');
function toggleDoor() {
  doorClosed = !doorClosed;
  doorTargetX = doorClosed ? -0.903 : 0.0;
  btnDoor.classList.toggle('active', doorClosed);
  doorLabel.textContent = doorClosed ? '打开移门' : '关闭移门';
}
btnDoor.addEventListener('click', toggleDoor);

const btnHud = document.getElementById('btn-hud');
const btnRestoreHud = document.getElementById('btn-restore-hud');
function toggleHudHidden() {
  const hidden = document.body.classList.toggle('hud-hidden');
  btnRestoreHud.classList.toggle('hidden', !hidden);
}
btnHud.addEventListener('click', toggleHudHidden);
btnRestoreHud.addEventListener('click', toggleHudHidden);

// Click directly on the Changhong sliding glass door in 3D to slide open/close!
let pointerDownPos = { x: 0, y: 0 };
renderer.domElement.addEventListener('pointerdown', (e) => {
  pointerDownPos = { x: e.clientX, y: e.clientY };
});
renderer.domElement.addEventListener('pointerup', (e) => {
  const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
  if (dist > 6 || !slidingDoorLeaf || !slidingDoorLeaf.visible) return;
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObject(slidingDoorLeaf, true);
  if (hits.length > 0) {
    toggleDoor();
  }
});

// Keyboard Shortcuts (1-9 views, D dims, L lighting mood, C cutaway, O door, H clean HUD)
const presetKeys = Object.keys(CAMERA_PRESETS);
const moodKeys = ['day', 'dusk', 'night'];
window.addEventListener('keydown', (e) => {
  if (e.key >= '1' && e.key <= '9') {
    const idx = Number(e.key) - 1;
    if (presetKeys[idx]) selectPreset(presetKeys[idx]);
  } else if (e.key.toLowerCase() === 'd') {
    btnDims.click();
  } else if (e.key.toLowerCase() === 'c') {
    setCutaway(!cutawayEnabled);
  } else if (e.key.toLowerCase() === 'o') {
    toggleDoor();
  } else if (e.key.toLowerCase() === 'h') {
    toggleHudHidden();
  } else if (e.key.toLowerCase() === 'l') {
    const nextIdx = (moodKeys.indexOf(currentMood) + 1) % moodKeys.length;
    applyMood(moodKeys[nextIdx]);
  }
});

window.__ROOM_APP__ = {
  selectPreset,
  applyMood,
  toggleDoor,
  setCutaway,
  outside: () => selectPreset('outside'),
  plan: () => selectPreset('plan'),
  presets: CAMERA_PRESETS,
  setDims: (v) => {
    dimGroup.visible = v;
    btnDims.classList.toggle('active', v);
  },
  setHotspots: (v) => {
    hotspotsVisible = v;
    btnHotspots.classList.toggle('active', v);
  },
  setHudHidden: (v) => {
    document.body.classList.toggle('hud-hidden', v);
    btnRestoreHud.classList.toggle('hidden', !v);
  },
  flyTo: (bx, by, bz, tx, ty, tz, fov = 50) => {
    activePresetKey = 'free';
    camera.position.copy(b2t(bx, by, bz));
    controls.target.copy(b2t(tx, ty, tz));
    camera.fov = fov;
    camera.updateProjectionMatrix();
    controls.update();
    camAnim = null;
    updateCutawayVisibility();
  },
  capturePng: () => {
    updateCutawayVisibility();
    renderer.render(scene, camera);
    return renderer.domElement.toDataURL('image/png');
  },
};

// =========================================================================
// Resize & Render Loop
// =========================================================================
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

const tmpColor = new THREE.Color();
const projVec = new THREE.Vector3();
const clock = new THREE.Clock();
let renderedFrames = 0;

function projectToScreen(vec3) {
  projVec.copy(vec3).project(camera);
  if (projVec.z > 1.0) return null;
  return {
    x: (projVec.x * 0.5 + 0.5) * window.innerWidth,
    y: (-projVec.y * 0.5 + 0.5) * window.innerHeight,
  };
}

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.elapsedTime;

  // 1) Camera flight easing
  if (camAnim) {
    camAnim.t += dt / camAnim.duration;
    const raw = Math.min(1, camAnim.t);
    const ease = raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;
    camera.position.lerpVectors(camAnim.startPos, camAnim.endPos, ease);
    controls.target.lerpVectors(camAnim.startTarget, camAnim.endTarget, ease);
    camera.fov = THREE.MathUtils.lerp(camAnim.startFov, camAnim.endFov, ease);
    camera.updateProjectionMatrix();
    if (raw >= 1) camAnim = null;
  }

  controls.update();
  updateCutawayVisibility();

  // 2) Smooth lighting mood transitions
  const k = Math.min(1, dt * 4.5);
  const cfg = moodLerpTarget;
  tmpColor.setHex(cfg.bg);
  scene.background.lerp(tmpColor, k);
  renderer.toneMappingExposure = THREE.MathUtils.lerp(renderer.toneMappingExposure, cfg.exposure, k);
  scene.environmentIntensity = THREE.MathUtils.lerp(scene.environmentIntensity, cfg.envIntensity, k);
  hemiLight.intensity = THREE.MathUtils.lerp(hemiLight.intensity, cfg.hemi.intensity, k);
  hemiLight.color.lerp(tmpColor.setHex(cfg.hemi.sky), k);
  hemiLight.groundColor.lerp(tmpColor.setHex(cfg.hemi.ground), k);
  windowKey.intensity = THREE.MathUtils.lerp(windowKey.intensity, cfg.windowKey.intensity, k);
  windowKey.color.lerp(tmpColor.setHex(cfg.windowKey.color), k);
  ceilingFill.intensity = THREE.MathUtils.lerp(ceilingFill.intensity, cfg.ceilingFill.intensity, k);
  deskWarm1.intensity = THREE.MathUtils.lerp(deskWarm1.intensity, cfg.deskWarm.intensity, k);
  deskWarm2.intensity = THREE.MathUtils.lerp(deskWarm2.intensity, cfg.deskWarm.intensity, k);
  tableLampLight.intensity = THREE.MathUtils.lerp(tableLampLight.intensity, cfg.tableLamp.intensity, k);
  mushroomLampLight.intensity = THREE.MathUtils.lerp(mushroomLampLight.intensity, cfg.mushroomLamp.intensity, k);
  hallwayFill.intensity = THREE.MathUtils.lerp(hallwayFill.intensity, cfg.hallwayFill.intensity, k);
  updateEmissives(cfg, k);

  // 3) Interactive Changhong sliding door smooth glide
  if (slidingDoorLeaf) {
    slidingDoorLeaf.position.x = THREE.MathUtils.lerp(slidingDoorLeaf.position.x, doorTargetX, Math.min(1, dt * 6.0));
  }

  // 4) Subtle organic room motion (Bauhaus hanging mobile sway + 3D printer head gentle pass)
  if (hangingMobile) {
    hangingMobile.rotation.y = Math.sin(elapsed * 0.55) * 0.22;
    hangingMobile.rotation.z = Math.sin(elapsed * 0.85) * 0.025;
  }
  if (printerHead) {
    printerHead.position.x = printerHeadBaseX + Math.sin(elapsed * 0.9) * 0.065;
  }

  // 5) Update 3D projected dimension badges & hotspot pins (hide pins attached to cut-away walls!)
  const hudHidden = document.body.classList.contains('hud-hidden');
  dimBadges.forEach(({ el, pos }) => {
    if (!dimGroup.visible || hudHidden) {
      el.style.display = 'none';
      return;
    }
    const sc = projectToScreen(pos);
    if (!sc || sc.x < 10 || sc.x > window.innerWidth - 10 || sc.y < 10 || sc.y > window.innerHeight - 10) {
      el.style.display = 'none';
    } else {
      el.style.display = 'block';
      el.style.left = `${sc.x}px`;
      el.style.top = `${sc.y}px`;
    }
  });

  hotspotPins.forEach(({ el, pos, wall }) => {
    if (!hotspotsVisible || hudHidden || (wall && hiddenWalls[wall])) {
      el.style.display = 'none';
      return;
    }
    const sc = projectToScreen(pos);
    if (!sc || sc.x < 24 || sc.x > window.innerWidth - 24 || sc.y < 68 || sc.y > window.innerHeight - 86) {
      el.style.display = 'none';
    } else {
      el.style.display = 'flex';
      el.style.left = `${sc.x}px`;
      el.style.top = `${sc.y}px`;
    }
  });

  renderer.render(scene, camera);
  if (roomModel && !window.__ROOM_READY__) {
    renderedFrames++;
    if (renderedFrames >= 30) {
      window.__ROOM_READY__ = true;
    }
  }
}

animate();
