import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const MODEL_FILES = [
  { key: 'cliff', path: './models/cliff.glb', label: '海蚀岩礁与悬崖峭壁' },
  { key: 'lighthouse', path: './models/lighthouse.glb', label: '海上灯塔与玻璃灯室' },
  { key: 'keeper_house', path: './models/keeper_house.glb', label: '守塔人小屋与海景凸窗' },
  { key: 'furniture', path: './models/furniture.glb', label: '室内家具、壁炉与航海小物' },
  { key: 'pier_props', path: './models/pier_props.glb', label: '弯曲石阶、栈桥与路灯' },
  { key: 'boat', path: './models/boat.glb', label: '系泊木艇' },
];

/**
 * Enhances coastal cliff rock PBR material with world-space height stratification:
 * - Lower sea-splash zone (Y < 2.8m): wet glossy dark slate + faint salt/sea-foam crust lines
 * - Mid cliff rock faces (Y = 2.8..9.5m): weathered cool granite/slate mineral ridges & moonlight catch (never pitch black!)
 * - Upper plateau (Y > 8.2m): subtle damp coastal moss/lichen tint on upward-facing ledges
 */
function enhanceCoastalRockMaterial(mat) {
  if (!mat || mat.userData.rockEnhanced) return;
  mat.userData.rockEnhanced = true;
  mat.roughness = 0.56;
  mat.metalness = 0.04;
  mat.envMapIntensity = 1.15;

  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vRockWorldPos;
        varying vec3 vRockWorldNormal;`
      )
      .replace(
        '#include <worldpos_vertex>',
        `#include <worldpos_vertex>
        vRockWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vRockWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vRockWorldPos;
        varying vec3 vRockWorldNormal;`
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        float wy = vRockWorldPos.y;
        float upSlope = clamp(vRockWorldNormal.y, 0.0, 1.0);
        // Subtle horizontal slate strata bands
        float strata = 0.5 + 0.5 * sin(wy * 3.1 + vRockWorldPos.x * 0.45 + vRockWorldPos.z * 0.35);
        // Weather-lightened cool slate granite ridge tone so rocks read richly & sculpturally at night!
        vec3 ridgeTint = vec3(0.17, 0.23, 0.30) * (0.45 + 0.55 * strata);
        diffuseColor.rgb = mix(diffuseColor.rgb, max(diffuseColor.rgb * 0.90, ridgeTint), 0.48 * (0.35 + 0.65 * upSlope));

        // Wet darker splash zone right at waterline + crisp silver-grey sea spray mineral rim (100% NaN-safe!)
        float wetZone = 1.0 - smoothstep(0.6, 3.6, wy);
        diffuseColor.rgb *= mix(1.0, 0.72, wetZone * 0.65);
        float dFoam = (wy - 1.15) * 1.4;
        float foamLine = exp(-(dFoam * dFoam)) * (0.4 + 0.6 * strata);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.34, 0.44, 0.54), foamLine * 0.42);

        // Damp olive coastal moss/turf on flat upper ledges near cottage & stairs
        float mossZone = smoothstep(7.2, 10.1, wy) * smoothstep(0.58, 0.90, upSlope);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.09, 0.16, 0.10), mossZone * 0.58);`
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
        float wetR = 1.0 - smoothstep(0.5, 4.2, vRockWorldPos.y);
        // Wet lower rocks gleam softly in moonlight & lantern reflections; higher ledges stay stony
        roughnessFactor = mix(roughnessFactor, 0.26, wetR * 0.65);`
      );
  };
  mat.needsUpdate = true;
}

export async function loadUnifiedWorld(scene, rainWindowMat, onProgress) {
  const loader = new GLTFLoader();
  const group = new THREE.Group();
  group.name = 'UnifiedBlenderWorld';

  const models = {};
  const rainPanes = [];
  const interactables = [];

  // References for interactive toggles (door pivot, emissive bulbs)
  let doorPivot = null;
  let doorOpen = true;
  let doorAngleCur = 0; // 0 = default open (~82 deg from Blender), closed rotates +80 deg around hinge!
  const tableLanternGlows = [];
  const pendantGlows = [];
  const radioDialMeshes = [];

  for (let i = 0; i < MODEL_FILES.length; i++) {
    const item = MODEL_FILES[i];
    if (onProgress) onProgress((i / MODEL_FILES.length) * 0.9, `正在加载：${item.label}…`);

    const gltf = await loader.loadAsync(item.path);
    const root = gltf.scene;
    root.name = `Model_${item.key}`;

    let doorLeafObj = null;
    let doorKnobObj = null;

    root.traverse((obj) => {
      if (!obj.isMesh) return;
      const n = obj.name || '';

      // 1. Coastal cliff rock stratification & wet-sheen upgrade!
      if (item.key === 'cliff' && (n.startsWith('Island_Cliff') || n.startsWith('Cliff_Crag'))) {
        enhanceCoastalRockMaterial(obj.material);
      }

      // 2. Real-time flowing raindrop glass panes
      if (n.startsWith('bay_window_glass') || n.startsWith('side_window_glass') || n.startsWith('porch_window_glass')) {
        obj.material = rainWindowMat;
        obj.renderOrder = 4;
        obj.castShadow = false;
        obj.receiveShadow = false;
        rainPanes.push(obj);
        return;
      }

      // 3. Clear glass
      if (n.includes('LanternGlass') || n.includes('Glass') || n.includes('Jar')) {
        if (obj.material) {
          obj.material.transparent = true;
          obj.material.opacity = 0.24;
          obj.material.roughness = 0.08;
          obj.material.depthWrite = false;
        }
        obj.castShadow = false;
        return;
      }

      // 4. Emissive lights & selective bloom calibration (keep indoor lamps soft warm gold, NOT harsh white!)
      if (n.includes('Glow') || n.includes('FresnelCore') || n.includes('Bulb') || n.includes('Flame') || n.includes('RadioDial')) {
        if (obj.material) {
          obj.material = obj.material.clone();
          const isOutdoorBeacon = n.includes('FresnelCore') || n.includes('StairLantern') || n.includes('PorchLantern');
          obj.material.emissiveIntensity = n.includes('FresnelCore') ? 2.8 : (isOutdoorBeacon ? 1.85 : 1.15);
          obj.material.toneMapped = !isOutdoorBeacon;
        }
        if (n.includes('Int_Lantern_Flame')) tableLanternGlows.push(obj);
        if (n.includes('KH_PendantBulb')) pendantGlows.push(obj);
        if (n.includes('RadioDial')) radioDialMeshes.push(obj);
        obj.castShadow = false;
        return;
      }

      // 5. Tag interactive clickable objects!
      if (n === 'KH_FrontDoor_Leaf' || n === 'KH_DoorKnob') {
        obj.userData.interact = { type: 'door', label: '🚪 点击开关木门' };
        interactables.push(obj);
        if (n === 'KH_FrontDoor_Leaf') doorLeafObj = obj;
        if (n === 'KH_DoorKnob') doorKnobObj = obj;
      } else if (n.startsWith('Int_Stove') || n.startsWith('Int_BurningLog') || n.startsWith('Int_Kettle')) {
        obj.userData.interact = { type: 'stove', label: '🔥 点击拨火添柴' };
        interactables.push(obj);
      } else if (n.startsWith('Int_Lantern_')) {
        obj.userData.interact = { type: 'table_lantern', label: '🏮 点击开关茶几提灯' };
        interactables.push(obj);
      } else if (n.startsWith('KH_Pendant')) {
        obj.userData.interact = { type: 'pendant', label: '💡 点击开关屋顶吊灯' };
        interactables.push(obj);
      } else if (n.startsWith('Int_Radio')) {
        obj.userData.interact = { type: 'radio', label: '📻 点击开关老式收音机' };
        interactables.push(obj);
      } else if (n.startsWith('Int_Telescope') || n.startsWith('Int_Tripod')) {
        obj.userData.interact = { type: 'telescope', label: '🔭 点击移至望远镜旁观海' };
        interactables.push(obj);
      }

      const isMinorDetail = n.includes('IvyLeaf') || n.includes('Flower') || n.includes('Book_') || n.includes('RailMid') || n.includes('Cliff_Grass');
      obj.castShadow = !isMinorDetail && item.key !== 'cliff';
      obj.receiveShadow = true;
    });

    // Reparent front door leaf + knob onto its exact right-hinge pivot (12.36, 10.50, 5.30) so clicking smoothly opens/closes the real door!
    if (item.key === 'keeper_house' && doorLeafObj) {
      doorPivot = new THREE.Group();
      doorPivot.name = 'FrontDoorHingePivot';
      doorPivot.position.set(12.36, 10.50, 5.30);
      root.add(doorPivot);
      root.updateMatrixWorld(true);
      doorPivot.attach(doorLeafObj);
      if (doorKnobObj) doorPivot.attach(doorKnobObj);
    }

    models[item.key] = root;
    group.add(root);
  }

  // Moored wooden rowboat at (16.8, 0, 26.5)
  const boatPivot = new THREE.Group();
  boatPivot.name = 'MooredBoatPivot';
  boatPivot.position.set(16.8, 0.1, 26.5);
  boatPivot.rotation.y = THREE.MathUtils.degToRad(24);
  if (models.boat) {
    group.remove(models.boat);
    boatPivot.add(models.boat);
    group.add(boatPivot);
  }

  const bollardAnchor = new THREE.Vector3(18.7, 2.45, 28.4);
  const ropeSegs = 14;
  const ropePositions = new Float32Array((ropeSegs + 1) * 3);
  const ropeGeo = new THREE.BufferGeometry();
  ropeGeo.setAttribute('position', new THREE.BufferAttribute(ropePositions, 3));
  const mooringRope = new THREE.Line(ropeGeo, new THREE.LineBasicMaterial({ color: 0x9b825d }));
  mooringRope.frustumCulled = false;
  group.add(mooringRope);

  scene.add(group);
  if (onProgress) onProgress(1.0, '场景就绪');

  const tmpBow = new THREE.Vector3();

  return {
    group,
    models,
    boatPivot,
    rainPanes,
    interactables,
    toggleDoor() {
      doorOpen = !doorOpen;
      return doorOpen;
    },
    setDoorOpen(v) {
      doorOpen = v;
    },
    setTableLanternVisual(on) {
      tableLanternGlows.forEach((m) => { m.visible = on; });
    },
    setPendantVisual(on) {
      pendantGlows.forEach((m) => {
        if (m.material) m.material.emissiveIntensity = on ? 2.2 : 0.05;
      });
    },
    setRadioVisual(on) {
      radioDialMeshes.forEach((m) => {
        if (m.material) m.material.emissiveIntensity = on ? 2.6 : 0.2;
      });
    },
    update(time, dt, evaluateWaveHeight, evaluateWaveNormal) {
      // Smoothly swing real wooden entrance door around its hinge
      if (doorPivot) {
        const targetAng = doorOpen ? 0.0 : THREE.MathUtils.degToRad(82);
        doorAngleCur = THREE.MathUtils.lerp(doorAngleCur, targetAng, Math.min(1, dt * 4.5));
        doorPivot.rotation.y = doorAngleCur;
      }

      // Live ocean wave buoyancy for moored rowboat
      const bx = 16.8 + Math.sin(time * 0.55) * 0.22;
      const bz = 26.5 + Math.cos(time * 0.48) * 0.18;
      const waveY = evaluateWaveHeight(bx, bz, time) * 0.42;
      const waveN = evaluateWaveNormal(bx, bz, time);

      boatPivot.position.set(bx, waveY + 0.08, bz);
      boatPivot.rotation.z = THREE.MathUtils.clamp(-waveN.x * 0.48, -0.26, 0.26);
      boatPivot.rotation.x = THREE.MathUtils.clamp(waveN.z * 0.42, -0.22, 0.22);
      boatPivot.rotation.y = THREE.MathUtils.degToRad(24) + Math.sin(time * 0.4) * 0.08;

      tmpBow.set(1.92, 0.48, 0.0).applyMatrix4(boatPivot.matrixWorld);
      const attr = ropeGeo.attributes.position;
      for (let i = 0; i <= ropeSegs; i++) {
        const t = i / ropeSegs;
        const x = THREE.MathUtils.lerp(bollardAnchor.x, tmpBow.x, t);
        const z = THREE.MathUtils.lerp(bollardAnchor.z, tmpBow.z, t);
        const sag = Math.sin(t * Math.PI) * 0.55;
        const y = THREE.MathUtils.lerp(bollardAnchor.y, tmpBow.y, t) - sag;
        attr.setXYZ(i, x, y, z);
      }
      attr.needsUpdate = true;
    },
  };
}
