import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { BusController, BusState } from './animation/BusController';
import { SceneAnimator } from './animation/SceneAnimator';
import { buildBus } from './builders/buildBus';
import { buildBusStop } from './builders/buildBusStop';
import { buildForest } from './builders/buildForest';
import { buildGround } from './builders/buildGround';
import { buildStreetLamp } from './builders/buildStreetLamp';
import { buildTotoro } from './builders/buildTotoro';
import { buildUmbrella } from './builders/buildUmbrella';
import { createGlobalShaderUniforms, QAViewId, SCENE_SPEC } from './config/sceneSpec';
import { AmbientAudio } from './effects/AmbientAudio';
import { FireflySystem } from './effects/FireflySystem';
import { RainSystem } from './effects/RainSystem';
import { OverlayHUD } from './ui/OverlayHUD';

const CozyFilmShader = {
  uniforms: {
    tDiffuse: { value: null },
    uDarkness: { value: 0.24 },
    uOffset: { value: 1.02 },
    uWarmTint: { value: new THREE.Color('#ffdfa4') },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uDarkness;
    uniform float uOffset;
    uniform vec3 uWarmTint;
    varying vec2 vUv;
    void main() {
      vec4 tex = texture2D(tDiffuse, vUv);
      vec2 uv = (vUv - vec2(0.5)) * vec2(uOffset);
      float vig = clamp(1.0 - dot(uv, uv) * uDarkness, 0.0, 1.0);
      // 轻柔吉卜力电影中心暖调微光，整体画面更温润治愈
      float centerGlow = clamp(1.0 - dot(uv * 1.05, uv * 1.05), 0.0, 1.0);
      vec3 col = tex.rgb;
      float luma = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(col, col * uWarmTint * 1.08, centerGlow * 0.18 * smoothstep(0.04, 0.45, luma));
      col *= mix(0.72, 1.03, vig);
      gl_FragColor = vec4(col, tex.a);
    }
  `,
};

type ExtraQAId =
  | QAViewId
  | 'zoomout'
  | 'bus_stop'
  | 'bus_board'
  | 'bus_depart'
  | 'lamp_off'
  | 'sign_sway'
  | 'totoro_grin'
  | 'lotus_leaf';

declare global {
  interface Window {
    __TOTORO_QA__?: {
      setView: (viewId: ExtraQAId, t?: number) => void;
      setFreeTime: () => void;
      triggerBus: () => void;
      toggleLamp: () => boolean;
      triggerSignSway: () => void;
      getStats: () => {
        drawCalls: number;
        triangles: number;
        errors: string[];
        view: string;
        busState: BusState;
        lampOn: boolean;
        signAngle: number;
      };
    };
  }
}

const runtimeErrors: string[] = [];
window.addEventListener('error', (e) => runtimeErrors.push(e.message));
window.addEventListener('unhandledrejection', (e) => runtimeErrors.push(String(e.reason)));

function main() {
  const container = document.getElementById('app')!;
  const globals = createGlobalShaderUniforms();

  // 1. 深靛暮夜森林场景与雾气
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#0c1728');
  scene.fog = new THREE.FogExp2(SCENE_SPEC.colors.fog, SCENE_SPEC.colors.fogDensity);

  // 2. 相机与渲染器
  const width = window.innerWidth;
  const height = window.innerHeight;
  const camera = new THREE.PerspectiveCamera(
    SCENE_SPEC.camera.fov,
    width / height,
    SCENE_SPEC.camera.near,
    SCENE_SPEC.camera.far
  );
  camera.position.set(...SCENE_SPEC.camera.position);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance',
  });
  const pixelRatio = Math.min(window.devicePixelRatio, 2);
  renderer.setPixelRatio(pixelRatio);
  renderer.setSize(width, height);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.10;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.info.autoReset = false;
  container.appendChild(renderer.domElement);

  // 3. 后处理管线（温柔胶片泛光 + 暖调暗角）
  const renderTarget = new THREE.WebGLRenderTarget(width, height, {
    type: THREE.HalfFloatType,
    samples: 4,
  });
  const composer = new EffectComposer(renderer, renderTarget);
  composer.setPixelRatio(pixelRatio);
  composer.setSize(width, height);

  composer.addPass(new RenderPass(scene, camera));

  const bloomPass = new UnrealBloomPass(new THREE.Vector2(width, height), 0.44, 0.68, 0.86);
  composer.addPass(bloomPass);
  composer.addPass(new ShaderPass(CozyFilmShader));
  composer.addPass(new OutputPass());

  // 4. 默认完全自由 360° 轨道控制器（拉远至 18m 无遮挡，支持平移与缩放）
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enablePan = true;
  controls.panSpeed = 0.75;
  controls.rotateSpeed = 0.85;
  controls.zoomSpeed = 0.9;
  controls.minAzimuthAngle = -Infinity;
  controls.maxAzimuthAngle = Infinity;
  controls.minPolarAngle = 0.12;
  controls.maxPolarAngle = Math.PI * 0.492;
  controls.minDistance = 1.6;
  controls.maxDistance = 18.0;
  controls.target.set(...SCENE_SPEC.camera.target);
  controls.update();

  // 5. 构建场景实体（含温馨暖光班车、萤火虫氛围与可交互路灯/站牌/水洼/雨具切换）
  const hemiLight = new THREE.HemisphereLight('#6c90bc', '#192434', 1.02);
  scene.add(hemiLight);

  const ground = buildGround(globals);
  scene.add(ground.root);
  scene.add(buildForest(globals));

  const busStop = buildBusStop(globals);
  scene.add(busStop.root);

  const totoro = buildTotoro(globals);
  scene.add(totoro.root);
  scene.add(totoro.chibiGroup);

  const umbrella = buildUmbrella(globals);
  totoro.umbrellaAnchor.add(umbrella.root);

  const lamp = buildStreetLamp(globals);
  scene.add(lamp.root);

  const bus = buildBus(globals);
  scene.add(bus.root);

  const rainSystem = new RainSystem(globals, umbrella);
  scene.add(rainSystem.group);

  const fireflySystem = new FireflySystem(globals, pixelRatio);
  scene.add(fireflySystem.points);

  const animator = new SceneAnimator(totoro, umbrella, lamp, busStop, globals);
  const audio = new AmbientAudio();

  // 6. 极简 HUD 与班车进站控制器
  let hud: OverlayHUD;

  const busController = new BusController(scene, bus, totoro, umbrella, globals, {
    onStateChange: (state) => {
      if (!hud) return;
      switch (state) {
        case 'idle':
          hud.setBusButtonState('进站', false);
          break;
        case 'approaching':
        case 'door_opening':
          hud.setBusButtonState('班车进站中...', true);
          break;
        case 'boarding':
          hud.setBusButtonState('龙猫上车中...', true);
          break;
        case 'door_closing':
        case 'departing':
          hud.setBusButtonState('发车驶离中...', true);
          break;
        case 'departed':
          hud.setBusButtonState('重新等车', false);
          break;
      }
    },
    onBusSoundUpdate: (active, busX, speedNorm) => {
      audio.updateBusSound(active, busX, speedNorm);
    },
    onBusBrakeOrDoor: (kind) => {
      audio.playBusBrakeOrDoor(kind);
    },
    onTotoroStep: (onWoodFloor) => {
      audio.playTotoroFootstep(onWoodFloor);
    },
    onChibiStep: (onWoodFloor) => {
      audio.playChibiStep(onWoodFloor);
    },
  });

  const triggerChibiHopInteraction = () => {
    if (busController.isControllingCharacters()) return;
    animator.triggerChibiHop();
    audio.playChibiSqueak();
  };

  hud = new OverlayHUD({
    onBusAction: () => {
      const st = busController.getState();
      if (st === 'idle') {
        audio.playBusArrivalChime();
        busController.startArrival();
      } else if (st === 'departed') {
        busController.reset();
      }
    },
  });

  // 7. 3D 交互射线检测：点击路灯开关灯、点击站牌摇晃、点击伞/荷叶切换、点击龙猫蹦跳大笑、点击小龙猫蹦跳、点击水洼起涟漪
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const lampTargets = [...lamp.interactiveMeshes];
  const busStopTargets = [...busStop.interactiveMeshes];
  const totoroTargets = [...totoro.interactiveMeshes];
  const umbrellaTargets = [...umbrella.interactiveMeshes];
  const chibiTargets = [...totoro.chibiInteractiveMeshes];
  const allHoverTargets = [
    ...lampTargets,
    ...busStopTargets,
    ...chibiTargets,
    ...umbrellaTargets,
    ...totoroTargets,
  ];

  let rippleSlot = 0;
  const isInsidePuddleArea = (x: number, z: number) => {
    const heroD = Math.hypot((x + 0.10) / 1.95, (z - 1.15) / 1.05);
    const busD = Math.hypot((x + 1.80) / 0.95, (z - 0.88) / 0.55);
    return heroD < 1.15 || busD < 1.15;
  };
  const spawnPuddleRipple = (x: number, z: number, strength = 1.0) => {
    globals.uClickRipples.value[rippleSlot].set(x, z, globals.uTime.value, strength);
    rippleSlot = (rippleSlot + 1) % 4;
  };

  let downPos = { x: 0, y: 0 };
  let isPointerDown = false;
  let lastHoverCheck = 0;

  const setPointerFromEvent = (e: PointerEvent) => {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
  };

  renderer.domElement.addEventListener('pointerdown', (e) => {
    isPointerDown = true;
    downPos = { x: e.clientX, y: e.clientY };
  });

  renderer.domElement.addEventListener('pointermove', (e) => {
    if (isPointerDown) return;
    const now = performance.now();
    if (now - lastHoverCheck < 55) return;
    lastHoverCheck = now;
    setPointerFromEvent(e);
    const hits = raycaster.intersectObjects(allHoverTargets, false);
    if (hits.length > 0) {
      renderer.domElement.style.cursor = 'pointer';
      return;
    }
    const groundHits = raycaster.intersectObject(ground.groundMesh, false);
    if (groundHits.length > 0 && isInsidePuddleArea(groundHits[0].point.x, groundHits[0].point.z)) {
      renderer.domElement.style.cursor = 'pointer';
      return;
    }
    renderer.domElement.style.cursor = 'grab';
  });

  renderer.domElement.addEventListener('pointerup', (e) => {
    isPointerDown = false;
    const moved = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
    if (moved > 6) return;
    setPointerFromEvent(e);

    // 优先检测离相机最近的可点击物体（路灯、站牌随时可点击；龙猫仅在站台等车时点击）
    const activeTargets = busController.isControllingCharacters()
      ? [...lampTargets, ...busStopTargets]
      : allHoverTargets;
    const hits = raycaster.intersectObjects(activeTargets, false);
    if (hits.length > 0) {
      const hitObj = hits[0].object;
      if (lampTargets.includes(hitObj)) {
        const nowOn = animator.toggleLamp();
        audio.playLampSwitch(nowOn);
        return;
      }
      if (busStopTargets.includes(hitObj)) {
        animator.triggerSignSway(1.0);
        audio.playSignSway();
        return;
      }
      if (!busController.isControllingCharacters()) {
        if (chibiTargets.includes(hitObj)) {
          triggerChibiHopInteraction();
          return;
        }
        if (umbrellaTargets.includes(hitObj)) {
          const next = umbrella.getMode() === 'umbrella' ? 'leaf' : 'umbrella';
          umbrella.setMode(next);
          animator.triggerPropSwap();
          rainSystem.triggerUmbrellaBurst();
          audio.playPropSwap(next === 'leaf');
          return;
        }
        if (totoroTargets.includes(hitObj)) {
          animator.triggerTotoroHopAndGrin();
          rainSystem.triggerUmbrellaBurst();
          audio.playUmbrellaShakeSplash();
          audio.playTotoroGrinHop();
          return;
        }
      }
    }

    // 点击下方水洼激起真实扩散水波涟漪 + 清脆水滴声
    const groundHits = raycaster.intersectObject(ground.groundMesh, false);
    if (groundHits.length > 0) {
      const pt = groundHits[0].point;
      if (isInsidePuddleArea(pt.x, pt.z)) {
        spawnPuddleRipple(pt.x, pt.z, 1.0);
        audio.playWaterPlop();
      }
    }
  });

  // 8. QA 自动验收与 URL 参数支持
  const qaStatsEl = document.createElement('pre');
  qaStatsEl.id = 'qa-stats';
  qaStatsEl.style.cssText =
    'position:fixed;left:0;top:0;width:1px;height:1px;overflow:hidden;opacity:0.005;pointer-events:none;margin:0;';
  container.appendChild(qaStatsEl);

  let qaMode = false;
  let qaFixedTime = 3.5;
  let activeView = 'free';

  const updateQaStatsDom = () => {
    const calls = renderer.info.render.calls;
    const tris = renderer.info.render.triangles;
    const lampOn = animator.isLampOn();
    const signAngle = Number(animator.getSignAngle().toFixed(3));
    const json = JSON.stringify({
      view: activeView,
      busState: busController.getState(),
      lampOn,
      signAngle,
      drawCalls: calls,
      triangles: tris,
      errors: runtimeErrors,
    });
    qaStatsEl.textContent = json;
    qaStatsEl.setAttribute('data-stats', json);
    if (qaMode) {
      document.title = `QA:${activeView}|dc=${calls}|tri=${tris}|lamp=${lampOn ? 1 : 0}|sign=${signAngle}|err=${runtimeErrors.length}`;
    }
  };

  const setQAView = (viewId: ExtraQAId, t = 3.5) => {
    qaMode = true;
    qaFixedTime = t;
    activeView = viewId;
    hud.setVisible(false);
    controls.enableDamping = false;
    animator.setLampOn(true, true);
    animator.setSignSwayPreview(0, 0);
    animator.setTotoroGrinPreview(-1, 0);
    umbrella.setMode('umbrella');
    globals.uClickRipples.value.forEach((v) => v.set(0, 0, -99, 0));

    if (viewId === 'zoomout') {
      busController.reset();
      camera.fov = 40;
      camera.position.set(0.0, 2.35, 14.2);
      controls.target.set(0.0, 1.35, 0.2);
    } else if (viewId === 'bus_stop') {
      busController.jumpToSnapshot('bus_stop');
      camera.fov = 42;
      camera.position.set(0.55, 1.85, 9.2);
      controls.target.set(1.15, 1.35, 0.9);
    } else if (viewId === 'bus_board') {
      busController.jumpToSnapshot('bus_board');
      camera.fov = 42;
      camera.position.set(0.65, 1.85, 8.4);
      controls.target.set(1.35, 1.25, 0.8);
    } else if (viewId === 'bus_depart') {
      busController.jumpToSnapshot('bus_depart');
      camera.fov = 42;
      camera.position.set(-0.2, 1.78, 8.2);
      controls.target.set(-0.4, 1.35, 1.4);
    } else if (viewId === 'lamp_off') {
      busController.reset();
      animator.setLampOn(false, true);
      const spec = SCENE_SPEC.qaViews.V1;
      camera.fov = spec.fov;
      camera.position.set(...spec.position);
      controls.target.set(...spec.target);
    } else if (viewId === 'sign_sway') {
      busController.reset();
      animator.setSignSwayPreview(0.24, 0.06);
      const spec = SCENE_SPEC.qaViews.V3;
      camera.fov = spec.fov;
      camera.position.set(...spec.position);
      controls.target.set(...spec.target);
    } else if (viewId === 'totoro_grin') {
      busController.reset();
      animator.setTotoroGrinPreview(1.0, 0.30);
      const spec = SCENE_SPEC.qaViews.V2;
      camera.fov = spec.fov;
      camera.position.set(0.0, 1.65, 2.75);
      controls.target.set(0.0, 1.58, 0.0);
    } else if (viewId === 'lotus_leaf') {
      busController.reset();
      umbrella.setMode('leaf');
      globals.uClickRipples.value[0].set(0.12, 1.12, qaFixedTime - 0.55, 1.0);
      const spec = SCENE_SPEC.qaViews.V1;
      camera.fov = spec.fov;
      camera.position.set(...spec.position);
      controls.target.set(...spec.target);
    } else {
      busController.reset();
      const spec = SCENE_SPEC.qaViews[viewId];
      if (!spec) return;
      camera.fov = spec.fov;
      camera.position.set(...spec.position);
      controls.target.set(...spec.target);
    }

    camera.updateProjectionMatrix();
    controls.update();

    animator.update(qaFixedTime, 0, true, busController.isControllingCharacters());
    rainSystem.update(qaFixedTime, 0);
    renderer.info.reset();
    composer.render();
    updateQaStatsDom();
  };

  window.__TOTORO_QA__ = {
    setView: setQAView,
    setFreeTime: () => {
      qaMode = false;
      controls.enableDamping = true;
      hud.setVisible(true);
    },
    triggerBus: () => busController.startArrival(),
    toggleLamp: () => animator.toggleLamp(),
    triggerSignSway: () => animator.triggerSignSway(1.0),
    getStats: () => ({
      drawCalls: renderer.info.render.calls,
      triangles: renderer.info.render.triangles,
      errors: [...runtimeErrors],
      view: activeView,
      busState: busController.getState(),
      lampOn: animator.isLampOn(),
      signAngle: animator.getSignAngle(),
    }),
  };

  const urlParams = new URLSearchParams(window.location.search);
  const qaParam = urlParams.get('qa') as ExtraQAId | null;
  const tParam = parseFloat(urlParams.get('t') ?? '3.5');
  if (
    qaParam &&
    (qaParam in SCENE_SPEC.qaViews ||
      qaParam === 'zoomout' ||
      qaParam === 'bus_stop' ||
      qaParam === 'bus_board' ||
      qaParam === 'bus_depart' ||
      qaParam === 'lamp_off' ||
      qaParam === 'sign_sway' ||
      qaParam === 'totoro_grin' ||
      qaParam === 'lotus_leaf')
  ) {
    setQAView(qaParam, Number.isFinite(tParam) ? tParam : 3.5);
  }

  // 9. 窗口自适应
  window.addEventListener('resize', () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const pr = Math.min(window.devicePixelRatio, 2);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(pr);
    renderer.setSize(w, h);
    composer.setPixelRatio(pr);
    composer.setSize(w, h);
    bloomPass.setSize(w, h);
    fireflySystem.setPixelRatio(pr);
  });

  // 10. 主渲染循环
  const clock = new THREE.Clock();

  const animate = () => {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);

    if (qaMode) {
      animator.update(qaFixedTime, 0, true, busController.isControllingCharacters());
      rainSystem.update(qaFixedTime, 0);
      renderer.info.reset();
      composer.render();
      updateQaStatsDom();
      return;
    }

    const elapsed = clock.elapsedTime;
    controls.target.x = THREE.MathUtils.clamp(controls.target.x, -10.0, 10.0);
    controls.target.y = THREE.MathUtils.clamp(controls.target.y, 0.3, 4.5);
    controls.target.z = THREE.MathUtils.clamp(controls.target.z, -6.0, 8.0);
    controls.update();

    busController.update(dt);
    animator.update(elapsed, dt, false, busController.isControllingCharacters());
    rainSystem.update(elapsed, dt);

    renderer.info.reset();
    composer.render();
  };

  animate();
}

main();
