import React from 'react';
import { AbsoluteFill } from 'remotion';
import { TrendingDown, AlertTriangle, Calculator, MousePointer2 } from 'lucide-react';
import {
  COLORS,
  FONT_MONO,
  FONT_SANS,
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

const GOLD_SHARDS = Array.from({ length: 18 }, (_, i) => ({
  x: 110 + ((i * 107) % 1700),
  delay: (i * 3) % 24,
  speed: 14 + (i % 5) * 4,
  size: 10 + (i % 4) * 5,
  rot: (i * 37) % 360,
}));

export const Scene0ColdOpen: React.FC<SceneProps> = ({ frame, localFrame }) => {
  const pulse = getBeatPulse(frame);
  const phase = localFrame < 28 ? 1 : localFrame < 96 ? 2 : 3;

  // Phase 1: Kinetic Title Splash with bursting gold sparks & light sweep
  if (phase === 1) {
    const enter = snappySpring(localFrame, 0, 280, 16);
    const lineW = clampInterpolate(localFrame, [2, 22], [0, 1220]);
    const shimmerX = clampInterpolate(localFrame, [4, 24], [-400, 1600]);
    return (
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
        {/* Bursting radial spark dots from divider */}
        {Array.from({ length: 12 }).map((_, i) => {
          const ang = (i / 12) * Math.PI * 2;
          const dist = clampInterpolate(localFrame, [2, 24], [20, 420 + (i % 3) * 90]);
          const op = clampInterpolate(localFrame, [10, 26], [0.9, 0]);
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: 960 + Math.cos(ang) * dist,
                top: 540 + Math.sin(ang) * dist * 0.45,
                width: 10,
                height: 10,
                borderRadius: '50%',
                backgroundColor: i % 2 === 0 ? COLORS.gold : '#00E5FF',
                boxShadow: `0 0 14px ${i % 2 === 0 ? COLORS.gold : '#00E5FF'}`,
                opacity: op,
              }}
            />
          );
        })}

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 24,
            transform: `scale(${0.86 + enter * 0.14 + pulse * 0.03})`,
            opacity: enter,
            position: 'relative',
          }}
        >
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: '0.3em',
              color: 'rgba(148, 163, 184, 0.9)',
            }}
          >
            CODE MOTION MV · 126 BPM
          </div>

          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 96,
              fontWeight: 900,
              letterSpacing: '0.04em',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              position: 'relative',
              overflow: 'hidden',
              padding: '0 16px',
            }}
          >
            <span style={{ color: '#F8FAFC' }}>黄金</span>
            <span style={{ color: COLORS.coral }}>大跳水</span>
            <span style={{ color: '#64748B' }}>，</span>
            <span
              style={{
                background: 'linear-gradient(90deg, #00E5FF, #8B5CF6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              风控
            </span>
            <span style={{ color: COLORS.gold }}>第一条</span>
            {/* Sweeping Light Glare */}
            <div
              style={{
                position: 'absolute',
                top: -20,
                bottom: -20,
                left: shimmerX,
                width: 110,
                background:
                  'linear-gradient(90deg, transparent, rgba(255,255,255,0.45), transparent)',
                transform: 'skewX(-22deg)',
              }}
            />
          </div>

          <div
            style={{
              width: lineW,
              height: 6,
              borderRadius: 999,
              background:
                'linear-gradient(90deg, #F5B841 0%, #EF4444 45%, #8B5CF6 75%, #00E5FF 100%)',
              boxShadow: '0 0 28px rgba(239, 68, 68, 0.55)',
            }}
          />
        </div>
      </AbsoluteFill>
    );
  }

  // Phase 2: Falling Gold Pixel Shards + Impact-Shake Price Crash Card
  if (phase === 2) {
    const f = localFrame - 28;
    const enter = snappySpring(f, 0, 290, 16);
    const price = Math.round(clampInterpolate(f, [4, 34], [5598, 3502]));
    const drop = Math.round(clampInterpolate(f, [4, 34], [0, 2096]));
    const pct = clampInterpolate(f, [4, 34], [0, 37.4]).toFixed(1);
    const shake = getImpactShake(f, [26], 14);
    const rollingJitter = f >= 4 && f < 34 ? Math.sin(f * 3.1) * 3.5 : 0;
    const bobY = Math.sin(frame * 0.18) * 5;

    return (
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          paddingBottom: 60,
          overflow: 'hidden',
        }}
      >
        {/* Falling Glowing Golden Pixel Shards (user's original "金条碎成发光像素坠落" vision!) */}
        {GOLD_SHARDS.map((sh, idx) => {
          const y = -60 + Math.max(0, f - sh.delay * 0.4) * sh.speed;
          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                left: sh.x,
                top: y % 1180,
                width: sh.size,
                height: sh.size,
                borderRadius: 3,
                backgroundColor: idx % 3 === 0 ? '#EF4444' : COLORS.goldGlow,
                boxShadow: `0 0 16px ${idx % 3 === 0 ? '#EF4444' : COLORS.gold}`,
                transform: `rotate(${sh.rot + f * 7}deg)`,
                opacity: 0.65,
              }}
            />
          );
        })}

        <div
          style={{
            width: 1120,
            padding: '44px 56px',
            borderRadius: 28,
            backgroundColor: 'rgba(21, 23, 32, 0.94)',
            border: `2px solid rgba(239, 68, 68, ${0.42 + pulse * 0.45})`,
            boxShadow: `0 28px 80px rgba(0,0,0,0.6), 0 0 ${44 + pulse * 42}px rgba(239, 68, 68, 0.25)`,
            transform: `translate(${shake.x}px, ${shake.y + bobY}px) scale(${0.84 + enter * 0.16 + pulse * 0.025})`,
            opacity: enter,
            position: 'relative',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 28,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 12,
                  background: 'rgba(239, 68, 68, 0.18)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: `scale(${1 + pulse * 0.16})`,
                }}
              >
                <AlertTriangle size={26} color="#EF4444" />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 18,
                    fontWeight: 700,
                    color: '#EF4444',
                    letterSpacing: '0.08em',
                  }}
                >
                  XAU / USD · FLASH CRASH ALERT
                </div>
                <div style={{ fontFamily: FONT_SANS, fontSize: 20, color: '#94A3B8' }}>
                  国际现货黄金 · 2026年高点至低点实测
                </div>
              </div>
            </div>

            <div
              style={{
                padding: '10px 20px',
                borderRadius: 999,
                backgroundColor: 'rgba(239, 68, 68, 0.22)',
                border: '1.5px solid rgba(239, 68, 68, 0.55)',
                fontFamily: FONT_MONO,
                fontSize: 22,
                fontWeight: 800,
                color: '#FCA5A5',
                transform: `scale(${1 + pulse * 0.06})`,
              }}
            >
              -{pct}% DRAWDOWN
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              justifyContent: 'space-between',
              marginBottom: 24,
            }}
          >
            <div style={{ transform: `translateX(${rollingJitter}px)` }}>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 22,
                  color: '#64748B',
                  textDecoration: 'line-through',
                  marginBottom: 6,
                }}
              >
                HIGH: $5,598.75 / oz
              </div>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 118,
                  fontWeight: 900,
                  lineHeight: 1,
                  color: '#FFFFFF',
                  letterSpacing: '-0.03em',
                }}
              >
                ${price.toLocaleString()}
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '14px 28px',
                  borderRadius: 18,
                  background: 'linear-gradient(135deg, #EF4444, #DC2626)',
                  color: '#FFFFFF',
                  fontFamily: FONT_MONO,
                  fontSize: 44,
                  fontWeight: 900,
                  boxShadow: '0 12px 32px rgba(239, 68, 68, 0.45)',
                  transform: `scale(${1 + pulse * 0.06})`,
                }}
              >
                <TrendingDown size={40} strokeWidth={3} />
                -${drop.toLocaleString()}
              </div>
              <div
                style={{
                  marginTop: 12,
                  fontFamily: FONT_SANS,
                  fontSize: 24,
                  fontWeight: 700,
                  color: COLORS.gold,
                }}
              >
                不到十个月 · 蒸发超两千多美元
              </div>
            </div>
          </div>

          <StampBadge
            text="暴跌 -$2,096"
            frame={f}
            delay={26}
            rotate={-9}
            fontSize={28}
            style={{ position: 'absolute', bottom: 38, left: 455 }}
          />
        </div>
      </AbsoluteFill>
    );
  }

  // Phase 3: Lively Gold Ring Card + Interactive Cursor Click + Impact Shake
  const f = localFrame - 96;
  const leftPop = snappySpring(f, 0, 270, 16);
  const rightPop = snappySpring(f, 12, 270, 16);
  const shake = getImpactShake(f, [34], 12);
  const bobLeft = Math.sin(frame * 0.2) * 7;
  const bobRight = Math.sin(frame * 0.2 + Math.PI) * 7;
  const cursorX = clampInterpolate(f, [18, 42], [180, -10]);
  const cursorY = clampInterpolate(f, [18, 42], [90, 0]);
  const clickRipple = f >= 42 ? clampInterpolate(f, [42, 58], [0.2, 2.2]) : 0;
  const clickOpacity = f >= 42 ? clampInterpolate(f, [42, 58], [0.8, 0]) : 0;

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        paddingBottom: 64,
      }}
    >
      <div
        style={{
          display: 'flex',
          gap: 36,
          alignItems: 'stretch',
          transform: `translate(${shake.x}px, ${shake.y}px)`,
        }}
      >
        {/* Left Card: Sparkling Gold Ring */}
        <div
          style={{
            width: 560,
            padding: '38px 42px',
            borderRadius: 26,
            backgroundColor: 'rgba(21, 23, 32, 0.94)',
            border: `2px solid rgba(245, 184, 65, ${0.38 + pulse * 0.35})`,
            boxShadow: '0 24px 60px rgba(0,0,0,0.5)',
            transform: `translateX(${(1 - leftPop) * -70}px) translateY(${bobLeft}px) rotate(${Math.sin(frame * 0.14) * 1.2}deg)`,
            opacity: leftPop,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div style={{ position: 'relative', width: 78, height: 78 }}>
              {/* Spinning dashed sparkle halo */}
              <div
                style={{
                  position: 'absolute',
                  inset: -6,
                  borderRadius: '50%',
                  border: '2px dashed rgba(245, 184, 65, 0.55)',
                  transform: `rotate(${frame * 3.5}deg)`,
                }}
              />
              <svg
                width="78"
                height="78"
                viewBox="0 0 72 72"
                style={{ transform: `scale(${1 + pulse * 0.12})` }}
              >
                <defs>
                  <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FFE58F" />
                    <stop offset="50%" stopColor="#F5B841" />
                    <stop offset="100%" stopColor="#B45309" />
                  </linearGradient>
                </defs>
                <circle cx="36" cy="41" r="20" fill="none" stroke="url(#ringGrad)" strokeWidth="9" />
                <polygon
                  points="36,8 46,19 36,26 26,19"
                  fill="#00E5FF"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
              </svg>
            </div>
            <div>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 16,
                  color: COLORS.gold,
                  letterSpacing: '0.08em',
                  fontWeight: 700,
                }}
              >
                ASSET #01 · 你的小金戒
              </div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 34, fontWeight: 900, color: '#FFFFFF' }}>
                年初高点购入饰金
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: 28,
              padding: '20px 24px',
              borderRadius: 16,
              backgroundColor: 'rgba(245, 184, 65, 0.1)',
              border: '1px solid rgba(245, 184, 65, 0.25)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span style={{ fontFamily: FONT_SANS, fontSize: 22, color: '#CBD5E1' }}>年初品牌金饰</span>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 38,
                fontWeight: 900,
                color: COLORS.gold,
              }}
            >
              ¥1,700+/g
            </span>
          </div>
        </div>

        {/* Right Card: Interactive Bill Audit */}
        <div
          style={{
            width: 560,
            padding: '38px 42px',
            borderRadius: 26,
            backgroundColor: 'rgba(21, 23, 32, 0.94)',
            border: `2px solid rgba(239, 68, 68, ${0.48 + pulse * 0.35})`,
            boxShadow: '0 24px 60px rgba(0,0,0,0.5)',
            transform: `translateX(${(1 - rightPop) * 70}px) translateY(${bobRight}px) rotate(${Math.cos(frame * 0.14) * 1.2}deg)`,
            opacity: rightPop,
            position: 'relative',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 24 }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 14,
                backgroundColor: 'rgba(239, 68, 68, 0.18)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `rotate(${Math.sin(frame * 0.3) * 8}deg)`,
              }}
            >
              <Calculator size={30} color="#F87171" />
            </div>
            <div>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 16,
                  color: '#F87171',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                }}
              >
                BILL AUDIT · 算账预警
              </div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 34, fontWeight: 900, color: '#FFFFFF' }}>
                现在还敢算账吗？
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, position: 'relative' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '14px 20px',
                borderRadius: 14,
                backgroundColor: 'rgba(255,255,255,0.05)',
                fontFamily: FONT_MONO,
                fontSize: 24,
              }}
            >
              <span style={{ color: '#94A3B8', fontFamily: FONT_SANS }}>11月最新金饰</span>
              <span style={{ color: '#00E5FF', fontWeight: 800 }}>¥1,080 / g</span>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '14px 20px',
                borderRadius: 14,
                backgroundColor: 'rgba(239, 68, 68, 0.16)',
                border: '1px solid rgba(239, 68, 68, 0.35)',
                fontFamily: FONT_MONO,
                fontSize: 24,
                transform: `scale(${f >= 42 && f < 48 ? 0.96 : 1 + pulse * 0.03})`,
              }}
            >
              <span style={{ color: '#FCA5A5', fontFamily: FONT_SANS }}>每克浮亏缩水</span>
              <span style={{ color: '#FF4D4F', fontWeight: 900 }}>-¥620+ / g</span>
            </div>

            {/* Interactive Cursor + Click Ripple */}
            {f >= 18 && (
              <div
                style={{
                  position: 'absolute',
                  right: 54,
                  bottom: 6,
                  transform: `translate(${cursorX}px, ${cursorY}px)`,
                }}
              >
                {clickOpacity > 0 && (
                  <div
                    style={{
                      position: 'absolute',
                      left: -14,
                      top: -14,
                      width: 34,
                      height: 34,
                      borderRadius: '50%',
                      border: '3px solid #F5B841',
                      transform: `scale(${clickRipple})`,
                      opacity: clickOpacity,
                    }}
                  />
                )}
                <MousePointer2 size={38} color="#0F172A" fill="#FFFFFF" strokeWidth={2.2} />
              </div>
            )}
          </div>

          <StampBadge
            text="还敢算吗？"
            frame={f}
            delay={34}
            rotate={-10}
            fontSize={28}
            color="#FFD166"
            bg="rgba(245, 184, 65, 0.18)"
            style={{ position: 'absolute', top: 20, right: 20 }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
