import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import score from '../../shared/score.json';
import { TL, clamp01, smooth, smoother } from './timeline.js';
import { Driver } from './anim/driver.js';
import { MusicBoxAudio } from './audio/musicbox.js';
import { createEnvironment } from './scene/environment.js';
import { createLights } from './scene/lights.js';
import { createSnow } from './scene/snow.js';
import { createFairyLights } from './scene/fairy.js';
import { createTabletopProps } from './scene/tabletop.js';
import { createAtmosphere } from './scene/atmosphere.js';
import { createPhotoWheel } from './scene/photos.js';
import { CameraRig } from './scene/camera.js';
import { ShowcaseDirector, SHOWCASE_DURATION } from './scene/tour.js';
import { createPost } from './post/post.js';
import { RIDES, createPicker, rideAnchor } from './interact.js';

const params = new URLSearchParams(location.search);
const CAPTURE = params.has('capture');
const SHOWCASE = params.has('showcase');
const AUTO_TOUR = params.has('tour');
const DEBUG = CAPTURE || SHOWCASE || params.has('debug');
const $ = (s) => document.querySelector(s);

if (CAPTURE || SHOWCASE) document.body.classList.add('det-ui');

// ---------------------------------------------------------------- renderer / scene
const renderer = new THREE.WebGLRenderer({
  antialias: false,
  powerPreference: 'high-performance',
  preserveDrawingBuffer: CAPTURE || SHOWCASE,
});
renderer.setPixelRatio(SHOWCASE ? 1 : Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.96;
$('#app').appendChild(renderer.domElement);

const scene = new THREE.Scene();
const BG_WARM = new THREE.Color(0x0c0705);
const BG_NIGHT = new THREE.Color(0x050812);
scene.background = BG_WARM.clone();
scene.fog = new THREE.Fog(0x0c0705, 2.5, 6.8);
scene.environment = createEnvironment(renderer);
scene.environmentIntensity = 0.56;

const camera = new THREE.PerspectiveCamera(30, window.innerWidth / window.innerHeight, 0.02, 12);
const rig = new CameraRig(camera, renderer.domElement);

function makeTable() {
  const c = document.createElement('canvas');
  c.width = c.height = 2048;
  const g = c.getContext('2d');
  // Deterministic PRNG so wooden table grain stays consistent across captures
  let seed = 42;
  const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

  const PLANKS = 9;
  const ph = c.height / PLANKS;
  for (let i = 0; i < PLANKS; i++) {
    const tone = 0.85 + rand() * 0.28;
    g.fillStyle = `rgb(${Math.round(108 * tone)}, ${Math.round(70 * tone)}, ${Math.round(43 * tone)})`;
    g.fillRect(0, i * ph, c.width, ph + 1);
  }
  for (let i = 0; i < 4200; i++) {
    const x = rand() * c.width;
    const y = rand() * c.height;
    const len = 180 + rand() * 900;
    const dark = rand() < 0.55;
    g.strokeStyle = `rgba(${dark ? '22,12,6' : '158,110,70'},${0.05 + rand() * 0.1})`;
    g.lineWidth = 0.8 + rand() * 2.2;
    const a = (rand() - 0.5) * 10, b = (rand() - 0.5) * 10, e = (rand() - 0.5) * 6;
    for (const dx of [-c.width, 0, c.width]) {
      g.beginPath();
      g.moveTo(x + dx, y);
      g.bezierCurveTo(x + dx + len * 0.3, y + a, x + dx + len * 0.65, y + b, x + dx + len, y + e);
      g.stroke();
    }
  }
  for (let i = 0; i <= PLANKS; i++) {
    g.fillStyle = 'rgba(5,3,2,0.8)';
    g.fillRect(0, i * ph - 1.5, c.width, 3);
    g.fillStyle = 'rgba(255,214,170,0.06)';
    g.fillRect(0, i * ph + 1.5, c.width, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.anisotropy = 8;

  const R = 0.96, E = 0.014, TH = 0.034;
  const top = new THREE.Mesh(
    new THREE.CircleGeometry(R, 96),
    new THREE.MeshStandardMaterial({ map: tex, roughness: 0.52, metalness: 0, envMapIntensity: 0.72 }),
  );
  top.rotation.x = -Math.PI / 2;
  const profile = [
    new THREE.Vector2(R - 0.06, -TH),
    new THREE.Vector2(R + E - 0.006, -TH),
    new THREE.Vector2(R + E, -TH + 0.006),
    new THREE.Vector2(R + E, -E),
  ];
  for (let i = 1; i <= 8; i++) {
    const a = (i / 8) * Math.PI / 2;
    profile.push(new THREE.Vector2(R + E * Math.cos(a), -E + E * Math.sin(a)));
  }
  const rim = new THREE.Mesh(
    new THREE.LatheGeometry(profile, 128),
    new THREE.MeshStandardMaterial({ color: 0x4a2e1b, roughness: 0.48, metalness: 0, envMapIntensity: 0.7 }),
  );
  const group = new THREE.Group();
  group.add(top, rim);
  group.position.y = -0.006;
  group.traverse((o) => { o.receiveShadow = true; });
  return group;
}

function makeContactShadow() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(128, 128, 16, 128, 128, 128);
  grad.addColorStop(0, 'rgba(0,0,0,0.88)');
  grad.addColorStop(0.5, 'rgba(0,0,0,0.52)');
  grad.addColorStop(0.74, 'rgba(0,0,0,0.14)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  const mesh = new THREE.Mesh(
    new THREE.CircleGeometry(0.28, 64),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }),
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = -0.0052;
  mesh.renderOrder = 1;
  return mesh;
}

/** Cozy living-room horizon backdrop that shifts softly between warm hearth amber and starry midnight indigo. */
function makeBackdrop() {
  const mat = new THREE.ShaderMaterial({
    uniforms: { uMix: { value: 0 } },
    vertexShader: /* glsl */ `
      varying vec3 vPos;
      void main() {
        vPos = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uMix;
      varying vec3 vPos;
      void main() {
        float y = vPos.y;
        // Warm hearth horizon glow vs deep cozy winter night indigo
        vec3 warmTop = vec3(0.025, 0.014, 0.009);
        vec3 warmMid = vec3(0.165, 0.088, 0.042);
        vec3 warmLow = vec3(0.032, 0.018, 0.011);

        vec3 nightTop = vec3(0.012, 0.018, 0.045);
        vec3 nightMid = vec3(0.055, 0.042, 0.082);
        vec3 nightLow = vec3(0.015, 0.012, 0.024);

        float band = exp(-pow((y - 0.02) * 3.8, 2.0));
        vec3 wCol = mix(y > 0.02 ? warmTop : warmLow, warmMid, band);
        vec3 nCol = mix(y > 0.02 ? nightTop : nightLow, nightMid, band);
        // Subtle extra warm candlelight hearth blush directly behind center
        float hearth = exp(-pow(vPos.x * 1.4, 2.0)) * exp(-pow((y - 0.05) * 4.5, 2.0));
        vec3 col = mix(wCol, nCol, uMix) + vec3(0.075, 0.036, 0.012) * hearth * (1.0 - 0.45 * uMix);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
    side: THREE.BackSide,
    fog: false,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(7, 48, 32), mat);
  mesh.renderOrder = -10;
  return { mesh, mat };
}

const backdrop = makeBackdrop();
scene.add(backdrop.mesh, makeTable(), makeContactShadow());
const tabletop = createTabletopProps(scene);

// ---------------------------------------------------------------- model
const gltf = await new GLTFLoader().loadAsync(`${import.meta.env.BASE_URL}models/musicbox.glb`);
const model = gltf.scene;
scene.add(model);
model.traverse((o) => {
  if (!o.isMesh) return;
  if (/^(mech_|tooth_)/.test(o.name)) {
    o.material = Array.isArray(o.material) ? o.material.map((m) => m.clone()) : o.material.clone();
    for (const m of Array.isArray(o.material) ? o.material : [o.material]) m.envMapIntensity = 0.25;
  }
  const mats = Array.isArray(o.material) ? o.material : [o.material];
  const glass = mats.some((m) => m.transparent);
  o.castShadow = !glass;
  o.receiveShadow = !glass;
  for (const m of mats) {
    if (m.map) m.map.anisotropy = 8;
    if (!m.transparent) continue;
    m.depthWrite = false;
    if (m.name === 'glass') {
      // Crystal-clear pane over the brass mechanism so pins & comb teeth shine sharply
      m.color.set(0x141d24);
      m.opacity = 0.08;
      m.roughness = 0.025;
      m.envMapIntensity = 2.2;
    } else {
      m.opacity = Math.min(m.opacity, 0.26);
      m.roughness = 0.04;
      m.envMapIntensity = 2.0;
    }
  }
});

const driver = new Driver(model, score);
const lights = createLights(scene, model);
const snow = createSnow(900);
scene.add(snow.points);
const fairy = createFairyLights();
scene.add(fairy.mesh);
const atmosphere = createAtmosphere(scene, model);
const photos = await createPhotoWheel({ lid: model.getObjectByName('ANIM_lid'), base: import.meta.env.BASE_URL });
const post = createPost(renderer, scene, camera, window.innerWidth, window.innerHeight);

const size = new THREE.Vector2();
const snowScale = () => {
  renderer.getDrawingBufferSize(size);
  return size.y / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2));
};

// ---------------------------------------------------------------- timeline + UI
const audio = new MusicBoxAudio(score);
let last = performance.now();
let elapsed = 0;
let started = false;
let startPerf = 0;
let lastCaption = '';

const CAPTIONS = [
  [0.5, '发条上弦……'],
  [2.5, '盒盖缓缓开启'],
  [5.4, '《童话镇》 · 八音盒'],
  [11.6, '圣诞游乐园 · 六项游乐设施'],
  [18.5, ''],
];
const captionEl = $('#caption');
let customCaptionActive = false;
function setCustomCaption(text, alpha) {
  if (!text || alpha <= 0.004) {
    if (customCaptionActive) {
      customCaptionActive = false;
      captionEl.classList.remove('show');
      if (SHOWCASE) captionEl.style.opacity = '0';
    }
    return;
  }
  customCaptionActive = true;
  if (captionEl.textContent !== text) captionEl.textContent = text;
  captionEl.classList.add('show');
  if (SHOWCASE) {
    captionEl.style.opacity = alpha.toFixed(3);
    captionEl.style.transform = `translateY(${((1 - alpha) * 6).toFixed(2)}px)`;
  }
}
function updateCaption(t) {
  if (customCaptionActive) return;
  let text = '';
  for (const [at, s] of CAPTIONS) if (t >= at) text = s;
  if (text !== lastCaption) {
    lastCaption = text;
    if (text) captionEl.textContent = text;
    captionEl.classList.toggle('show', !!text);
  }
  if (SHOWCASE) {
    // Deterministic smooth fade envelope for each caption during 60fps showcase capture
    let alpha = 0;
    for (let i = 0; i < CAPTIONS.length - 1; i++) {
      const [t0, s] = CAPTIONS[i];
      const t1 = CAPTIONS[i + 1][0];
      if (s && t >= t0 && t < t1) {
        const aIn = smoother((t - t0) / 0.75);
        const aOut = 1 - smoother((t - (t1 - 0.75)) / 0.75);
        alpha = aIn * aOut;
      }
    }
    captionEl.style.opacity = alpha.toFixed(3);
    captionEl.style.transform = `translateY(${((1 - alpha) * 6).toFixed(2)}px)`;
  }
}

const nowT = () => (audio.ctx ? audio.now() : (performance.now() - startPerf) / 1000);

// ---------------------------------------------------------------- picking: rides, photos, hover & ripples
const rideEl = $('#ride');
const tipEl = $('#tip');
const lightbox = $('#lightbox');
const hoverTag = $('#hover-tag');
const ripplesEl = $('#ripples');
const tourCursorEl = $('#tour-cursor');
const introEl = $('#intro');
const hudEl = $('#hud');
const brandEl = $('.brand');

let currentRide = null;
let hoveredPhoto = -1;
let tipDismissed = false;
// Track active deterministic ripples so 60fps capture animates ripples smoothly too
const detRipples = [];

function spawnRipple(x, y) {
  if (!ripplesEl) return;
  const el = document.createElement('span');
  el.className = 'ripple-ring';
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  if (SHOWCASE) {
    el.style.animation = 'none';
    ripplesEl.appendChild(el);
    detRipples.push({ el, age: 0, dur: 0.62 });
  } else {
    ripplesEl.appendChild(el);
    setTimeout(() => el.remove(), 700);
  }
}

function stepDetRipples(dt) {
  for (let i = detRipples.length - 1; i >= 0; i--) {
    const r = detRipples[i];
    r.age += dt;
    const u = clamp01(r.age / r.dur);
    if (u >= 1) {
      r.el.remove();
      detRipples.splice(i, 1);
    } else {
      const k = 1 - Math.pow(1 - u, 3);
      r.el.style.transform = `scale(${(0.35 + 3.2 * k).toFixed(3)})`;
      r.el.style.opacity = (1 - u).toFixed(3);
    }
  }
}

const canPick = () => started && !tour.active && nowT() > TL.lidStart + TL.lidDur - 0.6;

function openLightbox(photo) {
  if (!photo || !photo.src) return;
  $('#lightbox-img').src = photo.src;
  $('#lightbox-img').alt = photo.caption || '照片';
  $('#lightbox-cap').textContent = photo.caption || '';
  lightbox.classList.add('show');
}

function closeLightbox() {
  lightbox.classList.remove('show');
}

function showRideCard(ride) {
  $('#ride-badge').textContent = ride.badge || '';
  $('#ride-name').textContent = ride.name;
  $('#ride-desc').textContent = ride.desc;
  rideEl.classList.add('show');
}

function hideRideCard() {
  rideEl.classList.remove('show');
}

function focusRide(ride) {
  const anchor = rideAnchor(ride, model);
  if (!anchor) return;
  currentRide = ride;
  rig.focus(anchor);
  showRideCard(ride);
}

function leaveRide() {
  if (!currentRide) return;
  currentRide = null;
  rig.clearFocus();
  hideRideCard();
}

function pick(hit) {
  tipDismissed = true;
  hoverTag.classList.remove('show');
  if (hit.x !== undefined) spawnRipple(hit.x, hit.y);
  if (hit.type === 'photo') {
    openLightbox(hit.photo);
    return;
  }
  if (currentRide === hit.ride) {
    leaveRide();
    return;
  }
  focusRide(hit.ride);
}

const picker = createPicker({
  dom: renderer.domElement,
  camera,
  model,
  photos,
  enabled: canPick,
  onPick: pick,
  onHover: (hit) => {
    hoveredPhoto = hit && hit.type === 'photo' ? hit.card.userData.index : -1;
    if (hit && !tour.active) {
      hoverTag.textContent = hit.type === 'photo'
        ? `${hit.photo.caption || '圣诞记忆'} · 点击放大`
        : `${hit.ride.name} · 点击细看`;
      hoverTag.style.left = `${hit.x}px`;
      hoverTag.style.top = `${hit.y}px`;
      hoverTag.classList.add('show');
    } else {
      hoverTag.classList.remove('show');
    }
  },
});

function updateTip(t) {
  if (SHOWCASE || tour.active) {
    tipEl.classList.remove('show');
    return;
  }
  const show = !tipDismissed && !currentRide && t > TL.introEnd + 0.6 && t < TL.introEnd + 16;
  tipEl.classList.toggle('show', show);
}

function setNight(on) {
  lights.setMode(on ? 1 : 0);
  $('#hud [data-act="night"]')?.classList.toggle('on', on);
}

function start(fromTour = false) {
  if (started) return;
  started = true;
  startPerf = performance.now();
  if (!SHOWCASE) {
    try { audio.start(); } catch (err) { audio.ctx = null; console.warn('audio unavailable', err); }
  }
  introEl.classList.add('gone');
  hudEl.classList.add('show');
  document.body.classList.add('started');
  if (!fromTour) $('#hud [data-act="tour"]')?.classList.remove('on');
}

function setCursor(show, x, y, press) {
  tourCursorEl.classList.toggle('show', show);
  tourCursorEl.classList.toggle('press', press);
  if (show) tourCursorEl.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
}

function syncDeterministic({ introAlpha, hudAlpha, brandAlpha, rideAlpha, lightboxAlpha }) {
  introEl.style.opacity = introAlpha.toFixed(3);
  introEl.style.visibility = introAlpha > 0.005 ? 'visible' : 'hidden';

  brandEl.style.opacity = brandAlpha.toFixed(3);

  hudEl.style.opacity = hudAlpha.toFixed(3);
  hudEl.style.visibility = hudAlpha > 0.005 ? 'visible' : 'hidden';
  hudEl.style.transform = `translateY(${((1 - hudAlpha) * 10).toFixed(2)}px)`;

  rideEl.style.opacity = rideAlpha.toFixed(3);
  rideEl.style.transform = `translateY(${((1 - rideAlpha) * 12).toFixed(2)}px)`;

  lightbox.style.opacity = lightboxAlpha.toFixed(3);
  lightbox.style.visibility = lightboxAlpha > 0.005 ? 'visible' : 'hidden';
  const fig = lightbox.querySelector('figure');
  if (fig) {
    const sc = 0.92 + 0.08 * lightboxAlpha;
    fig.style.transform = `scale(${sc.toFixed(4)}) rotate(-1.2deg)`;
  }
}

const tour = new ShowcaseDirector({
  model,
  camera,
  dom: renderer.domElement,
  rig,
  photos,
  onNight: setNight,
  ui: {
    onStart: () => start(true),
    showRide: (ride) => { currentRide = ride; showRideCard(ride); },
    hideRide: () => { currentRide = null; hideRideCard(); },
    openLightbox,
    closeLightbox,
    spawnRipple,
    setCursor,
    setCustomCaption,
    syncDeterministic,
  },
});

function startLiveTour() {
  audio.stop?.();
  started = false;
  currentRide = null;
  hideRideCard();
  closeLightbox();
  tipDismissed = true;
  rig.reset();
  setNight(false);
  introEl.classList.remove('gone');
  hudEl.classList.remove('show');
  document.body.classList.remove('started');
  tour.start();
  $('#hud [data-act="tour"]')?.classList.add('on');
}

function stopLiveTour() {
  if (!tour.active) return;
  tour.stop();
  $('#hud [data-act="tour"]')?.classList.remove('on');
}

// Cancel live tour gracefully if user manually interacts with the 3D view
renderer.domElement.addEventListener('pointerdown', () => {
  if (tour.active && !SHOWCASE) stopLiveTour();
});

function syncEnvironmentAndPost(t = -1) {
  const openK = smooth((t - TL.lightStart) / TL.lightDur);
  // Warm walnut exposure when closed, then balanced cozy HDR exposure as park lights bloom
  renderer.toneMappingExposure = 1.24 - 0.30 * openK;
  post.setFocus(rig.focusDistance());
  post.bloom.strength = 0.25 + 0.14 * lights.mix;
  backdrop.mat.uniforms.uMix.value = lights.mix;
  scene.background.lerpColors(BG_WARM, BG_NIGHT, lights.mix);
  scene.fog.color.copy(scene.background);
}

function stepWorld(sceneTime, dt, worldClock, hoverIdx) {
  const openFactor = smooth((sceneTime - TL.snowStart) / TL.snowDur);
  const lightOpen = smooth((sceneTime - TL.lightStart) / TL.lightDur);
  const scale = snowScale();

  lights.update({ t: sceneTime }, dt);
  snow.update(sceneTime, openFactor, scale);
  atmosphere.update(sceneTime, openFactor, lights.mix, scale);
  photos.update(sceneTime, dt, lights.mix, hoverIdx, lightOpen);
  tabletop.update(worldClock, lights.mix);
  fairy.update(worldClock, lights.mix, scale);
  syncEnvironmentAndPost(sceneTime);
}

function frame() {
  const now = performance.now();
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  elapsed += dt;

  if (tour.active) {
    const syncModel = (mt) => { driver.update(mt); model.updateMatrixWorld(); };
    const res = tour.step(dt, false, syncModel);
    if (res.started) {
      stepWorld(res.musicT, dt, elapsed, res.hoveredPhoto);
      updateCaption(res.musicT);
    } else {
      stepWorld(-1, dt, elapsed, -1);
    }
    if (!tour.active) $('#hud [data-act="tour"]')?.classList.remove('on');
  } else if (started) {
    const t = nowT();
    driver.update(t);
    model.updateMatrixWorld();
    if (rig.busy) rig.update(dt);
    else if (t < TL.introEnd) rig.intro(t);
    else rig.orbit(t, dt);
    stepWorld(t, dt, elapsed, hoveredPhoto);
    updateCaption(t);
    updateTip(t);
  } else {
    rig.idle(elapsed);
    stepWorld(-1, dt, elapsed, -1);
  }

  picker.update();
  post.composer.render(dt);
  requestAnimationFrame(frame);
}

function replay() {
  stopLiveTour();
  audio.stop?.();
  started = false;
  leaveRide();
  closeLightbox();
  tipDismissed = false;
  rig.reset();
  setNight(false);
  start();
}

$('#start').addEventListener('click', () => start(false));
lightbox.addEventListener('click', closeLightbox);
$('#ride-back').addEventListener('click', () => { stopLiveTour(); leaveRide(); });
$('#ride-prev').addEventListener('click', () => {
  stopLiveTour();
  const i = currentRide ? RIDES.indexOf(currentRide) : 0;
  focusRide(RIDES[(i - 1 + RIDES.length) % RIDES.length]);
});
$('#ride-next').addEventListener('click', () => {
  stopLiveTour();
  const i = currentRide ? RIDES.indexOf(currentRide) : -1;
  focusRide(RIDES[(i + 1) % RIDES.length]);
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    stopLiveTour();
    if (lightbox.classList.contains('show')) closeLightbox();
    else leaveRide();
  } else if (currentRide && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
    stopLiveTour();
    const i = RIDES.indexOf(currentRide);
    const dir = e.key === 'ArrowRight' ? 1 : -1;
    focusRide(RIDES[(i + dir + RIDES.length) % RIDES.length]);
  }
});

$('#hud').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.view) {
    stopLiveTour();
    leaveRide();
    rig.userMoved = true;
    rig.setView(b.dataset.view, false);
    return;
  }
  const act = b.dataset.act;
  if (act === 'sound') {
    const on = b.classList.toggle('on');
    audio.setMuted(!on);
  } else if (act === 'night') {
    setNight(b.classList.toggle('on'));
  } else if (act === 'spin') {
    stopLiveTour();
    const on = b.classList.toggle('on');
    rig.autoRotate = on;
    if (on) rig.userMoved = false;
  } else if (act === 'tour') {
    if (tour.active) stopLiveTour();
    else startLiveTour();
  } else if (act === 'replay') {
    replay();
  }
});

function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  post.setSize(w, h);
}
window.addEventListener('resize', resize);

$('#loading').classList.add('gone');

if (DEBUG) {
  if (CAPTURE) introEl.classList.add('gone');
  const parkToWorld = (x, z, y = 0) => {
    const park = model.getObjectByName('PARK');
    park.updateWorldMatrix(true, false);
    const p = new THREE.Vector3(x, y, z).applyMatrix4(park.matrixWorld);
    return [p.x, p.y, p.z];
  };
  const nodeOf = (name) => (name.startsWith('photo:') ? photos.cards[Number(name.slice(6))] : model.getObjectByName(name));

  window.__mb = {
    ready: true,
    SHOWCASE_DURATION,
    probe(name) {
      if (name === 'CAMERA') {
        const p = camera.position;
        return [p.x, p.y, p.z, camera.fov, camera.aspect];
      }
      const o = nodeOf(name);
      if (!o) return null;
      o.updateWorldMatrix(true, false);
      const p = new THREE.Vector3().setFromMatrixPosition(o.matrixWorld);
      return [p.x, p.y, p.z];
    },
    screenOf(name) {
      const o = nodeOf(name);
      if (!o) return null;
      o.updateWorldMatrix(true, false);
      const p = new THREE.Vector3().setFromMatrixPosition(o.matrixWorld).project(camera);
      const r = renderer.domElement.getBoundingClientRect();
      return [r.left + (p.x * 0.5 + 0.5) * r.width, r.top + (-p.y * 0.5 + 0.5) * r.height];
    },
    parkToWorld,
    /** Instant deterministic single-frame renderer for QA screenshots. */
    renderAt(t, view = 'hero', opts = {}) {
      driver.update(t);
      model.updateMatrixWorld();
      if (opts.ride) {
        const ride = RIDES.find((r) => r.id === opts.ride);
        if (ride) {
          const anchor = rideAnchor(ride, model);
          if (anchor) {
            rig.focus(anchor, 0.001);
            rig.update(1);
            if (opts.showCard) showRideCard(ride);
          }
        }
      } else {
        hideRideCard();
        if (view === 'intro') rig.intro(t);
        else rig.setView(view, true);
      }
      if (opts.follow) {
        const o = model.getObjectByName(opts.follow);
        o.updateWorldMatrix(true, false);
        const p = new THREE.Vector3().setFromMatrixPosition(o.matrixWorld);
        const off = opts.offset || [0.1, 0.08, 0.16];
        camera.position.set(p.x + off[0], p.y + off[1], p.z + off[2]);
        camera.lookAt(p.x, p.y + (opts.lift || 0), p.z);
        rig.focusPoint.copy(p);
      }
      const at = opts.at || (opts.park ? parkToWorld(opts.park[0], opts.park[1], opts.park[2] ?? 0.012) : null);
      if (at) {
        const a = new THREE.Vector3(...at);
        const off = opts.off || [0.1, 0.08, 0.16];
        camera.position.set(a.x + off[0], a.y + off[1], a.z + off[2]);
        camera.lookAt(a);
        rig.focusPoint.copy(a);
      }
      if (opts.mode !== undefined) { lights.setMode(opts.mode); lights.snap(); }
      stepWorld(t, 0, Math.max(0, t), opts.photo ?? -1);
      post.composer.render(0);
      return true;
    },
    /** Deterministic 60fps showcase stepper for silky video export. */
    initShowcase() {
      tour.start();
      started = false;
      driver.update(0);
      model.updateMatrixWorld();
      rig.idle(0);
      stepWorld(-1, 0, 0, -1);
      syncDeterministic({ introAlpha: 1, hudAlpha: 0, brandAlpha: 0, rideAlpha: 0, lightboxAlpha: 0 });
      post.composer.render(0);
      return SHOWCASE_DURATION;
    },
    stepShowcase(dt, render = true) {
      stepDetRipples(dt);
      const syncModel = (mt) => { driver.update(mt); model.updateMatrixWorld(); };
      const res = tour.step(dt, true, syncModel);
      if (res.started) {
        stepWorld(res.musicT, dt, tour.t, res.hoveredPhoto);
        updateCaption(res.musicT);
      } else {
        stepWorld(-1, dt, tour.t, -1);
      }
      if (render) post.composer.render(dt);
      return tour.t;
    },
  };
}

if (AUTO_TOUR && !CAPTURE && !SHOWCASE) {
  startLiveTour();
}
if (!CAPTURE && !SHOWCASE) requestAnimationFrame(frame);
