import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';
import { getBeatPulse, WORLD_PALETTES, WorldTheme } from '../theme';

interface StageCanvasProps {
  theme: WorldTheme;
  frame: number;
  localFrame: number;
  customGlow?: string;
  disableBeatScale?: boolean;
  disableCutFlash?: boolean;
  shake?: { x: number; y: number };
  children: React.ReactNode;
}

export const StageCanvas: React.FC<StageCanvasProps> = ({
  theme,
  frame,
  localFrame,
  customGlow,
  disableBeatScale = false,
  disableCutFlash = false,
  shake = { x: 0, y: 0 },
  children,
}) => {
  const palette = WORLD_PALETTES[theme];
  const beatPulse = disableBeatScale ? 0 : getBeatPulse(frame);
  const beatScale = 1 + beatPulse * 0.011;

  // Crisp 6-frame cut flash on scene entry
  const flashOpacity = disableCutFlash
    ? 0
    : interpolate(localFrame, [0, 1, 6], [0.22, 0.14, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });

  const glow = customGlow ?? palette.glowColor;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: palette.bg,
        backgroundImage: palette.bgGradient,
        overflow: 'hidden',
      }}
    >
      {/* Crisp 48px hairline editorial grid */}
      <AbsoluteFill
        style={{
          backgroundImage: `
            linear-gradient(to right, ${palette.gridColor} 1px, transparent 1px),
            linear-gradient(to bottom, ${palette.gridColor} 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
        }}
      />

      {/* Single subtle scene-tinted radial glow */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 68% 58% at 50% 46%, ${glow} 0%, transparent 72%)`,
          pointerEvents: 'none',
        }}
      />

      {/* Arctic diagonal snow/wind streaks when in arcticMood */}
      {theme === 'arcticMood' && <ArcticWindLayer frame={frame} />}

      {/* Main content container with tight beat pulse & impact shake */}
      <AbsoluteFill
        style={{
          transform: `translate3d(${shake.x.toFixed(1)}px, ${shake.y.toFixed(1)}px, 0) scale(${beatScale.toFixed(4)})`,
          transformOrigin: '50% 50%',
        }}
      >
        {children}
      </AbsoluteFill>

      {/* Crisp scene cut flash */}
      {flashOpacity > 0.005 && (
        <AbsoluteFill
          style={{
            backgroundColor: palette.isLight ? '#FFFFFF' : '#F8FAFC',
            opacity: flashOpacity,
            pointerEvents: 'none',
          }}
        />
      )}
    </AbsoluteFill>
  );
};

const ArcticWindLayer: React.FC<{ frame: number }> = ({ frame }) => {
  const streaks = [
    { top: 120, len: 220, speed: 24, delay: 0, op: 0.25 },
    { top: 240, len: 310, speed: 30, delay: 17, op: 0.18 },
    { top: 380, len: 180, speed: 21, delay: 9, op: 0.22 },
    { top: 530, len: 290, speed: 28, delay: 25, op: 0.16 },
    { top: 690, len: 250, speed: 26, delay: 5, op: 0.20 },
    { top: 820, len: 200, speed: 22, delay: 31, op: 0.15 },
  ];

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden' }}>
      {streaks.map((s, idx) => {
        const x = ((frame * s.speed + s.delay * 97) % 2400) - 350;
        const y = s.top + Math.sin((frame + idx * 14) * 0.07) * 14;
        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              left: 1920 - x,
              top: y,
              width: s.len,
              height: 2,
              borderRadius: 99,
              background: 'linear-gradient(90deg, transparent, rgba(186,230,253,0.9), transparent)',
              opacity: s.op,
              transform: 'rotate(-8deg)',
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
