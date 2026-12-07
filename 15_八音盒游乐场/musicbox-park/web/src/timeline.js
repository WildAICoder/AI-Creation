export const TL = {
  keyStart: 0.0,
  keyDur: 2.8,
  lidStart: 2.2,
  lidDur: 5.2,
  rideStart: 4.4,
  rideRamp: 4.2,
  musicStart: 2.9,
  lightStart: 2.5,
  lightDur: 3.6,
  snowStart: 4.8,
  snowDur: 3.6,
  introEnd: 11.4,
};

export const clamp01 = (x) => Math.min(1, Math.max(0, x));
export const smooth = (x) => { x = clamp01(x); return x * x * (3 - 2 * x); };
/** Quintic smootherstep: zero 1st & 2nd derivatives at endpoints for velvet-smooth motion. */
export const smoother = (x) => { x = clamp01(x); return x * x * x * (x * (x * 6 - 15) + 10); };
export const easeInOut = (x) => { x = clamp01(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
export const easeInOutQuad = (x) => { x = clamp01(x); return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };

/** Ride clock: starts at rideStart and eases up to real time over rideRamp seconds. */
export function rideTime(t, start = TL.rideStart, ramp = TL.rideRamp) {
  const u = t - start;
  if (u <= 0) return 0;
  if (u < ramp) return (u * u) / (2 * ramp);
  return u - ramp / 2;
}

/** Everything the animation driver needs, derived from the single timeline time t. */
export function makeState(t) {
  return {
    t,
    tune: t - TL.musicStart,
    ride: rideTime(t),
    env: smoother((t - TL.rideStart) / TL.rideRamp),
    lid: clamp01((t - TL.lidStart) / TL.lidDur),
  };
}
