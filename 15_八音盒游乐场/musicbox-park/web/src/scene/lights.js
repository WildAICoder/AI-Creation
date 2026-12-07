import * as THREE from 'three';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { TL, smooth } from '../timeline.js';

const BULBS = [
  'bulb_warm', 'bulb_red', 'bulb_yellow', 'bulb_green', 'bulb_blue', 'bulb_pink',
  'sign_glow', 'window_warm', 'cabin_glow', 'star_glow',
];
const DIM = { sign_glow: 0.42, window_warm: 0.72, cabin_glow: 0.65, star_glow: 0.85 };
const KEY = 4.1;
const KEY_COLOR = new THREE.Color(0xffd09a);
const MOON_COLOR = new THREE.Color(0x6e8bff);
const SOFT = 2.8;

/** Studio warm key + cool winter rim outside, balanced warm miniature pools inside. */
export function createLights(scene, model) {
  RectAreaLightUniformsLib.init();
  const key = new THREE.SpotLight(0xffd09a, KEY, 0, 0.48, 0.82, 2);
  key.position.set(-0.62, 1.16, 0.88);
  key.target.position.set(0, 0.1, -0.02);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.near = 0.5;
  key.shadow.camera.far = 2.6;
  key.shadow.bias = -0.00035;
  key.shadow.normalBias = 0.0018;
  key.shadow.radius = 12;
  key.shadow.intensity = 0.82;
  scene.add(key, key.target);

  const rim = new THREE.DirectionalLight(0x9fb8f5, 0.28);
  rim.position.set(0.9, 0.72, -1.1);
  scene.add(rim);

  const fill = new THREE.HemisphereLight(0xffe4c4, 0x22140c, 0.22);
  scene.add(fill);

  // Warm softbox on the winding-key side; eases back as the park's own lights take over
  const side = new THREE.RectAreaLight(0xffcf9a, SOFT, 0.52, 0.52);
  side.position.set(0.95, 0.42, 0.30);
  side.lookAt(0, 0.12, 0);
  scene.add(side);

  // Balanced warm point-light pools inside the park (carefully tuned to avoid snow blowout!)
  const inner = [];
  const addInner = (x, y, z, intensity, dist, color = 0xffbe72) => {
    const l = new THREE.PointLight(color, 0, dist, 2);
    l.position.set(x, y, z);
    l.userData.base = intensity;
    scene.add(l);
    inner.push(l);
    return l;
  };
  addInner(0.0, 0.33, 0.0, 0.022, 0.95, 0xffc67d);      // gentle main canopy warmth (no center blowout!)
  addInner(-0.075, 0.19, 0.045, 0.011, 0.42, 0xffb866); // carousel + pirate side
  addInner(0.078, 0.19, 0.045, 0.011, 0.42, 0xffbd6b);  // swing + teacups side
  addInner(0.0, 0.21, -0.085, 0.014, 0.48, 0xffc375);   // Ferris wheel glow
  addInner(0.082, 0.22, -0.052, 0.016, 0.45, 0xffbd5c); // Christmas tree warm amber glow
  addInner(-0.060, 0.145, 0.086, 0.009, 0.32, 0xffaa4d);// gingerbread hearth warmth
  addInner(0.0, 0.165, 0.105, 0.008, 0.32, 0xffbe6a);   // entrance arch lantern

  // Dedicated dual warm jewel lights inside the front mechanism chamber so BOTH the pinned
  // brass cylinder AND all 18 fluttering comb teeth + spring barrel gleam warmly through the glass
  const mechLightFront = new THREE.PointLight(0xffc36e, 0.006, 0.30, 2);
  mechLightFront.position.set(0.028, 0.076, 0.142);
  const mechLightComb = new THREE.PointLight(0xffb454, 0.005, 0.28, 2);
  mechLightComb.position.set(-0.026, 0.078, 0.100);
  scene.add(mechLightFront, mechLightComb);

  // Collect all emissive bulb/window materials exported from Blender
  const bulbs = [];
  model.traverse((o) => {
    if (!o.isMesh) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    for (const m of mats) {
      if (BULBS.includes(m.name) && !bulbs.some((b) => b.material === m)) {
        bulbs.push({ material: m, name: m.name, base: (m.emissiveIntensity || 1) * (DIM[m.name] ?? 1) });
      }
    }
  });

  let mode = 0; // 0 warm candlelit living room, 1 starry winter night glow
  let modeMix = 0;

  function update(s, dt = 0.016) {
    const k = smooth((s.t - TL.lightStart) / TL.lightDur);
    modeMix += (mode - modeMix) * Math.min(1, dt * 2.2);
    const flick = 1 + 0.03 * Math.sin(s.t * 6.9) + 0.018 * Math.sin(s.t * 12.7 + 1.3);

    key.intensity = KEY * (1 - 0.26 * k) * (1 - 0.84 * modeMix);
    key.color.lerpColors(KEY_COLOR, MOON_COLOR, modeMix);
    rim.intensity = 0.28 + 0.22 * modeMix; // cool starry moonlight rim lifts in night mode
    fill.intensity = 0.22 * (1 - 0.62 * modeMix);
    side.intensity = SOFT * (1 - 0.62 * k) * (1 - 0.62 * modeMix);

    const boost = 1 + 0.75 * modeMix;
    for (const l of inner) l.intensity = l.userData.base * k * flick * boost;
    // Mechanism interior glows warmly even when closed, and blooms richly in night mode
    const mechGain = flick * (1 + 0.85 * modeMix);
    mechLightFront.intensity = (0.0065 + 0.0135 * k) * mechGain;
    mechLightComb.intensity = (0.0055 + 0.0125 * k) * mechGain;

    for (const [i, b] of bulbs.entries()) {
      const m = b.material;
      const isStaticGlow = b.name === 'window_warm' || b.name === 'cabin_glow' || b.name === 'sign_glow' || b.name === 'star_glow';
      const chase = isStaticGlow ? 0 : modeMix * (0.42 + 0.42 * Math.sin(s.t * 3.0 - i * 1.25));
      const twinkle = isStaticGlow
        ? 0.94 + 0.06 * Math.sin(s.t * 1.9 + i * 1.3)
        : 0.86 + 0.14 * Math.sin(s.t * (2.1 + i * 0.37) + i * 1.7);
      const nightGain = isStaticGlow ? (1 + 0.65 * modeMix) : (1 + 0.80 * modeMix);
      m.emissiveIntensity = b.base * k * twinkle * nightGain * (1 - 0.45 * chase);
    }
  }

  return {
    key, rim, fill, side, inner, mechLightFront, mechLightComb, bulbs, update,
    setMode(m) { mode = m; },
    snap() { modeMix = mode; },
    get mode() { return mode; },
    get mix() { return modeMix; },
  };
}
