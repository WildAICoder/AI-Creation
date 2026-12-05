import {spring, interpolate} from 'remotion';
import spec from './data/audioSpectrum.json';

export const FPS = 30;
export const TOTAL = 2256;
const clampI = (f: number) => Math.max(0, Math.min(spec.totalFrames - 1, Math.round(f)));
export const getBassEnergy = (f: number) => Math.min(1, (spec.bass[clampI(f)] ?? 0) / 100);
export const getRms = (f: number) => Math.min(1, (spec.rms[clampI(f)] ?? 0) / 100);
export const getSpectrumBands = (f: number): number[] => (spec.bands[clampI(f)] as number[]) ?? [];
export const getBeatPulse = (f: number) => {
  const t = f / FPS;
  let last = -1;
  for (const b of spec.beats as number[]) { if (b <= t) last = b; else break; }
  if (last < 0) return 0;
  return Math.exp(-(t - last) * 9);
};
export const snappy = (frame: number, delay = 0, fps = FPS) =>
  spring({frame: frame - delay, fps, config: {damping: 14, stiffness: 190, mass: 0.7}});
export const getImpactShake = (local: number) => {
  if (local < 0 || local > 6) return {x: 0, y: 0};
  const d = (6 - local) / 6;
  return {x: Math.sin(local * 4.1) * 12 * d, y: Math.cos(local * 5.3) * 9 * d};
};
export const ease = (f: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(f, [a, b], [from, to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

export const MONO = "'Cascadia Code', Consolas, monospace";
export const SANS = "'Noto Sans SC', 'Microsoft YaHei', sans-serif";

export type Palette = {bg: string; fg: string; sub: string; card: string; border: string; accent: string; accent2: string; glow: string; grid: string; spec: [string, string]};
export const PAL: Record<string, Palette> = {
  obsidian: {bg: '#0B0C10', fg: '#fff', sub: '#9AA0AE', card: '#161820', border: '#2B2F3B', accent: '#FF7A59', accent2: '#FFC857', glow: 'rgba(255,122,89,0.22)', grid: 'rgba(255,255,255,0.035)', spec: ['#FF7A59', '#FFC857']},
  cream: {bg: '#F0EADC', fg: '#1A1D24', sub: '#6B6F7A', card: '#FFFFFF', border: '#E4DCCB', accent: '#E8543A', accent2: '#1FA97A', glow: 'rgba(232,84,58,0.12)', grid: 'rgba(0,0,0,0.035)', spec: ['#E8543A', '#F2A65A']},
  pastel: {bg: '#EDEFF9', fg: '#1A1D24', sub: '#666C80', card: '#FFFFFF', border: '#DDE2F5', accent: '#5B6CFF', accent2: '#16B38A', glow: 'rgba(120,130,255,0.22)', grid: 'rgba(60,70,160,0.04)', spec: ['#5B6CFF', '#8E5BFF']},
  aurora: {bg: '#0B0D1D', fg: '#fff', sub: '#9CA3D0', card: '#141733', border: '#2E3470', accent: '#7C8CFF', accent2: '#FF6FD8', glow: 'rgba(130,100,255,0.28)', grid: 'rgba(160,170,255,0.04)', spec: ['#4285F4', '#FF6FD8']},
  red: {bg: '#150A0C', fg: '#fff', sub: '#C79AA0', card: '#24101A', border: '#5A1F2B', accent: '#FF3B4E', accent2: '#FFC857', glow: 'rgba(255,59,78,0.22)', grid: 'rgba(255,255,255,0.03)', spec: ['#FF3B4E', '#FFC857']},
};
