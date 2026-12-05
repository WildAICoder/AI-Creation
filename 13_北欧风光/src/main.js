import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { createSkySystem } from './shaders/skyShader.js';
import { createAuroraSystem } from './shaders/auroraShader.js';
import { createPlanarWaterSystem } from './shaders/waterShader.js';
import { loadNordicScene } from './scene/loadModel.js';
import { createPostProcessing } from './scene/postprocessing.js';
import { CAMERA_SHOTS, createCameraDirector } from './scene/cameraDirector.js';
import { createNordicAudio } from './scene/nordicAudio.js';
import { sharedUniforms } from './scene/materialEnhancers.js';

// ==============================================================================
// 1. RENDERER, SCENE, ATMOSPHERIC MIST & CAMERA INITIALIZATION
// ==============================================================================

const container = document.getElementById('app');

const renderer = new THREE.WebGLRenderer({
  antialias: true,
  powerPreference: 'high-performance',
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.02;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement);

const scene = new THREE.Scene();
// Rich arctic midnight-blue mist so distant peaks keep craggy snow detail without looking washed out
const FOG_COLOR = new THREE.Color('#0b1e34');
const FOG_DENSITY = 0.0049;
scene.background = new THREE.Color('#020918');
scene.fog = new THREE.FogExp2(FOG_COLOR, FOG_DENSITY);

const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.25, 1400);
camera.position.set(13.0, 6.6, 24.4);

const controls = new OrbitControls(camera, renderer.domElement);

// ==============================================================================
// 2. SKY DOME, TWINKLING STARS, CRESCENT MOON, AURORA & PLANAR MIRROR WATER
// ==============================================================================

const skySystem = createSkySystem(scene, renderer);
const auroraSystem = createAuroraSystem(scene);
const waterSystem = createPlanarWaterSystem({
  renderer,
  scene,
  moonDir: skySystem.moonDir,
  fogColor: FOG_COLOR,
  fogDensity: FOG_DENSITY,
});

// ==============================================================================
// 3. REFERENCE-MATCHED COLD-VS-WARM NORDIC WINTER LIGHTING RIG
// ==============================================================================

// Rich nocturnal arctic sapphire hemisphere sky & deep-blue snowy ground bounce (never crushed black)
const hemiLight = new THREE.HemisphereLight('#5c88cc', '#152942', 0.62);
scene.add(hemiLight);

// Sculptural 3/4 cross-key moonlight from upper-left so snowy crags & mountain ridges read clearly against twilight shadows!
const moonLight = new THREE.DirectionalLight('#b0d2ff', 1.18);
moonLight.position.set(-92, 115, 68);
moonLight.castShadow = true;
moonLight.shadow.mapSize.set(2048, 2048);
moonLight.shadow.camera.left = -88;
moonLight.shadow.camera.right = 88;
moonLight.shadow.camera.top = 88;
moonLight.shadow.camera.bottom = -88;
moonLight.shadow.camera.near = 20;
moonLight.shadow.camera.far = 340;
moonLight.shadow.bias = -0.0005;
moonLight.shadow.normalBias = 0.032;
scene.add(moonLight);

// Balanced opposite skylight fill so left mountain crags & forest silhouettes preserve deep-blue detail
const alpineFillLight = new THREE.DirectionalLight('#5c8ecc', 0.40);
alpineFillLight.position.set(82, 74, 102);
scene.add(alpineFillLight);

// Subtle emerald-green aurora overhead kiss on snow ridges & spruce tips
const auroraFillLight = new THREE.DirectionalLight('#18eba8', 0.24);
auroraFillLight.position.set(-10, 95, -90);
scene.add(auroraFillLight);

// Balanced cool moonlight fill along the forest snowdrift trail (velvety twilight blue, legible snow hollows)
const trailGlowLight = new THREE.PointLight('#76a6de', 4.0, 24.0, 1.55);
trailGlowLight.position.set(-15.5, 4.4, 69.0);
scene.add(trailGlowLight);

// ==============================================================================
// 4. SPARSE SLOW-DRIFTING WINTER SNOWFLAKES (GPU ANIMATED)
// ==============================================================================

function createSnowParticles() {
  const count = 600;
  const positions = new Float32Array(count * 3);
  const scales = new Float32Array(count);
  const seeds = new Float32Array(count);

  const areaX = 92;
  const areaY = 34;
  const areaZ = 140;

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * areaX + 2.0;
    positions[i * 3 + 1] = Math.random() * areaY;
    positions[i * 3 + 2] = (Math.random() - 0.5) * areaZ + 28.0;
    scales[i] = 1.2 + Math.random() * 2.0;
    seeds[i] = Math.random() * 100.0;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));

  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(renderer.getPixelRatio(), 2) },
      uBoxHeight: { value: areaY },
    },
    vertexShader: /* glsl */ `
      attribute float aScale;
      attribute float aSeed;
      uniform float uTime;
      uniform float uPixelRatio;
      uniform float uBoxHeight;
      varying float vAlpha;

      void main() {
        vec3 p = position;
        float fallSpeed = 0.6 + fract(aSeed * 0.37) * 0.5;
        p.y = mod(p.y - uTime * fallSpeed, uBoxHeight);
        p.x += sin(uTime * 0.42 + aSeed) * 1.4;
        p.z += cos(uTime * 0.36 + aSeed * 1.3) * 1.2;

        vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mvPos;

        float dist = max(-mvPos.z, 1.0);
        gl_PointSize = clamp(aScale * uPixelRatio * (48.0 / dist), 1.1, 7.5);

        float hFade = smoothstep(0.0, 2.5, p.y) * smoothstep(uBoxHeight, uBoxHeight - 4.0, p.y);
        float dFade = smoothstep(75.0, 12.0, dist) * smoothstep(1.4, 4.0, dist);
        vAlpha = hFade * dFade * 0.55;
      }
    `,
    fragmentShader: /* glsl */ `
      varying float vAlpha;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        if (d > 0.5) discard;
        gl_FragColor = vec4(0.86, 0.94, 1.0, smoothstep(0.5, 0.08, d) * vAlpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    fog: false,
  });

  const points = new THREE.Points(geo, mat);
  points.name = 'Snow_Particles';
  points.frustumCulled = false;
  scene.add(points);
  return points;
}

const snowParticles = createSnowParticles();

// ==============================================================================
// 5. POST-PROCESSING PIPELINE (REFINED UNREAL BLOOM + ACES OUTPUT)
// ==============================================================================

const postFX = createPostProcessing(renderer, scene, camera);
postFX.setBloomStrength(0.40);
postFX.bloomPass.threshold = 0.80;
postFX.bloomPass.radius = 0.62;

// ==============================================================================
// 6. CINEMA CAMERA DIRECTOR & MINIMALIST GLASS DOCK UI
// ==============================================================================

const state = {
  auroraIntensity: 1.22,
  auroraSpeed: 1.0,
  waveStrength: 1.0,
  bloomStrength: 0.40,
  snowEnabled: true,
  uiHidden: false,
};
auroraSystem.setIntensity(state.auroraIntensity);
skySystem.setAuroraIntensity(state.auroraIntensity);
sharedUniforms.uAuroraIntensity.value = state.auroraIntensity;

const fadeEl = document.getElementById('cinema-fade');
const shotTitleEl = document.getElementById('shot-title');
const shotSubEl = document.getElementById('shot-sub');
const uiLayerEl = document.getElementById('ui-layer');
const toastEl = document.getElementById('toast');
const btnModeCinema = document.getElementById('btn-mode-cinema');
const btnModeFree = document.getElementById('btn-mode-free');
const shotsGroupEl = document.getElementById('shots-group');
const tweakPanelEl = document.getElementById('tweak-panel');
const btnTweakToggle = document.getElementById('btn-tweak-toggle');

let toastTimer = null;
function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('visible'), 1600);
}

const shotButtons = [];
const shotProgressFills = [];

CAMERA_SHOTS.forEach((shot, idx) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'shot-btn' + (idx === 0 ? ' active' : '');
  btn.dataset.shot = String(idx);
  btn.innerHTML = `${shot.label}<span class="shot-progress"><span class="shot-progress-fill"></span></span>`;
  btn.addEventListener('click', () => {
    director.jumpToShot(idx, { instant: false });
  });
  shotsGroupEl.appendChild(btn);
  shotButtons.push(btn);
  shotProgressFills.push(btn.querySelector('.shot-progress-fill'));
});

function syncModeButtons(mode) {
  btnModeCinema?.classList.toggle('active', mode === 'cinema');
  btnModeFree?.classList.toggle('active', mode === 'free');
  if (mode === 'free') {
    if (shotTitleEl) shotTitleEl.textContent = '自由漫游模式 · Free Explore';
    if (shotSubEl) shotSubEl.textContent = '左键旋转 · 滚轮缩放 · 右键平移';
    shotProgressFills.forEach((el) => (el.style.width = '0%'));
  }
}

const director = createCameraDirector({
  camera,
  controls,
  onShotChange: (idx, shot) => {
    shotButtons.forEach((b, i) => b.classList.toggle('active', i === idx));
    shotProgressFills.forEach((el, i) => {
      if (i !== idx) el.style.width = '0%';
    });
    if (director.getMode() === 'cinema' && shot) {
      if (shotTitleEl) shotTitleEl.textContent = shot.title;
      if (shotSubEl) shotSubEl.textContent = shot.subtitle;
    }
  },
  onModeChange: (mode) => {
    syncModeButtons(mode);
    if (mode === 'cinema') {
      const idx = director.getActiveShotIndex();
      const shot = director.getShots()[idx];
      if (shot) {
        if (shotTitleEl) shotTitleEl.textContent = shot.title;
        if (shotSubEl) shotSubEl.textContent = shot.subtitle;
      }
    }
  },
  onFadeChange: (opacity) => {
    if (fadeEl) fadeEl.style.opacity = opacity.toFixed(3);
  },
  onProgressChange: (_globalPct, shotPct, idx) => {
    const fill = shotProgressFills[idx];
    if (fill) fill.style.width = `${Math.round(shotPct * 100)}%`;
  },
});

btnModeCinema?.addEventListener('click', () => director.setMode('cinema'));
btnModeFree?.addEventListener('click', () => director.setMode('free'));

let dragStart = null;
renderer.domElement.addEventListener('pointerdown', (e) => {
  if (director.getMode() === 'cinema') {
    dragStart = { x: e.clientX, y: e.clientY };
  }
});
renderer.domElement.addEventListener('pointermove', (e) => {
  if (!dragStart) return;
  if (Math.hypot(e.clientX - dragStart.x, e.clientY - dragStart.y) > 16) {
    dragStart = null;
    director.setMode('free');
    showToast('已切换至自由漫游');
  }
});
window.addEventListener('pointerup', () => {
  dragStart = null;
});

btnTweakToggle?.addEventListener('click', () => {
  const isCollapsed = tweakPanelEl.classList.toggle('collapsed');
  btnTweakToggle.classList.toggle('open', !isCollapsed);
  btnTweakToggle.textContent = isCollapsed ? '微调 ▴' : '收起 ▾';
});

const sliderAurora = document.getElementById('slider-aurora');
const valAurora = document.getElementById('val-aurora');
if (sliderAurora && valAurora) {
  sliderAurora.value = String(state.auroraIntensity);
  valAurora.textContent = state.auroraIntensity.toFixed(2);
  sliderAurora.addEventListener('input', (e) => {
    state.auroraIntensity = parseFloat(e.target.value);
    valAurora.textContent = state.auroraIntensity.toFixed(2);
    auroraSystem.setIntensity(state.auroraIntensity);
    skySystem.setAuroraIntensity(state.auroraIntensity);
    sharedUniforms.uAuroraIntensity.value = state.auroraIntensity;
  });
}

const sliderSpeed = document.getElementById('slider-speed');
const valSpeed = document.getElementById('val-speed');
sliderSpeed?.addEventListener('input', (e) => {
  state.auroraSpeed = parseFloat(e.target.value);
  valSpeed.textContent = state.auroraSpeed.toFixed(2);
  auroraSystem.setSpeed(state.auroraSpeed);
});

const sliderWave = document.getElementById('slider-wave');
const valWave = document.getElementById('val-wave');
sliderWave?.addEventListener('input', (e) => {
  state.waveStrength = parseFloat(e.target.value);
  valWave.textContent = state.waveStrength.toFixed(2);
});

const sliderBloom = document.getElementById('slider-bloom');
const valBloom = document.getElementById('val-bloom');
if (sliderBloom && valBloom) {
  sliderBloom.value = String(state.bloomStrength);
  valBloom.textContent = state.bloomStrength.toFixed(2);
  sliderBloom.addEventListener('input', (e) => {
    state.bloomStrength = parseFloat(e.target.value);
    valBloom.textContent = state.bloomStrength.toFixed(2);
    postFX.setBloomStrength(state.bloomStrength);
  });
}

const btnSnow = document.getElementById('btn-snow');
btnSnow?.addEventListener('click', () => {
  state.snowEnabled = !state.snowEnabled;
  snowParticles.visible = state.snowEnabled;
  btnSnow.classList.toggle('active', state.snowEnabled);
  btnSnow.textContent = state.snowEnabled ? '已开启' : '已关闭';
});

// Nordic ambient background soundtrack controller (`./nordic_aurora_bgm.mp3`)
const btnAudio = document.getElementById('btn-audio');
const sliderVolume = document.getElementById('slider-volume');
const valVolume = document.getElementById('val-volume');

const nordicAudio = createNordicAudio({
  url: './nordic_aurora_bgm.mp3',
  initialVolume: 0.65,
  onStateChange: ({ isPlaying, waitingForGesture }) => {
    if (!btnAudio) return;
    btnAudio.classList.toggle('playing', isPlaying);
    btnAudio.classList.toggle('pending', waitingForGesture && !isPlaying);
    btnAudio.textContent = isPlaying ? '♪ 音乐' : waitingForGesture ? '♪ 开启音乐' : '♪ 静音';
  },
});

btnAudio?.addEventListener('click', (e) => {
  e.stopPropagation();
  nordicAudio.toggle().then((playing) => {
    showToast(playing ? '背景音乐已开启' : '背景音乐已静音');
  });
});

sliderVolume?.addEventListener('input', (e) => {
  const v = parseFloat(e.target.value);
  if (valVolume) valVolume.textContent = `${Math.round(v * 100)}%`;
  nordicAudio.setVolume(v);
});

function toggleUI() {
  state.uiHidden = !state.uiHidden;
  uiLayerEl?.classList.toggle('ui-hidden', state.uiHidden);
  showToast(state.uiHidden ? '已隐藏界面 · 按 H 键恢复' : '已恢复界面');
}

window.addEventListener('keydown', (e) => {
  if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
  const key = e.key.toLowerCase();
  if (key === 'h') {
    toggleUI();
  } else if (key === 'm') {
    nordicAudio.toggle().then((playing) => {
      showToast(playing ? '背景音乐已开启' : '背景音乐已静音');
    });
  } else if (key >= '1' && key <= '5') {
    director.jumpToShot(Number(key) - 1, { instant: false });
  } else if (e.code === 'Space') {
    e.preventDefault();
    director.setMode(director.getMode() === 'cinema' ? 'free' : 'cinema');
  }
});

const urlParams = new URLSearchParams(window.location.search);
let playbackPaused = urlParams.get('pause') === '1';
if (urlParams.get('ui') === '0') {
  state.uiHidden = true;
  uiLayerEl?.classList.add('ui-hidden');
}

window.__NORDIC_APP__ = {
  director,
  CAMERA_SHOTS,
  scene,
  camera,
  controls,
  state,
  toggleUI,
  setPaused(v) {
    playbackPaused = Boolean(v);
  },
};

// ==============================================================================
// 7. LOAD BLENDER SCENE & START REAL-TIME RENDER LOOP
// ==============================================================================

let nordicModel = null;

const loaderEl = document.getElementById('loader');
const loaderBar = document.getElementById('loader-bar');
const loaderText = document.getElementById('loader-text');

loadNordicScene({
  scene,
  waterSystem,
  url: './nordic_night.glb',
  dracoPath: './draco/',
  moonDir: skySystem.moonDir,
  onProgress: (ratio) => {
    if (loaderBar) loaderBar.style.width = `${Math.round(ratio * 100)}%`;
  },
})
  .then((loaded) => {
    nordicModel = loaded;
    director.initFromModel(loaded.cameras);

    const shotParam = parseInt(urlParams.get('shot') || '', 10);
    if (!Number.isNaN(shotParam) && shotParam >= 1 && shotParam <= CAMERA_SHOTS.length) {
      const tParam = parseFloat(urlParams.get('t') || '0');
      director.seekShot(shotParam - 1, Number.isNaN(tParam) ? 0 : tParam);
    }

    // Optional wide-angle FOV & pullback overrides for cover photography (?fov=64&pullback=6)
    const fovParam = parseFloat(urlParams.get('fov') || '');
    if (!Number.isNaN(fovParam) && fovParam >= 25 && fovParam <= 95) {
      camera.fov = fovParam;
      camera.updateProjectionMatrix();
    }
    const pullParam = parseFloat(urlParams.get('pullback') || '');
    if (!Number.isNaN(pullParam) && pullParam !== 0) {
      const fwd = new THREE.Vector3();
      camera.getWorldDirection(fwd);
      camera.position.addScaledVector(fwd, -pullParam);
      camera.position.y += pullParam * 0.16;
    }
    const panxParam = parseFloat(urlParams.get('panx') || '');
    if (!Number.isNaN(panxParam) && panxParam !== 0) {
      camera.position.x += panxParam;
    }

    if (loaderBar) loaderBar.style.width = '100%';
    if (urlParams.get('ui') === '0' && loaderEl) {
      loaderEl.style.transition = 'none';
      loaderEl.classList.add('hidden');
    } else {
      setTimeout(() => loaderEl?.classList.add('hidden'), 260);
    }
  })
  .catch((err) => {
    console.error('Failed to load nordic_night.glb:', err);
    if (loaderText) loaderText.textContent = `模型加载失败：${err.message}`;
  });

window.addEventListener('resize', () => {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const dpr = Math.min(window.devicePixelRatio, 2);

  camera.aspect = w / h;
  camera.updateProjectionMatrix();

  renderer.setPixelRatio(dpr);
  renderer.setSize(w, h);
  postFX.onResize(w, h, dpr);
  skySystem.onResize(dpr);
  waterSystem.onResize();
  snowParticles.material.uniforms.uPixelRatio.value = dpr;
});

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);

  const delta = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.getElapsedTime();

  if (!playbackPaused || director.getMode() === 'free') {
    director.update(delta);
  }

  skySystem.update(elapsed, camera);
  auroraSystem.update(elapsed);
  sharedUniforms.uTime.value = elapsed;
  sharedUniforms.uAuroraIntensity.value = state.auroraIntensity;
  auroraFillLight.intensity = (0.22 + 0.05 * Math.sin(elapsed * 0.7)) * state.auroraIntensity;

  if (nordicModel) {
    nordicModel.update(elapsed);
  }

  if (snowParticles.visible) {
    snowParticles.material.uniforms.uTime.value = elapsed;
  }

  nordicAudio.update(delta);

  // Render real-time planar mirror reflection pass across y = 0.0 BEFORE main Bloom pass!
  waterSystem.updateReflection(camera, skySystem, elapsed, state.auroraIntensity, state.waveStrength);

  postFX.render(elapsed);
}

animate();
