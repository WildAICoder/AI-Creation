import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { Music, ShieldCheck, TrendingDown, Zap } from 'lucide-react';
import { COLORS, FONT_MONO, FONT_SANS } from '../theme';

const SPECTRUM_3X4 = [
  24, 42, 60, 82, 66, 90, 96, 74, 52, 68, 86, 98, 76, 58, 88, 94, 70, 52, 80,
  66, 48, 38, 56, 42,
];

export const Cover3x4: React.FC = () => {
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
        width: 1200,
        height: 1600,
        backgroundColor: '#0A0B12',
        overflow: 'hidden',
        fontFamily: FONT_SANS,
      }}
    >
      <style>{fontCss}</style>

      {/* Full-Bleed High-Impact 3D Pop-Art Hero Illustration */}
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

      {/* Strategic Readability Vignettes (keeps center 3D hero 100% vibrant!) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(8,9,16,0.72) 0%, rgba(8,9,16,0.28) 28%, rgba(8,9,16,0.0) 44%, rgba(8,9,16,0.0) 68%, rgba(8,9,16,0.88) 88%, rgba(8,9,16,0.97) 100%)',
        }}
      />

      {/* Subtle Tech Grid Overlay in Top Sky */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 560,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'linear-gradient(180deg, black 30%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(180deg, black 30%, transparent 100%)',
        }}
      />

      {/* Poster Foreground Layer */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          height: '100%',
          padding: '48px 56px 38px 56px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {/* TOP SECTION: Eyebrow Pills + Giant Magazine Headline (fits cleanly in top 34% dark sky!) */}
        <div>
          {/* Top Badges Row */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 24,
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 22px',
                borderRadius: 999,
                background: 'linear-gradient(135deg, rgba(139,92,246,0.45), rgba(236,72,153,0.45))',
                border: '1.5px solid rgba(244, 114, 182, 0.7)',
                backdropFilter: 'blur(10px)',
                color: '#FFFFFF',
                fontSize: 24,
                fontWeight: 900,
                boxShadow: '0 8px 24px rgba(236, 72, 153, 0.3)',
              }}
            >
              <Music size={22} color="#FDE047" />
              126 BPM 甜妹放克洗脑 MV
            </div>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 22px',
                borderRadius: 999,
                backgroundColor: 'rgba(15, 18, 28, 0.72)',
                border: '1.5px solid rgba(245, 184, 65, 0.55)',
                backdropFilter: 'blur(10px)',
                fontFamily: FONT_MONO,
                fontSize: 22,
                fontWeight: 800,
                color: COLORS.goldGlow,
              }}
            >
              <span
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: '50%',
                  backgroundColor: '#EF4444',
                  boxShadow: '0 0 12px #EF4444',
                }}
              />
              2026 黄金大跳水
            </div>
          </div>

          {/* Massive 2-Line Viral Headline */}
          <div style={{ position: 'relative' }}>
            <div
              style={{
                fontSize: 122,
                fontWeight: 900,
                lineHeight: 1.06,
                letterSpacing: '-0.02em',
                display: 'flex',
                alignItems: 'baseline',
                whiteSpace: 'nowrap',
              }}
            >
              <span
                style={{
                  color: '#FFFFFF',
                  textShadow:
                    '0 10px 32px rgba(0, 0, 0, 0.85), 0 4px 0 rgba(15, 23, 42, 0.9)',
                }}
              >
                黄金狂掉
              </span>
              <span
                style={{
                  display: 'inline-block',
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
                2000+刀!
              </span>
            </div>

            {/* Second Row: Hook Pill + Slammed Red -37% Rubber Stamp */}
            <div
              style={{
                marginTop: 22,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <span
                  style={{
                    fontSize: 50,
                    fontWeight: 900,
                    color: '#F8FAFC',
                    textShadow: '0 4px 18px rgba(0,0,0,0.8)',
                  }}
                >
                  你的金饰
                </span>
                <span
                  style={{
                    padding: '8px 28px 10px 28px',
                    borderRadius: 18,
                    background: 'linear-gradient(135deg, #EF4444 0%, #EC4899 100%)',
                    color: '#FFFFFF',
                    fontSize: 50,
                    fontWeight: 900,
                    transform: 'rotate(-2deg)',
                    boxShadow: '0 14px 36px rgba(239, 68, 68, 0.55)',
                    border: '2px solid rgba(255,255,255,0.28)',
                  }}
                >
                  还敢算账吗？
                </span>
              </div>

              {/* Tilted Dramatic Rubber Stamp */}
              <div
                style={{
                  padding: '10px 24px',
                  borderRadius: 16,
                  border: '5px solid #FF4D4F',
                  backgroundColor: 'rgba(239, 68, 68, 0.25)',
                  color: '#FF7875',
                  fontSize: 40,
                  fontWeight: 900,
                  transform: 'rotate(7deg)',
                  boxShadow: '0 12px 32px rgba(239, 68, 68, 0.4)',
                  backdropFilter: 'blur(6px)',
                  whiteSpace: 'nowrap',
                }}
              >
                回撤 -37%
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM SECTION: Sleek Frosted Glass Data Dock + Catchy Yellow Hook Ribbon + Equalizer */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {/* Glassmorphic Viral KPI Bar */}
          <div
            style={{
              padding: '22px 28px',
              borderRadius: 26,
              backgroundColor: 'rgba(13, 15, 24, 0.78)',
              border: '1.5px solid rgba(255, 255, 255, 0.16)',
              backdropFilter: 'blur(18px)',
              boxShadow: '0 20px 56px rgba(0, 0, 0, 0.65)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            {/* Metric 1: International Gold */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 17,
                  fontWeight: 700,
                  color: '#94A3B8',
                  letterSpacing: '0.06em',
                }}
              >
                国际现货 · 1.29 → 11.20
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 32,
                    fontWeight: 800,
                    color: COLORS.gold,
                    textDecoration: 'line-through',
                    opacity: 0.75,
                  }}
                >
                  $5,598
                </span>
                <TrendingDown size={28} color="#EF4444" strokeWidth={3} />
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 44,
                    fontWeight: 900,
                    color: '#FFFFFF',
                  }}
                >
                  $3,502
                </span>
              </div>
            </div>

            <div style={{ width: 2, height: 68, backgroundColor: 'rgba(255,255,255,0.14)' }} />

            {/* Metric 2: Retail Brand Gold */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 17,
                  fontWeight: 700,
                  color: '#00E5FF',
                  letterSpacing: '0.06em',
                }}
              >
                品牌金饰 · 每克狂掉 600+
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 30,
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
                    fontSize: 44,
                    fontWeight: 900,
                    color: '#00E5FF',
                  }}
                >
                  ¥1,080
                </span>
              </div>
            </div>

            <div style={{ width: 2, height: 68, backgroundColor: 'rgba(255,255,255,0.14)' }} />

            {/* Metric 3: Risk Rule Pill */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 6,
                padding: '10px 18px',
                borderRadius: 16,
                background: 'linear-gradient(135deg, rgba(0,229,255,0.16), rgba(139,92,246,0.24))',
                border: '1px solid rgba(0,229,255,0.45)',
              }}
            >
              <ShieldCheck size={28} color="#00E5FF" strokeWidth={2.6} />
              <span style={{ fontSize: 22, fontWeight: 900, color: '#FFFFFF' }}>风控第一条</span>
            </div>
          </div>

          {/* High-Contrast Electric Yellow Catchphrase Ribbon */}
          <div
            style={{
              height: 58,
              borderRadius: 16,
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
                fontSize: 27,
                fontWeight: 900,
                color: '#0F172A',
                letterSpacing: '0.06em',
              }}
            >
              <Zap size={24} fill="#0F172A" />
              掉·掉·掉 · 跳·跳·跳 · 飙·飙·飙 · 少·少·少
            </span>
            <span style={{ fontSize: 22, fontWeight: 900, color: '#7C2D12' }}>
              黄金能避险 · 避不了上头
            </span>
          </div>

          {/* Signature Neon Spectrum Strip */}
          <div style={{ height: 28, display: 'flex', alignItems: 'flex-end', gap: 9 }}>
            {SPECTRUM_3X4.map((v, i) => {
              const ratio = i / (SPECTRUM_3X4.length - 1);
              const color =
                ratio < 0.34 ? '#FACC15' : ratio < 0.67 ? '#EF4444' : '#00E5FF';
              return (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    height: Math.round(6 + (v / 100) * 22),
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
