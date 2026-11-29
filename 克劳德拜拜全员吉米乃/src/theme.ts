import { interpolate, spring } from "remotion";
import spectrumJson from "./data/audioSpectrum.json";

export interface SpectrumData {
  fps: number;
  duration: number;
  totalFrames: number;
  bpm: number;
  beats: number[];
  bass: number[];
  rms: number[];
  bands: number[][];
}

export const SPECTRUM = spectrumJson as SpectrumData;
export const FPS = SPECTRUM.fps; // 30
export const TOTAL_FRAMES = SPECTRUM.totalFrames; // 2249
export const WIDTH = 1920;
export const HEIGHT = 1080;

export type LightingWorld =
  | "obsidian"
  | "cream"
  | "lightPastel"
  | "deepAurora"
  | "popCoral"
  | "popAurora"
  | "auroraStation";

export interface WorldPalette {
  bg: string;
  bgGradient?: string;
  gridColor: string;
  glowColor: string;
  isLight: boolean;
  textColor: string;
  mutedText: string;
  spectrumFrom: string;
  spectrumTo: string;
}

export const WORLD_PALETTES: Record<LightingWorld, WorldPalette> = {
  obsidian: {
    bg: "#0B0C10",
    gridColor: "rgba(255, 255, 255, 0.032)",
    glowColor: "rgba(217, 119, 87, 0.17)",
    isLight: false,
    textColor: "#F8FAFC",
    mutedText: "#94A3B8",
    spectrumFrom: "#F97316",
    spectrumTo: "#EF4444",
  },
  cream: {
    bg: "#F6F2EA",
    gridColor: "rgba(26, 29, 36, 0.045)",
    glowColor: "rgba(217, 119, 87, 0.14)",
    isLight: true,
    textColor: "#1A1D24",
    mutedText: "#64748B",
    spectrumFrom: "#D97757",
    spectrumTo: "#F59E0B",
  },
  lightPastel: {
    bg: "#F4F6FF",
    bgGradient: "radial-gradient(circle at 50% 35%, rgba(167, 139, 250, 0.18), rgba(56, 189, 248, 0.10) 45%, #F4F6FF 80%)",
    gridColor: "rgba(30, 41, 59, 0.04)",
    glowColor: "rgba(99, 102, 241, 0.16)",
    isLight: true,
    textColor: "#1A1D24",
    mutedText: "#64748B",
    spectrumFrom: "#38BDF8",
    spectrumTo: "#8B5CF6",
  },
  deepAurora: {
    bg: "#0B0D1D",
    bgGradient: "radial-gradient(circle at 50% 42%, rgba(99, 102, 241, 0.24), rgba(236, 72, 153, 0.12) 42%, #0B0D1D 78%)",
    gridColor: "rgba(255, 255, 255, 0.035)",
    glowColor: "rgba(99, 102, 241, 0.22)",
    isLight: false,
    textColor: "#F8FAFC",
    mutedText: "#94A3B8",
    spectrumFrom: "#38BDF8",
    spectrumTo: "#EC4899",
  },
  popCoral: {
    bg: "#D86446",
    bgGradient: "radial-gradient(circle at 50% 48%, #E5785A 0%, #D4583B 58%, #B84228 100%)",
    gridColor: "rgba(255, 255, 255, 0.06)",
    glowColor: "rgba(255, 255, 255, 0.15)",
    isLight: false,
    textColor: "#FFFFFF",
    mutedText: "rgba(255,255,255,0.8)",
    spectrumFrom: "#FFFFFF",
    spectrumTo: "#FDE68A",
  },
  popAurora: {
    bg: "#312E81",
    bgGradient: "linear-gradient(135deg, #2563EB 0%, #7C3AED 50%, #DB2777 100%)",
    gridColor: "rgba(255, 255, 255, 0.06)",
    glowColor: "rgba(255, 255, 255, 0.18)",
    isLight: false,
    textColor: "#FFFFFF",
    mutedText: "rgba(255,255,255,0.85)",
    spectrumFrom: "#FFFFFF",
    spectrumTo: "#93C5FD",
  },
  auroraStation: {
    bg: "#08142E",
    bgGradient: "radial-gradient(circle at 50% 35%, rgba(56, 189, 248, 0.25), rgba(99, 102, 241, 0.18) 45%, #08142E 82%)",
    gridColor: "rgba(147, 197, 253, 0.045)",
    glowColor: "rgba(56, 189, 248, 0.24)",
    isLight: false,
    textColor: "#F8FAFC",
    mutedText: "#93C5FD",
    spectrumFrom: "#38BDF8",
    spectrumTo: "#A855F7",
  },
};

export function clampFrame(frame: number): number {
  return Math.max(0, Math.min(SPECTRUM.totalFrames - 1, Math.round(frame)));
}

export function getBassEnergy(frame: number): number {
  return (SPECTRUM.bass[clampFrame(frame)] ?? 0) / 100;
}

export function getRmsEnergy(frame: number): number {
  return (SPECTRUM.rms[clampFrame(frame)] ?? 0) / 100;
}

export function getSpectrumBands(frame: number): number[] {
  const row = SPECTRUM.bands[clampFrame(frame)];
  return row ? row.map((v) => v / 100) : new Array(28).fill(0);
}

/**
 * Returns sharp beat impulse 1 -> 0 synced to detected beat timestamps
 */
export function getBeatPulse(frame: number): number {
  const t = frame / FPS;
  const beats = SPECTRUM.beats;
  let nearest = -999;
  for (let i = 0; i < beats.length; i++) {
    if (beats[i] <= t) {
      nearest = beats[i];
    } else {
      break;
    }
  }
  const dt = t - nearest;
  if (dt < 0 || dt > 0.32) return 0;
  return Math.exp(-dt * 11);
}

export function snappySpring(frame: number, fps = FPS, delay = 0): number {
  const f = Math.max(0, frame - delay);
  return spring({
    frame: f,
    fps,
    config: { damping: 16, stiffness: 240, mass: 0.7 },
  });
}

/**
 * Damped 6-frame impact shake ONLY for rubber-stamp slams & explosions
 */
export function getImpactShake(frame: number, hitFrame: number, amplitude = 9): { x: number; y: number } {
  const dt = frame - hitFrame;
  if (dt < 0 || dt > 7) return { x: 0, y: 0 };
  const decay = interpolate(dt, [0, 7], [1, 0], { extrapolateRight: "clamp" });
  const x = Math.sin(dt * 2.9) * amplitude * decay;
  const y = Math.cos(dt * 3.7) * amplitude * 0.75 * decay;
  return { x, y };
}
