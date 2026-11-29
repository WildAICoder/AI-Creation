import * as THREE from 'three';
import { OrbitControls } from './vendor/controls/OrbitControls.js';
import { GLTFLoader } from './vendor/loaders/GLTFLoader.js';
import { mergeGeometries } from './vendor/utils/BufferGeometryUtils.js';

const root = document.querySelector('.viewer');
const stage = document.querySelector('#stage');
const status = document.querySelector('#status');
const roofButton = document.querySelector('#roof');
const rainButton = document.querySelector('#rain');
const resetButton = document.querySelector('#reset');
const viewButtons = [...document.querySelectorAll('[data-view]')];
const reducesMotion = matchMedia('(prefers-reduced-motion: reduce)');
const surroundColor = '#08090c';

const views = {
  hero: { camera: [13.4, 12.48, 15.4], target: [-.37, 2.67, .08], width: 16.15, roof: true },
  interior: { camera: [7.7, 15.5, 8.4], target: [-.07, 1.45, .35], width: 9.28, roof: false },
  rear: { camera: [-11.2, 13.1, -20.6], target: [-1.43, 2.65, -2.89], width: 19.65, roof: true },
};

async function init() {
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.65));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.AgXToneMapping;
  renderer.toneMappingExposure = 1.32;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.domElement.setAttribute('aria-label', '拉面店模型。拖动可环绕，滚轮可缩放。');
  stage.append(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(surroundColor);
  scene.fog = new THREE.FogExp2(surroundColor, .005);
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, .1, 95);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = !reducesMotion.matches;
  controls.dampingFactor = .11;
  controls.enablePan = true;
  controls.minZoom = .71;
  controls.maxZoom = 3.3;
  controls.minPolarAngle = .16;
  controls.maxPolarAngle = Math.PI * .49;
  controls.rotateSpeed = .67;
  controls.zoomSpeed = .78;
  controls.listenToKeyEvents(renderer.domElement);
  renderer.domElement.tabIndex = 0;

  lightScene(scene, renderer);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(155, 155), new THREE.MeshBasicMaterial({
    color: surroundColor, toneMapped: false, fog: false,
  }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -1.038;
  scene.add(ground);
  addContactShadow(scene);

  const loader = new GLTFLoader();
  const gltf = await loader.loadAsync('./assets/yoi-ame.glb', event => {
    if (event.lengthComputable) status.textContent = `正在载入场景 · ${Math.round(event.loaded * 100 / event.total)}%`;
  });
  const originalGroups = gltf.scene.children.filter(child => child.userData.label);
  const layers = originalGroups.length ? originalGroups : gltf.scene.children;
  const groupMap = new Map();
  for (const source of layers) {
    const group = batchMaterials(source, renderer.capabilities.getMaxAnisotropy());
    groupMap.set(source.name.replace(/[^a-z0-9]/gi, '').slice(0, 2), group);
    scene.add(group);
  }
  const roof = groupMap.get('03');
  if (!roof) throw new Error('Missing roof group.');
  const alley = groupMap.get('06');
  const sakura = groupMap.get('07');
  const rain = makeRain();
  scene.add(rain.mesh);
  const glows = makeGlows(scene);
  addSteam(scene);

  let dirty = true;
  let activeView = 'hero';
  let activeWidth = views.hero.width;
  let motion = null;
  let requested = null;
  let rainTimer = null;
  const invalidate = () => {
    dirty = true;
    if (requested === null) requested = requestAnimationFrame(draw);
  };
  const resize = () => {
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    if (!height || !width) return;
    renderer.setSize(width, height, false);
    fitCamera();
    invalidate();
  };
  const fitCamera = () => {
    const aspect = stage.clientWidth / stage.clientHeight;
    if (!Number.isFinite(aspect) || aspect <= 0) return;
    const viewHeight = activeWidth * (aspect < 1 ? 1.045 / aspect : .945);
    camera.left = -viewHeight * aspect / 2;
    camera.right = viewHeight * aspect / 2;
    camera.top = viewHeight / 2;
    camera.bottom = -viewHeight / 2;
    camera.updateProjectionMatrix();
  };
  function toggleRoof(visible) {
    roof.visible = visible;
    glows.roof.visible = visible;
    roofButton.setAttribute('aria-pressed', String(visible));
    renderer.shadowMap.needsUpdate = true;
    invalidate();
  }
  function go(view, animate = true) {
    const target = views[view];
    activeView = view;
    for (const btn of viewButtons) btn.setAttribute('aria-pressed', String(btn.dataset.view === view));
    toggleRoof(target.roof);
    if (alley) alley.visible = view !== 'interior';
    if (sakura) sakura.visible = view !== 'interior';
    glows.alley.visible = view !== 'interior';
    if (animate && !reducesMotion.matches) {
      const ending = new THREE.Vector3(...target.target);
      const startSpherical = new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target));
      const endSpherical = new THREE.Spherical().setFromVector3(new THREE.Vector3(...target.camera).sub(ending));
      const delta = endSpherical.theta - startSpherical.theta;
      endSpherical.theta = startSpherical.theta + Math.atan2(Math.sin(delta), Math.cos(delta));
      motion = {
        start: performance.now(), from: controls.target.clone(), ending,
        startSpherical, endSpherical, fromWidth: activeWidth, toWidth: target.width, zoom: camera.zoom,
      };
    } else {
      motion = null;
      camera.position.set(...target.camera);
      controls.target.set(...target.target);
      activeWidth = target.width;
      camera.zoom = 1;
      fitCamera();
      controls.update();
    }
    invalidate();
  }
  function draw(time) {
    requested = null;
    if (!dirty && !motion) return;
    dirty = false;
    if (motion) {
      const t = Math.min((time - motion.start) / 650, 1);
      const u = 1 - (1 - Math.max(0, t)) ** 3;
      const lerp = THREE.MathUtils.lerp;
      controls.target.lerpVectors(motion.from, motion.ending, u);
      camera.position.setFromSphericalCoords(
        lerp(motion.startSpherical.radius, motion.endSpherical.radius, u),
        lerp(motion.startSpherical.phi, motion.endSpherical.phi, u),
        lerp(motion.startSpherical.theta, motion.endSpherical.theta, u),
      ).add(controls.target);
      activeWidth = lerp(motion.fromWidth, motion.toWidth, u);
      camera.zoom = lerp(motion.zoom, 1, u);
      fitCamera();
      if (t === 1) motion = null;
    }
    controls.update();
    if (rain.mesh.visible) rain.update(reducesMotion.matches ? 0 : time * .001);
    renderer.render(scene, camera);
    if ((motion || dirty) && requested === null) requested = requestAnimationFrame(draw);
    if (rain.mesh.visible && !reducesMotion.matches && rainTimer === null) {
      rainTimer = setTimeout(() => {
        rainTimer = null;
        invalidate();
      }, 65);
    }
  }
  controls.addEventListener('change', invalidate);
  controls.addEventListener('start', () => { motion = null; });
  for (const btn of viewButtons) btn.addEventListener('click', () => go(btn.dataset.view));
  roofButton.addEventListener('click', () => toggleRoof(!roof.visible));
  resetButton.addEventListener('click', () => go(activeView));
  rainButton.addEventListener('click', () => {
    rain.mesh.visible = !rain.mesh.visible;
    if (!rain.mesh.visible) {
      clearTimeout(rainTimer);
      rainTimer = null;
    }
    rainButton.setAttribute('aria-pressed', String(rain.mesh.visible));
    invalidate();
  });
  new ResizeObserver(resize).observe(stage);
  go('hero', false);
  resize();
  for (const button of [...viewButtons, roofButton, rainButton, resetButton]) button.disabled = false;
  status.hidden = true;
  root.dataset.ready = 'true';
  window.diorama = Object.freeze({
    diagnostics: () => ({
      view: activeView, roof: roof.visible, rain: rain.mesh.visible, layers: groupMap.size,
      triangles: renderer.info.render.triangles, draws: renderer.info.render.calls,
      camera: camera.position.toArray(), zoom: camera.zoom,
    }),
  });
}

function batchMaterials(source, anisotropy) {
  const group = new THREE.Group();
  group.name = source.name;
  const bins = new Map();
  source.updateWorldMatrix(true, true);
  source.traverse(node => {
    if (!node.isMesh) return;
    const mat = node.material;
    const geom = node.geometry.index ? node.geometry.toNonIndexed() : node.geometry.clone();
    for (const key of Object.keys(geom.attributes)) {
      if (!['position', 'normal', 'uv'].includes(key)) geom.deleteAttribute(key);
    }
    if (!geom.getAttribute('normal')) geom.computeVertexNormals();
    if (!geom.getAttribute('uv')) geom.setAttribute('uv', new THREE.Float32BufferAttribute(geom.attributes.position.count * 2, 2));
    geom.applyMatrix4(node.matrixWorld);
    const key = mat.uuid;
    if (!bins.has(key)) bins.set(key, { mat, geometries: [] });
    bins.get(key).geometries.push(geom);
  });
  for (const { mat, geometries } of bins.values()) {
    const geometry = mergeGeometries(geometries);
    mat.shadowSide = THREE.BackSide;
    if (mat.map) mat.map.anisotropy = Math.min(8, anisotropy);
    const mesh = new THREE.Mesh(geometry, mat);
    mesh.name = mat.name;
    mesh.castShadow = !(mat.emissiveIntensity > 0 && mat.emissive?.getHex()) && !mat.name.includes('Petal');
    mesh.receiveShadow = true;
    group.add(mesh);
    for (const g of geometries) g.dispose();
  }
  return group;
}

function lightScene(scene, renderer) {
  scene.add(new THREE.HemisphereLight('#aaaec7', '#826758', .80));
  const moon = new THREE.DirectionalLight('#b0c0e8', 1.22);
  moon.position.set(-5, 13, 8);
  moon.castShadow = true;
  moon.shadow.mapSize.set(1536, 1536);
  Object.assign(moon.shadow.camera, { left: -10.5, right: 10.5, top: 9.5, bottom: -9.5, near: .1, far: 35 });
  moon.shadow.normalBias = .040;
  moon.shadow.bias = -.00028;
  moon.shadow.radius = 2.6;
  scene.add(moon);
  const rim = new THREE.DirectionalLight('#7295dd', 1.06);
  rim.position.set(3, 7, -8);
  scene.add(rim);
  const soft = new THREE.DirectionalLight('#e3bca9', .28);
  soft.position.set(6, 5, 6);
  scene.add(soft);
  const lights = [
    [[2.42, 3.26, 1.82], '#ffc17c', 15, 5],
    [[2.46, 3.26, .68], '#ffb56d', 16, 5],
    [[2.46, 3.26, -.49], '#ffc78d', 14, 5],
    [[-.23, 3.27, 1.97], '#ffc17c', 17, 5],
    [[-1.12, 3.00, .59], '#ffad69', 23, 5],
    [[-3.22, 3.08, 2.75], '#ff6532', 11, 4],
    [[3.78, 2.92, -1.56], '#ff7137', 10, 4],
    [[-.45, 4.98, 2.60], '#ffb977', 8, 4],
    [[-4.90, 1.60, 3.71], '#ffb670', 11, 3],
    [[3.22, .50, 3.16], '#ffad68', 9, 2.4],
    [[4.62, .46, 4.52], '#ffb675', 5, 2.4],
    [[4.91, 1.5, -1.82], '#66baff', 4, 2.5],
    [[-4.91, 3.19, .94], '#f5a366', 6, 3.1],
    [[4.82, 3.05, -2.6], '#ea954b', 5, 2.4],
    [[-1.67, 2.27, -6.59], '#ffb477', 12, 3.6],
    [[3.83, 2.27, -6.89], '#ffad64', 15, 3.7],
    [[-8.22, 2.27, 1.33], '#f3ac73', 9, 3.0],
    [[-8.53, 2.27, -1.77], '#ffb77f', 10, 3.0],
    [[5.93, .46, -8.26], '#ffad69', 5, 2.4],
    [[-5.02, .46, -8.23], '#ffb375', 5, 2.4],
    [[-6.51, 1.44, -4.36], '#ffc18a', 10, 2.9],
  ];
  for (const [point, color, power, distance] of lights) {
    const lamp = new THREE.PointLight(color, power, distance, 2);
    lamp.position.set(...point);
    scene.add(lamp);
  }
  const sky = new THREE.Scene();
  sky.background = new THREE.Color('#45495f');
  for (const [p, color, size] of [
    [[-2, 8, 3], '#abc4ff', [5.8, .15, 6]],
    [[3, 5, -6], '#7898ef', [5, 3, .12]],
    [[2, 2, 6], '#f5b67f', [3.5, 2.75, .12]],
  ]) {
    const panel = new THREE.Mesh(new THREE.BoxGeometry(...size), new THREE.MeshBasicMaterial({ color }));
    panel.position.set(...p);
    sky.add(panel);
  }
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(sky, .14, .1, 40).texture;
  scene.environmentIntensity = .54;
  pmrem.dispose();
}

function addContactShadow(scene) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 224;
  const ctx = canvas.getContext('2d');
  ctx.filter = 'blur(14px)';
  ctx.fillStyle = 'rgba(0, 0, 0, .88)';
  ctx.fillRect(37, 30, 182, 164);
  const map = new THREE.CanvasTexture(canvas);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(22, 20), new THREE.MeshBasicMaterial({
    map, transparent: true, opacity: .9, depthWrite: false,
  }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(-1.24, -1.028, -1.97);
  scene.add(shadow);
}

function makeGlows(scene) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 96;
  const ctx = canvas.getContext('2d');
  const field = ctx.createRadialGradient(48, 48, 0, 48, 48, 48);
  field.addColorStop(0, 'rgba(255,255,255,.64)');
  field.addColorStop(.25, 'rgba(255,255,255,.21)');
  field.addColorStop(.64, 'rgba(255,255,255,.035)');
  field.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = field;
  ctx.fillRect(0, 0, 96, 96);
  const texture = new THREE.CanvasTexture(canvas);
  const roof = new THREE.Group();
  const alley = new THREE.Group();
  const add = (group, x, y, z, scale, color, opacity) => {
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map: texture, color, opacity, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    sprite.position.set(x, y, z);
    sprite.scale.setScalar(scale);
    group.add(sprite);
  };
  add(roof, -3.22, 3.08, 2.83, 1.20, '#ff7030', .54);
  add(roof, 3.72, 2.96, -1.56, 1.12, '#ff7534', .48);
  add(alley, -4.94, 1.60, 3.81, 1.24, '#ff9e48', .34);
  add(alley, 3.18, .49, 3.15, 1.17, '#ff9347', .34);
  add(alley, 4.62, .43, 4.62, .9, '#ff9862', .31);
  add(alley, -1.67, 2.27, -6.58, 1.05, '#ffab60', .25);
  add(alley, 3.83, 2.27, -6.88, 1.06, '#ffa361', .27);
  scene.add(roof, alley);
  return { roof, alley };
}

function addSteam(scene) {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');
  for (const [x, y, r, a] of [[58, 125, 25, .34], [70, 101, 24, .28], [48, 82, 28, .24],
    [63, 58, 33, .23], [84, 37, 29, .17], [48, 31, 23, .08], [28, 73, 17, .08]]) {
    const field = ctx.createRadialGradient(x, y, 0, x, y, r);
    field.addColorStop(0, `rgba(255,244,224,${a})`);
    field.addColorStop(.61, `rgba(250,234,214,${a * .36})`);
    field.addColorStop(1, 'rgba(255,242,225,0)');
    ctx.fillStyle = field;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const vapor = new THREE.Sprite(new THREE.SpriteMaterial({ map, opacity: .66, depthWrite: false }));
  vapor.position.set(-1.10, 2.42, .59);
  vapor.scale.set(.83, 1.19, 1);
  scene.add(vapor);
}

function makeRain() {
  const drops = [];
  while (drops.length < 255) {
    const x = Math.random() * 15.6 - 9.12;
    const z = Math.random() * 13.9 - 8.70;
    const overShop = x > -4.24 && x < 3.94 && z > -2.64 && z < 2.64;
    const overWestWing = x > -8.51 && x < -4.76 && z > -2.55 && z < 3.91;
    const overRearWing = x > -5.11 && z < -2.53 && z > -6.87;
    if (overShop || overWestWing || overRearWing) continue;
    drops.push([x, z, Math.random(), .14 + Math.random() * .27, 2.1 + Math.random() * 2.3]);
  }
  const positions = new Float32Array(drops.length * 6);
  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3).setUsage(THREE.DynamicDrawUsage));
  const material = new THREE.LineBasicMaterial({ color: '#b9c8f3', opacity: .24, transparent: true, depthWrite: false });
  const mesh = new THREE.LineSegments(geom, material);
  mesh.frustumCulled = false;
  mesh.visible = false;
  function update(time) {
    drops.forEach(([x, z, seed, length, speed], i) => {
      const y = .21 + (seed * 8 - time * speed % 8 + 8) % 8;
      const xx = x + (8 - y) * .043;
      positions.set([xx, y, z, xx - .025, y + length, z - .015], i * 6);
    });
    geom.attributes.position.needsUpdate = true;
  }
  return { mesh, update };
}

init().catch(error => {
  console.error(error);
  status.textContent = '三维预览载入失败，当前显示静态渲染。';
});
