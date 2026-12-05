import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';

/**
 * Final display-space grade applied after ACES tone mapping:
 * warm lantern highlights against cool arctic shadows, a touch of extra saturation so the
 * emerald aurora and amber windows stay rich, a soft lens vignette and fine film grain.
 */
const GradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uVignette: { value: 0.24 },
    uGrain: { value: 0.018 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uVignette;
    uniform float uGrain;
    varying vec2 vUv;

    float hash12(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }

    void main() {
      vec4 src = texture2D(tDiffuse, vUv);
      vec3 c = src.rgb;

      float luma = dot(c, vec3(0.2126, 0.7152, 0.0722));

      // Gentle filmic contrast polish: preserve rich midnight-blue shadow detail (no black crush!) while highlights glow
      float darkDip = mix(0.95, 1.0, smoothstep(0.02, 0.35, luma));
      float brightLift = mix(1.0, 1.07, smoothstep(0.48, 0.95, luma));
      c *= darkDip * brightLift;

      // Split-tone: warm golden highlights, cool sapphire-blue shadows without crushing dark tones
      c += vec3(0.032, 0.012, -0.022) * smoothstep(0.45, 0.98, luma);
      c *= mix(vec3(0.94, 0.98, 1.08), vec3(1.0), smoothstep(0.0, 0.38, luma));

      // Crisp saturation lift so emerald aurora & honey-amber village lights pop against midnight blue
      float luma2 = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(luma2), c, 1.12);

      // Soft lens vignette (gentle so corner mountains & spruces keep full detail)
      vec2 q = (vUv - 0.5) * vec2(1.0, 0.82);
      float v = smoothstep(0.92, 0.30, length(q));
      c *= mix(1.0 - uVignette, 1.0, v);

      // Fine film grain, weighted away from pure shadows & bright highlights
      float n = hash12(gl_FragCoord.xy + fract(uTime) * 517.0) - 0.5;
      c += n * uGrain * smoothstep(0.02, 0.18, luma2) * (1.0 - 0.55 * luma2);

      gl_FragColor = vec4(clamp(c, 0.0, 1.0), src.a);
    }
  `,
};

/**
 * Post-processing pipeline:
 * EffectComposer -> RenderPass -> UnrealBloomPass (high threshold, soft radius) -> OutputPass -> Grade.
 * Keeps snowy surfaces crisp while giving emissive cabin windows, vintage lamps,
 * the crescent moon rim, and peak aurora folds a dreamy cinematic halo.
 */
export function createPostProcessing(renderer, scene, camera) {
  const width = window.innerWidth;
  const height = window.innerHeight;

  // Use a HalfFloat render target so HDR emissive highlights (>1.0) bloom accurately before ACES tone mapping
  const renderTarget = new THREE.WebGLRenderTarget(width, height, {
    type: THREE.HalfFloatType,
    samples: 4,
  });

  const composer = new EffectComposer(renderer, renderTarget);
  composer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  composer.setSize(width, height);

  const renderPass = new RenderPass(scene, camera);
  composer.addPass(renderPass);

  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(width, height),
    0.46, // strength: dreamy golden & emerald halo while preserving crisp window mullions
    0.55, // radius: soft atmospheric spread
    0.88  // threshold: high threshold keeps snow crisp and prevents overblown highlights
  );
  composer.addPass(bloomPass);

  // OutputPass performs ACESFilmicToneMapping + sRGB conversion cleanly at the end of the pipeline
  const outputPass = new OutputPass();
  composer.addPass(outputPass);

  const gradePass = new ShaderPass(GradeShader);
  composer.addPass(gradePass);

  return {
    composer,
    bloomPass,
    gradePass,
    setBloomStrength(val) {
      bloomPass.strength = val;
    },
    onResize(newWidth, newHeight, pixelRatio) {
      composer.setPixelRatio(Math.min(pixelRatio, 2));
      composer.setSize(newWidth, newHeight);
      bloomPass.resolution.set(newWidth, newHeight);
    },
    render(elapsed = 0) {
      gradePass.uniforms.uTime.value = elapsed;
      composer.render();
    },
  };
}
