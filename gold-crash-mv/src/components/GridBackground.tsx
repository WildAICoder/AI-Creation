import React from 'react';
import { AbsoluteFill } from 'remotion';
import { COLORS, getBassEnergy, getBeatPulse } from '../theme';
import { FloatingParticles } from './KineticFX';

export type BgTheme = 'dark' | 'light' | 'coral' | 'aurora' | 'deepAurora' | 'cream';

interface GridBackgroundProps {
  theme: BgTheme;
  frame: number;
  glowColor?: string;
  calmMode?: boolean;
}

export const GridBackground: React.FC<GridBackgroundProps> = ({
  theme,
  frame,
  glowColor,
  calmMode = false,
}) => {
  const pulse = calmMode ? 0 : getBeatPulse(frame);
  const bass = calmMode ? 0 : getBassEnergy(frame);

  // Continuous parallax grid drift so background is ALWAYS subtly alive
  const driftX = (frame * 0.9) % 52;
  const driftY = (frame * 0.65) % 52;
  const orbX1 = 22 + Math.sin(frame * 0.025) * 8;
  const orbY1 = 28 + Math.cos(frame * 0.02) * 8;
  const orbX2 = 78 + Math.cos(frame * 0.022) * 8;
  const orbY2 = 72 + Math.sin(frame * 0.028) * 8;

  if (theme === 'coral') {
    return (
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${50 + Math.sin(frame * 0.06) * 8}% ${45 + Math.cos(frame * 0.05) * 6}%, #EF7352 0%, #CC4630 52%, #9B2C1B 100%)`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)`,
            backgroundSize: '64px 64px',
            backgroundPosition: `${driftX * 1.4}px ${driftY * 1.4}px`,
            opacity: 0.55 + pulse * 0.25,
          }}
        />
        <FloatingParticles
          frame={frame}
          colors={['#FFE58F', '#FFFFFF', '#FCA5A5']}
          direction="down"
          opacity={0.42}
          count={18}
        />
      </AbsoluteFill>
    );
  }

  if (theme === 'aurora') {
    return (
      <AbsoluteFill
        style={{
          background: `linear-gradient(${120 + Math.sin(frame * 0.03) * 18}deg, #1D4ED8 0%, #7C3AED 48%, #EC4899 100%)`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(circle at ${orbX1}% ${orbY1}%, rgba(0, 229, 255, ${0.26 + pulse * 0.16}) 0%, transparent 56%)`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `linear-gradient(rgba(255,255,255,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.09) 1px, transparent 1px)`,
            backgroundSize: '64px 64px',
            backgroundPosition: `${-driftX * 1.2}px ${driftY * 1.2}px`,
            opacity: 0.5,
          }}
        />
        <FloatingParticles
          frame={frame}
          colors={['#00E5FF', '#FFFFFF', '#F9A8D4']}
          direction="up"
          opacity={0.45}
          count={20}
        />
      </AbsoluteFill>
    );
  }

  if (theme === 'deepAurora') {
    return (
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 48%, #211657 0%, #0D0E1B 58%, #07080F 100%)`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(circle at ${orbX1}% ${orbY1}%, rgba(0, 229, 255, ${0.18 + pulse * 0.12}) 0%, transparent 45%), radial-gradient(circle at ${orbX2}% ${orbY2}%, rgba(236, 72, 153, ${0.2 + bass * 0.12}) 0%, transparent 48%)`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)`,
            backgroundSize: '52px 52px',
            backgroundPosition: `${driftX}px ${driftY}px`,
          }}
        />
        <FloatingParticles
          frame={frame}
          colors={['#00E5FF', '#A855F7', '#EC4899', '#F5B841']}
          direction="up"
          opacity={0.42}
          count={18}
        />
      </AbsoluteFill>
    );
  }

  if (theme === 'light') {
    return (
      <AbsoluteFill
        style={{
          background: `linear-gradient(148deg, #F8FAFF 0%, #ECEEFF 55%, #F7EEFF 100%)`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(circle at ${orbX1}% ${orbY1}%, rgba(59, 130, 246, ${0.13 + pulse * 0.08}) 0%, transparent 44%), radial-gradient(circle at ${orbX2}% ${orbY2}%, rgba(236, 72, 153, ${0.12 + pulse * 0.08}) 0%, transparent 46%)`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `linear-gradient(rgba(15,23,42,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.04) 1px, transparent 1px)`,
            backgroundSize: '56px 56px',
            backgroundPosition: `${driftX}px ${driftY}px`,
          }}
        />
        <FloatingParticles
          frame={frame}
          colors={['#3B82F6', '#EC4899', '#F59E0B', '#8B5CF6']}
          direction="up"
          opacity={0.28}
          count={16}
        />
      </AbsoluteFill>
    );
  }

  if (theme === 'cream') {
    return (
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 46%, #FDFBF6 0%, #F1EBE0 100%)`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `radial-gradient(rgba(15,23,42,0.06) 1.5px, transparent 1.5px)`,
            backgroundSize: '36px 36px',
            backgroundPosition: `${driftX * 0.5}px ${driftY * 0.5}px`,
          }}
        />
        {!calmMode && (
          <FloatingParticles
            frame={frame}
            colors={['#EF4444', '#F59E0B', '#10B981', '#7C3AED', '#3B82F6']}
            direction="up"
            opacity={0.35}
            count={20}
          />
        )}
      </AbsoluteFill>
    );
  }

  // Default dark mode with lively drifting grid + ambient dual orbs + subtle particles
  const accent = glowColor || 'rgba(245, 184, 65, 0.14)';
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.darkBg }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at ${orbX1}% ${orbY1}%, ${accent} 0%, transparent 56%), radial-gradient(circle at ${orbX2}% ${orbY2}%, rgba(139, 92, 246, ${0.09 + bass * 0.08}) 0%, transparent 50%)`,
          opacity: 0.8 + pulse * 0.2,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `linear-gradient(${COLORS.darkGrid} 1px, transparent 1px), linear-gradient(90deg, ${COLORS.darkGrid} 1px, transparent 1px)`,
          backgroundSize: '52px 52px',
          backgroundPosition: `${calmMode ? 0 : driftX}px ${calmMode ? 0 : driftY}px`,
        }}
      />
      {!calmMode && (
        <FloatingParticles
          frame={frame}
          colors={['#F5B841', '#EF4444', '#00E5FF', '#A855F7']}
          direction="down"
          opacity={0.32}
          count={16}
        />
      )}
    </AbsoluteFill>
  );
};
