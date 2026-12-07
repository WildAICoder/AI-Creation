// Generates shared/score.json — the single source of truth for the tune.
// Used by the Blender script (cylinder pin placement) and by the web app (audio + comb animation).
//
// Song: 《童话镇》 (Fairytale Town) — composed by 暗杠, arranged for a custom-tuned
// 18-tooth Sankyo-style music-box comb in original key 1=F (Dm tonic), 2/4 time, 72 BPM.
// Covers the complete Intro + Verse A1 + Verse A2 + Pre-Chorus + full Chorus + Resolving Cadence.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const BPM = 72;
const BEAT = 60 / BPM;
const LOOP_SECONDS = 86; // one cylinder revolution = full song + warm resolving breath

// Custom-tuned 18-note music-box comb in 1=F (D4..D6, ordered low->high = long->short teeth),
// including chromatic color tones #4 (B4), #5 (C#5), and #4' (B5) required by 《童话镇》.
const N = {
  L6: 62,  // 6.  D4
  L7: 64,  // 7.  E4
  M1: 65,  // 1   F4
  M2: 67,  // 2   G4
  M3: 69,  // 3   A4
  M4: 70,  // 4   Bb4
  M4s: 71, // #4  B4
  M5: 72,  // 5   C5
  M5s: 73, // #5  C#5
  M6: 74,  // 6   D5
  M7: 76,  // 7   E5
  H1: 77,  // 1'  F5
  H2: 79,  // 2'  G5
  H3: 81,  // 3'  A5
  H4: 82,  // 4'  Bb5
  H4s: 83, // #4' B5
  H5: 84,  // 5'  C6
  H6: 86,  // 6'  D6
};

const TEETH = Object.values(N); // length 18, strictly ascending
const TOOTH_OF = new Map(TEETH.map((midi, idx) => [midi, idx]));

// Printed 2/4 bar numbering (Bar 1 starts on its 0.5-beat pickup at beat 1.5 -> t = 0).
const barStart = (bar) => (bar === 1 ? -1.5 : 0.5 + 2 * (bar - 2));

const raw = [];
function add(bar, beat, midi, vel, voice) {
  const t = (barStart(bar) + beat) * BEAT;
  if (t < -1e-6) throw new Error(`negative time at bar ${bar} beat ${beat}`);
  raw.push({ t: +Math.max(0, t).toFixed(4), midi, vel, voice });
}

function addMel(bar, items, baseVel = 0.90) {
  for (const [beat, midi, vel] of items) {
    const v = vel ?? (beat === 0 ? Math.min(0.98, baseVel + 0.05) : baseVel);
    add(bar, beat, midi, v, 'melody');
  }
}

function addInner(bar, items, vel = 0.41) {
  for (const [beat, midi, v] of items) {
    add(bar, beat, midi, v ?? vel, 'accompaniment');
  }
}

function addBass(bar, items, baseVel = 0.48) {
  for (const [beat, midi, vel] of items) {
    const v = vel ?? (beat === 0 ? baseVel + 0.06 : baseVel);
    add(bar, beat, midi, v, 'accompaniment');
  }
}

// ============================================================================
// INTRO (Bars 1–8) — Iconic delicate music-box opening
// ============================================================================
addMel(1, [[1.5, N.M7, 0.80], [1.75, N.H1, 0.84]], 0.84);

addMel(2, [[0.0, N.M7, 0.90], [0.5, N.M6, 0.86]], 0.86);
addBass(2, [[0.0, N.L6], [0.5, N.M3], [1.0, N.L6, 0.44], [1.5, N.M3, 0.42]]);

addMel(3, [[1.5, N.M7, 0.80], [1.75, N.H1, 0.84]], 0.84);
addBass(3, [[0.0, N.M3], [0.5, N.L7], [1.0, N.M5]]);

addMel(4, [[0.0, N.M7, 0.90], [0.75, N.M6, 0.86], [1.5, N.M5, 0.84]], 0.86);
addBass(4, [[0.0, N.M4], [0.5, N.M1], [1.0, N.M4]]);

addMel(5, [[0.0, N.M3, 0.88], [1.5, N.M7, 0.82], [1.75, N.H1, 0.85]], 0.86);
addBass(5, [[0.0, N.M1], [0.5, N.M5], [1.0, N.M1]]);

addMel(6, [[0.0, N.M7, 0.88], [0.5, N.M6, 0.85]], 0.86);
addBass(6, [[0.0, N.L6], [0.5, N.M3], [1.0, N.M6, 0.48], [1.5, N.H1, 0.50]]);

addMel(7, [[1.5, N.M7, 0.82], [1.75, N.H1, 0.85]], 0.86);
addBass(7, [[0.0, N.M3], [0.5, N.L7], [1.0, N.M3, 0.44], [1.0, N.M5, 0.48]]);

addMel(8, [[0.0, N.M7, 0.88], [0.5, N.M6, 0.85]], 0.86);
addBass(8, [[0.0, N.M4], [0.5, N.L6, 0.44], [0.5, N.H1, 0.46], [1.0, N.M5], [1.5, N.M2]]);

// ============================================================================
// VERSE A1 (Bars 9–16) — "听说白雪公主在逃跑，小红帽在担心大灰狼..."
// ============================================================================
addMel(9, [[1.5, N.M6, 0.84], [1.75, N.M7, 0.86]], 0.88);
addBass(9, [[0.0, N.L6], [0.5, N.M3], [1.0, N.M6, 0.46], [1.0, N.H1, 0.48]]);

addMel(10, [[0.0, N.H1], [0.25, N.M7], [0.5, N.H1], [0.75, N.M7], [1.0, N.M6], [1.5, N.H3], [1.75, N.H2]], 0.88);
addBass(10, [[0.0, N.L6], [0.5, N.M3], [1.0, N.L6]]);

addMel(11, [[1.5, N.M6, 0.84], [1.75, N.M7, 0.86]], 0.88);
addBass(11, [[0.0, N.M3], [0.5, N.L7], [1.0, N.M5]]);

addMel(12, [[0.0, N.H1], [0.25, N.M7], [0.5, N.H1], [0.75, N.M7], [1.0, N.M6], [1.5, N.M7], [1.75, N.M3]], 0.88);
addBass(12, [[0.0, N.M4], [0.5, N.M1], [1.0, N.M4]]);

addMel(13, [[1.5, N.M6, 0.84], [1.75, N.M7, 0.86]], 0.88);
addBass(13, [[0.0, N.M1], [0.5, N.M5], [1.0, N.M1]]);

addMel(14, [[0.0, N.H1], [0.25, N.M7], [0.5, N.H1], [0.75, N.M7], [1.0, N.M6], [1.5, N.H3], [1.75, N.H5]], 0.89);
addBass(14, [[0.0, N.L6], [0.5, N.M3], [1.0, N.M5]]);

addMel(15, [[1.5, N.H3, 0.86], [1.75, N.H3, 0.88]], 0.88);
addBass(15, [[0.0, N.M3], [0.5, N.L7], [1.0, N.M3]]);

addMel(16, [[0.0, N.H2], [0.25, N.H2], [0.5, N.H2], [0.75, N.H2], [1.0, N.H2], [1.5, N.H1], [1.75, N.M7]], 0.89);
addBass(16, [[0.0, N.M4], [0.5, N.M1], [1.0, N.M4]]);

// ============================================================================
// VERSE A2 (Bars 17–24) — "听说彼得潘总长不大，杰克他有竖琴和魔法..."
// ============================================================================
addMel(17, [[1.5, N.M6, 0.84], [1.75, N.M7, 0.86]], 0.88);
addBass(17, [[0.0, N.M3], [0.5, N.L7], [1.0, N.M2, 0.46], [1.0, N.M5s, 0.50]]);

addMel(18, [[0.0, N.H1], [0.25, N.M7], [0.5, N.H1], [0.75, N.M7], [1.0, N.M6], [1.5, N.H3], [1.75, N.H2]], 0.88);
addBass(18, [[0.0, N.L6], [0.5, N.M3], [1.0, N.L6]]);

addMel(19, [[1.5, N.M6, 0.84], [1.75, N.M7, 0.86]], 0.88);
addBass(19, [[0.0, N.M3], [0.5, N.L7], [1.0, N.M5]]);

addMel(20, [[0.0, N.H1], [0.25, N.M7], [0.5, N.H1], [0.75, N.M7], [1.0, N.M6], [1.5, N.M7], [1.75, N.M3]], 0.88);
addBass(20, [[0.0, N.M4], [0.5, N.M1], [1.0, N.M4]]);

addMel(21, [[1.5, N.M6, 0.84], [1.75, N.M7, 0.86]], 0.88);
addBass(21, [[0.0, N.M1], [0.5, N.M5], [1.0, N.M1]]);

// Syncopated "糖-果-屋": 6__ (1.0) 3'_ (1.25) 5'__ (1.75)
addMel(22, [[0.0, N.H1], [0.25, N.M7], [0.5, N.H1], [0.75, N.M7], [1.0, N.M6], [1.25, N.H3], [1.75, N.H5]], 0.89);
addBass(22, [[0.0, N.L6], [0.5, N.M3], [1.0, N.L6]]);

addMel(23, [[1.25, N.H3, 0.85], [1.5, N.H3, 0.87], [1.75, N.H5, 0.90]], 0.89);
addBass(23, [[0.0, N.M3], [0.5, N.L7], [1.0, N.M2]]);

// Chromatic #4' ("灰姑娘丢了心爱的玻璃鞋")
addMel(24, [
  [0.0, N.H4s], [0.25, N.H4s], [0.5, N.H4s], [0.75, N.H4s],
  [1.0, N.H4s], [1.25, N.H3], [1.5, N.H4s], [1.75, N.H4s],
], 0.90);
addBass(24, [[0.0, N.M2], [0.5, N.L6], [1.0, N.M4s, 0.50]]);

// ============================================================================
// PRE-CHORUS (Bars 25–33) — "只有睿智的河水知道...大红袍"
// ============================================================================
addMel(25, [[0.25, N.H3, 0.88], [1.5, N.M3, 0.82], [1.75, N.M3, 0.84]], 0.88);
addBass(25, [[0.0, N.M3], [0.5, N.L7], [1.0, N.M2]]);

// Syncopated "水-知-道": 4__ (1.0) 6_ (1.25) 5__ (1.75)
addMel(26, [[0.0, N.M6], [0.25, N.M5], [0.5, N.M6], [0.75, N.M5], [1.0, N.M4], [1.25, N.M6], [1.75, N.M5]], 0.88);
addBass(26, [[0.0, N.M4], [0.5, N.M1], [1.0, N.M1, 0.44]]);

addMel(27, [[1.25, N.M3, 0.82], [1.5, N.M3, 0.84], [1.75, N.M5, 0.87]], 0.88);
addBass(27, [[0.0, N.M1], [0.5, N.M5], [1.0, N.M1]]);

// Chromatic #4 ("白雪是因为贪玩跑出了城堡")
addMel(28, [
  [0.0, N.M4s], [0.25, N.M4s], [0.5, N.M4s], [0.75, N.M4s],
  [1.0, N.M4s], [1.25, N.M3], [1.5, N.M4s], [1.75, N.M4s],
], 0.89);
addBass(28, [[0.0, N.M2], [0.5, N.L6], [1.0, N.L6, 0.46], [1.5, N.M2]]);

addMel(29, [[0.25, N.M3, 0.86], [1.5, N.H3, 0.88], [1.75, N.H3, 0.90]], 0.90);
addBass(29, [[0.0, N.L6], [0.5, N.M3], [1.0, N.M1]]);

// High octave bloom: "小红帽有件抑制自己" (syncopated 4'__ 6'_ 5'__)
addMel(30, [[0.0, N.H6], [0.25, N.H5], [0.5, N.H6], [0.75, N.H5], [1.0, N.H4], [1.25, N.H6], [1.75, N.H5]], 0.92);
addBass(30, [[0.0, N.M4], [0.5, N.M1], [1.0, N.M4], [1.5, N.M1]]);

addMel(31, [[1.0, N.H3, 0.90], [1.5, N.H3, 0.90]], 0.91);
addBass(31, [[0.0, N.M1], [0.5, N.M5], [1.0, N.M1]]);

addMel(32, [[0.0, N.H2], [0.5, N.H2], [1.0, N.H2], [1.5, N.H1]], 0.91);
addBass(32, [[0.0, N.M2], [0.0, N.L6, 0.44], [1.0, N.M2], [1.5, N.L6]]);

// Dramatic lift into Chorus: "袍 — 总 有"
addMel(33, [[0.0, N.M7, 0.94], [1.0, N.H3, 0.93], [1.5, N.H2, 0.92]], 0.93);
addBass(33, [[0.0, N.M5s, 0.54], [0.0, N.L7, 0.50]]);

// ============================================================================
// CHORUS (Bars 34–49) — "总有一条蜿蜒在童话镇里七彩的河..."
// Sparkling 16th-note music-box harp pedal underneath the soaring melody
// ============================================================================
// Bar 34: "一条蜿蜒"
addMel(34, [[0.0, N.H1], [0.5, N.M6], [1.0, N.H1], [1.5, N.H2]], 0.93);
addInner(34, [[0.25, N.M3], [0.75, N.M3], [1.25, N.M3], [1.75, N.M3]]);
addBass(34, [[0.0, N.L6], [0.5, N.M3], [1.0, N.M1], [1.5, N.M3]]);

// Bar 35: "在童话镇"
addMel(35, [[0.0, N.H3], [0.5, N.H5], [1.0, N.H3], [1.5, N.H2]], 0.94);
addInner(35, [[0.25, N.M7, 0.39], [0.75, N.H5, 0.38], [1.25, N.H5, 0.38], [1.75, N.H5, 0.38]]);
addBass(35, [[0.0, N.M3], [0.5, N.L7], [1.0, N.M5]]);

// Bar 36: "里七彩的"
addMel(36, [[0.0, N.H1], [0.5, N.M6], [1.0, N.M6], [1.5, N.M5]], 0.93);
addInner(36, [[0.25, N.M1], [0.75, N.M1], [1.25, N.M1], [1.75, N.M1]]);
addBass(36, [[0.0, N.M4], [0.5, N.M1], [1.0, N.M5], [1.5, N.M1]]);

// Bar 37: "河 — 沾 染"
addMel(37, [[0.0, N.M3, 0.92], [1.5, N.H1, 0.90], [1.75, N.M7, 0.90]], 0.92);
addBass(37, [[0.0, N.M1], [0.5, N.M5], [1.0, N.M1], [1.0, N.M3, 0.45]]);

// Bar 38: "魔法的乖"
addMel(38, [[0.0, N.M6], [0.5, N.M6], [1.0, N.M6], [1.5, N.H1]], 0.93);
addInner(38, [[0.25, N.M4], [0.75, N.M4], [1.25, N.M4], [1.75, N.M3]]);
addBass(38, [[0.0, N.M2], [0.5, N.L6], [1.0, N.M2]]);

// Bar 39: "张气息却又"
addMel(39, [[0.0, N.H1], [0.5, N.H5], [1.0, N.H3], [1.5, N.H3], [1.75, N.H2]], 0.94);
addInner(39, [[0.25, N.M3], [0.75, N.M6], [1.25, N.M6]]);
addBass(39, [[0.0, N.M1], [0.5, N.M3], [1.0, N.L6]]);

// Bar 40: "在爱里曲"
addMel(40, [[0.0, N.H1], [0.5, N.H1], [1.0, N.H1], [1.5, N.M6]], 0.93);
addInner(40, [[0.25, N.M4], [0.75, N.M4], [1.25, N.M4], [1.75, N.M4]]);
addBass(40, [[0.0, N.M2], [0.5, N.L6], [1.0, N.M2], [1.5, N.M4]]);

// Bar 41: "折 — 川 流"
addMel(41, [[0.0, N.M7, 0.92], [1.0, N.H3, 0.93], [1.5, N.H2, 0.92]], 0.93);
addBass(41, [[0.0, N.M3], [0.5, N.L7], [1.0, N.M3]]);

// Bar 42: "不息扬起"
addMel(42, [[0.0, N.H3], [0.5, N.H2], [1.0, N.H3], [1.5, N.H5]], 0.94);
addInner(42, [[0.25, N.M6], [0.75, N.M6], [1.25, N.M6], [1.75, N.M6]]);
addBass(42, [[0.0, N.L6], [0.5, N.M3], [1.0, N.M1], [1.5, N.L6]]);

// Bar 43: "水花又卷入"
addMel(43, [[0.0, N.H6], [0.5, N.H5], [1.0, N.H5], [1.5, N.H5], [1.75, N.H3]], 0.95);
addInner(43, [[0.25, N.M7], [0.75, N.M7], [1.25, N.M7]]);
addBass(43, [[0.0, N.M3], [0.5, N.L7], [1.0, N.M5], [1.5, N.M3]]);

// Bar 44: "一帘时光入"
addMel(44, [[0.0, N.H6], [0.5, N.H5], [1.0, N.H5], [1.5, N.H4], [1.75, N.H1]], 0.95);
addInner(44, [[0.25, N.H1], [0.75, N.H1], [1.25, N.H1]]);
addBass(44, [[0.0, N.M4], [0.5, N.M1], [1.0, N.M5], [1.5, N.M4]]);

// Bar 45: "水 — 让 所"
addMel(45, [[0.0, N.H3, 0.95], [1.0, N.H2, 0.90], [1.5, N.H3, 0.92]], 0.93);
addBass(45, [[0.0, N.M1], [0.5, N.M5], [1.0, N.M3]]);

// Bar 46: "有 很 久 很"
addMel(46, [[0.0, N.H4, 0.95], [0.5, N.H3, 0.92], [1.0, N.H2, 0.92], [1.75, N.M6, 0.88]], 0.92);
addInner(46, [[0.0, N.H1, 0.44]]);
addBass(46, [[0.0, N.M4], [0.5, N.L6], [1.0, N.M2]]);

// Bar 47: "久 以 前都走到"
addMel(47, [[0.0, N.H3], [0.5, N.H2], [1.0, N.H1], [1.25, N.H1], [1.5, N.H1], [1.75, N.M6]], 0.93);
addBass(47, [[0.0, N.L6], [0.5, N.M3], [1.0, N.L6]]);

// Bar 48: Triplet climax — "幸福结局的时"
addMel(48, [
  [0.0, N.M7, 0.94], [1 / 3, N.M7, 0.90], [2 / 3, N.M7, 0.92],
  [1.0, N.M7, 0.95], [4 / 3, N.H1, 0.95], [5 / 3, N.M6, 0.92],
], 0.93);
addBass(48, [[0.0, N.L6, 0.56], [0.5, N.M3, 0.48], [1.0, N.L6, 0.54], [4 / 3, N.L6, 0.48], [5 / 3, N.M3, 0.48]]);

// Bar 49: "刻" + delicate A7 resolving arpeggio
addMel(49, [[0.0, N.M7, 0.94]], 0.94);
addBass(49, [
  [0.0, N.M2, 0.50], [0.5, N.L7, 0.46], [0.75, N.M3, 0.48],
  [1.0, N.L7, 0.46], [1.25, N.M2, 0.48], [1.5, N.M5s, 0.52], [1.75, N.M2, 0.48],
]);

// ============================================================================
// RESOLVING CADENCE (Bars 50–51) — Warm Dm music-box shimmer to close the loop
// ============================================================================
addMel(50, [[0.0, N.M6, 0.90], [0.5, N.H1, 0.80], [1.0, N.H3, 0.84], [1.5, N.H6, 0.82]], 0.84);
addBass(50, [[0.0, N.L6, 0.54], [0.5, N.M3, 0.46], [1.0, N.L6, 0.46]]);

addMel(51, [[0.0, N.H3, 0.64], [0.5, N.M6, 0.58]], 0.62);
addBass(51, [[0.0, N.L6, 0.46], [0.5, N.M1, 0.40], [1.0, N.M3, 0.36]]);

// Sort chronologically and deduplicate any coinciding (t, midi) keeping the louder note
raw.sort((a, b) => a.t - b.t || a.midi - b.midi || b.vel - a.vel);
const notes = [];
for (const n of raw) {
  const prev = notes.findLast((p) => p.midi === n.midi && Math.abs(p.t - n.t) < 0.015);
  if (prev) {
    if (n.vel > prev.vel) {
      prev.vel = n.vel;
      prev.voice = n.voice;
    }
    continue;
  }
  const tooth = TOOTH_OF.get(n.midi);
  if (tooth === undefined) throw new Error(`midi ${n.midi} outside 18-tooth comb`);
  notes.push({ t: n.t, midi: n.midi, vel: +n.vel.toFixed(3), voice: n.voice, tooth });
}

notes.sort((a, b) => a.t - b.t || a.midi - b.midi);

const lastT = notes[notes.length - 1].t;
const score = {
  title: '《童话镇》 Fairytale Town (暗杠)',
  bpm: BPM,
  loopSeconds: LOOP_SECONDS,
  tuneSeconds: +lastT.toFixed(3),
  teeth: TEETH,
  notes,
};

const out = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'shared', 'score.json');
fs.writeFileSync(out, JSON.stringify(score, null, 1));
console.log(`wrote ${out}: ${notes.length} notes (${TEETH.length} teeth), tune ${score.tuneSeconds}s, loop ${LOOP_SECONDS}s`);
