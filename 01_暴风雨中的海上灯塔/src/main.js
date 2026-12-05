import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

import { createOceanSystem } from './scene/ocean.js';
import { createStormSystem } from './scene/storm.js';
import { createLighthouseBeam } from './scene/lighthouse.js';
import { createLightingRig, buildNightEnvironmentMap } from './scene/lighting.js';
import { createInteriorFX } from './scene/interior.js';
import { loadUnifiedWorld } from './scene/world.js';
import { createCameraTour } from './animation/cameraTour.js';
import { createFreeController } from './controls/freeController.js';
import { createStormAudio } from './audio/stormAudio.js';
import { initControls } from './ui/controls.js';

function computeInteriorFactor(p) {
  const inX = THREE.MathUtils.smoothstep(p.x, 4.4, 5.4) * (1.0 - THREE.MathUtils.smoothstep(p.x, 14.8, 15.6));
  const inZ = THREE.MathUtils.smoothstep(p.z, -0.8, 0.0) * (1.0 - THREE.MathUtils.smoothstep(p.z, 4.9, 6.2));
  const inY = THREE.MathUtils.smoothstep(p.y, 10.3, 10.8) * (1.0 - THREE.MathUtils.smoothstep(p.y, 13.8, 14.6));
  return THREE.MathUtils.clamp(inX * inZ * inY, 0, 1);
}

async function bootstrap() {
  const canvas = document.getElementById('scene-canvas');
  const loadingOverlay = document.getElementById('loading-overlay');
  const loaderFill = document.getElementById('loader-bar-fill');
  const loaderStatus = document.getElementById('loader-status');
  const tooltipEl = document.getElementById('interact-tooltip');
  const toastEl = document.getElementById('action-toast');

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add('hidden'), 2600);
  }

  // --- Renderer + ACES Filmic Tone Mapping ---
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'high-performance',
    preserveDrawingBuffer: true,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.04;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  // --- Scene, Dark Stormy Night Environment Map & Atmospheric Fog ---
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x081322);
  scene.environment = buildNightEnvironmentMap(renderer);
  scene.environmentIntensity = 0.56;

  const fog = new THREE.FogExp2(0x081322, 0.0075);
  scene.fog = fog;

  const camera = new THREE.PerspectiveCamera(48, 16 / 9, 0.15, 480);

  // --- Subtle Selective Cinematic Bloom Post-Processing ---
  const composer = new EffectComposer(renderer);
  const renderPass = new RenderPass(scene, camera);
  const bloomPass = new UnrealBloomPass(new THREE.Vector2(1280, 720), 0.24, 0.44, 1.08);
  const outputPass = new OutputPass();
  composer.addPass(renderPass);
  composer.addPass(bloomPass);
  composer.addPass(outputPass);

  let useBloom = true;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(1, Math.floor(rect.width || window.innerWidth));
    const h = Math.max(1, Math.floor(rect.height || window.innerHeight));
    renderer.setSize(w, h, false);
    composer.setSize(w, h);
    bloomPass.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);

  // --- Build All Unified World Systems ---
  const ocean = createOceanSystem(scene);
  const storm = createStormSystem(scene);
  const beam = createLighthouseBeam(scene);
  const lighting = createLightingRig(scene);
  const interiorFX = createInteriorFX(scene);
  const tour = createCameraTour(camera);
  const audio = createStormAudio();

  const freeCtrl = createFreeController(camera, canvas, {
    onTakeover() {
      freeCtrl.syncTarget(tour.getCurrentLook());
      tour.setPlaying(false);
      showToast('🖱️ 自由视角 · 左键拖拽旋转 · 右键拖拽平移 · 滚轮缩放 · 双击聚焦');
    },
  });

  storm.setOnThunder((intensity) => audio.triggerThunder(intensity));

  // Load real Blender GLB models
  const world = await loadUnifiedWorld(scene, interiorFX.rainWindowMat, (pct, msg) => {
    loaderFill.style.width = `${Math.round(pct * 100)}%`;
    loaderStatus.textContent = msg;
  });

  // Wire HUD & Director Controls
  const controls = initControls({
    tour,
    freeCtrl,
    audio,
    storm,
    beam,
    lighting,
    world,
    showToast,
    onAspectChange() {
      requestAnimationFrame(resize);
    },
    onQualityChange(level) {
      if (level === 'high') {
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.shadowMap.enabled = true;
        storm.setRainDensity(1.0);
        useBloom = true;
      } else if (level === 'medium') {
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
        renderer.shadowMap.enabled = true;
        storm.setRainDensity(0.75);
        useBloom = true;
      } else {
        renderer.setPixelRatio(1.0);
        renderer.shadowMap.enabled = false;
        storm.setRainDensity(0.45);
        useBloom = false;
      }
      resize();
    },
  });

  // --- Direct 3D Object Click-to-Interact Raycaster ---
  const raycaster = new THREE.Raycaster();
  const pointerNDC = new THREE.Vector2();
  let hoveredInteract = null;

  function pickInteractable(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNDC, camera);
    const hits = raycaster.intersectObjects(world.interactables, false);
    if (hits.length > 0 && hits[0].distance < 22) {
      return hits[0].object.userData.interact || null;
    }
    return null;
  }

  canvas.addEventListener('pointermove', (e) => {
    if (e.buttons !== 0) {
      tooltipEl.classList.add('hidden');
      canvas.classList.remove('interact-hover');
      return;
    }
    const hit = pickInteractable(e.clientX, e.clientY);
    hoveredInteract = hit;
    if (hit) {
      canvas.classList.add('interact-hover');
      tooltipEl.textContent = hit.label;
      tooltipEl.style.left = `${e.clientX}px`;
      tooltipEl.style.top = `${e.clientY}px`;
      tooltipEl.classList.remove('hidden');
    } else {
      canvas.classList.remove('interact-hover');
      tooltipEl.classList.add('hidden');
    }
  });

  canvas.addEventListener('click', (e) => {
    if (freeCtrl.wasDragged()) return;
    const hit = hoveredInteract || pickInteractable(e.clientX, e.clientY);
    if (!hit) return;

    if (hit.type === 'door') {
      const open = world.toggleDoor();
      showToast(open ? '🚪 木门已敞开' : '🚪 木门已关闭');
    } else if (hit.type === 'stove') {
      lighting.stokeFire();
      showToast('🔥 已向铸铁壁炉拨火添柴，炉火更旺');
    } else if (hit.type === 'table_lantern') {
      const on = lighting.toggleTableLantern();
      world.setTableLanternVisual(on);
      interiorFX.setTableLanternHalo(on);
      showToast(on ? '🏮 茶几黄铜提灯已点亮' : '🏮 茶几黄铜提灯已熄灭');
    } else if (hit.type === 'pendant') {
      const on = lighting.togglePendant();
      world.setPendantVisual(on);
      interiorFX.setPendantHalo(on);
      showToast(on ? '💡 屋顶复古吊灯已开启' : '💡 屋顶复古吊灯已关闭');
    } else if (hit.type === 'radio') {
      const on = audio.toggleRadio();
      world.setRadioVisual(on);
      controls.syncAudioButton();
      showToast(on ? '📻 老式电子管收音机已开启' : '📻 老式电子管收音机已关闭');
    } else if (hit.type === 'telescope') {
      freeCtrl.disable();
      tour.setPreset('window_closeup', false);
      showToast('🔭 移至望远镜旁，透过雨窗观察暴风海面');
    }
  });

  // Double-click anywhere on the 3D scene to smoothly orbit around that exact spot!
  canvas.addEventListener('dblclick', (e) => {
    const rect = canvas.getBoundingClientRect();
    pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNDC, camera);
    const hits = raycaster.intersectObject(world.group, true);
    if (hits.length > 0 && hits[0].distance < 110) {
      freeCtrl.focusOnPoint(hits[0].point);
      tour.setPlaying(false);
      showToast('🎯 已聚焦旋转中心 · 鼠标左键拖拽即可 360° 环绕观察');
    }
  });

  // URL query parameters for clean direct captures / presets / modes
  const params = new URLSearchParams(window.location.search);
  if (params.get('aspect') === 'vertical') {
    controls.setVerticalMode(true);
    resize();
  }
  if (params.get('ui') === '0') {
    controls.setUIHidden(true);
    const restoreBtn = document.getElementById('btn-show-ui');
    if (restoreBtn) restoreBtn.classList.add('hidden');
  }
  if (params.get('panel') === '1') {
    document.getElementById('director-panel').classList.remove('hidden');
  }
  const initialPreset = params.get('preset');
  if (initialPreset) {
    tour.setPreset(initialPreset, true);
  }
  const initialTime = params.get('t');
  if (initialTime !== null && !Number.isNaN(parseFloat(initialTime))) {
    tour.seek(parseFloat(initialTime));
    tour.setPlaying(false);
  }
  if (params.get('lightning') === '1') {
    storm.triggerLightning(initialPreset === 'interior' ? 1 : 0, 1.15);
  }

  window.__LIGHTHOUSE_APP__ = {
    scene,
    camera,
    renderer,
    tour,
    freeCtrl,
    storm,
    beam,
    lighting,
    world,
    controls,
  };

  loadingOverlay.classList.add('hidden');

  // --- Main Render Loop ---
  const clock = new THREE.Clock();
  let elapsed = 2.4;

  function stepFrame(dt) {
    const clampedDt = Math.min(dt, 0.05);
    elapsed += clampedDt;

    if (freeCtrl.isActive()) {
      freeCtrl.update(clampedDt);
    } else {
      tour.update(clampedDt, elapsed);
      // Keep OrbitControls target continuously synced to active tour/preset lookAt so grabbing the mouse has ZERO jump!
      freeCtrl.orbit.target.copy(tour.getCurrentLook());
    }

    const interiorFactor = computeInteriorFactor(camera.position);

    beam.setLockAngle(freeCtrl.isActive() ? null : tour.getBeamLock());
    beam.update(elapsed, clampedDt);

    storm.update(elapsed, clampedDt, camera.position);
    const lightningIntensity = storm.getLightningIntensity();

    const fogDensity = THREE.MathUtils.lerp(0.0076, 0.0046, interiorFactor);
    fog.density = fogDensity;

    // Smoothly dial bloom & exposure down inside so indoor lamps stay velvety golden-warm with zero white glare!
    bloomPass.strength = THREE.MathUtils.lerp(0.24, 0.12, interiorFactor);
    renderer.toneMappingExposure = THREE.MathUtils.lerp(1.12, 1.04, interiorFactor);

    ocean.uniforms.uLightningPos.value.copy(storm.getActiveLightningPos());
    ocean.update(elapsed, clampedDt, beam.getBeamDir(), lightningIntensity, fogDensity);
    world.update(elapsed, clampedDt, ocean.evaluateWaveHeight, ocean.evaluateWaveNormal);
    lighting.update(elapsed, clampedDt, lightningIntensity, interiorFactor);
    interiorFX.update(elapsed, clampedDt, lightningIntensity, lighting.getFireMultiplier());
    audio.update(interiorFactor, elapsed);
    controls.updateHUD();
  }

  function animate() {
    requestAnimationFrame(animate);
    stepFrame(clock.getDelta());
    if (useBloom) {
      composer.render();
    } else {
      renderer.render(scene, camera);
    }
  }
  animate();
}

bootstrap().catch((err) => {
  console.error('Failed to initialize Lighthouse Storm:', err);
  const st = document.getElementById('loader-status');
  if (st) st.textContent = `加载出错：${err.message}`;
});
