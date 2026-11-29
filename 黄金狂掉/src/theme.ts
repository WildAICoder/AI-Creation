import { interpolate, spring } from 'remotion';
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

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const TOTAL_FRAMES = AUDIO_DATA.totalFrames;

export const COLORS = {
  // Dark terminal canvas (matches reference video)
  darkBg: '#0D0E13',
  darkCard: '#15171F',
  darkCardBorder: 'rgba(255, 255, 255, 0.09)',
  darkGrid: 'rgba(255, 255, 255, 0.036)',

  // Light Bento canvas (matches reference 0:21-0:28)
  lightBg: '#F4F6FB',
  lightCard: '#FFFFFF',
  lightCardBorder: 'rgba(15, 23, 42, 0.08)',
  lightText: '#111827',
  lightSubText: '#64748B',

  // Warm cream outro canvas (matches reference 1:02-1:04)
  creamBg: '#F6F3EC',

  // Signature Crash & Gold Accents
  gold: '#F5B841',
  goldGlow: '#FFD166',
  coral: '#DF5A3F',
  crashRed: '#EF4444',
  crimsonBg: '#CC4636',
  amberOrange: '#F97316',

  // Signature Aurora Cyan-Violet-Pink Accents (matches reference 0:41 & user aurora theme)
  auroraCyan: '#00E5FF',
  auroraBlue: '#3B82F6',
  auroraPurple: '#8B5CF6',
  auroraPink: '#EC4899',
  emerald: '#10B981',

  // Text
  white: '#F8FAFC',
  muted: '#94A3B8',
};

export const FONT_SANS =
  '"NotoSansSC", "Microsoft YaHei", "PingFang SC", sans-serif';
export const FONT_MONO =
  '"CascadiaCode", "Consolas", monospace';

export function secToFrame(sec: number): number {
  return Math.round(sec * FPS);
}

/**
 * Returns 0..1 pulse peaking sharply on every detected musical beat.
 */
export function getBeatPulse(frame: number): number {
  const t = frame / FPS;
  const beats = AUDIO_DATA.beats;
  // Binary search nearest beat <= t
  let lo = 0;
  let hi = beats.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (beats[mid] <= t) lo = mid + 1;
    else hi = mid - 1;
  }
  const prev = hi >= 0 ? beats[hi] : -10;
  const dt = t - prev;
  if (dt < 0 || dt > 0.35) return 0;
  return Math.exp(-dt * 11);
}

export function getBassEnergy(frame: number): number {
  const idx = Math.max(0, Math.min(AUDIO_DATA.bass.length - 1, frame));
  return AUDIO_DATA.bass[idx] / 100;
}

export function getRmsEnergy(frame: number): number {
  const idx = Math.max(0, Math.min(AUDIO_DATA.rms.length - 1, frame));
  return AUDIO_DATA.rms[idx] / 100;
}

export function getSpectrumBands(frame: number): number[] {
  const idx = Math.max(0, Math.min(AUDIO_DATA.bands.length - 1, frame));
  return AUDIO_DATA.bands[idx];
}

export function snappySpring(frame: number, delay = 0, stiffness = 220, damping = 18): number {
  return spring({
    frame: Math.max(0, frame - delay),
    fps: FPS,
    config: { stiffness, damping, mass: 0.75 },
  });
}

export function clampInterpolate(
  val: number,
  input: [number, number],
  output: [number, number]
): number {
  return interpolate(val, input, output, {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
}
