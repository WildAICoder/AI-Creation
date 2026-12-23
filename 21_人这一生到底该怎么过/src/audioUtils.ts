import rawSpectrum from "./data/audioSpectrum.json";

type SpectrumDataset = {
  fps: number;
  duration: number;
  totalFrames: number;
  bpm: number;
  beats: number[];
  bass: number[];
  rms: number[];
  bands: number[][];
};

const spectrum = rawSpectrum as SpectrumDataset;

const clampIndex = (frame: number, length: number): number => {
  if (length <= 0) return 0;
  return Math.max(0, Math.min(length - 1, Math.round(frame)));
};

/** Smoothed RMS energy in 0..1 range, averaged over a short 7-frame window for silky piano motion */
export const getPianoEnergy = (frame: number): number => {
  const rms = spectrum.rms;
  if (!rms || rms.length === 0) return 0;
  let sum = 0;
  let count = 0;
  for (let offset = -3; offset <= 3; offset++) {
    const idx = clampIndex(frame + offset, rms.length);
    sum += rms[idx] / 100;
    count++;
  }
  return count > 0 ? sum / count : 0;
};

/** Returns 28 normalized frequency bands (0..1) gently smoothed over 3 frames */
export const getSmoothBands = (frame: number): number[] => {
  const bands = spectrum.bands;
  if (!bands || bands.length === 0) return new Array(28).fill(0);
  const prev = bands[clampIndex(frame - 1, bands.length)];
  const curr = bands[clampIndex(frame, bands.length)];
  const next = bands[clampIndex(frame + 1, bands.length)];
  return curr.map((v, i) => ((prev[i] ?? v) * 0.25 + v * 0.5 + (next[i] ?? v) * 0.25) / 100);
};

/** Gentle low-frequency piano warmth in 0..1 */
export const getBassWarmth = (frame: number): number => {
  const bass = spectrum.bass;
  if (!bass || bass.length === 0) return 0;
  let sum = 0;
  for (let offset = -2; offset <= 2; offset++) {
    sum += bass[clampIndex(frame + offset, bass.length)] / 100;
  }
  return sum / 5;
};
