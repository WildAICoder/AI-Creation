import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';
import { WorldTheme, getBeatPulse } from '../theme';

interface StageCanvasProps {
  theme: WorldTheme;
  frame: number;
  glowColor?: string;
  activeMusic?: boolean;
  shake?: { x: number; y: number };
  children: React.ReactNode;
}

const WORLD_STYLES: Record<
  WorldTheme,
  {
    bg: string;
    gridColor: string;
    defaultGlow: string;
    showGrid: boolean;
  }
> = {
  // Bright radiant imperial gold (replaces dark lacquer)
  lacquerDark: {
    bg: 'linear-gradient(155deg, #FFF0B3 0%, #FFD65A 52%, #F5AF19 100%)',
    gridColor: 'rgba(185, 28, 28, 0.075)',
    defaultGlow: 'rgba(255, 252, 235, 0.55)',
    showGrid: true,
  },
  // Warm editorial cream-gold paper (clean airy contrast for Verse 2 & Outro)
  warmGoldCream: {
    bg: '#FFF8EC',
    gridColor: 'rgba(217, 38, 38, 0.048)',
    defaultGlow: 'rgba(255, 214, 90, 0.34)',
    showGrid: true,
  },
  // Soft sunlit festival champagne gold
  festivalGold: {
    bg: 'linear-gradient(160deg, #FFF7DF 0%, #FFE49E 100%)',
    gridColor: 'rgba(185, 28, 28, 0.055)',
    defaultGlow: 'rgba(255, 250, 224, 0.55)',
    showGrid: true,
  },
  // Radiant golden palace hall (replaces dark imperial crimson)
  imperialCrimson: {
    bg: 'radial-gradient(circle at 50% 42%, #FFF5C8 0%, #FFDC6B 52%, #F4AA1C 100%)',
    gridColor: 'rgba(185, 28, 28, 0.075)',
    defaultGlow: 'rgba(255, 253, 240, 0.60)',
    showGrid: true,
  },
  // Full-bleed China Red Pop (Chorus Line 1 contrast)
  popVermilion: {
    bg: 'linear-gradient(135deg, #D92626 0%, #B8141E 100%)',
    gridColor: 'transparent',
    defaultGlow: 'rgba(255, 214, 90, 0.28)',
    showGrid: false,
  },
  // Full-bleed Sunflower Gold Pop (Chorus Line 2)
  popSunGold: {
    bg: 'linear-gradient(135deg, #FFD23F 0%, #F59E0B 55%, #EA580C 100%)',
    gridColor: 'transparent',
    defaultGlow: 'rgba(255, 252, 225, 0.40)',
    showGrid: false,
  },
  // Auspicious Golden Sunrise Climax (replaces dark dawn)
  blessingDawn: {
    bg: 'radial-gradient(circle at 50% 40%, #FFF1B5 0%, #FFCA3A 54%, #F28C18 100%)',
    gridColor: 'rgba(217, 38, 38, 0.085)',
    defaultGlow: 'rgba(255, 253, 240, 0.55)',
    showGrid: true,
  },
};

export const StageCanvas: React.FC<StageCanvasProps> = ({
  theme,
  frame,
  glowColor,
  activeMusic = true,
  shake = { x: 0, y: 0 },
  children,
}) => {
  const cfg = WORLD_STYLES[theme];
  const pulse = activeMusic ? getBeatPulse(frame) : 0;
  const stageScale = 1 + pulse * 0.011;
  const glow = glowColor ?? cfg.defaultGlow;

  return (
    <AbsoluteFill
      style={{
        background: cfg.bg,
        overflow: 'hidden',
      }}
    >
      {cfg.showGrid && (
        <AbsoluteFill
          style={{
            backgroundImage: `linear-gradient(to right, ${cfg.gridColor} 1px, transparent 1px), linear-gradient(to bottom, ${cfg.gridColor} 1px, transparent 1px)`,
            backgroundSize: '48px 48px',
          }}
        />
      )}

      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 48%, ${glow} 0%, transparent 64%)`,
          opacity: 0.85 + pulse * 0.15,
          pointerEvents: 'none',
        }}
      />

      <AbsoluteFill
        style={{
          transform: `translate(${shake.x}px, ${shake.y}px) scale(${stageScale})`,
          transformOrigin: '50% 50%',
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const SceneCutFlash: React.FC<{
  frame: number;
  cutFrames: number[];
  color?: string;
}> = ({ frame, cutFrames, color = '#FFF8DC' }) => {
  let peak = 0;
  for (const cf of cutFrames) {
    const dt = frame - cf;
    if (dt >= 0 && dt <= 7) {
      const a = interpolate(dt, [0, 2, 7], [0.28, 0.14, 0], { extrapolateRight: 'clamp' });
      if (a > peak) peak = a;
    }
  }
  if (peak <= 0.005) return null;
  return (
    <AbsoluteFill
      style={{
        background: color,
        opacity: peak,
        pointerEvents: 'none',
      }}
    />
  );
};
