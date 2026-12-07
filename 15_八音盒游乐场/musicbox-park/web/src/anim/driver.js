import { TL, clamp01, smoother, makeState } from '../timeline.js';

const TAU = Math.PI * 2;

/**
 * Drives every ANIM_* node exported from Blender. Each node carries flat custom
 * properties (anim, axis, speed, amp, ...) in node.userData; all motion is a pure
 * function of the timeline time, so any frame can be reproduced deterministically.
 */
export class Driver {
  constructor(root, score) {
    this.score = score;
    this.toothNotes = score.teeth.map(() => []);
    for (const n of score.notes) this.toothNotes[n.tooth].push(n.t);
    this.items = [];
    root.traverse((o) => {
      const d = o.userData;
      if (!d || !d.anim) return;
      let inPark = false;
      for (let p = o; p; p = p.parent) if (p.name === 'PARK') { inPark = true; break; }
      const item = this._make(o, d, inPark);
      if (item) this.items.push(item);
    });
  }

  _make(o, d, inPark) {
    const baseRot = o.rotation.clone();
    const basePos = o.position.clone();
    const axis = d.axis || 'y';
    // Park rides follow the turntable's spin-up clock; the mechanism follows the tune.
    const clock = d.clock || (inPark ? 'ride' : 'tune');
    const phase = d.phase || 0;

    switch (d.anim) {
      case 'spin':
        return (s) => { o.rotation[axis] = baseRot[axis] + d.speed * s[clock]; };
      case 'counter':
        return (s) => { o.rotation[axis] = baseRot[axis] - d.speed * s[clock]; };
      case 'bob':
        return (s) => {
          o.position[axis] = basePos[axis] + d.amp * s.env * Math.sin((TAU * s[clock]) / d.period + phase);
        };
      case 'pendulum':
        return (s) => { o.rotation[axis] = baseRot[axis] + d.amp * s.env * Math.sin((TAU * s[clock]) / d.period + phase); };
      case 'swing':
        // positive amp swings outward; a small flutter keeps the chairs alive
        return (s) => {
          o.rotation[axis] = baseRot[axis] + d.amp * s.env + 0.03 * s.env * Math.sin((TAU * s[clock]) / 1.37 + phase);
        };
      case 'path': {
        // circular track in the XZ plane; the vehicle's forward is local +X
        return (s) => {
          const a = phase + (d.speed / d.radius) * s[clock];
          o.position.set(d.radius * Math.cos(a), basePos.y, d.radius * Math.sin(a));
          o.rotation.y = -a - Math.PI / 2;
        };
      }
      case 'hinge':
        return (s) => {
          // silky quintic ease: glides effortlessly off its brass clasp and cushions onto the stop
          o.rotation[axis] = baseRot[axis] + d.open * smoother(clamp01((s.t - TL.lidStart) / TL.lidDur));
        };
      case 'key':
        return (s) => {
          o.rotation[axis] = baseRot[axis] - d.turns * TAU * smoother(clamp01((s.t - TL.keyStart) / TL.keyDur));
        };
      case 'tooth': {
        const times = this.toothNotes[d.tooth] || [];
        return (s) => {
          let rot = 0;
          const tune = s.tune;
          if (tune >= 0) {
            const tm = tune % this.score.loopSeconds;
            let last = -1;
            for (const n of times) { if (n > tm) break; last = n; }
            if (last >= 0) {
              const dt = tm - last;
              // lifted by the pin, then rings down with a fast decaying flutter
              rot = -0.045 * Math.exp(-dt / 0.24) * Math.cos(TAU * 14 * dt);
            }
          }
          o.rotation[axis] = rot;
        };
      }
      default:
        return null;
    }
  }

  update(t) {
    const s = makeState(t);
    for (const fn of this.items) fn(s);
    return s;
  }
}
