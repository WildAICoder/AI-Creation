import React from 'react';
import { AbsoluteFill } from 'remotion';
import { ShieldAlert, Zap } from 'lucide-react';
import {
  COLORS,
  FONT_MONO,
  FONT_SANS,
  FPS,
  clampInterpolate,
  getBeatPulse,
  snappySpring,
} from '../theme';
import { StampBadge } from '../components/StampBadge';
import { getImpactShake } from '../components/KineticFX';

interface SceneProps {
  frame: number;
  localFrame: number;
}

export const Scene6Spoken2: React.FC<SceneProps> = ({ frame, localFrame }) => {
  const pulse = getBeatPulse(frame);
  const t = localFrame / FPS; // relative to 75.15s

  // Part A: Floating Dual Contrast Cards + Pulsing Lightning VS Badge
  if (t < 6.65) {
    const leftPop = snappySpring(localFrame, Math.round(0.2 * FPS), 280, 15);
    const rightPop = snappySpring(localFrame, Math.round(3.2 * FPS), 280, 15);
    const bobL = Math.sin(frame * 0.2) * 8;
    const bobR = Math.sin(frame * 0.2 + Math.PI) * 8;

    return (
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 52, alignItems: 'center' }}>
          {/* Left Tag: Jan ¥1,700 */}
          <div
            style={{
              width: 560,
              padding: '44px 48px',
              borderRadius: 28,
              backgroundColor: 'rgba(24, 24, 34, 0.95)',
              border: '2.5px solid rgba(245, 184, 65, 0.6)',
              boxShadow: '0 24px 70px rgba(245, 184, 65, 0.18)',
              opacity: leftPop,
              transform: `translateY(${(1 - leftPop) * 36 + bobL}px) rotate(${Math.sin(frame * 0.14) * 1.5}deg)`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 20,
            }}
          >
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 20,
                fontWeight: 700,
                color: COLORS.gold,
                letterSpacing: '0.14em',
              }}
            >
              JANUARY 2026 · 年初高点
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 90, fontWeight: 900, color: '#FFFFFF', lineHeight: 1 }}>
              ¥1,700
            </div>
            <div
              style={{
                padding: '12px 32px',
                borderRadius: 999,
                background: 'linear-gradient(135deg, #F59E0B, #EA580C)',
                fontFamily: FONT_SANS,
                fontSize: 34,
                fontWeight: 900,
                color: '#FFFFFF',
                transform: `scale(${1 + Math.sin(frame * 0.3) * 0.04})`,
              }}
            >
              “怕买晚！”
            </div>
          </div>

          {/* Pulsing Electric VS Medallion */}
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #F59E0B, #EC4899)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: FONT_MONO,
              fontSize: 34,
              fontWeight: 900,
              color: '#FFFFFF',
              boxShadow: '0 0 36px rgba(236, 72, 153, 0.5)',
              opacity: rightPop,
              transform: `scale(${0.6 + rightPop * 0.4 + Math.sin(frame * 0.4) * 0.08}) rotate(${Math.sin(frame * 0.35) * 10}deg)`,
            }}
          >
            <Zap size={44} fill="#FFFFFF" />
          </div>

          {/* Right Tag: Nov ¥1,080 */}
          <div
            style={{
              width: 560,
              padding: '44px 48px',
              borderRadius: 28,
              backgroundColor: 'rgba(24, 24, 34, 0.95)',
              border: '2.5px solid rgba(0, 229, 255, 0.6)',
              boxShadow: '0 24px 70px rgba(0, 229, 255, 0.18)',
              opacity: rightPop,
              transform: `translateY(${(1 - rightPop) * 36 + bobR}px) rotate(${Math.cos(frame * 0.14) * 1.5}deg)`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 20,
            }}
          >
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 20,
                fontWeight: 700,
                color: '#00E5FF',
                letterSpacing: '0.14em',
              }}
            >
              NOVEMBER 2026 · 当前低点
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 90, fontWeight: 900, color: '#00E5FF', lineHeight: 1 }}>
              ¥1,080
            </div>
            <div
              style={{
                padding: '12px 32px',
                borderRadius: 999,
                background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
                fontFamily: FONT_SANS,
                fontSize: 34,
                fontWeight: 900,
                color: '#FFFFFF',
                transform: `scale(${1 + Math.cos(frame * 0.3) * 0.04})`,
              }}
            >
              “又怕更惨？”
            </div>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // Part B: Male Deep Bass-Hit Spotlight with Crimson Shockwaves + Slash Beam + Impact Shake!
  const f = localFrame - Math.round(6.65 * FPS);
  const punchAt = Math.round(1.65 * FPS);
  const stampAt = Math.round(2.35 * FPS);
  const line1Pop = snappySpring(f, 2, 280, 15);
  const line2Pop = snappySpring(f, punchAt, 320, 14);
  const shake = getImpactShake(f, [punchAt, stampAt], 15);
  const slashProgress = clampInterpolate(f, [punchAt - 3, punchAt + 12], [-400, 2300]);

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        background: `radial-gradient(circle at 50% 50%, rgba(239, 68, 68, ${0.18 + pulse * 0.16}) 0%, transparent 62%)`,
      }}
    >
      {/* Bass-Synced Expanding Crimson Shockwaves */}
      {[0, 1, 2, 3].map((n) => {
        const phase = ((f * 0.04 + n / 4) % 1);
        const size = 240 + phase * 1350;
        return (
          <div
            key={n}
            style={{
              position: 'absolute',
              width: size,
              height: size,
              borderRadius: '50%',
              border: '3px solid rgba(239, 68, 68, 0.4)',
              opacity: Math.sin(phase * Math.PI) * (0.4 + pulse * 0.4),
              pointerEvents: 'none',
            }}
          />
        );
      })}

      {/* Dramatic Diagonal Slash Beam right on punchline impact */}
      {f >= punchAt - 3 && f <= punchAt + 14 && (
        <div
          style={{
            position: 'absolute',
            left: slashProgress,
            top: -200,
            bottom: -200,
            width: 180,
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.7), transparent)',
            transform: 'skewX(-28deg)',
            pointerEvents: 'none',
          }}
        />
      )}

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 32,
          position: 'relative',
          transform: `translate(${shake.x}px, ${shake.y}px)`,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '10px 24px',
            borderRadius: 999,
            border: '1.5px solid rgba(245, 184, 65, 0.5)',
            backgroundColor: 'rgba(245, 184, 65, 0.12)',
            fontFamily: FONT_MONO,
            fontSize: 18,
            fontWeight: 700,
            color: COLORS.gold,
            letterSpacing: '0.16em',
            opacity: line1Pop,
          }}
        >
          <ShieldAlert size={22} />
          RISK REALITY CHECK
        </div>

        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 70,
            fontWeight: 900,
            color: '#F1F5F9',
            opacity: line1Pop,
            transform: `translateY(${(1 - line1Pop) * 24}px)`,
          }}
        >
          黄金能避险，
        </div>

        {f >= punchAt - 2 && (
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 90,
              fontWeight: 900,
              color: '#FFFFFF',
              padding: '14px 48px',
              borderRadius: 24,
              background: 'linear-gradient(135deg, #EF4444 0%, #DB2777 100%)',
              boxShadow: `0 24px 76px rgba(239, 68, 68, ${0.48 + pulse * 0.28})`,
              transform: `scale(${0.72 + line2Pop * 0.28 + pulse * 0.06}) rotate(${Math.sin(frame * 0.35) * 1.2}deg)`,
              opacity: line2Pop,
            }}
          >
            避不了你上头的险。
          </div>
        )}

        <StampBadge
          text="扎心警告!"
          frame={f}
          delay={stampAt}
          color="#FFD166"
          bg="rgba(245, 184, 65, 0.2)"
          rotate={-10}
          fontSize={32}
          style={{ position: 'absolute', top: 28, right: -96 }}
        />
      </div>
    </AbsoluteFill>
  );
};
