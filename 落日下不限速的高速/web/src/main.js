import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

import { ATMOSPHERE_PRESETS, createSkySystem } from "./sky.js";
import { createOceanSystem } from "./ocean.js";
import { getRoadFrame, roadToWorld } from "./roadPath.js";
import { ArHudController } from "./hud.js";
import { HighwayWorld, spinCarWheels } from "./traffic.js";
import { CrashEffectsSystem } from "./effects.js";
import { SupercarEngineAudio } from "./engineAudio.js";

const MODEL_KEYS = [
  "road_chunk",
  "ego_cockpit",
  "ego_supercar",
  "sedan_silver",
  "coupe_blue",
  "suv_slate",
  "sedan_copper",
  "streetlight",
  "gantry_sign",
  "overpass",
  "pine_tree",
];

const SUPERCAR_PAINTS = {
  titanium: { color: "#34445c", hoodColor: "#263448", metalness: 0.82, roughness: 0.15 },
  rosso: { color: "#cc100e", hoodColor: "#b80d0b", metalness: 0.58, roughness: 0.16 },
  sapphire: { color: "#1252b8", hoodColor: "#1046a0", metalness: 0.74, roughness: 0.15 },
  pearl: { color: "#dce4ee", hoodColor: "#c8d2de", metalness: 0.35, roughness: 0.18 },
  yellow: { color: "#e6b414", hoodColor: "#d4a00e", metalness: 0.52, roughness: 0.16 },
  obsidian: { color: "#111722", hoodColor: "#0c111a", metalness: 0.80, roughness: 0.16 },
};

const CAMERA_MODES = [
  { id: "pov", label: "前挡风 POV" },
  { id: "chase", label: "车尾追随" },
  { id: "orbit", label: "自由环绕 Orbit" },
];

const STREETLIGHT_POOL_COUNT = 6;

const MIRROR_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const MIRROR_FRAG = /* glsl */ `
  uniform sampler2D uMirrorMap;
  uniform float uNightFactor;
  varying vec2 vUv;

  void main() {
    vec2 sampleUv = vec2(vUv.x, 1.0 - vUv.y);
    vec3 col = texture2D(uMirrorMap, sampleUv).rgb;

    vec3 tint = mix(vec3(0.88, 0.94, 0.92), vec3(0.74, 0.84, 0.88), uNightFactor);
    col = min(col * tint, vec3(2.1));

    vec2 centered = (vUv - 0.5) * 2.0;
    float vig = 1.0 - dot(centered * vec2(0.45, 0.65), centered * vec2(0.45, 0.65)) * 0.28;
    float sheen = smoothstep(0.68, 1.0, 1.0 - abs(vUv.x * 0.65 + vUv.y * 0.35 - 0.38)) * 0.04;
    col = col * vig + vec3(0.75, 0.85, 0.95) * sheen;

    gl_FragColor = vec4(col, 1.0);
  }
`;

const _tmpV1 = new THREE.Vector3();
const _tmpV2 = new THREE.Vector3();

class HighwayPovStudio {
  constructor() {
    this.canvas = document.getElementById("scene-canvas");
    this.hud = new ArHudController();
    this.elVignette = document.getElementById("windshield-vignette");
    this.elSunstrip = document.getElementById("windshield-sunstrip");

    this.state = {
      playing: true,
      camMode: "pov",
      fov: 36,
      preset: "sunny",
      paintKey: "titanium",
      sunElev: 34.0,
      fogMul: 1.0,
      shadows: true,
      bloom: true,
      egoLatX: 0.0,
      egoS: 0.0,
      egoSpeedMps: 96 / 3.6,
      egoSteerVel: 0.0,
      egoRoll: 0.0,
      egoYaw: 0.0,
      braking: false,
      keys: new Set(),
    };

    this.impactShake = 0.0;
    this.impactPitch = 0.0;
    this.impactRoll = 0.0;

    this.templates = {};
    this.world = null;
    this.effects = null;
    this.engineAudio = new SupercarEngineAudio();
    this.oceanSystem = null;

    this.egoGroup = new THREE.Group();
    this.egoGroup.rotation.order = "YXZ";
    this.egoCockpit = null;
    this.egoSteeringWheel = null;
    this.egoSteeringBaseRotX = 0.0;
    this.egoExterior = null;
    this.egoPaintMats = [];
    this.egoTailMats = [];

    this.mirrorRT = null;
    this.mirrorCamera = null;
    this.mirrorShaderMat = null;

    this.streetGlowMats = [];
    this.tailGlowMats = [];
    this.headGlowMats = [];
    this.drlGlowMats = [];
    this.plateMats = [];
    this.signFaceMats = [];
    this.studMats = [];
    this.delineatorMats = [];
    this.laneLineMats = [];
    this.asphaltMats = [];
    this.hoodPaintMats = [];

    this.egoHeadlights = [];
    this.egoLowFill = null;
    this.streetPoolLights = [];
    this.activePreset = ATMOSPHERE_PRESETS.sunny;

    this.elapsedClock = 0.0;

    this._initThree();
    this._bindUI();
    this._loadModels().then(() => {
      this._buildScene();
      this._refreshBlenderStatus();
      this._startLoop();
    });
  }

  _initThree() {
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      powerPreference: "high-performance",
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.94;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.maxAnisotropy = Math.min(16, this.renderer.capabilities.getMaxAnisotropy());

    this.scene = new THREE.Scene();
    this.scene.add(this.egoGroup);

    this.camera = new THREE.PerspectiveCamera(
      this.state.fov,
      window.innerWidth / window.innerHeight,
      0.06,
      2000
    );
    this.camera.rotation.order = "YXZ";

    this.mirrorRT = new THREE.WebGLRenderTarget(640, 176, {
      type: THREE.HalfFloatType,
      samples: 4,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: true,
    });
    this.mirrorCamera = new THREE.PerspectiveCamera(44, 640 / 176, 0.25, 1600);
    this.mirrorShaderMat = new THREE.ShaderMaterial({
      vertexShader: MIRROR_VERT,
      fragmentShader: MIRROR_FRAG,
      uniforms: {
        uMirrorMap: { value: this.mirrorRT.texture },
        uNightFactor: { value: 0.0 },
      },
      side: THREE.DoubleSide,
      fog: false,
    });

    this.skySystem = createSkySystem(this.renderer);
    this.scene.add(this.skySystem.skyMesh);

    this.oceanSystem = createOceanSystem();
    this.scene.add(this.oceanSystem.oceanMesh);

    this.effects = new CrashEffectsSystem(this.scene);

    this.hemiLight = new THREE.HemisphereLight(0x9cc9fa, 0x4a5244, 1.15);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xfff7eb, 3.45);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    this.sunLight.shadow.camera.near = 5;
    this.sunLight.shadow.camera.far = 420;
    const d = 92;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.00035;
    this.sunLight.shadow.normalBias = 0.025;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    for (let i = 0; i < STREETLIGHT_POOL_COUNT; i++) {
      const pl = new THREE.PointLight(0xffdca6, 0, 50, 1.55);
      pl.position.set(-3.8, 16.0, -18 - i * 60);
      this.scene.add(pl);
      this.streetPoolLights.push(pl);
    }

    this.composer = new EffectComposer(this.renderer);
    this.renderPass = new RenderPass(this.scene, this.camera);
    this.composer.addPass(this.renderPass);

    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      0.14,
      0.35,
      1.75
    );
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(new OutputPass());

    this.orbitControls = new OrbitControls(this.camera, this.canvas);
    this.orbitControls.enableDamping = true;
    this.orbitControls.enabled = false;
    this.orbitControls.maxPolarAngle = Math.PI * 0.49;
    this.orbitControls.minDistance = 2.6;
    this.orbitControls.maxDistance = 32;

    window.addEventListener("resize", () => this._onResize());
  }

  _setupEgoHeadlightRig() {
    this.egoHeadlights = [];
    for (const side of [-1, 1]) {
      const spot = new THREE.SpotLight(0xeef5ff, 0, 125, THREE.MathUtils.degToRad(34), 0.78, 1.45);
      spot.position.set(side * 0.68, 0.74, -2.15);
      const target = new THREE.Object3D();
      target.position.set(side * 1.15, -0.35, -36.0);
      this.egoGroup.add(spot);
      this.egoGroup.add(target);
      spot.target = target;
      this.egoHeadlights.push(spot);
    }

    const lowFill = new THREE.SpotLight(0xdbeaff, 0, 38, THREE.MathUtils.degToRad(54), 0.90, 1.55);
    lowFill.position.set(0.0, 0.88, -1.70);
    const fillTarget = new THREE.Object3D();
    fillTarget.position.set(0.0, -0.4, -13.0);
    this.egoGroup.add(lowFill);
    this.egoGroup.add(fillTarget);
    lowFill.target = fillTarget;
    this.egoLowFill = lowFill;
  }

  _onResize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    this.composer.setSize(w, h);
  }

  _clearMaterialRegistries() {
    this.streetGlowMats = [];
    this.tailGlowMats = [];
    this.headGlowMats = [];
    this.drlGlowMats = [];
    this.plateMats = [];
    this.signFaceMats = [];
    this.studMats = [];
    this.delineatorMats = [];
    this.laneLineMats = [];
    this.asphaltMats = [];
    this.hoodPaintMats = [];
    this.egoTailMats = [];
  }

  async _loadModels(bustCache = false) {
    this._clearMaterialRegistries();
    const loader = new GLTFLoader();
    const prog = document.getElementById("loader-progress");
    const overlay = document.getElementById("loading-overlay");
    overlay.classList.remove("fade-out");

    let loaded = 0;
    const suffix = bustCache ? `?t=${Date.now()}` : "";
    await Promise.all(
      MODEL_KEYS.map(async (key) => {
        const gltf = await loader.loadAsync(`/models/${key}.glb${suffix}`);
        this._tuneLoadedMaterials(key, gltf.scene);
        this.templates[key] = gltf.scene;
        loaded += 1;
        prog.textContent = `加载 Blender 3D 资产中 (${loaded} / ${MODEL_KEYS.length})`;
      })
    );
    overlay.classList.add("fade-out");
  }

  _tuneLoadedMaterials(key, root) {
    const seen = new Set();
    root.traverse((obj) => {
      if (!obj.isMesh || !obj.material) return;
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const m of mats) {
        if (seen.has(m)) continue;
        seen.add(m);

        for (const texKey of ["map", "normalMap", "roughnessMap"]) {
          if (m[texKey]) {
            m[texKey].anisotropy = this.maxAnisotropy;
            m[texKey].needsUpdate = true;
          }
        }

        if (m.name === "EgoMirrorBody") {
          m.color.set("#11131a");
          m.roughness = 0.42;
          m.metalness = 0.25;
        } else if (m.name === "EgoMirrorRim") {
          m.color.set("#4c5564");
          m.roughness = 0.22;
          m.metalness = 0.88;
        } else if (m.name === "EgoDashTrim" || m.name === "EgoCowl") {
          m.color.set("#111319");
          m.roughness = 0.92;
          m.metalness = 0.04;
          m.envMapIntensity = 0.20;
        } else if (m.name === "EgoLeather") {
          m.color.set("#171920");
          m.roughness = 0.56;
          m.metalness = 0.08;
          m.envMapIntensity = 0.32;
        } else if (m.name === "EgoRedAccent") {
          m.color.set("#cc1210");
          m.roughness = 0.36;
          m.metalness = 0.15;
        } else if (m.name === "EgoHoodPaint") {
          m.color.set("#263448");
          m.metalness = 0.52;
          m.roughness = 0.24;
          m.clearcoat = 0.52;
          m.clearcoatRoughness = 0.08;
          m.envMapIntensity = 0.30;
          this.hoodPaintMats.push(m);
        } else if (m.name === "HighwayAsphalt") {
          m.roughnessMap = null;
          m.roughness = 0.86;
          m.metalness = 0.0;
          m.envMapIntensity = 0.22;
          m.color.multiplyScalar(0.84);
          if (m.normalScale) m.normalScale.set(0.55, 0.55);
          this.asphaltMats.push(m);
        } else if (m.name === "HillGrass") {
          m.roughness = 0.94;
          m.envMapIntensity = 0.30;
        } else if (m.name === "Concrete" || m.name === "ConcreteDark" || m.name === "GuardrailWhite") {
          m.envMapIntensity = 0.38;
        } else if (m.name === "LaneWhite" || m.name === "LaneYellow") {
          m.emissive = m.color.clone();
          m.emissiveIntensity = 0.0;
          this.laneLineMats.push(m);
        } else if (m.name === "RoadStud") {
          this.studMats.push(m);
        } else if (m.name === "GuardrailAmber") {
          this.delineatorMats.push(m);
        } else if (m.name === "GantrySignFace") {
          if (m.map && !m.emissiveMap) {
            m.emissiveMap = m.map;
            m.emissive = new THREE.Color("#ffffff");
          }
          this.signFaceMats.push(m);
        } else if (m.name === "StreetLED") {
          this.streetGlowMats.push(m);
        } else if (m.name.includes("TailLight")) {
          m.color.setRGB(0.65, 0.0, 0.0);
          m.emissive.setRGB(1.0, 0.0, 0.0);
          m.emissiveIntensity = 3.8;
          this.tailGlowMats.push(m);
        } else if (m.name.includes("HeadLight")) {
          m.emissive.set("#eef5ff");
          m.emissiveIntensity = 1.8;
          this.headGlowMats.push(m);
        } else if (m.name.includes("_DRL")) {
          m.emissive.set("#e8f4ff");
          m.emissiveIntensity = 2.2;
          this.drlGlowMats.push(m);
        } else if (m.name.includes("PlateMat")) {
          if (m.map && !m.emissiveMap) {
            m.emissiveMap = m.map;
            m.emissive = new THREE.Color("#ffffff");
          }
          m.emissiveIntensity = 0.0;
          this.plateMats.push(m);
        }
      }
    });
  }

  _buildScene() {
    if (this.world) {
      this.scene.remove(this.world.root);
    }
    this.egoGroup.clear();
    this.egoPaintMats = [];
    this.egoTailMats = [];
    this.egoSteeringWheel = null;

    this.world = new HighwayWorld(this.scene, this.templates, this.maxAnisotropy);

    // Register dynamic coastal highway materials so night retro-reflectivity applies seamlessly!
    const rm = this.world.roadMats;
    if (rm) {
      this.asphaltMats.push(rm.asphalt);
      this.laneLineMats.push(rm.laneWhite, rm.laneYellow);
      this.studMats.push(rm.roadStud);
      this.delineatorMats.push(rm.delineator);
    }

    this.egoCockpit = this.templates.ego_cockpit.clone(true);
    this.egoCockpit.traverse((n) => {
      if (n.name === "EgoSteeringWheel") {
        this.egoSteeringWheel = n;
        this.egoSteeringBaseRotX = n.rotation.x;
      }
      if (n.isMesh) {
        n.castShadow = false;
        n.receiveShadow = true;
        if (n.name === "EgoMirrorGlass" || (n.material && n.material.name === "EgoMirrorGlass")) {
          n.material = this.mirrorShaderMat;
          n.receiveShadow = false;
        }
      }
    });
    this.egoGroup.add(this.egoCockpit);

    this.egoExterior = this.templates.ego_supercar.clone(true);
    this.egoExterior.traverse((n) => {
      if (n.isMesh && n.material) {
        n.castShadow = true;
        n.receiveShadow = true;
        if (n.material.name && n.material.name.includes("Paint")) {
          const pMat = n.material.clone();
          pMat.clearcoat = 1.0;
          pMat.clearcoatRoughness = 0.025;
          n.material = pMat;
          this.egoPaintMats.push(pMat);
        } else if (n.material.name && n.material.name.includes("TailLight")) {
          const brakeMat = n.material.clone();
          brakeMat.color.setRGB(0.65, 0.0, 0.0);
          brakeMat.emissive.setRGB(1.0, 0.0, 0.0);
          brakeMat.emissiveIntensity = 3.8;
          n.material = brakeMat;
          this.egoTailMats.push(brakeMat);
        }
      }
    });
    this.egoExterior.visible = false;
    this.egoGroup.add(this.egoExterior);

    this._applySupercarPaint(this.state.paintKey);
    this._setupEgoHeadlightRig();
    this._syncEgoTransform(0);
    this._applyAtmosphere(this.state.preset);
    this.world.updateStaticRoadStreaming(this.state.egoS);
    this._updateCameraPlacement(this.state.egoSpeedMps * 3.6);
    this.skySystem.syncToCamera(this.camera);
    this.oceanSystem.update(0, this.egoGroup.position.x, this.egoGroup.position.z);
  }

  _applySupercarPaint(paintKey) {
    this.state.paintKey = paintKey;
    const spec = SUPERCAR_PAINTS[paintKey] || SUPERCAR_PAINTS.titanium;
    for (const m of this.egoPaintMats) {
      m.color.set(spec.color);
      m.metalness = spec.metalness;
      m.roughness = spec.roughness;
    }
    for (const m of this.hoodPaintMats) {
      m.color.set(spec.hoodColor);
      m.metalness = Math.min(0.58, spec.metalness * 0.72);
      m.roughness = Math.max(0.22, spec.roughness + 0.08);
    }
    document.querySelectorAll(".paint-swatch").forEach((b) => {
      b.classList.toggle("active", b.dataset.paint === paintKey);
    });
  }

  _applyAtmosphere(presetKey, elevOverride = null) {
    this.state.preset = presetKey;
    const preset = this.skySystem.applyAtmosphere(
      this.scene,
      this.sunLight,
      this.hemiLight,
      presetKey,
      elevOverride,
      this.state.fogMul
    );
    this.activePreset = preset;

    if (this.oceanSystem) {
      const sunDir = this.sunLight.userData.sunDir || new THREE.Vector3(-0.36, 0.56, -0.74);
      this.oceanSystem.applyAtmosphere(preset, sunDir, presetKey, this.state.fogMul);
    }

    if (elevOverride === null) {
      this.state.sunElev = preset.sunElev;
      document.getElementById("rng-sun-elev").value = preset.sunElev;
      document.getElementById("lbl-sun-elev").textContent = `${preset.sunElev.toFixed(1)}°`;
    }

    const nf = preset.nightFactor;
    if (this.mirrorShaderMat) {
      this.mirrorShaderMat.uniforms.uNightFactor.value = nf;
    }

    const headIntensity = nf > 0.05 ? 24.0 * nf : 0.0;
    for (const spot of this.egoHeadlights) {
      spot.intensity = headIntensity;
    }
    if (this.egoLowFill) {
      this.egoLowFill.intensity = nf > 0.05 ? 7.5 * nf : 0.0;
    }

    const poolIntensity = preset.streetLights ? (nf > 0.5 ? 18.0 : 8.5) : 0.0;
    for (const pl of this.streetPoolLights) {
      pl.intensity = poolIntensity;
    }

    for (const m of this.streetGlowMats) {
      m.emissiveIntensity = preset.streetLights ? (nf > 0.5 ? 4.8 : 2.8) : 0.35;
    }
    for (const m of this.headGlowMats) {
      m.emissiveIntensity = 1.6 + nf * 4.4;
    }
    for (const m of this.drlGlowMats) {
      m.emissiveIntensity = 2.0 + nf * 3.4;
    }
    for (const m of this.tailGlowMats) {
      m.emissiveIntensity = 1.25 + nf * 2.4;
    }
    for (const m of this.egoTailMats) {
      m.emissiveIntensity = 1.25 + nf * 2.4;
    }
    for (const m of this.plateMats) {
      m.emissiveIntensity = nf * 0.28;
    }
    for (const m of this.signFaceMats) {
      m.emissiveIntensity = 0.08 + nf * 0.62;
    }
    for (const m of this.studMats) {
      m.emissiveIntensity = 0.55 + nf * 2.2;
    }
    for (const m of this.delineatorMats) {
      m.emissiveIntensity = 0.70 + nf * 1.9;
    }
    for (const m of this.laneLineMats) {
      m.emissiveIntensity = nf * 0.08;
    }
    for (const m of this.asphaltMats) {
      m.roughness = 0.86 - nf * 0.10;
      m.envMapIntensity = 0.22 + nf * 0.12;
    }
    for (const m of this.hoodPaintMats) {
      m.envMapIntensity = 0.30 + nf * 0.16;
    }

    this.bloomPass.strength = 0.14 + nf * 0.06;
    this.bloomPass.radius = 0.35 + nf * 0.04;
    this.bloomPass.threshold = 1.75 - nf * 0.10;

    document.querySelectorAll(".preset-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.preset === presetKey);
    });
  }

  _syncEgoTransform(pitchExtra = 0) {
    const s = this.state;
    const f = getRoadFrame(s.egoS);
    const speedRatio = Math.min(2.2, s.egoSpeedMps / 35.0);
    const bobY =
      (0.005 * Math.sin(s.egoS * 0.35) + 0.003 * Math.cos(s.egoS * 0.6)) *
      Math.min(1.4, speedRatio);

    this.egoGroup.position.set(f.cx + f.rx * s.egoLatX, f.cy + bobY, f.cz + f.rz * s.egoLatX);
    this.egoGroup.rotation.set(
      f.pitch + pitchExtra + this.impactPitch,
      f.yaw + s.egoYaw,
      s.egoRoll + this.impactRoll
    );
    this.egoGroup.updateMatrixWorld();
    return f;
  }

  _updateCameraPlacement(speedKmh = 96) {
    const mode = this.state.camMode;
    const isFirstPerson = mode === "pov";
    this.egoCockpit.visible = isFirstPerson;
    this.egoExterior.visible = !isFirstPerson;
    this.hud.setExternalCam(!isFirstPerson);
    if (this.elVignette) this.elVignette.classList.toggle("external-cam", !isFirstPerson);
    if (this.elSunstrip) this.elSunstrip.classList.toggle("external-cam", !isFirstPerson);

    if (mode === "orbit") {
      this.orbitControls.enabled = true;
      const target = new THREE.Vector3(
        this.egoGroup.position.x,
        this.egoGroup.position.y + 0.92,
        this.egoGroup.position.z
      );
      const delta = target.clone().sub(this.orbitControls.target);
      this.camera.position.add(delta);
      this.orbitControls.target.copy(target);
      this.orbitControls.update();
      return;
    }

    this.orbitControls.enabled = false;

    const speedFovBoost = 24.0 * (1.0 - Math.exp(-Math.max(0, speedKmh - 95) / 250.0));
    const targetFov = this.state.fov + speedFovBoost;
    if (Math.abs(this.camera.fov - targetFov) > 0.04) {
      this.camera.fov = targetFov;
      this.camera.updateProjectionMatrix();
    }

    const hyperShake = speedKmh > 220 ? Math.min(0.014, (speedKmh - 220) * 0.000035) : 0;
    const shakeAmp = this.impactShake * 0.12 + hyperShake;
    const sx = shakeAmp > 0 ? (Math.sin(this.elapsedClock * 68) + Math.cos(this.elapsedClock * 113)) * shakeAmp * 0.5 : 0;
    const sy = shakeAmp > 0 ? (Math.cos(this.elapsedClock * 82) + Math.sin(this.elapsedClock * 97)) * shakeAmp * 0.5 : 0;

    this.egoGroup.updateMatrixWorld();

    if (mode === "pov") {
      _tmpV1.set(-0.10 + sx, 1.25 + sy, 0.0);
      this.egoGroup.localToWorld(_tmpV1);
      this.camera.position.copy(_tmpV1);
      this.camera.rotation.set(
        this.egoGroup.rotation.x + THREE.MathUtils.degToRad(-2.6) + this.impactPitch * 0.45,
        this.egoGroup.rotation.y,
        this.egoGroup.rotation.z + this.impactRoll * 0.5
      );
    } else if (mode === "chase") {
      const speedBack = Math.min(2.2, Math.max(0, speedKmh - 120) * 0.0055);
      _tmpV1.set(sx * 1.4, 2.95 + sy * 1.2, 10.6 + speedBack);
      this.egoGroup.localToWorld(_tmpV1);
      this.camera.position.copy(_tmpV1);

      _tmpV2.set(0.0, 0.85, -18.0);
      this.egoGroup.localToWorld(_tmpV2);
      this.camera.lookAt(_tmpV2);
    }
  }

  _renderRearviewMirror() {
    if (this.state.camMode !== "pov" || !this.egoCockpit || !this.mirrorRT) return;

    this.egoGroup.updateMatrixWorld();
    _tmpV1.set(0.0, 1.48, 0.55);
    this.egoGroup.localToWorld(_tmpV1);
    _tmpV2.set(0.0, 0.96, 42.0);
    this.egoGroup.localToWorld(_tmpV2);

    this.mirrorCamera.position.copy(_tmpV1);
    this.mirrorCamera.lookAt(_tmpV2);
    this.mirrorCamera.updateMatrixWorld();

    const prevCockpitVis = this.egoCockpit.visible;
    const prevExtVis = this.egoExterior.visible;
    this.egoCockpit.visible = false;
    this.egoExterior.visible = false;

    this.skySystem.syncToCamera(this.mirrorCamera);
    this.renderer.setRenderTarget(this.mirrorRT);
    this.renderer.render(this.scene, this.mirrorCamera);
    this.renderer.setRenderTarget(null);

    this.egoCockpit.visible = prevCockpitVis;
    this.egoExterior.visible = prevExtVis;
    this.skySystem.syncToCamera(this.camera);
  }

  _updateSunShadowFollow(egoS) {
    const dir = this.sunLight.userData.sunDir || new THREE.Vector3(-0.36, 0.56, -0.74);
    const focus = roadToWorld(egoS + 75, 0, 0, _tmpV1);
    this.sunLight.target.position.copy(focus);
    this.sunLight.position.set(focus.x + dir.x * 180, focus.y + dir.y * 180, focus.z + dir.z * 180);
    this.sunLight.target.updateMatrixWorld();
  }

  _updateStreetlightPool(egoS) {
    if (!this.activePreset.streetLights || !this.world) return;
    const pts = this.world.getNearestStreetlightPositions(egoS, STREETLIGHT_POOL_COUNT);
    for (let i = 0; i < this.streetPoolLights.length; i++) {
      this.streetPoolLights[i].position.copy(pts[i]);
    }
  }

  _stepManualDrive(dt) {
    const s = this.state;
    const gas = s.keys.has("KeyW") || s.keys.has("ArrowUp");
    const brake = s.keys.has("KeyS") || s.keys.has("ArrowDown");
    const hardBrake = s.keys.has("Space");
    const left = s.keys.has("KeyA") || s.keys.has("ArrowLeft");
    const right = s.keys.has("KeyD") || s.keys.has("ArrowRight");

    s.braking = (brake || hardBrake) && s.egoSpeedMps > 0.2;

    if (hardBrake) {
      const decel = 40.0 + s.egoSpeedMps * 0.65;
      s.egoSpeedMps = Math.max(0, s.egoSpeedMps - decel * dt);
    } else if (brake) {
      const decel = 24.0 + s.egoSpeedMps * 0.35;
      s.egoSpeedMps = Math.max(0, s.egoSpeedMps - decel * dt);
    } else if (gas) {
      const accel = 18.0 + Math.min(26.0, s.egoSpeedMps * 0.14);
      s.egoSpeedMps += accel * dt;
    } else {
      const drag = 0.55 + Math.min(2.6, 0.00045 * s.egoSpeedMps * s.egoSpeedMps);
      s.egoSpeedMps = Math.max(0, s.egoSpeedMps - drag * dt);
    }

    const frameBefore = getRoadFrame(s.egoS);

    const steerInput = (right ? 1 : 0) - (left ? 1 : 0);
    const speedFactor = Math.min(1.0, s.egoSpeedMps / 5.0);
    const maxLatSpeed = Math.min(9.5, Math.max(2.0, s.egoSpeedMps * 0.145)) * speedFactor;

    // Gentle outward centrifugal feel on sweeping curves at high speed (never pushes uncontrollably off-road)
    const centrifugal = THREE.MathUtils.clamp(
      -frameBefore.curvature * s.egoSpeedMps * s.egoSpeedMps * 0.18,
      -2.2,
      2.2
    );
    const targetLat = steerInput * maxLatSpeed + (steerInput === 0 ? centrifugal * 0.35 : 0);

    s.egoSteerVel += (targetLat - s.egoSteerVel) * Math.min(1, dt * 8.0);

    const prevEgoS = s.egoS;
    s.egoLatX = THREE.MathUtils.clamp(s.egoLatX + s.egoSteerVel * dt, -4.65, 4.75);
    s.egoS += s.egoSpeedMps * dt;

    this.impactShake *= Math.exp(-6.5 * dt);
    this.impactPitch *= Math.exp(-7.5 * dt);
    this.impactRoll *= Math.exp(-7.0 * dt);

    // Subtle body roll from steering + cornering G-force
    const cornerRoll = THREE.MathUtils.clamp(frameBefore.curvature * s.egoSpeedMps * 0.18, -0.028, 0.028);
    s.egoRoll += (-s.egoSteerVel * 0.008 + cornerRoll - s.egoRoll) * Math.min(1, dt * 8);
    s.egoYaw += (-s.egoSteerVel * 0.014 - s.egoYaw) * Math.min(1, dt * 8);

    const pitchExtra = hardBrake ? -0.016 : brake ? -0.011 : gas ? 0.007 : 0;
    const roadFrame = this._syncEgoTransform(pitchExtra);
    spinCarWheels(this.egoExterior, s.egoSpeedMps * dt);

    // Live steering wheel reflects BOTH manual steering AND road curvature turn-in!
    if (this.egoSteeringWheel) {
      this.egoSteeringWheel.rotation.x = this.egoSteeringBaseRotX;
      const curveTurn = THREE.MathUtils.clamp(-roadFrame.curvature * 140.0, -0.35, 0.35);
      this.egoSteeringWheel.rotation.z = THREE.MathUtils.clamp(-s.egoSteerVel * 0.14 + curveTurn, -0.85, 0.85);
    }

    const baseTail = 1.25 + this.activePreset.nightFactor * 2.4;
    const targetTail = s.braking ? baseTail + 4.4 : baseTail;
    for (const tm of this.egoTailMats) {
      tm.emissiveIntensity = targetTail;
    }

    this.world.updateStaticRoadStreaming(s.egoS);
    const crashEvents = this.world.updateManualTraffic(
      s.egoLatX,
      prevEgoS,
      s.egoS,
      s.egoSpeedMps,
      s.egoSteerVel,
      dt
    );

    for (const ev of crashEvents) {
      if (ev.type === "ego_crash") {
        const deltaMps = ev.speedDeltaMps ?? -(ev.speedDropMps || 0);
        s.egoSpeedMps = Math.max(0, s.egoSpeedMps + deltaMps);
        s.egoSteerVel = THREE.MathUtils.clamp(s.egoSteerVel + ev.lateralKick, -9.0, 9.0);
        this.impactShake = Math.min(1.8, this.impactShake + 0.55 + ev.severity * 0.55);
        // Rear-end hit kicks nose UP (+pitch); front hit dives nose DOWN (-pitch)
        const pitchMag = Math.min(0.055, 0.018 + ev.severity * 0.02);
        this.impactPitch = ev.hitType === "rear_ended" ? pitchMag : -pitchMag;
        this.impactRoll = Math.sign(ev.lateralKick || 1) * Math.min(0.075, 0.022 + ev.severity * 0.024);
        this.effects.spawnImpact(ev.point, ev.vel, ev.severity, false);
        this.hud.triggerImpactAlert(deltaMps * 3.6, ev.severity, ev.hitType || "front_hit");
      } else if (ev.type === "domino") {
        this.effects.spawnImpact(ev.point, ev.vel, ev.severity, false);
      } else if (ev.type === "bounce") {
        this.effects.spawnImpact(ev.point, ev.vel, ev.severity, true);
      } else if (ev.type === "splash") {
        this.effects.spawnWaterSplash(ev.point, ev.severity);
      }
    }

    this.effects.update(dt, this.camera);

    const kmh = s.egoSpeedMps * 3.6;
    this._updateSunShadowFollow(s.egoS);
    this._updateStreetlightPool(s.egoS);
    this._updateCameraPlacement(kmh);
    this.skySystem.syncToCamera(this.camera);
    this.oceanSystem.update(this.elapsedClock, this.egoGroup.position.x, this.egoGroup.position.z);

    let liveGear = null;
    if (this.engineAudio) {
      const driveState = this.engineAudio.update({
        speedKmh: kmh,
        gas,
        brake,
        hardBrake,
        playing: true,
        camMode: s.camMode,
        dt,
      });
      liveGear = driveState.gearName;
      this._syncSoundUI();
    }

    this.hud.updateTelemetry(kmh, s.egoLatX, s.egoS, this.world.trafficCars, dt, liveGear);
    document.getElementById("mini-speed-readout").textContent = `${Math.round(kmh)} km/h`;
  }

  _startLoop() {
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      this.elapsedClock += dt;
      this.skySystem.updateTime(this.elapsedClock);

      if (this.state.playing) {
        this._stepManualDrive(dt);
      } else {
        this._updateCameraPlacement(this.state.egoSpeedMps * 3.6);
        this.skySystem.syncToCamera(this.camera);
        this.oceanSystem.update(this.elapsedClock, this.egoGroup.position.x, this.egoGroup.position.z);
        if (this.engineAudio) {
          this.engineAudio.update({
            speedKmh: this.state.egoSpeedMps * 3.6,
            gas: false,
            brake: false,
            hardBrake: false,
            playing: false,
            camMode: this.state.camMode,
            dt,
          });
          this._syncSoundUI();
        }
      }

      this._renderRearviewMirror();

      if (this.state.bloom) {
        this.composer.render();
      } else {
        this.renderer.render(this.scene, this.camera);
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  _togglePlaying() {
    this.state.playing = !this.state.playing;
    document.getElementById("mini-play-icon").textContent = this.state.playing ? "⏸" : "▶";
    const panelBtn = document.getElementById("btn-pause-panel");
    if (panelBtn) {
      panelBtn.textContent = this.state.playing ? "⏸ 暂停行驶 (P)" : "▶ 继续行驶 (P)";
      panelBtn.classList.toggle("active", !this.state.playing);
    }
  }

  _resetTrip() {
    this.state.egoLatX = 0.0;
    this.state.egoS = 0.0;
    this.state.egoSpeedMps = 96 / 3.6;
    this.state.egoSteerVel = 0.0;
    this.state.egoRoll = 0.0;
    this.state.egoYaw = 0.0;
    this.impactShake = 0.0;
    this.impactPitch = 0.0;
    this.impactRoll = 0.0;
    if (this.effects) this.effects.reset();
    if (this.engineAudio) this.engineAudio.reset(96);
    this._syncEgoTransform(0);
    if (this.world) {
      this.world.resetTrafficAround(0);
      this.world.updateStaticRoadStreaming(0);
    }
    this._updateSunShadowFollow(0);
    this._updateStreetlightPool(0);
    this._updateCameraPlacement(96);
    this.skySystem.syncToCamera(this.camera);
    this.oceanSystem.update(this.elapsedClock, this.egoGroup.position.x, this.egoGroup.position.z);
  }

  _setCameraMode(camId) {
    this.state.camMode = camId;
    const info = CAMERA_MODES.find((c) => c.id === camId) || CAMERA_MODES[0];
    document.getElementById("mini-cam-name").textContent = info.label;
    document.querySelectorAll(".cam-btn").forEach((b) => b.classList.toggle("active", b.dataset.cam === camId));
    if (camId === "orbit") {
      this.egoGroup.updateMatrixWorld();
      _tmpV1.set(-4.85, 4.25, 11.6);
      this.egoGroup.localToWorld(_tmpV1);
      this.camera.position.copy(_tmpV1);
      this.orbitControls.target.set(
        this.egoGroup.position.x,
        this.egoGroup.position.y + 0.92,
        this.egoGroup.position.z
      );
      this.orbitControls.update();
    }
    this._updateCameraPlacement(this.state.egoSpeedMps * 3.6);
    this.skySystem.syncToCamera(this.camera);
  }

  _unlockAllAudio() {
    if (this.engineAudio) {
      this.engineAudio.unlock();
      const ctx = this.engineAudio.getAudioContext();
      if (this.effects && ctx) {
        this.effects.setAudioContext(ctx);
        this.effects.setMuted(this.engineAudio.muted);
        this.effects.setVolume(this.engineAudio.volume);
      }
      this._syncSoundUI();
    } else if (this.effects) {
      this.effects.unlockAudio();
    }
  }

  _toggleEngineSound() {
    if (!this.engineAudio) return;
    const isNowActive = this.engineAudio.toggleMute();
    const ctx = this.engineAudio.getAudioContext();
    if (this.effects) {
      if (ctx) this.effects.setAudioContext(ctx);
      this.effects.setMuted(!isNowActive);
      this.effects.setVolume(this.engineAudio.volume);
    }
    this._syncSoundUI();
  }

  _syncSoundUI() {
    const btn = document.getElementById("btn-sound-toggle");
    const icon = document.getElementById("mini-sound-icon");
    const label = document.getElementById("mini-sound-label");
    const rpmEl = document.getElementById("lbl-engine-rpm");
    if (rpmEl && this.engineAudio) {
      const shownRpm = Math.round(this.engineAudio.rpm / 10) * 10;
      rpmEl.textContent = `${shownRpm.toLocaleString("en-US")} RPM`;
    }
    if (!btn || !icon || !label || !this.engineAudio) return;

    const unlocked = this.engineAudio.isUnlocked();
    const muted = this.engineAudio.muted;
    const nextState = muted ? "muted" : unlocked ? "on" : "ready";
    if (btn.dataset.soundState === nextState) return;
    btn.dataset.soundState = nextState;

    btn.classList.toggle("sound-on", nextState === "on");
    btn.classList.toggle("sound-muted", nextState === "muted");
    btn.classList.toggle("sound-ready", nextState === "ready");
    if (nextState === "on") {
      icon.textContent = "🔊";
      label.textContent = "V10 声浪";
    } else if (nextState === "muted") {
      icon.textContent = "🔇";
      label.textContent = "已静音";
    } else {
      icon.textContent = "🔇";
      label.textContent = "开启声浪";
    }
  }

  _bindUI() {
    const unlock = () => this._unlockAllAudio();
    window.addEventListener(
      "pointerdown",
      (ev) => {
        if (ev.target && ev.target.closest && ev.target.closest("#btn-sound-toggle")) return;
        unlock();
      },
      { passive: true }
    );

    const soundBtn = document.getElementById("btn-sound-toggle");
    if (soundBtn) {
      soundBtn.addEventListener("click", () => this._toggleEngineSound());
    }

    document.querySelectorAll(".exhaust-btn").forEach((b) => {
      b.addEventListener("click", () => {
        unlock();
        const mode = b.dataset.exhaust;
        if (this.engineAudio) this.engineAudio.setExhaustMode(mode);
        document.querySelectorAll(".exhaust-btn").forEach((x) => x.classList.toggle("active", x.dataset.exhaust === mode));
      });
    });

    const volSlider = document.getElementById("rng-engine-vol");
    if (volSlider) {
      volSlider.addEventListener("input", (e) => {
        unlock();
        const pct = Number(e.target.value);
        const vol = pct / 100;
        if (this.engineAudio) {
          this.engineAudio.setVolume(vol);
          if (pct > 0 && this.engineAudio.muted) this.engineAudio.setMuted(false);
        }
        if (this.effects) {
          this.effects.setVolume(vol);
          if (pct > 0) this.effects.setMuted(false);
        }
        document.getElementById("lbl-engine-vol").textContent = `${pct}%`;
        this._syncSoundUI();
      });
    }

    const panel = document.getElementById("studio-panel");
    const togglePanel = () => panel.classList.toggle("hidden");

    document.getElementById("btn-panel-toggle").addEventListener("click", togglePanel);
    document.getElementById("btn-panel-close").addEventListener("click", togglePanel);

    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
        document.querySelectorAll(".tab-pane").forEach((p) => p.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
      });
    });

    document.getElementById("btn-play-pause").addEventListener("click", () => this._togglePlaying());
    document.getElementById("btn-pause-panel").addEventListener("click", () => this._togglePlaying());

    document.getElementById("btn-reset-pos").addEventListener("click", () => {
      this.state.egoLatX = 0;
      this.state.egoSteerVel = 0;
    });
    document.getElementById("btn-reset-trip").addEventListener("click", () => this._resetTrip());

    document.querySelectorAll(".cam-btn").forEach((b) => {
      b.addEventListener("click", () => this._setCameraMode(b.dataset.cam));
    });
    document.querySelectorAll(".paint-swatch").forEach((b) => {
      b.addEventListener("click", () => this._applySupercarPaint(b.dataset.paint));
    });
    document.getElementById("btn-cam-cycle").addEventListener("click", () => {
      const idx = CAMERA_MODES.findIndex((c) => c.id === this.state.camMode);
      this._setCameraMode(CAMERA_MODES[(idx + 1) % CAMERA_MODES.length].id);
    });
    document.getElementById("rng-fov").addEventListener("input", (e) => {
      this.state.fov = Number(e.target.value);
      this.camera.fov = this.state.fov;
      this.camera.updateProjectionMatrix();
      document.getElementById("lbl-fov").textContent = `${this.state.fov}°`;
    });

    document.querySelectorAll(".preset-btn").forEach((b) => {
      b.addEventListener("click", () => this._applyAtmosphere(b.dataset.preset));
    });
    document.getElementById("rng-sun-elev").addEventListener("input", (e) => {
      this.state.sunElev = Number(e.target.value);
      document.getElementById("lbl-sun-elev").textContent = `${this.state.sunElev.toFixed(1)}°`;
      this._applyAtmosphere(this.state.preset, this.state.sunElev);
    });
    document.getElementById("rng-fog").addEventListener("input", (e) => {
      const val = Number(e.target.value);
      document.getElementById("lbl-fog").textContent = val.toFixed(2);
      this.state.fogMul = val / 0.12;
      this._applyAtmosphere(this.state.preset, this.state.sunElev);
    });
    document.getElementById("chk-shadows").addEventListener("change", (e) => {
      this.state.shadows = e.target.checked;
      this.sunLight.castShadow = this.state.shadows;
    });
    document.getElementById("chk-bloom").addEventListener("change", (e) => {
      this.state.bloom = e.target.checked;
    });

    document.getElementById("rng-hud-opacity").addEventListener("input", (e) => {
      const val = Number(e.target.value);
      this.hud.setOpacity(val);
      document.getElementById("lbl-hud-opacity").textContent = `${Math.round(val * 100)}%`;
    });
    document.getElementById("chk-hud").addEventListener("change", (e) => {
      this.hud.setVisible(e.target.checked);
    });
    document.getElementById("chk-adas").addEventListener("change", (e) => {
      this.hud.setAdasVisible(e.target.checked);
    });
    document.getElementById("chk-limit").addEventListener("change", (e) => {
      this.hud.setLimitVisible(e.target.checked);
    });

    document.querySelectorAll(".touch-btn").forEach((btn) => {
      const key = btn.dataset.key;
      const down = (ev) => {
        ev.preventDefault();
        unlock();
        this.state.keys.add(key);
      };
      const up = () => this.state.keys.delete(key);
      btn.addEventListener("pointerdown", down);
      btn.addEventListener("pointerup", up);
      btn.addEventListener("pointerleave", up);
      btn.addEventListener("pointercancel", up);
    });

    window.addEventListener("keydown", (e) => {
      if (e.target.tagName === "INPUT") return;
      if (e.code !== "KeyM") unlock();
      this.state.keys.add(e.code);
      if (e.code === "KeyH" && !e.repeat) {
        togglePanel();
      } else if (e.code === "KeyC" && !e.repeat) {
        const idx = CAMERA_MODES.findIndex((c) => c.id === this.state.camMode);
        this._setCameraMode(CAMERA_MODES[(idx + 1) % CAMERA_MODES.length].id);
      } else if (e.code === "KeyP" && !e.repeat) {
        this._togglePlaying();
      } else if (e.code === "KeyM" && !e.repeat) {
        this._toggleEngineSound();
      } else if (e.code === "KeyR") {
        this.state.egoLatX = 0;
        this.state.egoSteerVel = 0;
      } else if (e.code === "Space") {
        e.preventDefault();
      } else if (e.key === "1") this._applyAtmosphere("sunny");
      else if (e.key === "2") this._applyAtmosphere("sunrise");
      else if (e.key === "3") this._applyAtmosphere("sunset");
      else if (e.key === "4") this._applyAtmosphere("night");
    });
    window.addEventListener("keyup", (e) => {
      this.state.keys.delete(e.code);
    });
    window.addEventListener("blur", () => {
      this.state.keys.clear();
    });

    document.getElementById("btn-blender-render").addEventListener("click", () => this._triggerBlenderRender());
    document.getElementById("btn-blender-reexport").addEventListener("click", () => this._triggerBlenderReexport());
  }

  async _refreshBlenderStatus() {
    const box = document.getElementById("blender-status-box");
    const gallery = document.getElementById("render-gallery");
    try {
      const res = await fetch("/api/blender/status");
      if (!res.ok) throw new Error("offline");
      const data = await res.json();
      const lines = [
        `Blender: ${data.blenderAvailable ? "已就绪" : "未找到"}`,
        `工程文件: highway_pov.blend (${data.blendSizeMB} MB)`,
        `已导出 GLB (${data.models.length} 个):`,
        ...data.models.map((m) => `  • ${m.name} (${m.sizeKB} KB)`),
      ];
      box.textContent = lines.join("\n");

      gallery.innerHTML = "";
      for (const url of data.renders) {
        const fname = url.split("/").pop().split("?")[0];
        const card = document.createElement("a");
        card.className = "render-thumb";
        card.href = url;
        card.target = "_blank";
        card.innerHTML = `<img src="${url}" alt="${fname}" loading="lazy" /><span>${fname}</span>`;
        gallery.appendChild(card);
      }
    } catch {
      box.textContent = "静态预览模式（运行 Vite dev server 可启用实时 Blender CLI 联动）";
    }
  }

  async _triggerBlenderRender() {
    const msg = document.getElementById("blender-action-msg");
    const cycleDist = ((this.state.egoS % 420) + 420) % 420;
    const frame = Math.max(1, Math.min(360, Math.round((cycleDist / 420) * 359) + 1));
    msg.textContent = `正在调用 Blender Cycles 渲染第 ${frame} 帧...`;
    try {
      const res = await fetch("/api/blender/render-frame", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ frame, samples: 32 }),
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "Render failed");
      msg.textContent = `Cycles 渲染完成 (第 ${frame} 帧，耗时 ${(data.durationMs / 1000).toFixed(1)}s)`;
      await this._refreshBlenderStatus();
    } catch (err) {
      msg.textContent = `渲染失败: ${err.message}`;
    }
  }

  async _triggerBlenderReexport() {
    const msg = document.getElementById("blender-action-msg");
    msg.textContent = "正在通过 Blender 后台重生成并导出 GLB 模型...";
    try {
      const res = await fetch("/api/blender/reexport", { method: "POST" });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "Export failed");
      msg.textContent = `GLB 重新导出成功 (${(data.durationMs / 1000).toFixed(1)}s)，正在热加载到 WebGL...`;
      await this._loadModels(true);
      this._buildScene();
      await this._refreshBlenderStatus();
    } catch (err) {
      msg.textContent = `导出失败: ${err.message}`;
    }
  }
}

window.__studio = new HighwayPovStudio();
