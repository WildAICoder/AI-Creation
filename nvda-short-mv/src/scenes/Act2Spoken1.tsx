import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';
import { BearShortMascot } from '../components/Mascots';
import { FONT_MONO, FONT_SANS, getImpactShake, popSpring, snappySpring } from '../theme';

/**
 * Act 2: Spoken Break 1 — Dry-Silence Male Dramatic Shout (f528 -> f769, 241 frames)
 * Exact spoken timing:
 * - local 7   (17.83s): "一二五！"
 * - local 41  (18.97s): "果断割肉再开空！"
 * - local 101 (20.97s): "董事会都说绝不请回黄仁勋了，"
 * - local 185 (23.77s): "这波稳吃大肉——！"
 */
export const Act2Spoken1: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const show1 = localFrame >= 6;
  const show2 = localFrame >= 40;
  const show3 = localFrame >= 100;
  const show4 = localFrame >= 184;

  const p1 = popSpring(localFrame, 6);
  const p2 = popSpring(localFrame, 40);
  const p3 = snappySpring(localFrame, 100);
  const p4 = popSpring(localFrame, 184);

  const shake1 = getImpactShake(localFrame, 6, 12);
  const shake4 = getImpactShake(localFrame, 184, 15);
  const sx = shake1.x + shake4.x;
  const sy = shake1.y + shake4.y;

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 28,
        padding: '70px 120px',
        transform: `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0)`,
      }}
    >
      {/* Top mascot + giant $125 shout */}
      {show1 && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 28,
            transform: `scale(${interpolate(p1, [0, 1], [0.55, 1]).toFixed(3)})`,
            opacity: p1,
          }}
        >
          <BearShortMascot mood={show4 ? 'smug' : 'panic'} size={136} />
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 112,
              fontWeight: 900,
              color: '#FACC15',
              letterSpacing: '-0.02em',
              textShadow: '0 0 42px rgba(250, 204, 21, 0.45)',
              lineHeight: 1,
            }}
          >
            $125 · 一二五！
          </div>
        </div>
      )}

      {/* Crimson pill shout */}
      {show2 && (
        <div
          style={{
            padding: '16px 44px',
            borderRadius: 999,
            background: 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)',
            boxShadow: '0 16px 46px rgba(239, 68, 68, 0.5)',
            fontFamily: FONT_SANS,
            fontSize: 54,
            fontWeight: 900,
            color: '#FFFFFF',
            letterSpacing: '0.04em',
            transform: `scale(${interpolate(p2, [0, 1], [0.6, 1]).toFixed(3)})`,
            opacity: p2,
          }}
        >
          🔪 果断割肉再开空！(100% ALL-IN)
        </div>
      )}

      {/* Board quote card */}
      {show3 && (
        <div
          style={{
            padding: '20px 44px',
            borderRadius: 20,
            backgroundColor: 'rgba(255, 255, 255, 0.06)',
            border: '1.5px solid rgba(255, 255, 255, 0.16)',
            fontFamily: FONT_SANS,
            fontSize: 44,
            fontWeight: 800,
            color: '#E2E8F0',
            transform: `translateY(${interpolate(p3, [0, 1], [28, 0])}px)`,
            opacity: p3,
          }}
        >
          “董事会都说绝不请回黄仁勋了”
        </div>
      )}

      {/* Giant gold payoff */}
      {show4 && (
        <div
          style={{
            marginTop: 8,
            padding: '18px 54px',
            borderRadius: 24,
            background: 'linear-gradient(135deg, #FACC15 0%, #F97316 100%)',
            boxShadow: '0 22px 60px rgba(249, 115, 22, 0.55)',
            fontFamily: FONT_SANS,
            fontSize: 66,
            fontWeight: 900,
            color: '#0B0C10',
            letterSpacing: '0.05em',
            transform: `scale(${interpolate(p4, [0, 1], [0.4, 1]).toFixed(3)})`,
            opacity: p4,
          }}
        >
          🍖 这波稳吃大肉——！
        </div>
      )}
    </AbsoluteFill>
  );
};
