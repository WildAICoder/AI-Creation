import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { createProceduralTextureBundle } from './proceduralTextures.js';
import {
  sharedUniforms,
  enhanceTerrainMaterial,
  enhanceSnowMaterial,
  enhanceSpruceMaterial,
  enhanceWindowMaterial,
  enhanceBarkMaterial,
  enhanceCabinWoodMaterial,
} from './materialEnhancers.js';

/**
 * Loads `./nordic_night.glb` with GLTFLoader + DRACOLoader and upgrades every asset to
 * cinematic PBR fidelity:
 * - Binds the procedural snow-laden spruce bough texture (+ bump) onto `Mat_Spruce_Fronds`
 * - Binds procedural vertical wood plank grain + bump onto all Rorbu timber & pier materials
 * - Replaces the flat terrain / snow materials with world-space procedural shaders
 *   (per-pixel snow-vs-rock by slope, triplanar rock strata, drift ripples, snow glitter)
 * - Enhances `Mat_Window_Emissive` & `Mat_Lamp_Emissive`, spawns warm PointLights + soft halo sprites
 * - Adds rising chimney smoke wisps above every Rorbu chimney
 * - Adds shoreline mist banks at the mountain feet and a faint warm haze over the village
 * - Registers `Water_Fjord` & `Water_Stream` with the unified real-time planar mirror water system
 */
export async function loadNordicScene({
  scene,
  waterSystem,
  url = './nordic_night.glb',
  dracoPath = './draco/',
  moonDir = null,
  onProgress = null,
}) {
  const textures = createProceduralTextureBundle();

  // World-space detail textures shared by every procedural material enhancer
  sharedUniforms.uSnowNormalMap.value = textures.snowNormal;
  sharedUniforms.uRockDetailMap.value = textures.rock.map;
  sharedUniforms.uRockNormalMap.value = textures.rock.normalMap;
  if (moonDir) sharedUniforms.uMoonDir.value.copy(moonDir).normalize();

  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath(dracoPath);
  dracoLoader.preload();

  const gltfLoader = new GLTFLoader();
  gltfLoader.setDRACOLoader(dracoLoader);

  const gltf = await new Promise((resolve, reject) => {
    gltfLoader.load(
      url,
      resolve,
      (xhr) => {
        if (onProgress && xhr.total > 0) {
          onProgress(Math.min(1, xhr.loaded / xhr.total));
        }
      },
      reject
    );
  });

  const root = gltf.scene;
  root.name = 'Nordic_Lofoten_Root';
  scene.add(root);
  root.updateMatrixWorld(true);

  const lampLights = [];
  const cameras = {};
  const processedMaterials = new Set();
  const chimneyTops = [];

  // Only hero foreground & pier lamps cast shadows to keep silky 60 FPS alongside planar water reflections
  const shadowCastingLamps = new Set(['PointLight_Lamp_01', 'PointLight_Lamp_02']);

  // Two spruces were generated standing on the footprint trail itself; their 4-5 m boughs swallow the
  // low trail camera (shot 2). Hide them so the trail reads as a clear corridor framed by bare winter trees.
  const clearanceTrees = new Set(['Spruce_001', 'Spruce_003']);

  const woodMaterialNames = new Set([
    'Mat_Wood_Cedar',
    'Mat_Wood_Ochre',
    'Mat_Wood_BrickRed',
    'Mat_Wood_Charcoal',
    'Mat_Wood_Weathered',
    'Mat_Wood_Pier_Dark',
  ]);

  root.traverse((node) => {
    const name = node.name || '';

    // 1. Spawn warm amber PointLights + soft circular glow halo sprites at every PointLight_Lamp_* empty
    if (name.startsWith('PointLight_Lamp_')) {
      const worldPos = new THREE.Vector3();
      node.getWorldPosition(worldPos);
      // Ensure shoreline lamps never sit too low
      worldPos.y = Math.max(worldPos.y, 2.8);

      const isForegroundHero = name === 'PointLight_Lamp_01';
      const intensity = isForegroundHero ? 15.5 : 21.0;
      const distance = isForegroundHero ? 18.5 : 21.0;
      const decay = isForegroundHero ? 1.75 : 1.70;

      const pointLight = new THREE.PointLight('#FFA03E', intensity, distance, decay);
      pointLight.name = `${name}_Runtime`;
      pointLight.position.copy(worldPos);
      // Nudge foreground lamp light slightly outward from roof eave so it bathes the snow & wall warmly without scorching the roof corner
      if (isForegroundHero) {
        pointLight.position.z += 0.45;
        pointLight.position.y -= 0.18;
      }

      if (shadowCastingLamps.has(name)) {
        pointLight.castShadow = true;
        pointLight.shadow.mapSize.set(512, 512);
        pointLight.shadow.bias = -0.0018;
        pointLight.shadow.normalBias = 0.03;
        pointLight.shadow.camera.near = 0.4;
        pointLight.shadow.camera.far = distance;
      }

      scene.add(pointLight);
      lampLights.push({
        name,
        light: pointLight,
        baseIntensity: intensity,
        phase: lampLights.length * 1.61,
      });

      // Warm creamy-gold streetlamp halo (luminous glow that also reflects cleanly in dark fjord water)
      const haloMat = new THREE.SpriteMaterial({
        map: textures.lampHalo,
        color: '#FFB454',
        transparent: true,
        opacity: isForegroundHero ? 0.24 : 0.50,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false,
      });
      const haloSprite = new THREE.Sprite(haloMat);
      haloSprite.position.set(worldPos.x, worldPos.y + 0.16, worldPos.z);
      const s = isForegroundHero ? 1.05 : 2.00;
      haloSprite.scale.set(s, s, 1);
      scene.add(haloSprite);
      return;
    }

    if (clearanceTrees.has(name)) {
      node.visible = false;
      return;
    }

    // 2. Collect Cam_* empty guides & lookAt metadata
    if (name.startsWith('Cam_')) {
      const worldPos = new THREE.Vector3();
      node.getWorldPosition(worldPos);
      let lookAt = new THREE.Vector3(-4, 8, -22);
      const extraLook = node.userData?.look_at_threejs;
      if (Array.isArray(extraLook) && extraLook.length === 3) {
        lookAt.set(Number(extraLook[0]), Number(extraLook[1]), Number(extraLook[2]));
      }
      cameras[name] = { name, position: worldPos, lookAt };
      return;
    }

    // 3. Locate chimney tops (the stone primitive also contains the plinth, so pick its highest vertices)
    if (name.startsWith('Rorbu_') && node.isGroup) {
      for (const child of node.children) {
        if (!child.isMesh) continue;
        const mats = Array.isArray(child.material) ? child.material : [child.material];
        if (!mats.some((m) => m && m.name === 'Mat_Stone_Chimney')) continue;
        const posAttr = child.geometry.attributes.position;
        let maxY = -Infinity;
        for (let i = 0; i < posAttr.count; i++) maxY = Math.max(maxY, posAttr.getY(i));
        const tops = [];
        const v = new THREE.Vector3();
        for (let i = 0; i < posAttr.count; i++) {
          if (posAttr.getY(i) < maxY - 0.45) continue;
          v.fromBufferAttribute(posAttr, i).applyMatrix4(child.matrixWorld);
          tops.push(v.clone());
        }
        if (!tops.length) continue;
        // Split into separate chimneys when the top vertices form more than one cluster
        tops.sort((a, b) => a.x - b.x);
        const clusters = [[tops[0]]];
        for (let i = 1; i < tops.length; i++) {
          const cur = clusters[clusters.length - 1];
          if (tops[i].x - cur[cur.length - 1].x > 1.2) clusters.push([tops[i]]);
          else cur.push(tops[i]);
        }
        for (const cl of clusters) {
          const c = new THREE.Vector3();
          for (const p of cl) c.add(p);
          c.multiplyScalar(1 / cl.length);
          chimneyTops.push(c);
        }
      }
    }

    if (!node.isMesh) return;

    // 4. Register Water_Fjord & Water_Stream with unified real-time planar mirror water system!
    const parentName = node.parent?.name || '';
    if (name === 'Water_Fjord' || parentName === 'Water_Fjord') {
      waterSystem.registerWaterMesh(node, false);
      return;
    }
    if (name === 'Water_Stream' || parentName === 'Water_Stream') {
      waterSystem.registerWaterMesh(node, true);
      return;
    }

    // 5. Shadows & Procedural PBR Material Upgrades
    const isTerrain = name.includes('Terrain') || name.includes('Footprints');
    node.receiveShadow = true;
    node.castShadow = !isTerrain;

    const mats = Array.isArray(node.material) ? node.material : [node.material];
    for (const mat of mats) {
      if (!mat || processedMaterials.has(mat)) continue;
      processedMaterials.add(mat);

      if (mat.name === 'Mat_Spruce_Fronds') {
        // Feathery snow-laden pine bough alpha-tested RGBA texture + matching bump height
        mat.map = textures.spruceFrond;
        mat.bumpMap = textures.spruceFrondBump;
        mat.bumpScale = 1.4;
        mat.color.set('#ffffff');
        mat.alphaTest = 0.30;
        mat.alphaToCoverage = true;
        mat.transparent = false;
        mat.side = THREE.DoubleSide;
        mat.roughness = 0.86;
        mat.metalness = 0.0;
        enhanceSpruceMaterial(mat);
      } else if (woodMaterialNames.has(mat.name)) {
        // High-detail 1024px Nordic vertical timber planks + tangent normal + roughness + weathered shader
        mat.map = textures.wood.map;
        mat.normalMap = textures.wood.normalMap;
        mat.normalScale = new THREE.Vector2(1.15, 1.15);
        mat.roughnessMap = textures.wood.roughnessMap;
        mat.roughness = 0.92;
        mat.metalness = 0.0;
        enhanceCabinWoodMaterial(mat);
      } else if (mat.name === 'Mat_Wood_Trim_White') {
        // Hand-painted warm ivory Nordic wood trim (subtle grain, never sterile plastic white!)
        mat.color.set('#DDD8CC');
        mat.normalMap = textures.wood.normalMap;
        mat.normalScale = new THREE.Vector2(0.45, 0.45);
        mat.roughness = 0.78;
        mat.metalness = 0.0;
        mat.needsUpdate = true;
      } else if (mat.name === 'Mat_Wood_Roof_Dark') {
        mat.normalMap = textures.wood.normalMap;
        mat.normalScale = new THREE.Vector2(0.75, 0.75);
        mat.roughness = 0.80;
        mat.metalness = 0.06;
        mat.needsUpdate = true;
      } else if (mat.name === 'Mat_Stone_Chimney') {
        // Dressed alpine stone masonry texture on cabin foundations & chimneys
        mat.map = textures.rock.map;
        mat.normalMap = textures.rock.normalMap;
        mat.normalScale = new THREE.Vector2(1.25, 1.25);
        mat.color.set('#444c58');
        mat.roughness = 0.90;
        mat.metalness = 0.02;
        mat.needsUpdate = true;
      } else if (mat.name === 'Mat_Terrain_Rock' || mat.name === 'Mat_Terrain_Snow') {
        // World-space procedural mountain / snowfield shader (no UVs required)
        enhanceTerrainMaterial(mat);
      } else if (mat.name === 'Mat_Snow_Pure') {
        // Roof caps, porch snow and boulder caps carry no UVs: add world-space drift detail
        mat.roughness = 0.86;
        mat.metalness = 0.0;
        enhanceSnowMaterial(mat);
      } else if (mat.name === 'Mat_Window_Emissive') {
        // Luminous warm honey-gold cabin windows: cozy & bright against dark timber while keeping mullions razor-crisp
        mat.color.set('#FFBE5C');
        mat.emissive.set('#FF9630');
        mat.emissiveIntensity = 1.72;
        mat.roughness = 0.24;
        mat.metalness = 0.0;
        enhanceWindowMaterial(mat);
      } else if (mat.name === 'Mat_Lamp_Emissive') {
        mat.color.set('#FFE094');
        mat.emissive.set('#FFAD42');
        mat.emissiveIntensity = 2.65;
        mat.roughness = 0.14;
        mat.metalness = 0.0;
        mat.needsUpdate = true;
      } else if (mat.name === 'Mat_Bark_Dark' || mat.name === 'Mat_Deadwood') {
        // Frosted, snow-dusted trunks and bare winter branches instead of black poles
        mat.color.set(mat.name === 'Mat_Bark_Dark' ? '#6b574a' : '#7d6c5f');
        mat.roughness = 0.92;
        mat.metalness = 0.0;
        enhanceBarkMaterial(mat);
      } else if (mat.name === 'Mat_Snow_Footprint') {
        // Soft subtle sunken snow shadow footprints
        mat.color.set('#8DA3BD');
        mat.roughness = 0.94;
        mat.polygonOffset = true;
        mat.polygonOffsetFactor = -1;
        mat.needsUpdate = true;
      }
    }
  });

  // Localized warm golden porch wall sconces bathing entry doors, stairs & waterfront decks in rich hearth light
  const porchLights = [
    { pos: [16.6, 7.3, -3.2], color: '#FF9C36', intensity: 7.8,  dist: 13.0, glow: 0.20, scale: 0.95 }, // Rorbu_03 elevated charcoal cabin door & stairs (crisp paneled door + 6-pane windows!)
    { pos: [21.6, 5.0, 11.6], color: '#FFA23C', intensity: 13.0, dist: 16.5, glow: 0.20, scale: 1.05 }, // Rorbu_02 tall ochre cabin front porch & stairs
    { pos: [9.0, 3.6, 9.5],   color: '#FFA038', intensity: 17.5, dist: 16.0, glow: 0.46, scale: 1.65 }, // Rorbu_01 waterfront porch & golden water column near Boat_01
    { pos: [4.6, 3.4, -3.5],  color: '#FF9832', intensity: 14.5, dist: 15.0, glow: 0.42, scale: 1.50 }, // Rorbu_04 red stilt cabin 1 waterfront porch
    { pos: [2.0, 3.4, -13.5], color: '#FF9832', intensity: 13.5, dist: 15.0, glow: 0.42, scale: 1.45 }, // Rorbu_05 red stilt cabin 2 waterfront porch
    { pos: [-0.2, 3.4, -23.8], color: '#FF9832', intensity: 12.5, dist: 15.0, glow: 0.40, scale: 1.40 }, // Rorbu_07 red stilt cabin 3 waterfront porch
    { pos: [-2.2, 3.4, -33.5], color: '#FF9832', intensity: 11.5, dist: 14.0, glow: 0.38, scale: 1.35 }, // Rorbu_08 far red stilt cabin
  ];
  for (const pl of porchLights) {
    const l = new THREE.PointLight(pl.color, pl.intensity, pl.dist, 1.80);
    l.position.set(pl.pos[0], pl.pos[1], pl.pos[2]);
    scene.add(l);

    // Subtle doorway sconce bloom sprite so warm porch lanterns also shimmer cleanly in the dark water mirror
    const sconce = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: textures.lampHalo,
        color: '#FFB95A',
        transparent: true,
        opacity: pl.glow,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false,
      })
    );
    sconce.position.set(pl.pos[0], pl.pos[1], pl.pos[2]);
    sconce.scale.set(pl.scale, pl.scale, 1);
    scene.add(sconce);
  }

  // Rising chimney smoke wisps above every Rorbu chimney (a lived-in, cozy village)
  const smokeSprites = [];
  for (const top of chimneyTops) {
    for (let i = 0; i < 6; i++) {
      const sMat = new THREE.SpriteMaterial({
        map: textures.smoke,
        color: '#c3d6ea',
        transparent: true,
        opacity: 0.0,
        depthWrite: false,
        fog: false,
      });
      const sp = new THREE.Sprite(sMat);
      scene.add(sp);
      smokeSprites.push({
        sprite: sp,
        phase: (i / 6 + chimneyTops.indexOf(top) * 0.37) % 1.0,
        origin: top.clone().add(new THREE.Vector3(0.0, 0.15, 0.0)),
      });
    }
  }

  // Faint warm haze hanging right around the village lanterns without washing out the dark cliffs
  const hazePositions = [
    [9.5, 4.0, 8.0, 23.0, 0.036],
    [13.0, 4.5, -5.0, 22.0, 0.034],
    [4.0, 3.8, -16.0, 22.0, 0.032],
    [6.0, 4.2, -27.0, 22.0, 0.030],
  ];
  for (const [x, y, z, s, o] of hazePositions) {
    const haze = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: textures.lampHalo,
        color: '#ffa44a',
        transparent: true,
        opacity: o,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false,
      })
    );
    haze.position.set(x, y, z);
    haze.scale.set(s, s * 0.52, 1);
    scene.add(haze);
  }

  // Soft arctic midnight mist banks pooling at the feet of the far mountains (matches frame_01 depth)
  const mistBanks = [
    [-95, 5.5, -96, 96, 25, 0.26],
    [-42, 6.5, -112, 104, 27, 0.26],
    [8, 6.5, -116, 96, 25, 0.24],
    [52, 7.5, -104, 92, 25, 0.23],
    [-138, 5.0, -74, 88, 22, 0.22],
    [92, 9.0, -80, 84, 23, 0.21],
  ];
  for (const [x, y, z, w, h, o] of mistBanks) {
    const mist = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: textures.mist,
        color: '#335884',
        transparent: true,
        opacity: o,
        depthWrite: false,
        fog: false,
      })
    );
    mist.position.set(x, y, z);
    mist.scale.set(w, h, 1);
    scene.add(mist);
  }

  dracoLoader.dispose();

  return {
    root,
    cameras,
    lampLights,
    chimneyTops,
    update(elapsed) {
      // Gentle warm lantern micro-flicker
      for (const item of lampLights) {
        const flick = 1.0 + 0.025 * Math.sin(elapsed * 2.8 + item.phase) + 0.012 * Math.sin(elapsed * 6.4 + item.phase * 2.0);
        item.light.intensity = item.baseIntensity * flick;
      }
      // Animate wispy rising chimney smoke
      for (const sm of smokeSprites) {
        const life = (elapsed * 0.13 + sm.phase) % 1.0;
        sm.sprite.position.set(
          sm.origin.x - life * 1.5 + Math.sin(elapsed * 0.9 + sm.phase * 6.0) * 0.38,
          sm.origin.y + life * 6.2,
          sm.origin.z - life * 0.9
        );
        const sc = 0.80 + life * 2.8;
        sm.sprite.scale.set(sc, sc, 1);
        sm.sprite.material.opacity = Math.sin(life * Math.PI) * 0.20;
        // Subtle moonlit smoke wisps warming faintly near the chimney flue
        sm.sprite.material.color.setRGB(0.68 - 0.14 * life, 0.66 - 0.04 * life, 0.60 + 0.18 * life);
      }
    },
  };
}
