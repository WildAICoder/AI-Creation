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

export const FPS = AUDIO_DATA.fps || 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const TOTAL_FRAMES = AUDIO_DATA.totalFrames;

export const FONT_SANS = "'NotoSansSC', 'Microsoft YaHei', sans-serif";
export const FONT_MONO = "'CascadiaCode', Consolas, monospace";

export type WorldTheme =
  | 'obsidian'
  | 'cream'
  | 'lightPastel'
  | 'deepAurora'
  | 'popGreen'
  | 'popCrimson'
  | 'popCoral'
  | 'arcticMood';

export interface WorldPalette {
  bg: string;
  bgGradient?: string;
  gridColor: string;
  glowColor: string;
  textPrimary: string;
  textSecondary: string;
  cardBg: string;
  cardBorder: string;
  accent: string;
  accentSecondary: string;
  isLight: boolean;
  spectrumColors: [string, string];
}

export const WORLD_PALETTES: Record<WorldTheme, WorldPalette> = {
  obsidian: {
    bg: '#0B0C10',
    gridColor: 'rgba(255, 255, 255, 0.032)',
    glowColor: 'rgba(239, 68, 68, 0.16)',
    textPrimary: '#F8FAFC',
    textSecondary: '#94A3B8',
    cardBg: '#13151C',
    cardBorder: 'rgba(255, 255, 255, 0.10)',
    accent: '#EF4444',
    accentSecondary: '#F59E0B',
    isLight: false,
    spectrumColors: ['#EF4444', '#F97316'],
  },
  cream: {
    bg: '#F6F2EA',
    gridColor: 'rgba(26, 29, 36, 0.045)',
    glowColor: 'rgba(232, 93, 74, 0.12)',
    textPrimary: '#1A1D24',
    textSecondary: '#5B6475',
    cardBg: '#FFFFFF',
    cardBorder: 'rgba(26, 29, 36, 0.10)',
    accent: '#E85D4A',
    accentSecondary: '#10B981',
    isLight: true,
    spectrumColors: ['#E85D4A', '#F59E0B'],
  },
  lightPastel: {
    bg: '#F4F7FF',
    bgGradient:
      'radial-gradient(ellipse 80% 70% at 50% 35%, rgba(118, 185, 0, 0.13) 0%, rgba(99, 102, 241, 0.08) 48%, rgba(244, 247, 255, 0) 100%)',
    gridColor: 'rgba(30, 41, 59, 0.04)',
    glowColor: 'rgba(118, 185, 0, 0.14)',
    textPrimary: '#0F172A',
    textSecondary: '#475569',
    cardBg: '#FFFFFF',
    cardBorder: 'rgba(15, 23, 42, 0.09)',
    accent: '#65A30D',
    accentSecondary: '#4F46E5',
    isLight: true,
    spectrumColors: ['#65A30D', '#0EA5E9'],
  },
  deepAurora: {
    bg: '#090C1C',
    bgGradient:
      'radial-gradient(ellipse 75% 65% at 50% 42%, rgba(118, 185, 0, 0.16) 0%, rgba(56, 189, 248, 0.11) 45%, rgba(139, 92, 246, 0.08) 72%, rgba(9, 12, 28, 0) 100%)',
    gridColor: 'rgba(255, 255, 255, 0.032)',
    glowColor: 'rgba(118, 185, 0, 0.18)',
    textPrimary: '#F8FAFC',
    textSecondary: '#94A3B8',
    cardBg: 'rgba(17, 22, 40, 0.88)',
    cardBorder: 'rgba(118, 185, 0, 0.28)',
    accent: '#76B900',
    accentSecondary: '#38BDF8',
    isLight: false,
    spectrumColors: ['#76B900', '#38BDF8'],
  },
  popGreen: {
    bg: '#15803D',
    bgGradient: 'linear-gradient(135deg, #22C55E 0%, #15803D 48%, #0F766E 100%)',
    gridColor: 'rgba(255, 255, 255, 0.06)',
    glowColor: 'rgba(255, 255, 255, 0.14)',
    textPrimary: '#FFFFFF',
    textSecondary: 'rgba(255,255,255,0.85)',
    cardBg: 'rgba(10, 20, 15, 0.35)',
    cardBorder: 'rgba(255,255,255,0.28)',
    accent: '#BEF264',
    accentSecondary: '#FFFFFF',
    isLight: false,
    spectrumColors: ['rgba(255,255,255,0.92)', 'rgba(190,242,100,0.88)'],
  },
  popCrimson: {
    bg: '#6B0F1A',
    bgGradient: 'linear-gradient(135deg, #991B1B 0%, #6B0F1A 55%, #450A0A 100%)',
    gridColor: 'rgba(255, 255, 255, 0.05)',
    glowColor: 'rgba(251, 146, 60, 0.18)',
    textPrimary: '#FFFFFF',
    textSecondary: 'rgba(255,255,255,0.84)',
    cardBg: 'rgba(20, 6, 10, 0.42)',
    cardBorder: 'rgba(255,255,255,0.22)',
    accent: '#FDE047',
    accentSecondary: '#FCA5A5',
    isLight: false,
    spectrumColors: ['rgba(255,255,255,0.9)', 'rgba(253,224,71,0.85)'],
  },
  popCoral: {
    bg: '#D86446',
    bgGradient: 'linear-gradient(135deg, #EA580C 0%, #D86446 52%, #E11D48 100%)',
    gridColor: 'rgba(255, 255, 255, 0.06)',
    glowColor: 'rgba(255, 255, 255, 0.16)',
    textPrimary: '#FFFFFF',
    textSecondary: 'rgba(255,255,255,0.86)',
    cardBg: 'rgba(20, 10, 10, 0.32)',
    cardBorder: 'rgba(255,255,255,0.28)',
    accent: '#FEF08A',
    accentSecondary: '#FFFFFF',
    isLight: false,
    spectrumColors: ['rgba(255,255,255,0.94)', 'rgba(254,240,138,0.88)'],
  },
  arcticMood: {
    bg: '#08142E',
    bgGradient:
      'radial-gradient(ellipse 80% 70% at 50% 25%, rgba(56, 189, 248, 0.22) 0%, rgba(14, 116, 144, 0.12) 48%, rgba(8, 20, 46, 0) 100%)',
    gridColor: 'rgba(186, 230, 253, 0.045)',
    glowColor: 'rgba(56, 189, 248, 0.22)',
    textPrimary: '#F0F9FF',
    textSecondary: '#7DD3FC',
    cardBg: 'rgba(12, 29, 58, 0.85)',
    cardBorder: 'rgba(125, 211, 252, 0.28)',
    accent: '#38BDF8',
    accentSecondary: '#BAE6FD',
    isLight: false,
    spectrumColors: ['#38BDF8', '#BAE6FD'],
  },
};

const BEAT_FRAMES = AUDIO_DATA.beats.map((t) => t * FPS);

/**
 * Returns 0..1 snappy pulse peaking right on each real librosa beat.
 */
export function getBeatPulse(frame: number): number {
  let best = 0;
  for (let i = 0; i < BEAT_FRAMES.length; i++) {
    const dt = frame - BEAT_FRAMES[i];
    if (dt >= -1 && dt <= 9) {
      const val = dt < 0 ? 1 + dt : Math.exp(-dt * 0.42);
      if (val > best) best = val;
    } else if (BEAT_FRAMES[i] - frame > 12) {
      break;
    }
  }
  return best;
}

export function getBassEnergy(frame: number): number {
  const idx = Math.max(0, Math.min(AUDIO_DATA.bass.length - 1, Math.round(frame)));
  return (AUDIO_DATA.bass[idx] ?? 0) / 100;
}

export function getRmsEnergy(frame: number): number {
  const idx = Math.max(0, Math.min(AUDIO_DATA.rms.length - 1, Math.round(frame)));
  return (AUDIO_DATA.rms[idx] ?? 0) / 100;
}

export function getSpectrumBands(frame: number): number[] {
  const idx = Math.max(0, Math.min(AUDIO_DATA.bands.length - 1, Math.round(frame)));
  const row = AUDIO_DATA.bands[idx] ?? [];
  return row.map((v) => v / 100);
}

export function snappySpring(frame: number, delay = 0, damping = 15, stiffness = 240): number {
  if (frame < delay) return 0;
  return spring({
    frame: frame - delay,
    fps: FPS,
    config: { damping, stiffness, mass: 0.72 },
  });
}

export function popSpring(frame: number, delay = 0): number {
  if (frame < delay) return 0;
  return spring({
    frame: frame - delay,
    fps: FPS,
    config: { damping: 11, stiffness: 300, mass: 0.65 },
  });
}

/**
 * Damped 6-frame micro impact shake for stamp slams & chart smashes.
 */
export function getImpactShake(
  localFrame: number,
  impactFrame: number,
  intensity = 10
): { x: number; y: number } {
  const dt = localFrame - impactFrame;
  if (dt < 0 || dt > 7) return { x: 0, y: 0 };
  const decay = interpolate(dt, [0, 7], [1, 0], { extrapolateRight: 'clamp' });
  const x = Math.sin(dt * 2.9) * intensity * decay;
  const y = Math.cos(dt * 3.7) * intensity * 0.7 * decay;
  return { x, y };
}
