import * as THREE from "three";

/**
 * Unified C2-smooth coastal expressway alignment math:
 * - Occasional sweeping curves alternating with long straight coastal stretches
 * - Gentle rolling coastal hills (max grade ~3.2%, elevation safely 2.9m..10.7m above sea level Y=0)
 *
 * IMPORTANT: Keep `roadCenterX(s)` synchronized with `ocean.js` GLSL `roadCenterX(float s)`
 * so coastal surf foam and shallow turquoise water hug the exact curved seawall!
 */

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0.0, Math.min(1.0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3.0 - 2.0 * t);
}

/**
 * Horizontal centerline X(s) in meters for longitudinal station s >= 0 (world Z ~ -s).
 * Combines two smooth windowed occasional bends so straight stretches alternate naturally with sweeping curves.
 */
export function roadCenterX(s) {
  // Primary occasional sweeping coastal bend (~45% straight stretches, ~55% gentle sweeping curves)
  const env1 = smoothstep(0.16, 0.88, 0.5 + 0.5 * Math.cos(s * 0.0024 - 1.75));
  const bend1 = 36.0 * Math.sin(s * 0.0048 - 0.85) * env1;

  // Secondary gentle long-radius sweep out of phase so curves feel varied and organic
  const env2 = smoothstep(0.32, 0.92, 0.5 + 0.5 * Math.sin(s * 0.0017 + 0.35));
  const bend2 = 24.0 * Math.cos(s * 0.0036 + 0.4) * env2;

  return bend1 + bend2;
}

/**
 * Gentle rolling coastal elevation Y(s) in meters above sea level (Y_sea = 0.0).
 * Range: ~2.9m (low seawall skim) to ~10.7m (scenic cliff overlook). Max grade ~3.2% (~1.85 deg).
 */
export function roadElevationY(s) {
  return 6.8 + 2.5 * Math.sin(s * 0.0068 + 0.25) + 1.35 * Math.cos(s * 0.0112 - 0.6);
}

/**
 * Evaluate exact 3D road centerline frame at station `s`:
 * - center: (cx, cy, -s)
 * - right: horizontal unit vector pointing right (toward the ocean, +latX)
 * - yaw: Three.js Y-rotation angle (YXZ order) so -Z faces forward along the road tangent
 * - pitch: Three.js X-rotation angle (YXZ order) matching the road uphill/downhill grade
 * - curvature: signed horizontal curvature d(yaw)/ds (rad/m) for subtle centrifugal drift feel
 */
export function getRoadFrame(s) {
  const ds = 0.5;
  const cx = roadCenterX(s);
  const cy = roadElevationY(s);

  const cxP = roadCenterX(s + ds);
  const cxM = roadCenterX(s - ds);
  const cyP = roadElevationY(s + ds);
  const cyM = roadElevationY(s - ds);

  const dXds = (cxP - cxM) / (2.0 * ds);
  const dYds = (cyP - cyM) / (2.0 * ds);
  const d2Xds2 = (cxP - 2.0 * cx + cxM) / (ds * ds);

  // Horizontal forward tangent (dX/ds, 0, -1) normalized
  const hLen = Math.hypot(dXds, 1.0);
  const tx = dXds / hLen;
  const tz = -1.0 / hLen;

  // Horizontal right unit vector = T_h x Up(0,1,0) = (-tz, 0, tx)
  const rx = -tz; // > 0 (points right toward ocean)
  const rz = tx;

  // Yaw so local -Z (-sin(yaw), 0, -cos(yaw)) aligns with (tx, 0, tz)
  const yaw = Math.atan2(-tx, -tz);
  // Pitch so local -Z tilts up (+Y) on uphill grades (dYds > 0)
  const pitch = Math.atan2(dYds, hLen);
  // Signed horizontal curvature (positive = curving right)
  const curvature = d2Xds2 / Math.pow(hLen, 3);

  return {
    s,
    cx,
    cy,
    cz: -s,
    tx,
    tz,
    rx,
    rz,
    dXds,
    dYds,
    yaw,
    pitch,
    curvature,
  };
}

/**
 * Transform road-relative coordinates (station s, lateral offset latX, height above asphalt hY)
 * into exact 3D Three.js world coordinates.
 */
export function roadToWorld(s, latX = 0.0, hY = 0.0, out = new THREE.Vector3()) {
  const f = getRoadFrame(s);
  out.set(f.cx + f.rx * latX, f.cy + hY, f.cz + f.rz * latX);
  return out;
}
