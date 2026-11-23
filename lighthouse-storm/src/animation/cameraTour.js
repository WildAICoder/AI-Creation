import * as THREE from 'three';

export const TOUR_DURATION = 45.0;

/**
 * 45-Second Cinematic Unified Tour:
 * Phase 1 (0–18s):  Full 360° high aerial orbit around the lighthouse & stormy island in the sky!
 * Phase 2 (18–29s): Graceful descent along the lit stairway onto the covered porch & through the REAL open front doorway!
 * Phase 3 (29–45s): Slow comprehensive sweep inside the cozy cottage (bookshelf, armchair, plaid blanket, tea table,
 *                   telescope, crackling cast-iron stove, nautical wall & panoramic rain-streaked storm windows!).
 *
 * Verified 100% against real architectural bounds:
 *   Open Front Doorway: X in [11.18, 12.42], Y in [10.50, 12.85], Z = 5.40
 *   Interior Bay Room:  X in [4.8, 14.8], Y in [10.50, 13.70], Z in [-0.4, 5.2]
 */
const TOUR_KEYFRAMES = [
  // --- PHASE 1: WIDE 360° AERIAL ORBIT AROUND THE LIGHTHOUSE & ENTIRE ISLAND (0s -> 18s) ---
  { t: 0.0,  pos: [-32.0, 26.0, 34.0],  look: [7.0, 18.5, -2.5],  fov: 48, caption: '高空远眺 · 暴风雨中的孤岛灯塔' },
  { t: 4.5,  pos: [-36.0, 32.0, -20.0], look: [7.0, 20.0, -3.5],  fov: 48, caption: '远距环塔 · 旋转金光划破风暴雨幕' },
  { t: 9.0,  pos: [18.0, 34.0, -48.0],  look: [7.5, 19.0, -3.0],  fov: 48, caption: '远距环塔 · 红铜穹顶与后崖怒涛' },
  { t: 13.5, pos: [48.0, 28.0, 2.0],    look: [8.5, 16.5, -1.0],  fov: 48, caption: '远距环塔 · 守塔人小屋与海蚀孤岛全景' },
  { t: 18.0, pos: [26.0, 16.5, 32.0],   look: [10.5, 13.2, 3.0],  fov: 48, caption: '缓缓靠近 · 弯曲石阶与系泊木艇' },

  // --- PHASE 2: WALKING UP THE LIT STAIRS, ONTO THE PORCH & THROUGH THE REAL DOORWAY (18s -> 28.8s) ---
  { t: 22.0, pos: [14.6, 10.6, 15.2],   look: [11.2, 12.0, 4.8],  fov: 48, caption: '沿湿润石阶缓缓走向温暖木屋' },
  { t: 25.5, pos: [11.8, 12.05, 8.2],   look: [10.8, 11.85, 2.6], fov: 50, caption: '踏上避风木廊 · 暖光从门内溢出' },
  { t: 28.8, pos: [11.8, 11.98, 5.4],   look: [8.2, 11.75, 2.4],  fov: 54, caption: '穿过敞开的木门 · 步入温暖归处' },

  // --- PHASE 3: SLOW COMPREHENSIVE INTERIOR TOUR SHOWING EVERY COZY CORNER (28.8s -> 45s) ---
  { t: 32.5, pos: [11.1, 11.96, 3.2],   look: [7.8, 11.52, 3.4],  fov: 58, caption: '书架烛光、皮质扶手椅与红格纹毛毯' },
  { t: 36.8, pos: [10.7, 11.88, 2.05],  look: [7.1, 11.42, 0.85], fov: 58, caption: '热茶、黄铜提灯、铸铁壁炉与航海墙面' },
  { t: 41.2, pos: [11.35, 11.98, 2.40], look: [5.0, 11.55, 2.40], fov: 60, caption: '外面是末日，屋里是归处' },
  { t: 45.0, pos: [10.70, 11.96, 2.40], look: [4.8, 11.58, 2.40], fov: 59, caption: '外面是末日，屋里是归处' },
];

export const PRESET_VIEWS = {
  exterior: {
    caption: '外景全貌 · 暴风雨海上灯塔',
    landscape: { pos: [-20.5, 11.4, 41.5], look: [3.2, 16.0, -1.5], fov: 48 },
    vertical:  { pos: [-22.5, 12.0, 48.0], look: [6.0, 16.5, -1.0], fov: 58 },
    beamLock: -0.14,
  },
  stairs: {
    caption: '石阶栈道与温暖木廊',
    landscape: { pos: [14.8, 8.6, 17.6], look: [11.4, 11.8, 5.2], fov: 48 },
    vertical:  { pos: [16.2, 9.0, 20.5], look: [11.2, 12.2, 4.8], fov: 58 },
    beamLock: null,
  },
  window_outside: {
    caption: '窗外窥暖 · 雨幕与灯火反差',
    landscape: { pos: [2.7, 12.18, 4.6], look: [7.6, 11.72, 2.1], fov: 48 },
    vertical:  { pos: [2.2, 12.2, 5.2], look: [7.6, 11.75, 2.2], fov: 58 },
    beamLock: null,
  },
  interior: {
    caption: '室内全景 · 守塔人温馨小屋',
    landscape: { pos: [11.35, 11.98, 2.40], look: [5.0, 11.55, 2.40], fov: 60 },
    vertical:  { pos: [11.95, 12.04, 2.42], look: [5.2, 11.58, 2.40], fov: 70 },
    beamLock: null,
  },
  window_closeup: {
    caption: '窗边回望 · 热茶、灯笼与窗外巨浪',
    landscape: { pos: [8.85, 11.88, 3.05], look: [5.1, 11.65, 2.25], fov: 52 },
    vertical:  { pos: [9.45, 11.92, 3.15], look: [5.2, 11.68, 2.30], fov: 62 },
    beamLock: null,
  },
  hearth: {
    caption: '壁炉特写 · 铸铁燃木炉与航海墙面',
    landscape: { pos: [9.45, 11.70, 2.35], look: [7.0, 11.36, 0.35], fov: 48 },
    vertical:  { pos: [9.85, 11.78, 2.65], look: [7.1, 11.42, 0.35], fov: 58 },
    beamLock: null,
  },
};

export function createCameraTour(camera) {
  const posCurve = new THREE.CatmullRomCurve3(
    TOUR_KEYFRAMES.map((k) => new THREE.Vector3(...k.pos)),
    false,
    'centripetal',
    0.5
  );
  const lookCurve = new THREE.CatmullRomCurve3(
    TOUR_KEYFRAMES.map((k) => new THREE.Vector3(...k.look)),
    false,
    'centripetal',
    0.5
  );

  let mode = 'tour';
  let playing = true;
  let tourTime = 0;
  let isVertical = false;

  let transitionT = 1.0;
  const fromPos = new THREE.Vector3();
  const fromLook = new THREE.Vector3();
  let fromFov = 48;
  const currentLook = new THREE.Vector3(6.5, 22.0, -5.0);
  const targetPos = new THREE.Vector3();
  const targetLook = new THREE.Vector3();
  let targetFov = 48;
  let caption = TOUR_KEYFRAMES[0].caption;

  function timeToSplineU(t) {
    const n = TOUR_KEYFRAMES.length - 1;
    const clamped = THREE.MathUtils.clamp(t, 0, TOUR_DURATION);
    for (let i = 0; i < n; i++) {
      const k0 = TOUR_KEYFRAMES[i];
      const k1 = TOUR_KEYFRAMES[i + 1];
      if (clamped <= k1.t) {
        const local = (clamped - k0.t) / Math.max(0.001, k1.t - k0.t);
        caption = k0.caption;
        return { u: (i + local) / n, fov: THREE.MathUtils.lerp(k0.fov, k1.fov, local) };
      }
    }
    caption = TOUR_KEYFRAMES[n].caption;
    return { u: 1.0, fov: TOUR_KEYFRAMES[n].fov };
  }

  function computeInteriorFactor(p) {
    const inX = THREE.MathUtils.smoothstep(p.x, 4.4, 5.4) * (1.0 - THREE.MathUtils.smoothstep(p.x, 14.8, 15.6));
    const inZ = THREE.MathUtils.smoothstep(p.z, -0.8, 0.0) * (1.0 - THREE.MathUtils.smoothstep(p.z, 4.9, 6.2));
    const inY = THREE.MathUtils.smoothstep(p.y, 10.3, 10.8) * (1.0 - THREE.MathUtils.smoothstep(p.y, 13.8, 14.6));
    return THREE.MathUtils.clamp(inX * inZ * inY, 0, 1);
  }

  function applyInstant(p, l, fov) {
    camera.position.copy(p);
    currentLook.copy(l);
    camera.fov = fov;
    camera.updateProjectionMatrix();
    camera.lookAt(currentLook);
  }

  function setPreset(presetKey, instant = false) {
    if (presetKey === 'tour') {
      mode = 'tour';
      playing = true;
      transitionT = instant ? 1.0 : 0.0;
      fromPos.copy(camera.position);
      fromLook.copy(currentLook);
      fromFov = camera.fov;
      return;
    }
    const spec = PRESET_VIEWS[presetKey];
    if (!spec) return;
    mode = presetKey;
    playing = false;
    caption = spec.caption;
    const framing = isVertical ? spec.vertical : spec.landscape;
    targetPos.set(...framing.pos);
    targetLook.set(...framing.look);
    targetFov = framing.fov;

    if (instant) {
      transitionT = 1.0;
      applyInstant(targetPos, targetLook, targetFov);
    } else {
      fromPos.copy(camera.position);
      fromLook.copy(currentLook);
      fromFov = camera.fov;
      transitionT = 0.0;
    }
  }

  function setVertical(v) {
    isVertical = v;
    if (mode !== 'tour' && PRESET_VIEWS[mode]) {
      const framing = isVertical ? PRESET_VIEWS[mode].vertical : PRESET_VIEWS[mode].landscape;
      targetPos.set(...framing.pos);
      targetLook.set(...framing.look);
      targetFov = framing.fov;
      transitionT = 0.0;
      fromPos.copy(camera.position);
      fromLook.copy(currentLook);
      fromFov = camera.fov;
    }
  }

  applyInstant(
    new THREE.Vector3(...TOUR_KEYFRAMES[0].pos),
    new THREE.Vector3(...TOUR_KEYFRAMES[0].look),
    TOUR_KEYFRAMES[0].fov
  );

  return {
    getMode: () => mode,
    isPlaying: () => playing,
    getTourTime: () => tourTime,
    getCaption: () => caption,
    getCurrentLook: () => currentLook.clone(),
    getBeamLock: () => (mode !== 'tour' && PRESET_VIEWS[mode] ? PRESET_VIEWS[mode].beamLock : null),
    setPlaying(val) {
      playing = val;
      if (val && mode !== 'tour') {
        mode = 'tour';
        fromPos.copy(camera.position);
        fromLook.copy(currentLook);
        fromFov = camera.fov;
        transitionT = 0.0;
      }
    },
    restart() {
      mode = 'tour';
      tourTime = 0;
      playing = true;
      transitionT = 1.0;
    },
    seek(t) {
      mode = 'tour';
      tourTime = THREE.MathUtils.clamp(t, 0, TOUR_DURATION);
      transitionT = 1.0;
    },
    setPreset,
    setVertical,
    update(dt, elapsed) {
      if (mode === 'tour') {
        if (playing) {
          tourTime = (tourTime + dt) % TOUR_DURATION;
        }
        const { u, fov } = timeToSplineU(tourTime);
        posCurve.getPoint(u, targetPos);
        lookCurve.getPoint(u, targetLook);
        targetFov = isVertical ? Math.min(68, fov + 10) : fov;
      }

      if (transitionT < 1.0) {
        transitionT = Math.min(1.0, transitionT + dt * 0.95);
        const ease = transitionT * transitionT * (3.0 - 2.0 * transitionT);
        camera.position.lerpVectors(fromPos, targetPos, ease);
        currentLook.lerpVectors(fromLook, targetLook, ease);
        camera.fov = THREE.MathUtils.lerp(fromFov, targetFov, ease);
      } else {
        const interiorF = computeInteriorFactor(targetPos);
        const breath = THREE.MathUtils.lerp(0.05, 0.010, interiorF);
        camera.position.set(
          targetPos.x + Math.sin(elapsed * 0.55) * breath,
          targetPos.y + Math.cos(elapsed * 0.72) * breath * 0.8,
          targetPos.z
        );
        currentLook.copy(targetLook);
        camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, Math.min(1, dt * 6));
      }

      camera.updateProjectionMatrix();
      camera.lookAt(currentLook);

      return computeInteriorFactor(camera.position);
    },
  };
}
