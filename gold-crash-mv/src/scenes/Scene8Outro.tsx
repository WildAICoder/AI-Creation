import React from 'react';
import { AbsoluteFill } from 'remotion';
import { MousePointer2, ShieldCheck } from 'lucide-react';
import {
  FONT_MONO,
  FONT_SANS,
  FPS,
  clampInterpolate,
  getBeatPulse,
  snappySpring,
} from '../theme';

interface SceneProps {
  frame: number;
  localFrame: number;
}

export const Scene8Outro: React.FC<SceneProps> = ({ frame, localFrame }) => {
  const pulse = getBeatPulse(frame);
  const t = localFrame / FPS; // relative to 95.10s

  // Part 1 (95.10 - 103.30s): Interactive Warm Cream Choice Stage with Live Strike & Click Ripple
  if (t < 8.2) {
    const fLine1 = snappySpring(localFrame, Math.round(0.35 * FPS), 280, 16);
    const fLine2 = snappySpring(localFrame, Math.round(2.55 * FPS), 280, 16);
    const fQuestion = snappySpring(localFrame, Math.round(4.25 * FPS), 280, 16);
    const fMeat = snappySpring(localFrame, Math.round(5.35 * FPS), 320, 13);
    const fBill = snappySpring(localFrame, Math.round(6.45 * FPS), 320, 13);

    const strikeW = clampInterpolate(t, [3.9, 4.5], [0, 100]);
    const cursorX = clampInterpolate(t, [5.5, 7.1], [-155, 175]);
    const cursorY = Math.sin(t * 7.5) * 9;
    const ripple = t >= 7.1 ? clampInterpolate(t, [7.1, 7.8], [0.2, 2.4]) : 0;
    const rippleOp = t >= 7.1 ? clampInterpolate(t, [7.1, 7.8], [0.85, 0]) : 0;

    return (
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 28,
            position: 'relative',
          }}
        >
          {/* Line 1 & 2 with animated red slash */}
          <div
            style={{
              display: 'flex',
              gap: 18,
              alignItems: 'center',
              fontFamily: FONT_SANS,
              fontSize: 48,
              fontWeight: 800,
              color: '#475569',
            }}
          >
            <span style={{ opacity: fLine1, transform: `translateY(${(1 - fLine1) * 16}px)` }}>
              心情天天变，
            </span>
            {t >= 2.45 && (
              <span
                style={{
                  position: 'relative',
                  display: 'inline-block',
                  opacity: fLine2,
                  color: '#0F172A',
                  transform: `translateY(${(1 - fLine2) * 16}px)`,
                }}
              >
                热搜会散啦——
                <span
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: '52%',
                    height: 6,
                    width: `${strikeW}%`,
                    backgroundColor: '#EF4444',
                    borderRadius: 4,
                    transform: 'rotate(-2deg)',
                  }}
                />
              </span>
            )}
          </div>

          {t >= 4.2 && (
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 74,
                fontWeight: 900,
                color: '#0F172A',
                opacity: fQuestion,
                transform: `translateY(${(1 - fQuestion) * 24}px)`,
              }}
            >
              下次反转，你是……
            </div>
          )}

          {t >= 5.3 && (
            <div
              style={{
                display: 'flex',
                gap: 44,
                marginTop: 14,
                position: 'relative',
              }}
            >
              <div
                style={{
                  padding: '22px 54px',
                  borderRadius: 999,
                  background: 'linear-gradient(135deg, #10B981, #059669)',
                  color: '#FFFFFF',
                  fontFamily: FONT_SANS,
                  fontSize: 52,
                  fontWeight: 900,
                  boxShadow: '0 18px 44px rgba(16, 185, 129, 0.35)',
                  transform: `scale(${0.72 + fMeat * 0.28}) translateY(${Math.sin(frame * 0.25) * 5}px)`,
                  opacity: fMeat,
                }}
              >
                🥩 吃肉
              </div>

              {t >= 6.4 && (
                <div
                  style={{
                    padding: '22px 54px',
                    borderRadius: 999,
                    background: 'linear-gradient(135deg, #EF4444, #D95B38)',
                    color: '#FFFFFF',
                    fontFamily: FONT_SANS,
                    fontSize: 52,
                    fontWeight: 900,
                    boxShadow: '0 18px 44px rgba(239, 68, 68, 0.35)',
                    transform: `scale(${(0.72 + fBill * 0.28) * (t >= 7.1 && t < 7.25 ? 0.94 : 1)}) translateY(${Math.cos(frame * 0.25) * 5}px)`,
                    opacity: fBill,
                  }}
                >
                  🧾 买单呀？
                </div>
              )}

              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  bottom: -36,
                  transform: `translate(${cursorX}px, ${cursorY}px)`,
                  filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.2))',
                }}
              >
                {rippleOp > 0 && (
                  <div
                    style={{
                      position: 'absolute',
                      left: -14,
                      top: -14,
                      width: 36,
                      height: 36,
                      borderRadius: '50%',
                      border: '4px solid #EF4444',
                      transform: `scale(${ripple})`,
                      opacity: rippleOp,
                    }}
                  />
                )}
                <MousePointer2 size={46} color="#0F172A" fill="#FFFFFF" strokeWidth={2.2} />
              </div>
            </div>
          )}
        </div>
      </AbsoluteFill>
    );
  }

  // Part 2 (103.30 - 111.92s): Celebratory Beat-Dancing Tilted Sticker Storm!
  const f = localFrame - Math.round(8.2 * FPS);
  const centerPop = snappySpring(f, 0, 280, 15);
  const fadeOut = clampInterpolate(t, [15.5, 16.8], [1, 0]);

  const stickers = [
    { text: '5598 → 3502', color: '#DC2626', bg: '#FEE2E2', top: 165, left: 195, rot: -10, delay: 6 },
    { text: '累计回撤 -37%', color: '#EA580C', bg: '#FFEDD5', top: 180, right: 205, rot: 9, delay: 16 },
    { text: '别追高 · 别乱抄', color: '#7C3AED', bg: '#EDE9FE', bottom: 255, left: 180, rot: 7, delay: 28 },
    { text: '守住仓位第一条 ✨', color: '#059669', bg: '#D1FAE5', bottom: 245, right: 190, rot: -8, delay: 40 },
    { text: '金饰 ¥1,700 → ¥1,080', color: '#2563EB', bg: '#DBEAFE', top: 440, left: 105, rot: -6, delay: 54 },
    { text: '冷静别上头 ✓', color: '#DB2777', bg: '#FCE7F3', top: 440, right: 120, rot: 8, delay: 66 },
  ];

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        paddingBottom: 40,
        opacity: fadeOut,
      }}
    >
      {/* Beat-Dancing Tilted Sticker Stamps */}
      {stickers.map((s, idx) => {
        const pop = snappySpring(f, s.delay, 320, 13);
        if (f < s.delay) return null;
        const danceRot = s.rot + Math.sin(frame * 0.32 + idx * 1.4) * 3.8;
        const danceY = Math.cos(frame * 0.32 + idx * 1.2) * 8 - pulse * 8;
        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              top: s.top,
              bottom: s.bottom,
              left: s.left,
              right: s.right,
              padding: '14px 28px',
              borderRadius: 16,
              backgroundColor: s.bg,
              border: `3.5px solid ${s.color}`,
              color: s.color,
              fontFamily: FONT_SANS,
              fontSize: 30,
              fontWeight: 900,
              boxShadow: '0 14px 32px rgba(15, 23, 42, 0.12)',
              transform: `translateY(${danceY}px) rotate(${danceRot}deg) scale(${0.5 + pop * 0.5 + pulse * 0.06})`,
              opacity: pop,
            }}
          >
            {s.text}
          </div>
        );
      })}

      {/* Center Pulsing Recap Hero Card */}
      <div
        style={{
          width: 860,
          padding: '44px 52px',
          borderRadius: 32,
          backgroundColor: '#FFFFFF',
          border: `2px solid rgba(139, 92, 246, ${0.15 + pulse * 0.35})`,
          boxShadow: `0 28px 74px rgba(15, 23, 42, ${0.12 + pulse * 0.06})`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
          transform: `scale(${0.84 + centerPop * 0.16 + pulse * 0.04}) translateY(${Math.sin(frame * 0.24) * 5}px)`,
          opacity: centerPop,
          zIndex: 10,
        }}
      >
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #3B82F6, #8B5CF6, #EC4899)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 12px 34px rgba(139, 92, 246, 0.42)',
            transform: `scale(${1 + pulse * 0.16}) rotate(${Math.sin(frame * 0.3) * 6}deg)`,
          }}
        >
          <ShieldCheck size={46} color="#FFFFFF" strokeWidth={2.6} />
        </div>

        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 52,
            fontWeight: 900,
            color: '#0F172A',
            letterSpacing: '0.03em',
            whiteSpace: 'nowrap',
          }}
        >
          黄金大跳水 · 风控第一条
        </div>

        <div style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 700, color: '#64748B' }}>
          $5,598.75 → $3,502.77  |  -37%  |  金饰 ¥1,080/g
        </div>

        <div
          style={{
            marginTop: 8,
            padding: '10px 24px',
            borderRadius: 999,
            backgroundColor: '#F1F5F9',
            fontFamily: FONT_SANS,
            fontSize: 16,
            fontWeight: 600,
            color: '#64748B',
          }}
        >
          数据核自 Wind / 中新经纬 · 内容仅供创作欣赏，不构成投资建议
        </div>
      </div>
    </AbsoluteFill>
  );
};
