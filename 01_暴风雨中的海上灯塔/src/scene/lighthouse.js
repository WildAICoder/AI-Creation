import * as THREE from 'three';

const BEAM_VERT = /* glsl */ `
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying vec2 vUv;
  varying float vAxial;
  void main() {
    vUv = uv;
    vAxial = uv.y;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

// Volumetric rain-mist scattering lighthouse beam (soft wispy edges, never a solid yellow plastic cone!)
const BEAM_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uIntensity;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying vec2 vUv;
  varying float vAxial;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  void main() {
    float ndotv = max(abs(dot(normalize(vNormalView), normalize(vViewDir))), 0.0001);
    float edgeSoft = pow(ndotv, 2.8);

    float nearFade = smoothstep(0.0, 0.08, vAxial);
    float farFade = pow(max(1.0 - vAxial, 0.0001), 2.25);

    float n1 = noise(vec2(vUv.x * 12.0 + uTime * 0.25, vAxial * 16.0 - uTime * 1.1));
    float n2 = noise(vec2(vUv.x * 24.0 - uTime * 0.18, vAxial * 28.0 - uTime * 1.8));
    float rainMist = 0.62 + 0.38 * (n1 * 0.65 + n2 * 0.35);

    float alpha = clamp(edgeSoft * nearFade * farFade * rainMist * uIntensity, 0.0, 1.0);
    vec3 coreCol = vec3(1.0, 0.56, 0.14);
    vec3 mistCol = vec3(0.72, 0.34, 0.08);
    vec3 col = mix(coreCol, mistCol, pow(max(vAxial, 0.0001), 0.8));

    gl_FragColor = vec4(col, alpha);
  }
`;

export function createLighthouseBeam(scene) {
  const origin = new THREE.Vector3(6.5, 32.95, -6.5);
  const rig = new THREE.Group();
  rig.name = 'LighthouseBeamRig';
  rig.position.copy(origin);

  const beamLen = 72;
  const outerGeo = new THREE.CylinderGeometry(8.2, 0.72, beamLen, 36, 1, true);
  outerGeo.translate(0, beamLen * 0.5, 0);
  outerGeo.rotateZ(Math.PI * 0.5);
  const outerMat = new THREE.ShaderMaterial({
    vertexShader: BEAM_VERT,
    fragmentShader: BEAM_FRAG,
    uniforms: { uTime: { value: 0 }, uIntensity: { value: 0.17 } },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });
  const outerCone = new THREE.Mesh(outerGeo, outerMat);
  outerCone.rotation.z = 0.03;

  const innerGeo = new THREE.CylinderGeometry(3.8, 0.44, beamLen * 0.82, 32, 1, true);
  innerGeo.translate(0, beamLen * 0.41, 0);
  innerGeo.rotateZ(Math.PI * 0.5);
  const innerMat = new THREE.ShaderMaterial({
    vertexShader: BEAM_VERT,
    fragmentShader: BEAM_FRAG,
    uniforms: { uTime: { value: 0 }, uIntensity: { value: 0.24 } },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });
  const innerCone = new THREE.Mesh(innerGeo, innerMat);
  innerCone.rotation.z = 0.03;

  // Faint rear counter-scatter
  const backCone = outerCone.clone();
  backCone.rotation.y = Math.PI;
  backCone.scale.set(0.55, 0.65, 0.65);
  backCone.material = outerMat.clone();
  backCone.material.uniforms = { uTime: { value: 0 }, uIntensity: { value: 0.05 } };

  const spot = new THREE.SpotLight(0xffc66e, 320, 145, Math.PI * 0.20, 0.72, 1.4);
  spot.position.set(0, 0, 0);
  const spotTarget = new THREE.Object3D();
  spotTarget.position.set(-50, -14, 0);
  rig.add(spot, spotTarget);
  spot.target = spotTarget;

  rig.add(outerCone, innerCone, backCone);

  // Subtle warm golden glow halo centered in the glass lantern room
  const haloCanvas = document.createElement('canvas');
  haloCanvas.width = 128;
  haloCanvas.height = 128;
  const ctx = haloCanvas.getContext('2d');
  const grad = ctx.createRadialGradient(64, 64, 3, 64, 64, 62);
  grad.addColorStop(0, 'rgba(255, 224, 150, 0.85)');
  grad.addColorStop(0.28, 'rgba(255, 174, 72, 0.44)');
  grad.addColorStop(0.62, 'rgba(255, 130, 34, 0.12)');
  grad.addColorStop(1, 'rgba(255, 110, 24, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const haloTex = new THREE.CanvasTexture(haloCanvas);
  const lanternHalo = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: haloTex,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.78,
    })
  );
  lanternHalo.scale.set(7.8, 7.8, 1);
  rig.add(lanternHalo);

  scene.add(rig);

  const beamDir = new THREE.Vector3(-1, -0.18, 0).normalize();
  let lockAngle = null;
  let speedScale = 1.0;
  let phase = -0.14;

  return {
    rig,
    origin,
    getBeamDir: () => beamDir,
    setLockAngle: (ang) => { lockAngle = ang; },
    setSpeedScale: (s) => { speedScale = s; },
    update(time, dt = 0.016) {
      phase += dt * 0.24 * speedScale;
      const yaw = lockAngle !== null ? lockAngle : Math.sin(phase) * 0.62 - 0.14;
      rig.rotation.y = yaw;
      beamDir.set(-Math.cos(yaw), -0.18, Math.sin(yaw)).normalize();

      outerMat.uniforms.uTime.value = time;
      innerMat.uniforms.uTime.value = time;
      backCone.material.uniforms.uTime.value = time;
    },
  };
}
