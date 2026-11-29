import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { FONT_MONO, FONT_SANS, FONT_SERIF } from '../theme';

const BARS_28 = [
  34, 58, 86, 52, 92, 70, 44, 88, 96, 62, 50, 90, 78, 56,
  98, 74, 48, 84, 92, 60, 76, 52, 86, 68, 44, 72, 54, 38,
];

export const Cover4x3: React.FC = () => {
  return (
    <AbsoluteFill style={{ width: 1600, height: 1200, background: '#FFD972', overflow: 'hidden' }}>
      {/* Full-bleed text-free 4:3 3D festive hero artwork */}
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

      {/* Smooth left-zone readability wash keeping right 54% 3D hero at 100% clarity */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(90deg, rgba(255, 232, 156, 0.76) 0%, rgba(255, 232, 156, 0.36) 38%, rgba(255, 255, 255, 0) 56%, rgba(255, 255, 255, 0) 100%)',
          pointerEvents: 'none',
        }}
      />

      <AbsoluteFill
        style={{
          padding: '44px 58px 28px 58px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {/* TOP STRIP */}
        <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 16 }}>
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
                boxShadow: '0 10px 26px rgba(154, 18, 24, 0.28)',
                color: '#FFFDF8',
                fontFamily: FONT_SANS,
                fontSize: 23,
                fontWeight: 900,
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
                gap: 8,
                padding: '10px 22px',
                borderRadius: 999,
                background: 'rgba(255, 253, 246, 0.94)',
                border: '2.5px solid #D92626',
                color: '#B8141E',
                fontFamily: FONT_SANS,
                fontSize: 23,
                fontWeight: 900,
                whiteSpace: 'nowrap',
              }}
            >
              <span>●</span>
              <span>120 BPM 红金喜庆 MV</span>
            </div>
          </div>

          {/* Tilted Rubber Stamp in clean left-center sky, clear of 3D hero */}
          <div
            style={{
              position: 'absolute',
              top: 118,
              left: 602,
              padding: '10px 24px',
              borderRadius: 16,
              border: '5px solid #D92626',
              background: 'rgba(255, 250, 232, 0.96)',
              boxShadow: '0 12px 28px rgba(184, 20, 30, 0.28)',
              transform: 'rotate(9deg)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              zIndex: 10,
            }}
          >
            <span
              style={{
                fontFamily: FONT_SERIF,
                fontSize: 35,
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

        {/* LEFT EDITORIAL POWER COLUMN (Width ~730px; Right 52% unobstructed for 3D Hero) */}
        <div
          style={{
            width: 740,
            display: 'flex',
            flexDirection: 'column',
            gap: 22,
            marginTop: -10,
          }}
        >
          {/* Stacked 2-Line Ultra-High-CTR Hook ("听完这首歌 / 国考就上岸!") */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 110,
                fontWeight: 900,
                lineHeight: 1.02,
                letterSpacing: '0.03em',
                color: '#8B0E16',
                WebkitTextStroke: '7px #FFFDF8',
                paintOrder: 'stroke fill',
                filter: 'drop-shadow(0 7px 0 rgba(122,12,20,0.36))',
                whiteSpace: 'nowrap',
              }}
            >
              听完这首歌
            </span>

            <div
              style={{
                width: 'fit-content',
                padding: '10px 42px 16px 42px',
                borderRadius: 26,
                background: 'linear-gradient(90deg, #B8141E 0%, #E63928 50%, #B8141E 100%)',
                border: '5px solid #FFFDF8',
                boxShadow: '0 12px 0 #7A0C14, 0 24px 48px rgba(154,18,24,0.38)',
                transform: 'rotate(-1.8deg)',
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  fontFamily: FONT_SERIF,
                  fontSize: 112,
                  fontWeight: 900,
                  lineHeight: 1.02,
                  letterSpacing: '0.06em',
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
          </div>

          {/* Play Action CTA Row */}
          <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 4 }}>
            <div
              style={{
                display: 'inline-flex',
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                padding: '10px 28px',
                borderRadius: 999,
                background: '#FFFDF8',
                border: '3.5px solid #D92626',
                boxShadow: '0 10px 24px rgba(184, 20, 30, 0.22)',
                transform: 'rotate(-1.5deg)',
                color: '#D92626',
                fontFamily: FONT_SANS,
                fontSize: 36,
                fontWeight: 900,
                whiteSpace: 'nowrap',
              }}
            >
              <span
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  background: '#D92626',
                  color: '#FFF7CC',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 20,
                  paddingLeft: 4,
                }}
              >
                ▶
              </span>
              <span>点开直接接好运 🧧</span>
            </div>
          </div>

          {/* Dual Compact Frosted Red-Gold Glass KPI Cards */}
          <div style={{ display: 'flex', flexDirection: 'row', gap: 18, width: 690 }}>
            {[
              { tag: '🎧 听歌接 Buff', main: '会猜 100% 全对', sub: '图推看穿 · 申论踩满点' },
              { tag: '👑 2027 必胜', main: '笔试 NO.1 进面', sub: '锦鲤护体 · 一战成公' },
            ].map((card) => (
              <div
                key={card.tag}
                style={{
                  flex: 1,
                  padding: '18px 22px',
                  borderRadius: 20,
                  background: 'rgba(130, 12, 18, 0.88)',
                  backdropFilter: 'blur(16px)',
                  border: '2.5px solid rgba(255, 224, 120, 0.72)',
                  boxShadow: '0 14px 34px rgba(60, 4, 8, 0.34)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <span style={{ fontFamily: FONT_SANS, fontSize: 19, fontWeight: 800, color: '#FFE5B4', whiteSpace: 'nowrap' }}>
                  {card.tag}
                </span>
                <span style={{ fontFamily: FONT_SANS, fontSize: 30, fontWeight: 900, color: '#FFD65A', whiteSpace: 'nowrap' }}>
                  {card.main}
                </span>
                <span style={{ fontFamily: FONT_SANS, fontSize: 17, fontWeight: 700, color: '#FFF6E8', opacity: 0.92, whiteSpace: 'nowrap' }}>
                  {card.sub}
                </span>
              </div>
            ))}
          </div>

          {/* Blessing Shield Takeaway Pill */}
          <div
            style={{
              width: 'fit-content',
              padding: '12px 26px',
              borderRadius: 14,
              background: 'rgba(255, 253, 246, 0.94)',
              border: '2.5px solid #D92626',
              color: '#8B0E16',
              fontFamily: FONT_SANS,
              fontSize: 25,
              fontWeight: 900,
              boxShadow: '0 10px 24px rgba(154, 18, 24, 0.16)',
              whiteSpace: 'nowrap',
            }}
          >
            ✨ 鸿运当头 · 下笔如飞 · 上岸喜讯马上来！
          </div>
        </div>

        {/* BOTTOM FULL-WIDTH ANCHOR */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div
            style={{
              height: 54,
              borderRadius: 14,
              background: 'linear-gradient(90deg, #FDE047 0%, #FACC15 50%, #F59E0B 100%)',
              border: '2.5px solid #FFFDF8',
              boxShadow: '0 10px 26px rgba(0, 0, 0, 0.24)',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#5C0B0E',
              fontFamily: FONT_SANS,
              fontSize: 28,
              fontWeight: 900,
              letterSpacing: '0.08em',
              whiteSpace: 'nowrap',
            }}
          >
            🔥 祝 2027 全体国考考生：听完这首歌，一战成公稳上岸 🔥
          </div>

          <div
            style={{
              height: 24,
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: 8,
              padding: '0 12px',
            }}
          >
            {BARS_28.map((h, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: `${Math.max(22, h)}%`,
                  borderTopLeftRadius: 4,
                  borderTopRightRadius: 4,
                  background: 'linear-gradient(180deg, #B8141E 0%, #E63928 55%, #FF6B35 100%)',
                }}
              />
            ))}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
