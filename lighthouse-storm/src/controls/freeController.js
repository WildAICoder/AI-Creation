import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

/**
 * Silky-smooth Mouse-First 3D Orbit Controller (Three.js OrbitControls with damping):
 * - Left-click drag:  360° smooth orbit rotation around current focal point (island or room!)
 * - Right-click drag: smooth screen-space panning to slide anywhere around the island or into the cabin
 * - Scroll wheel:     smooth damped zoom in / out
 * - Double-click:     smoothly re-centers the orbit target onto the clicked 3D surface for close inspection
 * - Zero jump:        inherits the exact active tour/preset lookAt target when user grabs the mouse!
 */
export function createFreeController(camera, domElement, { onTakeover } = {}) {
  const orbit = new OrbitControls(camera, domElement);
  orbit.enableDamping = true;
  orbit.dampingFactor = 0.075;
  orbit.rotateSpeed = 0.72;
  orbit.panSpeed = 0.85;
  orbit.zoomSpeed = 0.95;
  orbit.screenSpacePanning = true;
  orbit.minDistance = 0.8;
  orbit.maxDistance = 125.0;
  orbit.maxPolarAngle = Math.PI * 0.495; // Prevent dipping beneath the ocean outdoors
  orbit.target.set(4.5, 14.5, -1.0);
  orbit.enabled = true;

  let active = false;
  let dragging = false;
  let dragDistance = 0;
  let downX = 0;
  let downY = 0;

  // Smooth target lerp for double-click focus
  let focusAnimT = 1.0;
  const focusFrom = new THREE.Vector3();
  const focusTo = new THREE.Vector3();

  function syncTarget(targetVec) {
    if (targetVec) {
      orbit.target.copy(targetVec);
    }
    orbit.update();
  }

  function enable(notify = true, currentLookTarget = null) {
    if (!active) {
      if (currentLookTarget) {
        orbit.target.copy(currentLookTarget);
      }
      active = true;
      orbit.enabled = true;
      orbit.update();
      if (notify && onTakeover) onTakeover();
    }
  }

  function disable() {
    active = false;
    dragging = false;
    focusAnimT = 1.0;
  }

  function focusOnPoint(point) {
    enable(true);
    focusFrom.copy(orbit.target);
    focusTo.copy(point);
    focusAnimT = 0.0;
  }

  // Track deliberate drag vs crisp click (so clicking door/stove/lantern still works cleanly!)
  domElement.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 && e.button !== 1 && e.button !== 2) return;
    dragging = true;
    dragDistance = 0;
    downX = e.clientX;
    downY = e.clientY;
  });

  window.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    dragDistance = Math.max(dragDistance, Math.hypot(e.clientX - downX, e.clientY - downY));
    if (dragDistance > 4 && !active) {
      enable(true);
    }
  });

  window.addEventListener('pointerup', () => {
    dragging = false;
  });

  domElement.addEventListener(
    'wheel',
    () => {
      if (!active) enable(true);
    },
    { passive: true }
  );

  // Prevent context menu on right-drag pan
  domElement.addEventListener('contextmenu', (e) => e.preventDefault());

  return {
    orbit,
    isActive: () => active,
    wasDragged: () => dragDistance > 5,
    enable,
    disable,
    syncTarget,
    focusOnPoint,
    setSpeedScale(scale) {
      orbit.rotateSpeed = 0.72 * scale;
      orbit.panSpeed = 0.85 * scale;
      orbit.zoomSpeed = 0.95 * scale;
    },
    update(dt) {
      if (!active) return;

      if (focusAnimT < 1.0) {
        focusAnimT = Math.min(1.0, focusAnimT + dt * 2.4);
        const ease = focusAnimT * focusAnimT * (3.0 - 2.0 * focusAnimT);
        orbit.target.lerpVectors(focusFrom, focusTo, ease);
      }

      // Allow freer vertical orbit angle when orbiting inside the cozy room, clamp above sea level outside
      const inside =
        orbit.target.x > 4.2 && orbit.target.x < 15.6 &&
        orbit.target.z > -1.0 && orbit.target.z < 6.0 &&
        orbit.target.y > 10.2 && orbit.target.y < 14.5;
      orbit.maxPolarAngle = inside ? Math.PI * 0.82 : Math.PI * 0.492;

      orbit.update();

      // Safety keep camera above ocean surface & inside world bounds
      if (camera.position.y < 1.6) {
        camera.position.y = 1.6;
      }
      orbit.target.y = THREE.MathUtils.clamp(orbit.target.y, 0.5, 42.0);
    },
  };
}
