import * as THREE from 'three';

/**
 * Festive Christmas tabletop dressing around the walnut music box:
 * - Delicate embroidered lace doily coaster beneath the box
 * - Lush evergreen pine sprigs with crimson holly berries, pinecones, and warm micro-fairy-lights
 * - Two glossy holiday ornaments catching warm wood reflections
 *
 * Everything sits outside r = 0.25 and clear of the lid-opening zone (z < -0.17, |x| < 0.20)
 * and the winding key (+x), framing the music box warmly without ever obstructing views.
 */

function makeDoily() {
  const c = document.createElement('canvas');
  c.width = c.height = 1024;
  const g = c.getContext('2d');
  const cx = 512, cy = 512;

  const grad = g.createRadialGradient(cx, cy, 40, cx, cy, 480);
  grad.addColorStop(0.0, 'rgba(232, 214, 186, 0.72)');
  grad.addColorStop(0.68, 'rgba(222, 200, 168, 0.62)');
  grad.addColorStop(0.84, 'rgba(216, 192, 158, 0.38)');
  grad.addColorStop(1.0, 'rgba(216, 192, 158, 0.0)');
  g.fillStyle = grad;
  g.beginPath();
  g.arc(cx, cy, 455, 0, Math.PI * 2);
  g.fill();

  const SCALLOPS = 36;
  g.strokeStyle = 'rgba(248, 236, 214, 0.72)';
  g.lineWidth = 3.2;
  for (let i = 0; i < SCALLOPS; i++) {
    const a = (i / SCALLOPS) * Math.PI * 2;
    const x = cx + Math.cos(a) * 448;
    const y = cy + Math.sin(a) * 448;
    g.beginPath();
    g.arc(x, y, 36, a - 1.25, a + 1.25);
    g.stroke();

    const ex = cx + Math.cos(a) * 420;
    const ey = cy + Math.sin(a) * 420;
    g.fillStyle = 'rgba(250, 238, 216, 0.52)';
    g.beginPath();
    g.arc(ex, ey, 5.5, 0, Math.PI * 2);
    g.fill();
  }

  for (const [r, lw, alpha] of [[398, 2.2, 0.55], [374, 1.5, 0.42], [435, 1.4, 0.45]]) {
    g.strokeStyle = `rgba(224, 188, 122, ${alpha})`;
    g.lineWidth = lw;
    g.beginPath();
    g.arc(cx, cy, r, 0, Math.PI * 2);
    g.stroke();
  }

  g.strokeStyle = 'rgba(244, 230, 206, 0.34)';
  g.lineWidth = 1.6;
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2;
    g.beginPath();
    g.moveTo(cx + Math.cos(a) * 374, cy + Math.sin(a) * 374);
    g.lineTo(cx + Math.cos(a) * 432, cy + Math.sin(a) * 432);
    g.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  const mesh = new THREE.Mesh(
    new THREE.CircleGeometry(0.215, 72),
    new THREE.MeshStandardMaterial({
      map: tex,
      transparent: true,
      roughness: 0.92,
      metalness: 0.04,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    }),
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = -0.0055;
  mesh.receiveShadow = true;
  mesh.renderOrder = 0;
  return mesh;
}

function makePineSprig(x, z, rotY, flip = 1) {
  const group = new THREE.Group();
  group.position.set(x, -0.002, z);
  group.rotation.y = rotY;

  const stemMat = new THREE.MeshStandardMaterial({ color: 0x3b2618, roughness: 0.88 });
  const pineMat = new THREE.MeshStandardMaterial({ color: 0x1e442c, roughness: 0.75 });
  const pineLightMat = new THREE.MeshStandardMaterial({ color: 0x2a5a3a, roughness: 0.72 });
  const berryMat = new THREE.MeshStandardMaterial({ color: 0xb82222, roughness: 0.22, metalness: 0.08 });
  const coneMat = new THREE.MeshStandardMaterial({ color: 0x5c3720, roughness: 0.85 });

  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.095, 0.003, 0.014 * flip),
    new THREE.Vector3(-0.025, 0.005, -0.008 * flip),
    new THREE.Vector3(0.045, 0.004, 0.004 * flip),
    new THREE.Vector3(0.115, 0.002, -0.014 * flip),
  ]);
  const stem = new THREE.Mesh(new THREE.TubeGeometry(curve, 18, 0.0022, 6, false), stemMat);
  stem.castShadow = true;
  group.add(stem);

  const needleGeo = new THREE.ConeGeometry(0.0032, 0.036, 5);
  needleGeo.rotateX(Math.PI / 2);
  for (let i = 0; i < 48; i++) {
    const u = 0.04 + (i / 47) * 0.92;
    const pt = curve.getPoint(u);
    const tang = curve.getTangent(u);
    const baseYaw = Math.atan2(tang.x, tang.z);
    for (const side of [-1, 1]) {
      const m = new THREE.Mesh(needleGeo, (i % 3 === 0) ? pineLightMat : pineMat);
      m.position.copy(pt);
      m.position.y += 0.002 + (i % 3) * 0.0028;
      m.rotation.y = baseYaw + side * (0.48 + (i % 5) * 0.15);
      m.rotation.x = -0.14 - (i % 3) * 0.09;
      m.scale.setScalar(0.75 + 0.55 * Math.sin(u * Math.PI));
      group.add(m);
    }
  }

  const berryGeo = new THREE.SphereGeometry(0.0038, 10, 8);
  for (const [u, dz] of [[0.26, 0.010], [0.56, -0.010], [0.80, 0.008]]) {
    const pt = curve.getPoint(u);
    for (let k = 0; k < 3; k++) {
      const b = new THREE.Mesh(berryGeo, berryMat);
      const a = (k / 3) * Math.PI * 2;
      b.position.set(pt.x + Math.cos(a) * 0.0045, pt.y + 0.006, pt.z + dz * flip + Math.sin(a) * 0.0045);
      group.add(b);
    }
  }

  const cone = new THREE.Group();
  const scaleGeo = new THREE.SphereGeometry(0.0095, 10, 8);
  scaleGeo.scale(1.0, 0.85, 1.38);
  const cBody = new THREE.Mesh(scaleGeo, coneMat);
  cBody.castShadow = true;
  cone.add(cBody);
  cone.position.set(0.012, 0.007, 0.022 * flip);
  cone.rotation.set(0.12, 0.5 * flip, 0.15);
  group.add(cone);

  const microBulbs = [];
  const mbGeo = new THREE.SphereGeometry(0.0025, 8, 6);
  for (const u of [0.16, 0.36, 0.56, 0.74, 0.90]) {
    const pt = curve.getPoint(u);
    const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.9, 1.38, 0.65) });
    const b = new THREE.Mesh(mbGeo, mat);
    b.position.set(pt.x, pt.y + 0.0085, pt.z + (u > 0.5 ? 0.007 : -0.007) * flip);
    group.add(b);
    microBulbs.push({ mat, phase: u * 17.3 + x * 10 });
  }

  return { group, microBulbs };
}

function makeBauble(x, z, r, colorHex, metalness = 0.72, roughness = 0.18) {
  const g = new THREE.Group();
  g.position.set(x, -0.006 + r, z);
  const ball = new THREE.Mesh(
    new THREE.SphereGeometry(r, 24, 18),
    new THREE.MeshStandardMaterial({
      color: colorHex,
      metalness,
      roughness,
      envMapIntensity: 1.4,
    }),
  );
  ball.castShadow = true;
  ball.receiveShadow = true;
  g.add(ball);

  const cap = new THREE.Mesh(
    new THREE.CylinderGeometry(r * 0.24, r * 0.28, r * 0.22, 14),
    new THREE.MeshStandardMaterial({ color: 0xe2b85c, metalness: 0.95, roughness: 0.22 }),
  );
  cap.position.y = r * 0.96;
  cap.rotation.z = 0.35;
  cap.position.x = -r * 0.32;
  g.add(cap);
  return g;
}

export function createTabletopProps(scene) {
  const group = new THREE.Group();
  group.name = 'tabletop_props';

  // Delicate embroidered doily beneath the walnut music box
  group.add(makeDoily());

  // Festive evergreen pine & red holly sprigs with warm fairy micro-lights framing both sides
  const sprigL = makePineSprig(-0.32, -0.14, 0.55, 1);
  const sprigR = makePineSprig(0.33, -0.16, -0.52, -1);
  group.add(sprigL.group, sprigR.group);
  const microBulbs = [...sprigL.microBulbs, ...sprigR.microBulbs];

  // Two glossy Christmas baubles resting softly on the walnut wood
  group.add(makeBauble(-0.29, 0.16, 0.022, 0xa82026, 0.65, 0.16));
  group.add(makeBauble(0.32, 0.15, 0.019, 0xdfb45a, 0.85, 0.18));

  scene.add(group);

  return {
    group,
    update(t, mix = 0) {
      for (const b of microBulbs) {
        const tw = 0.78 + 0.22 * Math.sin(t * 2.4 + b.phase);
        const g = (0.95 + 0.5 * mix) * tw;
        b.mat.color.setRGB(1.9 * g, 1.38 * g, 0.62 * g);
      }
    },
  };
}
