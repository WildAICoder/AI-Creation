import React from 'react';
import { AbsoluteFill } from 'remotion';
import { getBeatPulse } from '../theme';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  phase: number;
  shape: 'dot' | 'diamond' | 'plus' | 'ring';
}

// Deterministic pseudo-random particle set (Remotion requires pure determinism!)
const PARTICLES: Particle[] = Array.from({ length: 24 }, (_, i) => {
  const s1 = Math.sin(i * 12.9898 + 1.23) * 43758.5453;
  const s2 = Math.sin(i * 78.233 + 4.56) * 43758.5453;
  const s3 = Math.sin(i * 39.425 + 7.89) * 43758.5453;
  const r1 = s1 - Math.floor(s1);
  const r2 = s2 - Math.floor(s2);
  const r3 = s3 - Math.floor(s3);
  const shapes: Particle['shape'][] = ['dot', 'diamond', 'plus', 'ring'];
  return {
    x: r1 * 1920,
    y: r2 * 1080,
    size: 8 + r3 * 16,
    speedY: 1.4 + r1 * 2.8,
    speedX: (r2 - 0.5) * 1.1,
    phase: r3 * Math.PI * 2,
    shape: shapes[i % shapes.length],
  };
});

interface FloatingParticlesProps {
  frame: number;
  colors: string[];
  direction?: 'up' | 'down';
  opacity?: number;
  count?: number;
}

export const FloatingParticles: React.FC<FloatingParticlesProps> = ({
  frame,
  colors,
  direction = 'up',
  opacity = 0.5,
  count = 20,
}) => {
  const pulse = getBeatPulse(frame);
  const dir = direction === 'down' ? 1 : -1;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden', zIndex: 4 }}>
      {PARTICLES.slice(0, count).map((p, idx) => {
        const rawY = p.y + frame * p.speedY * dir;
        const y = ((rawY % 1160) + 1160) % 1160 - 40;
        const rawX = p.x + Math.sin(frame * 0.04 + p.phase) * 28 + frame * p.speedX;
        const x = ((rawX % 1960) + 1960) % 1960 - 20;
        const color = colors[idx % colors.length];
        const rot = frame * (idx % 2 === 0 ? 2.2 : -1.8) + idx * 30;
        const scale = 0.85 + pulse * 0.35;

        if (p.shape === 'ring') {
          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                left: x,
                top: y,
                width: p.size * 1.4,
                height: p.size * 1.4,
                borderRadius: '50%',
                border: `2.5px solid ${color}`,
                opacity: opacity * 0.75,
                transform: `scale(${scale})`,
              }}
            />
          );
        }

        if (p.shape === 'plus') {
          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                left: x,
                top: y,
                color,
                fontSize: p.size * 1.6,
                fontWeight: 900,
                lineHeight: 1,
                opacity: opacity * 0.8,
                transform: `rotate(${rot}deg) scale(${scale})`,
              }}
            >
              +
            </div>
          );
        }

        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: p.size,
              height: p.size,
              borderRadius: p.shape === 'diamond' ? 3 : '50%',
              backgroundColor: color,
              opacity,
              boxShadow: `0 0 12px ${color}88`,
              transform: `rotate(${p.shape === 'diamond' ? 45 + rot * 0.5 : 0}deg) scale(${scale})`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

interface SceneTransitionFlashProps {
  localFrame: number;
  color?: string;
}

/**
 * Crisp 9-frame impact flash + subtle sweeping light band on every scene cut.
 */
export const SceneTransitionFlash: React.FC<SceneTransitionFlashProps> = ({
  localFrame,
  color = '#FFFFFF',
}) => {
  if (localFrame > 9) return null;
  const opacity = Math.max(0, (1 - localFrame / 9) * 0.28);
  const sweepX = -300 + (localFrame / 9) * 2500;
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 48, overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: color,
          opacity,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: -100,
          bottom: -100,
          left: sweepX,
          width: 240,
          background: `linear-gradient(90deg, transparent, ${color}88, transparent)`,
          transform: 'skewX(-18deg)',
          opacity: opacity * 1.8,
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Returns deterministic micro-shake offset {x, y} triggered at impactFrame (6 frames).
 */
export function getImpactShake(
  frame: number,
  impactFrames: number[],
  intensity = 10
): { x: number; y: number } {
  let x = 0;
  let y = 0;
  for (const imp of impactFrames) {
    const dt = frame - imp;
    if (dt >= 0 && dt < 7) {
      const decay = 1 - dt / 7;
      x += Math.sin(dt * 2.9 + imp) * intensity * decay;
      y += Math.cos(dt * 3.7 + imp) * intensity * 0.7 * decay;
    }
  }
  return { x, y };
}
