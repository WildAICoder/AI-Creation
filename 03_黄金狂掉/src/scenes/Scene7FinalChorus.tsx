import React from 'react';
import { AbsoluteFill } from 'remotion';
import { ShieldCheck } from 'lucide-react';
import {
  COLORS,
  FONT_MONO,
  FONT_SANS,
  FPS,
  getBeatPulse,
  snappySpring,
} from '../theme';

interface SceneProps {
  frame: number;
  localFrame: number;
}

export const Scene7FinalChorus: React.FC<SceneProps> = ({ frame, localFrame }) => {
  const pulse = getBeatPulse(frame);
  const t = localFrame / FPS; // relative to 86.10s

  // Part 1: Jumping Squash-and-Stretch 3D Cube + Rotating Speed Rays + Orbiting Ring!
  if (t < 1.8) {
    const pop = snappySpring(localFrame, 0, 320, 13);
    const jumpY = -pulse * 32;
    const squashX = 1 + pulse * 0.08;
    const stretchY = 1 - pulse * 0.05;
    const rot = Math.sin(localFrame * 0.35) * 10;

    return (
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          paddingBottom: 60,
          overflow: 'hidden',
        }}
      >
        {/* Rotating Comic Burst Speed Lines */}
        <div
          style={{
            position: 'absolute',
            width: 1400,
            height: 1400,
            transform: `rotate(${localFrame * 2.2}deg) scale(${0.92 + pulse * 0.14})`,
            opacity: 0.14 + pulse * 0.12,
          }}
        >
          <svg width="1400" height="1400" viewBox="0 0 1400 1400">
            {Array.from({ length: 18 }).map((_, i) => (
              <polygon
                key={i}
                points="700,700 668,0 732,0"
                fill="#F59E0B"
                transform={`rotate(${i * 20} 700 700)`}
              />
            ))}
          </svg>
        </div>

        {/* Orbiting Neon Ring */}
        <div
          style={{
            position: 'absolute',
            width: 490 + pulse * 60,
            height: 490 + pulse * 60,
            borderRadius: '50%',
            border: '3px dashed rgba(245, 184, 65, 0.55)',
            transform: `rotate(${-localFrame * 3.5}deg)`,
          }}
        />

        <div
          style={{
            transform: `translateY(${jumpY}px) scaleX(${(0.65 + pop * 0.35) * squashX}) scaleY(${(0.65 + pop * 0.35) * stretchY}) rotate(${rot}deg)`,
            filter: `drop-shadow(0 28px ${60 + pulse * 30}px rgba(239, 68, 68, 0.55))`,
          }}
        >
          <svg width="430" height="450" viewBox="0 0 420 440">
            <polygon points="210,46 370,130 210,214 50,130" fill="#F59E0B" stroke="#12131A" strokeWidth="4" />
            <polygon points="50,130 210,214 210,388 50,304" fill="#DF5A3F" stroke="#12131A" strokeWidth="4" />
            <polygon points="370,130 210,214 210,388 370,304" fill="#1E202B" stroke="#12131A" strokeWidth="4" />
            <text
              x="128"
              y="286"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily={FONT_SANS}
              fontSize="102"
              fontWeight="900"
              transform="skewY(26) translate(0, -64)"
            >
              掉
            </text>
            <text
              x="292"
              y="282"
              textAnchor="middle"
              fill="#F5B841"
              fontFamily={FONT_MONO}
              fontSize="50"
              fontWeight="900"
              transform="skewY(-26) translate(0, 140)"
            >
              DROP
            </text>
          </svg>
        </div>
      </AbsoluteFill>
    );
  }

  // Part 2: 4 Disco-Sequencer Evidence Cards pulsing sequentially on every beat!
  if (t < 4.0) {
    const f = localFrame - Math.round(1.8 * FPS);
    const activeBeatCard = Math.floor(f / 14) % 4;
    const items = [
      { id: 'FACT #1', title: '高点 $5,598', desc: '1月29日历史顶峰' },
      { id: 'FACT #2', title: '低点 $3,502', desc: '11月20日砸出新低' },
      { id: 'FACT #3', title: '回撤 -37%', desc: '单周连破五道关口' },
      { id: 'FACT #4', title: '金饰 ¥1,080', desc: '别被情绪牵着跑' },
    ];
    return (
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          paddingBottom: 60,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 36,
          }}
        >
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 68,
              fontWeight: 900,
              color: COLORS.gold,
              letterSpacing: '0.04em',
              textShadow: '0 8px 34px rgba(245, 184, 65, 0.45)',
              transform: `scale(${1 + pulse * 0.06}) rotate(${Math.sin(frame * 0.4) * 1.8}deg)`,
            }}
          >
            ⚠️ 别被心情牵着跑
          </div>

          <div style={{ display: 'flex', gap: 24 }}>
            {items.map((it, i) => {
              const pop = snappySpring(f, i * 3, 300, 15);
              const isLit = i === activeBeatCard;
              const bob = Math.sin(frame * 0.32 + i * 1.5) * 6;
              return (
                <div
                  key={i}
                  style={{
                    width: 344,
                    padding: '28px 26px',
                    borderRadius: 22,
                    backgroundColor: isLit
                      ? 'rgba(223, 90, 63, 0.28)'
                      : 'rgba(28, 22, 24, 0.92)',
                    border: isLit
                      ? '2.5px solid #FFD166'
                      : '2px solid rgba(239, 90, 63, 0.48)',
                    boxShadow: isLit
                      ? '0 20px 50px rgba(245, 184, 65, 0.35)'
                      : 'none',
                    transform: `translateY(${(1 - pop) * 30 + bob + (isLit ? -12 : 0)}px) scale(${isLit ? 1.05 + pulse * 0.03 : 0.96})`,
                    opacity: pop,
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 15,
                      fontWeight: 800,
                      color: isLit ? '#FFD166' : COLORS.coral,
                      marginBottom: 10,
                    }}
                  >
                    {it.id}
                  </div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 32, fontWeight: 900, color: '#FFFFFF', marginBottom: 8 }}>
                    {it.title}
                  </div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 19, color: isLit ? '#FEF3C7' : '#94A3B8' }}>
                    {it.desc}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // Part 3: Warp-Speed 10-Square Concentric Neon Tunnel + Spinning Laser Beams + White Core!
  const f = localFrame - Math.round(4.0 * FPS);
  const corePop = snappySpring(f, 0, 300, 13);
  const colors = [
    '#00E5FF',
    '#38BDF8',
    '#3B82F6',
    '#6366F1',
    '#8B5CF6',
    '#A855F7',
    '#C084FC',
    '#D946EF',
    '#EC4899',
    '#F43F5E',
  ];

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Spinning Subtle Neon Starburst Rays */}
      <div
        style={{
          position: 'absolute',
          width: 1700,
          height: 1700,
          transform: `rotate(${f * 1.4}deg)`,
          opacity: 0.14 + pulse * 0.1,
          pointerEvents: 'none',
        }}
      >
        <svg width="1700" height="1700" viewBox="0 0 1700 1700">
          {Array.from({ length: 12 }).map((_, i) => (
            <polygon
              key={i}
              points="850,850 820,0 880,0"
              fill={i % 2 === 0 ? '#00E5FF' : '#EC4899'}
              transform={`rotate(${i * 30} 850 850)`}
            />
          ))}
        </svg>
      </div>

      {/* 10 Fast-Zooming Warp-Speed Concentric Neon Squares */}
      {colors.map((col, idx) => {
        const phase = ((f * 0.068 + idx / colors.length) % 1);
        const eased = phase * phase; // warp acceleration toward viewer!
        const size = 220 + eased * 1680;
        const rot = -14 + idx * 4.5 + Math.sin(f * 0.1 + idx) * 7;
        const opacity = Math.sin(phase * Math.PI) * (0.75 + pulse * 0.25);
        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              width: size,
              height: size,
              borderRadius: 52,
              border: `${5 + eased * 5}px solid ${col}`,
              opacity,
              transform: `rotate(${rot}deg) scale(${1 + pulse * 0.06})`,
              boxShadow: `0 0 32px ${col}88`,
              pointerEvents: 'none',
            }}
          />
        );
      })}

      {/* Luminous Pulsing White Center Medallion */}
      <div
        style={{
          width: 316,
          height: 316,
          borderRadius: '50%',
          backgroundColor: '#FFFFFF',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 10,
          boxShadow: `0 24px 90px rgba(139, 92, 246, 0.65), 0 0 0 ${16 + pulse * 26}px rgba(255,255,255,0.28)`,
          transform: `scale(${0.66 + corePop * 0.34 + pulse * 0.1}) rotate(${Math.sin(frame * 0.35) * 4}deg)`,
          zIndex: 10,
        }}
      >
        <div style={{ transform: `scale(${1 + pulse * 0.16})` }}>
          <ShieldCheck size={106} color="#7C3AED" strokeWidth={2.6} />
        </div>
        <div style={{ fontFamily: FONT_SANS, fontSize: 36, fontWeight: 900, color: '#1E1B4B' }}>
          守住仓位
        </div>
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 18,
            fontWeight: 900,
            color: '#EC4899',
            letterSpacing: '0.14em',
          }}
        >
          RULE #01
        </div>
      </div>
    </AbsoluteFill>
  );
};
