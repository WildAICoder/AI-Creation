import * as THREE from 'three';

/**
 * The six rides, matched by the node names exported from Blender, with curated
 * macro framing parameters so clicking any attraction glides right into its sweet spot.
 */
export const RIDES = [
  {
    id: 'ferris',
    badge: '01 / 06',
    name: '摩天轮',
    desc: '十二座暖光座舱随金星轮心缓缓旋转，是八音盒里离星空最近的地方。',
    test: /^(ferris_|cabin_)/,
    node: 'PARK',
    focusNode: 'ANIM_ferris',
    cam: { dist: 0.275, elev: 0.22, azimBias: 0.42, lift: 0.004 },
  },
  {
    id: 'carousel',
    badge: '02 / 06',
    name: '旋转木马',
    desc: '红白花瓣篷顶亮着二十四盏暖灯，八匹金鬃小马伴着《童话镇》一起一伏。',
    test: /^(carousel_|horse_)/,
    node: 'PARK',
    focusNode: 'ANIM_carousel',
    cam: { dist: 0.162, elev: 0.48, azimBias: -0.14, lift: 0.003 },
  },
  {
    id: 'swing',
    badge: '03 / 06',
    name: '旋转飞椅',
    desc: '蓝白顶冠飞旋着洒下暖色流光，十二把彩椅带着笑声荡向雪夜半空。',
    test: /^(swing_|chair_)/,
    node: 'PARK',
    focusNode: 'ANIM_swing',
    cam: { dist: 0.190, elev: 0.38, azimBias: 0.18, lift: 0.004 },
  },
  {
    id: 'pirate',
    badge: '04 / 06',
    name: '海盗船',
    desc: '鼓满风的奶油白帆与暖灯船舷在雪中摇荡，每次高扬都能听见欢呼。',
    test: /^pirate_/,
    node: 'PARK',
    focusNode: 'ANIM_pirate',
    cam: { dist: 0.165, elev: 0.42, azimBias: 0.42, lift: -0.004 },
  },
  {
    id: 'teacups',
    badge: '05 / 06',
    name: '转转杯',
    desc: '袅袅冒着热气的白瓷茶壶旁，九只描金彩杯在圆盘里交错旋转不停。',
    test: /^(teacups_|cup_)/,
    node: 'PARK',
    focusNode: 'ANIM_teacups',
    cam: { dist: 0.145, elev: 0.86, azimBias: 0.36, lift: 0.002 },
  },
  {
    id: 'train',
    badge: '06 / 06',
    name: '圣诞小火车',
    desc: '挂着圣诞花环的红色蒸汽机车喷着白雾，载满礼盒绕雪园缓缓穿行。',
    test: /^train_[012]/,
    node: 'ANIM_train_0',
    frame: /^train_0/,
    focusNode: 'ANIM_train_0',
    cam: { dist: 0.138, elev: 0.44, azimBias: 0.0, lift: 0.004, followTrack: true },
  },
];

export function rideById(id) {
  return RIDES.find((r) => r.id === id) || null;
}

function rideOf(obj) {
  for (let o = obj; o; o = o.parent) {
    for (const r of RIDES) if (r.test.test(o.name)) return r;
  }
  return null;
}

const _box = new THREE.Box3();
const _center = new THREE.Vector3();
const _size = new THREE.Vector3();

function matchesAncestry(obj, re) {
  for (let o = obj; o; o = o.parent) {
    if (re.test(o.name)) return true;
  }
  return false;
}

/** Bounding centre (in the anchor node's space) and radius of everything that belongs to a ride. */
export function rideAnchor(ride, model) {
  const node = model.getObjectByName(ride.node);
  const test = ride.frame || ride.test;
  model.updateMatrixWorld(true);
  _box.makeEmpty();
  model.traverse((o) => {
    if (o.isMesh && matchesAncestry(o, test)) _box.expandByObject(o);
  });
  if (_box.isEmpty() || !node) return null;
  _box.getCenter(_center);
  _box.getSize(_size);
  if (ride.cam?.lift) _center.y += ride.cam.lift;

  // Provide live Ferris face-normal & tall park obstacles so CameraRig ALWAYS picks a 100% unobstructed angle
  let faceNormal = null;
  const obstacles = [];
  const park = model.getObjectByName('PARK');
  const ferrisNode = model.getObjectByName('ANIM_ferris');
  if (ferrisNode) {
    ferrisNode.updateWorldMatrix(true, false);
    const fp = new THREE.Vector3().setFromMatrixPosition(ferrisNode.matrixWorld);
    if (ride.id === 'ferris') {
      faceNormal = new THREE.Vector3(0, 0, 1).transformDirection(ferrisNode.matrixWorld);
    } else {
      obstacles.push({ pos: fp, r: 0.062 });
    }
  }
  if (park) {
    park.updateWorldMatrix(true, false);
    // Tall Christmas tree (Blender (0.082, 0.050) -> PARK Three.js (0.082, 0.045, -0.050))
    obstacles.push({ pos: new THREE.Vector3(0.082, 0.045, -0.050).applyMatrix4(park.matrixWorld), r: 0.044 });
    // Swing ride crown (Blender (0.060, -0.022) -> PARK Three.js (0.060, 0.055, 0.022))
    if (ride.id !== 'swing') {
      obstacles.push({ pos: new THREE.Vector3(0.060, 0.055, 0.022).applyMatrix4(park.matrixWorld), r: 0.044 });
    }
    // Carousel canopy (Blender (-0.058, -0.028) -> PARK Three.js (-0.058, 0.042, 0.028))
    if (ride.id !== 'carousel') {
      obstacles.push({ pos: new THREE.Vector3(-0.058, 0.042, 0.028).applyMatrix4(park.matrixWorld), r: 0.044 });
    }
    // Entrance arch (Blender (0, -0.110, 0.032) -> PARK Three.js (0, 0.032, 0.110))
    if (ride.id === 'teacups') {
      obstacles.push({ pos: new THREE.Vector3(0.0, 0.032, 0.110).applyMatrix4(park.matrixWorld), r: 0.036 });
    }
  }

  return {
    node,
    ride,
    faceNormal,
    obstacles,
    point: node.worldToLocal(_center.clone()),
    radius: 0.5 * Math.max(_size.x, _size.y, _size.z),
  };
}

/** Screen pixel of a ride's bounding center (reliable even while moving). */
export function rideScreenPos(ride, model, camera, dom) {
  const anchor = rideAnchor(ride, model);
  if (!anchor) return null;
  anchor.node.updateWorldMatrix(true, false);
  const w = anchor.node.localToWorld(anchor.point.clone());
  w.project(camera);
  const r = dom.getBoundingClientRect();
  return [
    r.left + (w.x * 0.5 + 0.5) * r.width,
    r.top + (-w.y * 0.5 + 0.5) * r.height,
  ];
}

/**
 * Click and hover picking on the 3D view. Hover is resolved at most once per frame;
 * a press only counts as a click when the pointer barely moved, so orbiting never picks.
 */
export function createPicker({ dom, camera, model, photos, enabled, onPick, onHover }) {
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let down = null;
  let pending = null;
  let hover = null;

  const key = (hit) => (hit ? (hit.type === 'photo' ? hit.card : hit.ride.id) : null);

  function cast(e) {
    const r = dom.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObject(model, true)[0];
    if (!hit) return null;
    const card = photos.cardOf(hit.object);
    if (card) return { type: 'photo', card, photo: card.userData.photo, x: e.clientX, y: e.clientY };
    const ride = rideOf(hit.object);
    return ride ? { type: 'ride', ride, x: e.clientX, y: e.clientY } : null;
  }

  dom.addEventListener('pointerdown', (e) => {
    down = { x: e.clientX, y: e.clientY, t: performance.now() };
  });
  dom.addEventListener('pointerup', (e) => {
    if (!down) return;
    const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
    const quick = performance.now() - down.t < 600;
    down = null;
    if (!enabled() || moved > 6 || !quick) return;
    const hit = cast(e);
    if (hit) onPick(hit);
  });
  dom.addEventListener('pointermove', (e) => { pending = e; });
  dom.addEventListener('pointerleave', () => {
    pending = null;
    if (hover) {
      hover = null;
      dom.style.cursor = '';
      onHover(null);
    }
  });

  return {
    update() {
      if (!pending) return;
      const e = pending;
      const hit = enabled() ? cast(e) : null;
      pending = null;
      if (key(hit) !== key(hover)) {
        hover = hit;
        dom.style.cursor = hit ? 'pointer' : '';
        onHover(hit);
      } else if (hit) {
        // Keep hover coordinates fresh for floating tooltip
        onHover(hit);
      }
    },
    get hover() { return hover; },
  };
}
