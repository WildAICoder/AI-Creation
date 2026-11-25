import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { Music, ShieldCheck, TrendingDown, Zap } from 'lucide-react';
import { COLORS, FONT_MONO, FONT_SANS } from '../theme';

const SPECTRUM_4X3 = [
  24, 40, 58, 78, 90, 68, 94, 82, 58, 74, 92, 98, 76, 62, 86, 92, 74, 56, 84,
  94, 72, 54, 70, 80, 62, 46, 58, 38,
];

export const Cover4x3: React.FC = () => {
  const fontCss = `
    @font-face {
      font-family: 'NotoSansSC';
      src: url('${staticFile('fonts/NotoSansSC-VF.ttf')}') format('truetype');
      font-weight: 100 900;
      font-style: normal;
      font-display: block;
    }
    @font-face {
      font-family: 'CascadiaCode';
      src: url('${staticFile('fonts/CascadiaCode.ttf')}') format('truetype');
      font-weight: 200 900;
      font-style: normal;
      font-display: block;
    }
    * { box-sizing: border-box; }
  `;

  return (
    <AbsoluteFill
      style={{
        width: 1600,
        height: 1200,
        backgroundColor: '#0A0B12',
        overflow: 'hidden',
        fontFamily: FONT_SANS,
      }}
    >
      <style>{fontCss}</style>

      {/* Full-Bleed High-Impact 3D Hero Illustration (Right 54% pops at full vividness!) */}
      <Img
        src={staticFile('hero-4x3.jpg')}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />

      {/* Left-Side Readability Feather + Subtle Bottom Edge Anchor */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(90deg, rgba(8,9,16,0.82) 0%, rgba(8,9,16,0.52) 44%, rgba(8,9,16,0.06) 62%, transparent 100%), linear-gradient(180deg, rgba(8,9,16,0.35) 0%, transparent 18%, transparent 80%, rgba(8,9,16,0.88) 100%)',
        }}
      />

      {/* Subtle Tech Grid on Left Half */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: 0,
          width: 900,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.036) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.036) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'linear-gradient(90deg, black 45%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(90deg, black 45%, transparent 100%)',
        }}
      />

      {/* Main Content Container */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          height: '100%',
          padding: '48px 64px 36px 64px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {/* Top Row: Eyebrow Badges */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 22px',
                borderRadius: 999,
                background:
                  'linear-gradient(135deg, rgba(139,92,246,0.48), rgba(236,72,153,0.48))',
                border: '1.5px solid rgba(244, 114, 182, 0.72)',
                backdropFilter: 'blur(10px)',
                color: '#FFFFFF',
                fontSize: 22,
                fontWeight: 900,
                boxShadow: '0 8px 24px rgba(236, 72, 153, 0.3)',
              }}
            >
              <Music size={20} color="#FDE047" />
              126 BPM 甜妹放克洗脑 MV
            </div>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 9,
                padding: '10px 20px',
                borderRadius: 999,
                backgroundColor: 'rgba(15, 18, 28, 0.72)',
                border: '1.5px solid rgba(245, 184, 65, 0.5)',
                fontFamily: FONT_MONO,
                fontSize: 20,
                fontWeight: 800,
                color: COLORS.goldGlow,
              }}
            >
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  backgroundColor: '#EF4444',
                  boxShadow: '0 0 12px #EF4444',
                }}
              />
              CODE MOTION MV
            </div>
          </div>

          {/* Slammed Red -37% Stamp in Top-Right Open Corner */}
          <div
            style={{
              padding: '10px 26px',
              borderRadius: 16,
              border: '5px solid #FF4D4F',
              backgroundColor: 'rgba(18, 12, 20, 0.72)',
              color: '#FF6B6B',
              fontSize: 38,
              fontWeight: 900,
              transform: 'rotate(7deg)',
              boxShadow: '0 12px 34px rgba(239, 68, 68, 0.42)',
              backdropFilter: 'blur(8px)',
            }}
          >
            回撤 -37%
          </div>
        </div>

        {/* Center-Left Editorial Power Column (leaves Right 50% completely open for 3D Hero!) */}
        <div
          style={{
            width: 720,
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
            marginTop: -12,
          }}
        >
          {/* Massive 2-Line Magazine Title */}
          <div
            style={{
              fontSize: 118,
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
            }}
          >
            <div
              style={{
                color: '#FFFFFF',
                textShadow:
                  '0 12px 36px rgba(0, 0, 0, 0.85), 0 4px 0 rgba(15, 23, 42, 0.9)',
              }}
            >
              黄金大跳水
            </div>
            <div
              style={{
                display: 'inline-block',
                fontSize: 106,
                whiteSpace: 'nowrap',
                background:
                  'linear-gradient(180deg, #FFFCE0 0%, #FFE066 38%, #F59E0B 78%, #F97316 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                textShadow: 'none',
                filter:
                  'drop-shadow(0 5px 0 rgba(10, 12, 22, 0.95)) drop-shadow(0 0 28px rgba(250, 204, 21, 0.65))',
              }}
            >
              狂掉2000+刀!
            </div>
          </div>

          {/* Cheeky Sub-Hook Row */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <span
              style={{
                fontSize: 44,
                fontWeight: 900,
                color: '#F8FAFC',
                textShadow: '0 4px 18px rgba(0,0,0,0.8)',
              }}
            >
              你的金饰
            </span>
            <span
              style={{
                padding: '7px 26px 9px 26px',
                borderRadius: 16,
                background: 'linear-gradient(135deg, #EF4444 0%, #EC4899 100%)',
                color: '#FFFFFF',
                fontSize: 44,
                fontWeight: 900,
                transform: 'rotate(-2deg)',
                boxShadow: '0 14px 36px rgba(239, 68, 68, 0.52)',
                border: '2px solid rgba(255,255,255,0.28)',
              }}
            >
              还敢算账吗？
            </span>
          </div>

          {/* Clean Dual Frosted Glass KPI Cards */}
          <div style={{ display: 'flex', gap: 18, marginTop: 4, width: 676 }}>
            <div
              style={{
                flex: 1,
                padding: '20px 24px',
                borderRadius: 22,
                backgroundColor: 'rgba(13, 15, 24, 0.8)',
                border: '1.5px solid rgba(245, 184, 65, 0.45)',
                backdropFilter: 'blur(16px)',
                boxShadow: '0 16px 40px rgba(0, 0, 0, 0.5)',
              }}
            >
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 16,
                  fontWeight: 700,
                  color: COLORS.gold,
                  marginBottom: 6,
                }}
              >
                国际金价 · 蒸发 -$2,096
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 28,
                    fontWeight: 800,
                    color: '#94A3B8',
                    textDecoration: 'line-through',
                  }}
                >
                  $5,598
                </span>
                <TrendingDown size={24} color="#EF4444" strokeWidth={3} />
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 40,
                    fontWeight: 900,
                    color: '#FFFFFF',
                  }}
                >
                  $3,502
                </span>
              </div>
            </div>

            <div
              style={{
                flex: 1,
                padding: '20px 24px',
                borderRadius: 22,
                backgroundColor: 'rgba(13, 15, 24, 0.8)',
                border: '1.5px solid rgba(0, 229, 255, 0.48)',
                backdropFilter: 'blur(16px)',
                boxShadow: '0 16px 40px rgba(0, 0, 0, 0.5)',
              }}
            >
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 16,
                  fontWeight: 700,
                  color: '#00E5FF',
                  marginBottom: 6,
                }}
              >
                品牌金饰 · 每克掉 600+
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 28,
                    fontWeight: 800,
                    color: '#94A3B8',
                    textDecoration: 'line-through',
                  }}
                >
                  ¥1,700+
                </span>
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 40,
                    fontWeight: 900,
                    color: '#00E5FF',
                  }}
                >
                  ¥1,080
                </span>
              </div>
            </div>
          </div>

          {/* Quote Callout Pill */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 14,
              alignSelf: 'flex-start',
              padding: '14px 26px',
              borderRadius: 18,
              background:
                'linear-gradient(135deg, rgba(37,99,235,0.34), rgba(124,58,237,0.38))',
              border: '1.5px solid rgba(0, 229, 255, 0.5)',
              backdropFilter: 'blur(12px)',
            }}
          >
            <ShieldCheck size={30} color="#00E5FF" strokeWidth={2.6} />
            <span style={{ fontSize: 28, fontWeight: 900, color: '#FFFFFF' }}>
              黄金能避险，避不了你上头的险
            </span>
          </div>
        </div>

        {/* Bottom Anchor: Electric Yellow Hook Strip + Equalizer */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div
            style={{
              height: 54,
              borderRadius: 15,
              background: 'linear-gradient(90deg, #FDE047 0%, #FACC15 55%, #F59E0B 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 26px',
              boxShadow: '0 10px 30px rgba(250, 204, 21, 0.35)',
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                fontSize: 25,
                fontWeight: 900,
                color: '#0F172A',
                letterSpacing: '0.08em',
              }}
            >
              <Zap size={24} fill="#0F172A" />
              掉·掉·掉 · 跳·跳·跳 · 飙·飙·飙 · 少·少·少
            </span>
            <span style={{ fontSize: 21, fontWeight: 900, color: '#7C2D12' }}>
              别追高 · 别乱抄 · 守住仓位第一条
            </span>
          </div>

          <div style={{ height: 26, display: 'flex', alignItems: 'flex-end', gap: 10 }}>
            {SPECTRUM_4X3.map((v, i) => {
              const ratio = i / (SPECTRUM_4X3.length - 1);
              const color =
                ratio < 0.34 ? '#FACC15' : ratio < 0.67 ? '#EF4444' : '#00E5FF';
              return (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    height: Math.round(6 + (v / 100) * 20),
                    borderRadius: 4,
                    backgroundColor: color,
                    boxShadow: `0 0 10px ${color}88`,
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
