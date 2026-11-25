import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Calculator } from 'lucide-react';
import { COLORS, FONT_MONO, FONT_SANS, FPS, clampInterpolate, snappySpring } from '../theme';

interface SceneProps {
  frame: number;
  localFrame: number;
}

/**
 * Kinetic dry-silence spoken break with live typing calculator receipt
 * and floating glowing question marks for the male deadpan comeback.
 */
export const Scene3Spoken1: React.FC<SceneProps> = ({ frame, localFrame }) => {
  const t = localFrame / FPS; // relative to 37.20s
  const isMalePart = t >= 3.7;

  const f1 = snappySpring(localFrame, Math.round(0.25 * FPS), 290, 15);
  const f2 = snappySpring(localFrame, Math.round(1.65 * FPS), 290, 15);
  const f3 = snappySpring(localFrame, Math.round(3.72 * FPS), 270, 16);
  const f3Punch = snappySpring(localFrame, Math.round(4.95 * FPS), 320, 14);

  if (!isMalePart) {
    const formula = '¥1,722  -  ¥1,080  =  -¥642 / 克';
    const typedLen = Math.round(clampInterpolate(t, [1.75, 3.25], [0, formula.length]));
    const showCursor = Math.floor(frame / 4) % 2 === 0;

    return (
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 32,
          }}
        >
          {/* Line 1: 算过没？ */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 18,
              opacity: f1,
              transform: `scale(${0.8 + f1 * 0.2}) rotate(${Math.sin(frame * 0.25) * 2.5}deg)`,
            }}
          >
            <div
              style={{
                padding: '14px 30px',
                borderRadius: 18,
                border: '2.5px solid rgba(245, 184, 65, 0.65)',
                backgroundColor: 'rgba(245, 184, 65, 0.14)',
                boxShadow: '0 14px 40px rgba(245, 184, 65, 0.2)',
                display: 'flex',
                alignItems: 'center',
                gap: 14,
              }}
            >
              <Calculator size={40} color={COLORS.gold} />
              <span style={{ fontFamily: FONT_SANS, fontSize: 58, fontWeight: 900, color: COLORS.gold }}>
                算过没？
              </span>
            </div>
          </div>

          {/* Line 2: 金饰每克狂掉 600+ 元 + live typing receipt */}
          {t >= 1.6 && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 22,
                opacity: f2,
                transform: `translateY(${(1 - f2) * 30}px)`,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 18,
                  fontFamily: FONT_SANS,
                  fontSize: 72,
                  fontWeight: 900,
                  color: '#FFFFFF',
                }}
              >
                <span>金饰每克狂掉</span>
                <span
                  style={{
                    padding: '6px 30px',
                    borderRadius: 18,
                    background: 'linear-gradient(135deg, #EF4444, #F97316)',
                    color: '#FFFFFF',
                    boxShadow: '0 16px 46px rgba(239, 68, 68, 0.5)',
                    transform: `rotate(${Math.sin(frame * 0.3) * 2}deg)`,
                  }}
                >
                  600+ 元
                </span>
              </div>

              <div
                style={{
                  padding: '12px 28px',
                  borderRadius: 12,
                  backgroundColor: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.14)',
                  fontFamily: FONT_MONO,
                  fontSize: 26,
                  fontWeight: 700,
                  color: '#FCA5A5',
                  letterSpacing: '0.06em',
                  minWidth: 520,
                  textAlign: 'center',
                }}
              >
                {formula.slice(0, typedLen)}
                <span style={{ opacity: showCursor ? 1 : 0, color: COLORS.gold }}>|</span>
              </div>
            </div>
          )}
        </div>
      </AbsoluteFill>
    );
  }

  // Male Deep Deadpan Comeback with orbiting giant glowing question marks!
  const qMarks = [
    { left: 230, top: 210, size: 150, rot: -16 },
    { right: 240, top: 190, size: 170, rot: 14 },
    { left: 300, bottom: 180, size: 130, rot: 12 },
    { right: 280, bottom: 200, size: 145, rot: -12 },
  ];

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        background:
          'radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.2) 0%, transparent 62%)',
      }}
    >
      {qMarks.map((q, idx) => (
        <div
          key={idx}
          style={{
            position: 'absolute',
            left: q.left,
            right: q.right,
            top: q.top,
            bottom: q.bottom,
            fontFamily: FONT_MONO,
            fontSize: q.size,
            fontWeight: 900,
            color: 'rgba(56, 189, 248, 0.14)',
            transform: `rotate(${q.rot + Math.sin(frame * 0.16 + idx) * 8}deg) translateY(${Math.cos(frame * 0.18 + idx) * 14}px)`,
            userSelect: 'none',
          }}
        >
          ?
        </div>
      ))}

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 28,
          opacity: f3,
          transform: `scale(${0.9 + f3 * 0.1})`,
          zIndex: 5,
        }}
      >
        <div
          style={{
            padding: '8px 24px',
            borderRadius: 999,
            border: '1.5px solid rgba(56, 189, 248, 0.55)',
            backgroundColor: 'rgba(14, 165, 233, 0.18)',
            fontFamily: FONT_MONO,
            fontSize: 18,
            fontWeight: 700,
            color: '#38BDF8',
            letterSpacing: '0.16em',
          }}
        >
          DEADPAN FACT CHECK · 灵魂反问
        </div>

        <div style={{ fontFamily: FONT_SANS, fontSize: 64, fontWeight: 800, color: '#CBD5E1' }}>
          追高那会儿，
        </div>

        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 84,
            fontWeight: 900,
            color: '#FFFFFF',
            padding: '12px 40px',
            borderRadius: 24,
            background: 'linear-gradient(135deg, #2563EB, #7C3AED, #EC4899)',
            boxShadow: '0 22px 62px rgba(99, 102, 241, 0.52)',
            transform: `scale(${0.76 + f3Punch * 0.24}) rotate(${Math.sin(frame * 0.2) * 1.4}deg)`,
          }}
        >
          怎么没人问为什么呀？
        </div>
      </div>
    </AbsoluteFill>
  );
};
