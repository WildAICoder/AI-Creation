import * as THREE from 'three';

/**
 * Reference-Matched 5-Shot Cinema Camera Configuration (`CAMERA_SHOTS`)
 * Choreographed frame-by-frame to match the 4K original video (frame_01–frame_23):
 *   Shot 1 (0–8s)   : 峡湾渔村全景慢推 (frame_01–03)
 *   Shot 2 (8–15s)  : 雪林脚印小径漫步 (frame_04–05)
 *   Shot 3 (15–22s) : 溪流极光倒影特写 (frame_06–09)
 *   Shot 4 (22–30s) : 拱形木桥远眺与上摇 (frame_10–11)
 *   Shot 5 (30–42s) : 渔村环绕上摇至弯月星空 (frame_12–23)
 */
export const CAMERA_SHOTS = [
  {
    id: 'shot_village_push',
    label: '渔村全景',
    title: '镜头一 · 峡湾渔村全景慢推',
    subtitle: 'LOFOTEN FJORD · HARBOR SLOW PUSH',
    anchorKey: 'Cam_Village_Start',
    startSec: 0,
    endSec: 8,
    fov: 76,
    damping: 4.5,
    // Sweeping ultra-wide IMAX harbor vista: BOTH serrated snow peaks, left pine shore, full mirrored fjord,
    // BOTH red-white fishing boats + piers, ALL 8 handcrafted Rorbu cabins, towering right cliff & S-curve aurora!
    useAbsolutePositions: true,
    positions: [
      [5.2, 11.6, 32.6],
      [5.4, 10.8, 29.2],
      [5.6, 10.0, 25.8],
      [5.8,  9.2, 22.6],
    ],
    lookAtPoints: [
      [4.4, 6.6, -14.0],
      [4.3, 6.8, -15.5],
      [4.1, 7.0, -17.0],
      [3.9, 7.2, -18.5],
    ],
  },
  {
    id: 'shot_forest_trail',
    label: '雪林小径',
    title: '镜头二 · 雪林脚印小径漫步',
    subtitle: 'SNOWDRIFT FOOTPATH · PINES & AURORA',
    anchorKey: 'Cam_Forest_Trail',
    startSec: 8,
    endSec: 15,
    fov: 74,
    damping: 4.2,
    // Wide low walk hugging the pillowy undulating snowdrift footprint trail while opening up the towering
    // snow-laden spruces, gnarled winter trees, dark creek edge on right, and vast overhead aurora!
    useAbsolutePositions: true,
    positions: [
      [-18.6, 3.16, 78.8],
      [-17.2, 3.24, 75.8],
      [-16.0, 3.24, 72.6],
      [-15.2, 2.82, 69.6],
    ],
    lookAtPoints: [
      [-13.0, 2.10, 60.0],
      [-12.2, 3.20, 54.0],
      [-10.6, 6.40, 40.0],
      [ -9.0, 11.5, 22.0],
    ],
  },
  {
    id: 'shot_stream_reflection',
    label: '溪流倒影',
    title: '镜头三 · 溪流极光倒影特写',
    subtitle: 'FOREST BROOK · MIRRORED PINES & AURORA',
    anchorKey: 'Cam_Stream_View',
    startSec: 15,
    endSec: 22,
    fov: 78,
    damping: 4.5,
    // Ultra-wide symmetrical skim over the calm mirror-like forest brook flanked by thick pillowy snowbanks
    // & feathery spruces, showcasing sweeping planar reflections of pines, bridge, village & aurora!
    useAbsolutePositions: true,
    positions: [
      [-9.8, 2.66, 81.2],
      [-7.4, 2.56, 74.8],
      [-5.0, 2.46, 68.4],
      [-2.8, 2.38, 62.0],
    ],
    lookAtPoints: [
      [-6.1, 1.00, 65.0],
      [-4.0, 0.90, 59.0],
      [-2.2, 0.90, 52.5],
      [-0.8, 1.00, 46.5],
    ],
  },
  {
    id: 'shot_bridge_tilt',
    label: '木桥远眺',
    title: '镜头四 · 拱形木桥远眺与上摇',
    subtitle: 'ARCHED TIMBER BRIDGE · VILLAGE TO ZENITH AURORA',
    anchorKey: 'Cam_Bridge_View',
    startSec: 22,
    endSec: 30,
    fov: 74,
    damping: 3.8,
    // Wide low vantage over creek water framing the full arched timber bridge, both snowbanks, flanking spruces,
    // glowing village at the foot of the towering cliff, then smoothly tilting UP into the vast zenith aurora!
    useAbsolutePositions: true,
    positions: [
      [4.1, 1.72, 49.0],
      [4.2, 1.78, 46.6],
      [4.2, 1.84, 44.6],
      [4.2, 1.88, 43.2],
    ],
    lookAtPoints: [
      [ 5.4,  4.8, -14.0],
      [ 5.0,  6.2, -16.0],
      [ 2.5, 22.0, -32.0],
      [-2.0, 56.0, -45.0],
    ],
  },
  {
    id: 'shot_village_moon_tilt',
    label: '仰望弯月',
    title: '镜头五 · 渔村环绕上摇至弯月星空',
    subtitle: 'HARBOR GLIDE · TILT UP TO CRESCENT MOON & STARS',
    anchorKey: 'Cam_Village_Start',
    startSec: 30,
    endSec: 42,
    fov: 74,
    damping: 3.5,
    // Wide sweeping harbor glide showcasing the full bay, serrated left peaks & handcrafted cabins,
    // then tilting majestically UP leaving glowing roofs along the bottom while framing the FULL crescent moon & aurora!
    useAbsolutePositions: true,
    positions: [
      [-1.2, 10.5, 28.2],
      [ 5.8, 10.0, 27.2],
      [10.2,  9.4, 24.6],
      [11.6,  9.0, 22.0],
      [11.4,  8.8, 21.2],
    ],
    lookAtPoints: [
      [-3.0,  5.8, -16.0],
      [ 4.0,  6.2, -14.0],
      [ 5.8,  7.0, -12.0],
      [-6.5, 24.5, -42.0],
      [-22.0, 42.0, -58.0],
    ],
  },
];

export const TOTAL_TOUR_DURATION = CAMERA_SHOTS[CAMERA_SHOTS.length - 1].endSec;

function smoothEase(t) {
  const s = Math.max(0, Math.min(1, t));
  const cubic = s * s * (3 - 2 * s);
  return THREE.MathUtils.lerp(s, cubic, 0.52);
}

export function createCameraDirector({
  camera,
  controls,
  onShotChange = () => {},
  onModeChange = () => {},
  onFadeChange = () => {},
  onProgressChange = () => {},
}) {
  let mode = 'cinema';
  let compiledShots = [];
  let activeShotIdx = 0;
  let shotElapsed = 0;

  const FADE_OUT_DUR = 0.45;
  const FADE_IN_DUR = 0.50;
  let fadePhase = 'none';
  let fadeTimer = 0;
  let pendingShotIdx = -1;

  const desiredPos = new THREE.Vector3();
  const desiredLookAt = new THREE.Vector3();
  const currentLookAt = new THREE.Vector3(-4.5, 8.6, -22.0);

  const freeFly = {
    active: false,
    progress: 0,
    duration: 1.4,
    fromPos: new THREE.Vector3(),
    toPos: new THREE.Vector3(),
    fromTarget: new THREE.Vector3(),
    toTarget: new THREE.Vector3(),
  };

  controls.enableDamping = true;
  controls.dampingFactor = 0.055;
  controls.maxPolarAngle = Math.PI * 0.485;
  controls.minPolarAngle = 0.08;
  controls.minDistance = 2.5;
  controls.maxDistance = 125.0;
  controls.enabled = false;

  function initFromModel(glbCameras = {}) {
    compiledShots = CAMERA_SHOTS.map((cfg) => {
      const anchor = glbCameras[cfg.anchorKey]?.position?.clone() || new THREE.Vector3(0, 5, 10);
      const posPts = cfg.useAbsolutePositions
        ? cfg.positions.map((p) => new THREE.Vector3(p[0], p[1], p[2]))
        : cfg.positionOffsets.map((o) => anchor.clone().add(new THREE.Vector3(o[0], o[1], o[2])));
      const lookPts = cfg.lookAtPoints.map((p) => new THREE.Vector3(p[0], p[1], p[2]));
      return {
        ...cfg,
        duration: cfg.endSec - cfg.startSec,
        posCurve: new THREE.CatmullRomCurve3(posPts, false, 'centripetal', 0.5),
        lookCurve: new THREE.CatmullRomCurve3(lookPts, false, 'centripetal', 0.5),
      };
    });

    snapToShot(0, 0.0);
    setMode('cinema', true);
  }

  function snapToShot(index, normalizedT = 0.0) {
    if (!compiledShots.length) return;
    const clampedIdx = ((index % compiledShots.length) + compiledShots.length) % compiledShots.length;
    const shot = compiledShots[clampedIdx];
    const u = Math.max(0, Math.min(1, normalizedT));

    activeShotIdx = clampedIdx;
    shotElapsed = u * shot.duration;

    const e = smoothEase(u);
    shot.posCurve.getPointAt(e, desiredPos);
    shot.lookCurve.getPointAt(e, desiredLookAt);

    camera.position.copy(desiredPos);
    currentLookAt.copy(desiredLookAt);
    camera.fov = shot.fov;
    camera.updateProjectionMatrix();
    camera.lookAt(currentLookAt);

    controls.target.copy(currentLookAt);
    onShotChange(activeShotIdx, shot);
    onProgressChange((shot.startSec + shotElapsed) / TOTAL_TOUR_DURATION, u, activeShotIdx);
  }

  function setMode(nextMode, silent = false) {
    mode = nextMode === 'free' ? 'free' : 'cinema';
    controls.enabled = mode === 'free';
    freeFly.active = false;

    if (mode === 'free') {
      fadePhase = 'none';
      onFadeChange(0);
      const fwd = new THREE.Vector3();
      camera.getWorldDirection(fwd);
      const dist = Math.min(Math.max(camera.position.distanceTo(currentLookAt), 8), 32);
      controls.target.copy(camera.position).addScaledVector(fwd, dist);
      controls.target.y = Math.max(0.5, controls.target.y);
      controls.update();
    } else if (compiledShots.length > 0) {
      currentLookAt.copy(controls.target);
    }

    if (!silent) onModeChange(mode);
  }

  function startFadeCutTo(targetIdx) {
    pendingShotIdx = ((targetIdx % compiledShots.length) + compiledShots.length) % compiledShots.length;
    fadePhase = 'out';
    fadeTimer = 0;
  }

  function jumpToShot(index, { instant = false, forceCinema = false } = {}) {
    if (!compiledShots.length) return;
    const targetIdx = ((index % compiledShots.length) + compiledShots.length) % compiledShots.length;

    if (forceCinema && mode !== 'cinema') setMode('cinema');

    if (mode === 'free') {
      const shot = compiledShots[targetIdx];
      activeShotIdx = targetIdx;
      onShotChange(activeShotIdx, shot);
      const tp = shot.posCurve.getPointAt(0.15);
      const tl = shot.lookCurve.getPointAt(0.15);
      if (instant) {
        camera.position.copy(tp);
        controls.target.copy(tl);
        controls.update();
      } else {
        freeFly.active = true;
        freeFly.progress = 0;
        freeFly.fromPos.copy(camera.position);
        freeFly.toPos.copy(tp);
        freeFly.fromTarget.copy(controls.target);
        freeFly.toTarget.copy(tl);
      }
      return;
    }

    if (instant) {
      fadePhase = 'none';
      onFadeChange(0);
      snapToShot(targetIdx, 0.0);
    } else {
      startFadeCutTo(targetIdx);
    }
  }

  function seekShot(index, normalizedT = 0.0) {
    fadePhase = 'none';
    onFadeChange(0);
    snapToShot(index, normalizedT);
  }

  controls.addEventListener('start', () => {
    freeFly.active = false;
  });

  function update(delta) {
    if (!compiledShots.length) return;

    if (mode === 'free') {
      if (freeFly.active) {
        freeFly.progress += delta / freeFly.duration;
        const t = smoothEase(Math.min(freeFly.progress, 1.0));
        camera.position.lerpVectors(freeFly.fromPos, freeFly.toPos, t);
        controls.target.lerpVectors(freeFly.fromTarget, freeFly.toTarget, t);
        if (freeFly.progress >= 1.0) freeFly.active = false;
      }
      controls.update();
      if (camera.position.y < 1.15) camera.position.y = 1.15;
      if (controls.target.y < 0.35) controls.target.y = 0.35;
      currentLookAt.copy(controls.target);
      return;
    }

    const shot = compiledShots[activeShotIdx];
    shotElapsed += delta;

    if (fadePhase === 'out') {
      fadeTimer += delta;
      const f = Math.min(1, fadeTimer / FADE_OUT_DUR);
      onFadeChange(f * f * (3 - 2 * f));
      if (fadeTimer >= FADE_OUT_DUR) {
        snapToShot(pendingShotIdx, 0.0);
        fadePhase = 'in';
        fadeTimer = 0;
        return;
      }
    } else if (fadePhase === 'in') {
      fadeTimer += delta;
      const f = 1 - Math.min(1, fadeTimer / FADE_IN_DUR);
      onFadeChange(f * f * (3 - 2 * f));
      if (fadeTimer >= FADE_IN_DUR) {
        fadePhase = 'none';
        onFadeChange(0);
      }
    } else if (shotElapsed >= shot.duration - FADE_OUT_DUR) {
      startFadeCutTo((activeShotIdx + 1) % compiledShots.length);
    }

    const u = Math.max(0, Math.min(1, shotElapsed / shot.duration));
    const easedU = smoothEase(u);

    shot.posCurve.getPointAt(easedU, desiredPos);
    shot.lookCurve.getPointAt(easedU, desiredLookAt);

    const alpha = 1 - Math.exp(-shot.damping * delta);
    camera.position.lerp(desiredPos, alpha);
    currentLookAt.lerp(desiredLookAt, alpha);

    if (Math.abs(camera.fov - shot.fov) > 0.02) {
      camera.fov = THREE.MathUtils.lerp(camera.fov, shot.fov, alpha);
      camera.updateProjectionMatrix();
    }

    camera.lookAt(currentLookAt);
    onProgressChange((shot.startSec + Math.min(shotElapsed, shot.duration)) / TOTAL_TOUR_DURATION, u, activeShotIdx);
  }

  return {
    initFromModel,
    setMode,
    getMode: () => mode,
    getActiveShotIndex: () => activeShotIdx,
    getShots: () => compiledShots,
    jumpToShot,
    seekShot,
    update,
  };
}
