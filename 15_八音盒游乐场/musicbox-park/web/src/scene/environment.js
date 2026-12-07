import * as THREE from 'three';

/** A tiny warm "living room" light rig baked into a PMREM environment for reflections. */
export function createEnvironment(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = new THREE.Scene();
  env.add(new THREE.Mesh(
    new THREE.BoxGeometry(12, 7, 12),
    new THREE.MeshBasicMaterial({ color: 0x0d0907, side: THREE.BackSide }),
  ));
  const panel = (color, intensity, w, h, pos) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(color).multiplyScalar(intensity),
        side: THREE.DoubleSide,
      }),
    );
    m.position.set(...pos);
    m.lookAt(0, 0.3, 0);
    env.add(m);
  };
  panel(0xffc890, 7.0, 3.2, 2.2, [-3.2, 3.6, 2.6]);   // warm key softbox, camera-left
  panel(0x9db9ff, 2.4, 2.2, 2.8, [3.6, 2.0, -3.2]);   // cool rim, back-right
  panel(0xffe3c0, 1.3, 4.5, 1.2, [0.2, 4.8, -1.2]);   // soft top fill
  panel(0xffb070, 1.6, 1.6, 1.4, [3.2, 0.7, 3.0]);    // low warm bounce
  panel(0xffd9a8, 0.9, 1.0, 2.0, [-4.5, 1.2, -1.5]);  // side strip
  const tex = pmrem.fromScene(env, 0.035).texture;
  pmrem.dispose();
  env.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } });
  return tex;
}
