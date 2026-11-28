import { spring } from 'remotion';
import spectrumRaw from './data/audioSpectrum.json';

export interface AudioSpectrumData {
  fps: number;
  duration: number;
  totalFrames: number;
  bpm: number;
  beats: number[];
  bass: number[];
  rms: number[];
  bands: number[][];
}

export const AUDIO_DATA = spectrumRaw as AudioSpectrumData;

export const VIDEO_FPS = AUDIO_DATA.fps || 30;
export const VIDEO_WIDTH = 1920;
export const VIDEO_HEIGHT = 1080;
export const TOTAL_FRAMES = AUDIO_DATA.totalFrames;

export type WorldTheme =
  | 'lacquerDark'
  | 'warmGoldCream'
  | 'festivalGold'
  | 'imperialCrimson'
  | 'popVermilion'
  | 'popSunGold'
  | 'blessingDawn';

export type SpectrumPalette =
  | 'crimsonGold'
  | 'goldRed'
  | 'jadeGold'
  | 'popWhite'
  | 'popCrimson'
  | 'solarFlame';

export const PALETTE = {
  // Primary festive reds
  chinaRed: '#D92626',
  vermilion: '#E63928',
  crimsonDeep: '#7A0C14',
  lacquerBg: '#170709',
  lacquerCard: '#230D10',
  imperialBg: '#2B060C',
  // Festive golds & yellows
  imperialGold: '#F5B82E',
  brightGold: '#FFD65A',
  warmAmber: '#F59E0B',
  sunYellow: '#FBBF24',
  // Light warm cream & gold paper
  creamPaper: '#FFF8EC',
  goldPaper: '#FFF2D6',
  inkDark: '#2A1110',
  inkMuted: '#6E463B',
  // Accents
  jadeGreen: '#10B981',
  pureWhite: '#FFFFFF',
};

export const FONT_SANS = "'NotoSansSC', 'Microsoft YaHei', sans-serif";
export const FONT_SERIF = "'NotoSerifSC', 'NotoSansSC', serif";
export const FONT_MONO = "'CascadiaCode', monospace";

export function clampFrame(frame: number): number {
  return Math.max(0, Math.min(AUDIO_DATA.totalFrames - 1, Math.floor(frame)));
}

export function getBassEnergy(frame: number): number {
  return (AUDIO_DATA.bass[clampFrame(frame)] ?? 0) / 100;
}

export function getRmsEnergy(frame: number): number {
  return (AUDIO_DATA.rms[clampFrame(frame)] ?? 0) / 100;
}

export function getSpectrumBands(frame: number): number[] {
  const row = AUDIO_DATA.bands[clampFrame(frame)];
  if (!row) return new Array(28).fill(0);
  return row.map((v) => v / 100);
}

/**
 * Returns a snappy 0..1 beat kick pulse peaking right on detected musical beats.
 */
export function getBeatPulse(frame: number): number {
  const t = frame / VIDEO_FPS;
  const beats = AUDIO_DATA.beats;
  if (!beats || beats.length === 0) return 0;

  let minAfter = 999;
  for (let i = 0; i < beats.length; i++) {
    const dt = t - beats[i];
    if (dt >= -0.025 && dt < 0.24) {
      const dist = Math.max(0, dt);
      if (dist < minAfter) minAfter = dist;
    }
  }
  if (minAfter > 0.24) return 0;
  return Math.exp(-minAfter * 14);
}

export function snappySpring(frame: number, delay = 0, stiffness = 260, damping = 20): number {
  return spring({
    frame: Math.max(0, frame - delay),
    fps: VIDEO_FPS,
    config: { stiffness, damping, mass: 0.75 },
  });
}

export function bouncySpring(frame: number, delay = 0): number {
  return spring({
    frame: Math.max(0, frame - delay),
    fps: VIDEO_FPS,
    config: { stiffness: 320, damping: 14, mass: 0.7 },
  });
}

/**
 * Short 6-frame damped impact shake for rubber-stamp slams & dramatic reveals.
 */
export function getImpactShake(frame: number, impactFrames: number[], amplitude = 10): { x: number; y: number } {
  let x = 0;
  let y = 0;
  for (const imp of impactFrames) {
    const dt = frame - imp;
    if (dt >= 0 && dt <= 6) {
      const decay = 1 - dt / 7;
      const dir = dt % 2 === 0 ? 1 : -1;
      x += dir * amplitude * decay * 0.9;
      y += (dt % 3 === 0 ? -1 : 1) * amplitude * decay * 0.65;
    }
  }
  return { x, y };
}
