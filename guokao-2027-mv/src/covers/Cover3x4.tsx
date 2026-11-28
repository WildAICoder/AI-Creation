import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { FONT_MONO, FONT_SANS, FONT_SERIF } from '../theme';

const BARS_24 = [38, 62, 85, 52, 94, 74, 46, 88, 98, 66, 54, 92, 80, 58, 96, 72, 48, 84, 90, 60, 76, 50, 68, 42];

export const Cover3x4: React.FC = () => {
  return (
    <AbsoluteFill style={{ width: 1200, height: 1600, background: '#FFD972', overflow: 'hidden' }}>
      {/* Full-bleed text-free 3D festive hero artwork */}
      <Img
        src={staticFile('hero-3x4.jpg')}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />

      {/* Subtle warm top & bottom readability glow (keeps 3D hero center 100% vibrant) */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(255, 232, 158, 0.56) 0%, rgba(255, 232, 158, 0.16) 30%, rgba(255, 255, 255, 0) 42%, rgba(255, 255, 255, 0) 72%, rgba(92, 8, 12, 0.58) 100%)',
          pointerEvents: 'none',
        }}
      />

      <AbsoluteFill
        style={{
          padding: '42px 52px 30px 52px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {/* TOP SAFE ZONE (~35%): Eyebrows + High-CTR 2-Line Hook + Play CTA & Stamp */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Row 1: Top Eyebrow Pills */}
          <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <div
              style={{
                display: 'inline-flex',
                flexDirection: 'row',
                alignItems: 'center',
                gap: 10,
                padding: '10px 24px',
                borderRadius: 999,
                background: 'linear-gradient(90deg, #B8141E 0%, #D92626 100%)',
                border: '2.5px solid #FFF7CC',
                boxShadow: '0 10px 26px rgba(154, 18, 24, 0.30)',
                color: '#FFFDF8',
                fontFamily: FONT_SANS,
                fontSize: 24,
                fontWeight: 900,
                letterSpacing: '0.04em',
                whiteSpace: 'nowrap',
              }}
            >
              <span>🎵</span>
              <span>2027 国考上岸好运神曲</span>
            </div>

            <div
              style={{
                display: 'inline-flex',
                flexDirection: 'row',
                alignItems: 'center',
                gap: 10,
                padding: '10px 24px',
                borderRadius: 999,
                background: 'rgba(255, 253, 246, 0.94)',
                border: '2.5px solid #D92626',
                boxShadow: '0 8px 20px rgba(154, 18, 24, 0.18)',
                color: '#B8141E',
                fontFamily: FONT_SANS,
                fontSize: 24,
                fontWeight: 900,
                whiteSpace: 'nowrap',
              }}
            >
              <span style={{ color: '#D92626' }}>●</span>
              <span>120 BPM 红金喜庆 MV</span>
            </div>
          </div>

          {/* Row 2: Line 1 Strong Curiosity / Action Hook ("听完这首歌") */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 18,
              marginTop: 4,
            }}
          >
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 118,
                fontWeight: 900,
                lineHeight: 1.02,
                letterSpacing: '0.04em',
                color: '#8B0E16',
                WebkitTextStroke: '7px #FFFDF8',
                paintOrder: 'stroke fill',
                filter: 'drop-shadow(0 7px 0 rgba(122,12,20,0.38))',
                whiteSpace: 'nowrap',
              }}
            >
              听完这首歌
            </span>

            {/* Tilted Red Rubber Stamp tucked beside Line 1 */}
            <div
              style={{
                padding: '8px 20px',
                borderRadius: 14,
                border: '4.5px solid #D92626',
                background: 'rgba(255, 250, 232, 0.96)',
                boxShadow: '0 10px 24px rgba(184, 20, 30, 0.26)',
                transform: 'rotate(8deg)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <span
                style={{
                  fontFamily: FONT_SERIF,
                  fontSize: 34,
                  fontWeight: 900,
                  color: '#D92626',
                  letterSpacing: '0.06em',
                  whiteSpace: 'nowrap',
                  lineHeight: 1.05,
                }}
              >
                逢考必过
              </span>
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 16,
                  fontWeight: 900,
                  color: '#9A3412',
                  letterSpacing: '0.1em',
                  whiteSpace: 'nowrap',
                }}
              >
                2027 稳进面
              </span>
            </div>
          </div>

          {/* Row 3: MASSIVE PAYOFF BANNER ("国考就上岸!") + Play Button Hook */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 14,
              marginTop: -2,
            }}
          >
            <div
              style={{
                padding: '12px 54px 18px 54px',
                borderRadius: 30,
                background: 'linear-gradient(90deg, #B8141E 0%, #E63928 50%, #B8141E 100%)',
                border: '5.5px solid #FFFDF8',
                boxShadow: '0 12px 0 #7A0C14, 0 26px 50px rgba(154,18,24,0.40)',
                transform: 'rotate(-1.8deg)',
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  fontFamily: FONT_SERIF,
                  fontSize: 136,
                  fontWeight: 900,
                  lineHeight: 1.02,
                  letterSpacing: '0.07em',
                  whiteSpace: 'nowrap',
                  background: 'linear-gradient(180deg, #FFFFFF 0%, #FFF3B0 45%, #FFD65A 100%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  textShadow: 'none',
                  filter: 'drop-shadow(0 6px 0 rgba(107,10,16,0.92))',
                }}
              >
                国考就上岸!
              </span>
            </div>

            {/* Play Action Hook Pill */}
            <div
              style={{
                display: 'inline-flex',
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                padding: '10px 30px',
                borderRadius: 999,
                background: '#FFFDF8',
                border: '3px solid #D92626',
                boxShadow: '0 10px 24px rgba(154, 18, 24, 0.22)',
                color: '#B8141E',
                fontFamily: FONT_SANS,
                fontSize: 32,
                fontWeight: 900,
                whiteSpace: 'nowrap',
              }}
            >
              <span
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  background: '#D92626',
                  color: '#FFF7CC',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 18,
                  paddingLeft: 3,
                }}
              >
                ▶
              </span>
              <span>点开接 2027 锦鲤好运 · 一战成公 🧧</span>
            </div>
          </div>
        </div>

        {/* MIDDLE ~42%: 100% OPEN UNOBSTRUCTED 3D HERO ZONE */}
        <div style={{ flex: 1 }} />

        {/* BOTTOM DOCK: Frosted Red-Gold Glass KPI Card + Electric Gold Ribbon + Spectrum */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div
            style={{
              padding: '20px 28px',
              borderRadius: 24,
              background: 'rgba(130, 12, 18, 0.86)',
              backdropFilter: 'blur(16px)',
              border: '2.5px solid rgba(255, 224, 120, 0.72)',
              boxShadow: '0 18px 46px rgba(60, 4, 8, 0.45)',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 18,
            }}
          >
            {[
              { label: '听完 Buff', val: '欧气 +999%', icon: '🎧' },
              { label: '答题手感', val: '会猜全对 ✓', icon: '🎯' },
              { label: '锁定目标', val: '笔试 NO.1', icon: '👑' },
            ].map((kpi, idx) => (
              <div
                key={kpi.label}
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 4,
                  borderRight: idx < 2 ? '1.5px solid rgba(255, 224, 120, 0.30)' : 'none',
                  paddingRight: idx < 2 ? 14 : 0,
                }}
              >
                <span style={{ fontFamily: FONT_SANS, fontSize: 20, fontWeight: 700, color: '#FFE5B4', whiteSpace: 'nowrap' }}>
                  {kpi.icon} {kpi.label}
                </span>
                <span
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 33,
                    fontWeight: 900,
                    color: '#FFD65A',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {kpi.val}
                </span>
              </div>
            ))}
          </div>

          <div
            style={{
              height: 62,
              borderRadius: 16,
              background: 'linear-gradient(90deg, #FDE047 0%, #FACC15 50%, #F59E0B 100%)',
              border: '2.5px solid #FFFDF8',
              boxShadow: '0 10px 28px rgba(0, 0, 0, 0.28)',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#5C0B0E',
              fontFamily: FONT_SANS,
              fontSize: 30,
              fontWeight: 900,
              letterSpacing: '0.06em',
              whiteSpace: 'nowrap',
            }}
          >
            🔥 听完这首歌 · 评论区接好运 · 上岸喜讯马上来 🔥
          </div>

          <div
            style={{
              height: 28,
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: 8,
              padding: '0 12px',
            }}
          >
            {BARS_24.map((h, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: `${Math.max(24, h)}%`,
                  borderTopLeftRadius: 5,
                  borderTopRightRadius: 5,
                  background: 'linear-gradient(180deg, #FFF3B0 0%, #FFD65A 45%, #E63928 100%)',
                }}
              />
            ))}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
