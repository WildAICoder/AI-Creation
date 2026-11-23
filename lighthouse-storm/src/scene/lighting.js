import * as THREE from 'three';

/**
 * Generates a lightweight dark stormy-night PMREM environment map so wet rocks,
 * weathered plaster, brass, leather, glass, and cast iron catch authentic filmic
 * reflections without brightening the dark stormy night sky!
 */
export function buildNightEnvironmentMap(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();

  // Dark stormy night dome with cool moonlit zenith-left reflection band + dark ocean bottom
  const skyGeo = new THREE.SphereGeometry(20, 24, 16);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    vertexShader: `varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: /* glsl */ `
      varying vec3 vP;
      void main() {
        float y = vP.y;
        vec3 col = mix(vec3(0.015, 0.028, 0.045), vec3(0.055, 0.095, 0.155), smoothstep(-0.2, 0.75, y));
        // Subtle cool moon specular lobe upper-left for wet cliff facets
        float m = pow(max(dot(vP, normalize(vec3(-0.5, 0.55, -0.65))), 0.0001), 6.0);
        col += vec3(0.28, 0.42, 0.62) * m;
        // Faint warm reflection lobe from lantern/hearth side
        float w = pow(max(dot(vP, normalize(vec3(0.4, 0.15, 0.4))), 0.0001), 8.0);
        col += vec3(0.24, 0.13, 0.05) * w;
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  envScene.add(new THREE.Mesh(skyGeo, skyMat));
  const rt = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  skyGeo.dispose();
  skyMat.dispose();
  return rt.texture;
}

export function createLightingRig(scene) {
  const group = new THREE.Group();
  group.name = 'LightingRig';

  // --- EXTERIOR CINEMATIC STORM NIGHT LIGHTING (Dark stormy mood yet legible wet cliffs, roof & surf!) ---
  const hemi = new THREE.HemisphereLight(0x426f9c, 0x13263a, 0.56);
  group.add(hemi);

  // Sculpting silver-blue moonlight grazing across lighthouse plaster, wet cottage roof & slate ledges
  const moonKey = new THREE.DirectionalLight(0x82b4e8, 1.14);
  moonKey.position.set(-34, 42, -20);
  moonKey.castShadow = true;
  moonKey.shadow.mapSize.set(2048, 2048);
  moonKey.shadow.camera.near = 10;
  moonKey.shadow.camera.far = 120;
  moonKey.shadow.camera.left = -36;
  moonKey.shadow.camera.right = 36;
  moonKey.shadow.camera.top = 42;
  moonKey.shadow.camera.bottom = -24;
  moonKey.shadow.bias = -0.0006;
  group.add(moonKey);

  // Grazing cool sea-mist rim light from foreground-left (-X/+Z) lifting dark rock faces without washing sky
  const cliffRim = new THREE.DirectionalLight(0x568cc0, 0.84);
  cliffRim.position.set(-28, 13, 32);
  group.add(cliffRim);

  // Intermittent Lightning Flash Light
  const lightningLight = new THREE.DirectionalLight(0x98d0ff, 0.0);
  lightningLight.position.set(-60, 42, -16);
  group.add(lightningLight);

  // --- EXTERIOR WARM PRACTICAL ANCHORS ---
  const lanternLight = new THREE.PointLight(0xffb854, 48, 34, 1.55);
  lanternLight.position.set(6.5, 32.8, -6.5);
  group.add(lanternLight);

  const porchLight = new THREE.PointLight(0xff9c3c, 25, 16, 1.65);
  porchLight.position.set(11.8, 12.55, 6.75);
  group.add(porchLight);

  const baySpillLight = new THREE.PointLight(0xff9432, 18, 13, 1.7);
  baySpillLight.position.set(4.4, 11.9, 2.4);
  group.add(baySpillLight);

  const stairLightCoords = [
    [12.3, 11.2, 8.6],
    [14.2, 9.2, 12.1],
    [16.3, 7.0, 16.0],
    [18.4, 4.9, 20.1],
    [19.9, 3.2, 24.8],
  ];
  const stairLights = stairLightCoords.map(([x, y, z]) => {
    const pl = new THREE.PointLight(0xff9634, 13.0, 12.0, 1.7);
    pl.position.set(x, y, z);
    group.add(pl);
    return pl;
  });

  // --- INTERIOR WARM HONEY-AMBER SANCTUARY LIGHTING (Soft velvety candlelight & hearth — zero harsh glare!) ---
  const pendantLight = new THREE.PointLight(0xffb45c, 7.6, 11.5, 1.65);
  pendantLight.position.set(7.75, 12.92, 2.40);
  pendantLight.castShadow = true;
  pendantLight.shadow.mapSize.set(1024, 1024);
  pendantLight.shadow.bias = -0.0012;
  group.add(pendantLight);

  const tableLanternLight = new THREE.PointLight(0xff9838, 5.6, 7.2, 1.65);
  tableLanternLight.position.set(7.35, 11.34, 2.45);
  group.add(tableLanternLight);

  const fireLight = new THREE.PointLight(0xff701a, 10.2, 8.4, 1.55);
  fireLight.position.set(7.52, 11.22, 0.68);
  group.add(fireLight);

  const candleLight = new THREE.PointLight(0xff9e3e, 3.2, 5.2, 1.65);
  candleLight.position.set(9.28, 11.90, 4.38);
  group.add(candleLight);

  // Soft windowsill mini-lantern right beside cast-iron stove & bay window
  const sillLanternLight = new THREE.PointLight(0xff9232, 2.4, 4.8, 1.65);
  sillLanternLight.position.set(6.28, 11.78, 0.85);
  group.add(sillLanternLight);

  // Gentle warm timber bounce wrapping the reading nook softly without washing contrast
  const interiorBounce = new THREE.PointLight(0xffbc70, 2.5, 10.0, 1.5);
  interiorBounce.position.set(10.0, 12.35, 2.45);
  group.add(interiorBounce);

  scene.add(group);

  // Interactive user controls state
  let fireScale = 1.0;
  let tableLanternOn = true;
  let pendantOn = true;
  let stokeBoost = 0.0;

  return {
    group,
    fireLight,
    tableLanternLight,
    pendantLight,
    setFireScale(v) { fireScale = v; },
    stokeFire() { stokeBoost = 1.0; },
    toggleTableLantern() { tableLanternOn = !tableLanternOn; return tableLanternOn; },
    togglePendant() { pendantOn = !pendantOn; return pendantOn; },
    getFireMultiplier: () => fireScale + stokeBoost * 0.65,
    update(time, dt, lightningIntensity, interiorFactor) {
      if (stokeBoost > 0) stokeBoost = Math.max(0, stokeBoost - dt * 0.25);

      // Balanced exterior visibility -> deep warm cozy shelter inside
      hemi.intensity = THREE.MathUtils.lerp(0.56, 0.18, interiorFactor);
      moonKey.intensity = THREE.MathUtils.lerp(1.14, 0.45, interiorFactor);
      cliffRim.intensity = THREE.MathUtils.lerp(0.84, 0.24, interiorFactor);

      lightningLight.intensity = lightningIntensity * THREE.MathUtils.lerp(2.6, 0.95, interiorFactor);

      const flicker =
        1.0
        + 0.14 * Math.sin(time * 5.8)
        + 0.09 * Math.sin(time * 11.3 + 1.4)
        + 0.06 * Math.cos(time * 3.1);
      const totalFire = fireScale + stokeBoost * 0.75;
      fireLight.intensity = 10.2 * totalFire * flicker;

      pendantLight.intensity = pendantOn ? 7.6 : 0.0;
      tableLanternLight.intensity = tableLanternOn ? 5.6 * (1.0 + 0.04 * Math.sin(time * 4.2 + 0.7)) : 0.0;
      candleLight.intensity = 3.2 * (1.0 + 0.05 * Math.sin(time * 6.5));
      sillLanternLight.intensity = 2.4 * (1.0 + 0.04 * Math.sin(time * 5.1 + 1.1));
      interiorBounce.intensity = (pendantOn || tableLanternOn ? 1.8 : 0.8) + totalFire * 0.75;

      porchLight.intensity = 25.0 * (1.0 + 0.05 * Math.sin(time * 3.7));
      stairLights.forEach((l, i) => {
        l.intensity = 13.0 * (1.0 + 0.06 * Math.sin(time * 2.9 + i * 1.3));
      });
    },
  };
}
