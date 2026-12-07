import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

/** HDR chain: MSAA render -> ambient occlusion -> warm selective bloom -> subtle tilt-shift DOF -> ACES tone map. */
export function createPost(renderer, scene, camera, width, height) {
  const target = new THREE.WebGLRenderTarget(width, height, {
    type: THREE.HalfFloatType,
    samples: 4,
  });
  const composer = new EffectComposer(renderer, target);
  composer.addPass(new RenderPass(scene, camera));

  const gtao = new GTAOPass(scene, camera, width, height);
  gtao.updateGtaoMaterial({
    radius: 0.032, distanceExponent: 1.4, thickness: 1.0, scale: 1.05,
    samples: 12, distanceFallOff: 1.0, screenSpaceRadius: false,
  });
  gtao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 5, radiusExponent: 1.2, rings: 2, samples: 12 });
  composer.addPass(gtao);

  // Higher bloom threshold (1.18) keeps snow crisp & detailed while fairy bulbs, stars, and candles bloom warmly
  const bloom = new UnrealBloomPass(new THREE.Vector2(width, height), 0.28, 0.65, 1.18);
  composer.addPass(bloom);

  // Gentle miniature tilt-shift depth of field
  const dof = new BokehPass(scene, camera, { focus: 0.9, aperture: 0.020, maxblur: 0.0040 });
  composer.addPass(dof);

  composer.addPass(new OutputPass());
  composer.setPixelRatio(renderer.getPixelRatio());

  return {
    composer, gtao, bloom, dof,
    setSize(w, h) { composer.setSize(w, h); },
    setFocus(distance) {
      dof.uniforms.focus.value = distance;
    },
  };
}
