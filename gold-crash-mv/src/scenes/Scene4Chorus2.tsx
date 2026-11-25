import React from 'react';
import { AbsoluteFill } from 'remotion';
import {
  TrendingDown,
  Activity,
  Gauge,
  Wallet,
  ShieldCheck,
  AlertOctagon,
} from 'lucide-react';
import {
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

export const Scene4Chorus2: React.FC<SceneProps> = ({ frame, localFrame }) => {
  const pulse = getBeatPulse(frame);
  const t = localFrame / FPS; // relative to 43.95s

  // Part A: High-Energy Light-Mode Bento Grid with Shimmer Sweep & Live Ticking Metrics!
  if (t < 7.83) {
    const activeIdx = t < 2.15 ? 0 : t < 4.05 ? 1 : t < 5.95 ? 2 : 3;
    const liveBpm = 166 + Math.round(Math.sin(frame * 0.55) * 6);
    const shimmerX = -220 + ((frame * 24) % 980);

    const cards = [
      {
        tag: 'PRICE DROP · 01',
        title: '金价往下 掉·掉·掉',
        metric: '-$2,096',
        sub: '国际现货 $5,598 → $3,502',
        pct: 88,
        color: '#EF4444',
        grad: 'linear-gradient(90deg, #EF4444, #F97316)',
        chip: '✓ 连破五道关口',
        appearAt: 0,
        icon: <TrendingDown size={32} color="#EF4444" strokeWidth={2.8} />,
      },
      {
        tag: 'HEARTBEAT · 02',
        title: '心跳跟着 跳·跳·跳',
        metric: `${liveBpm} BPM`,
        sub: '盯盘手抖 · 情绪过山车',
        pct: 94,
        color: '#EC4899',
        grad: 'linear-gradient(90deg, #EC4899, #8B5CF6)',
        chip: '✓ 心态急需稳住',
        appearAt: Math.round(2.1 * FPS),
        icon: <Activity size={32} color="#EC4899" strokeWidth={2.8} />,
      },
      {
        tag: 'PRESSURE · 03',
        title: '血压直接 飙·飙·飙',
        metric: 'MAX !',
        sub: '追高后遗症 · 瞬间拉满',
        pct: 99,
        color: '#EA580C',
        grad: 'linear-gradient(90deg, #F59E0B, #EF4444)',
        chip: '✓ 红色预警区域',
        appearAt: Math.round(4.0 * FPS),
        icon: <Gauge size={32} color="#EA580C" strokeWidth={2.8} />,
      },
      {
        tag: 'PORTFOLIO · 04',
        title: '账面数字 少·少·少',
        metric: '-37.4%',
        sub: '品牌金饰每克直降 ¥600+',
        pct: 78,
        color: '#7C3AED',
        grad: 'linear-gradient(90deg, #3B82F6, #8B5CF6)',
        chip: '✓ 账面市值缩水',
        appearAt: Math.round(5.9 * FPS),
        icon: <Wallet size={32} color="#7C3AED" strokeWidth={2.8} />,
      },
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
            width: 1460,
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 28,
          }}
        >
          {cards.map((c, idx) => {
            const visible = localFrame >= c.appearAt;
            const pop = visible ? snappySpring(localFrame, c.appearAt, 300, 14) : 0;
            const isActive = idx === activeIdx;
            const bob = Math.sin(frame * 0.26 + idx * 1.5) * 6;

            return (
              <div
                key={idx}
                style={{
                  padding: '30px 36px',
                  borderRadius: 24,
                  backgroundColor: '#FFFFFF',
                  border: isActive
                    ? `3px solid ${c.color}`
                    : '1.5px solid rgba(15, 23, 42, 0.08)',
                  boxShadow: isActive
                    ? `0 24px 56px ${c.color}36`
                    : '0 12px 30px rgba(15, 23, 42, 0.06)',
                  opacity: pop,
                  transform: `translateY(${(1 - pop) * 38 + bob}px) scale(${isActive ? 1.03 + pulse * 0.035 : 0.97 + pulse * 0.01})`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 16,
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Sweeping Gloss Glare on Active Bento Card */}
                {isActive && (
                  <div
                    style={{
                      position: 'absolute',
                      top: -40,
                      bottom: -40,
                      left: shimmerX,
                      width: 120,
                      background: `linear-gradient(90deg, transparent, ${c.color}22, transparent)`,
                      transform: 'skewX(-22deg)',
                      pointerEvents: 'none',
                    }}
                  />
                )}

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
                        width: 58,
                        height: 58,
                        borderRadius: 16,
                        backgroundColor: `${c.color}18`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transform: isActive ? `scale(${1 + pulse * 0.16}) rotate(${Math.sin(frame * 0.5) * 7}deg)` : 'none',
                      }}
                    >
                      {c.icon}
                    </div>
                    <div>
                      <div
                        style={{
                          fontFamily: FONT_MONO,
                          fontSize: 14,
                          fontWeight: 700,
                          color: '#64748B',
                          letterSpacing: '0.08em',
                        }}
                      >
                        {c.tag}
                      </div>
                      <div style={{ fontFamily: FONT_SANS, fontSize: 30, fontWeight: 900, color: '#0F172A' }}>
                        {c.title}
                      </div>
                    </div>
                  </div>

                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 42,
                      fontWeight: 900,
                      color: c.color,
                      transform: isActive ? `scale(${1 + pulse * 0.08})` : 'none',
                    }}
                  >
                    {c.metric}
                  </div>
                </div>

                <div
                  style={{
                    width: '100%',
                    height: 12,
                    borderRadius: 999,
                    backgroundColor: '#EEF2F6',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${Math.min(100, c.pct * pop + (isActive ? pulse * 6 : 0))}%`,
                      height: '100%',
                      borderRadius: 999,
                      background: c.grad,
                    }}
                  />
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span style={{ fontFamily: FONT_SANS, fontSize: 19, fontWeight: 600, color: '#475569' }}>
                    {c.sub}
                  </span>
                  <span
                    style={{
                      padding: '6px 14px',
                      borderRadius: 999,
                      backgroundColor: `${c.color}18`,
                      fontFamily: FONT_SANS,
                      fontSize: 16,
                      fontWeight: 800,
                      color: c.color,
                    }}
                  >
                    {c.chip}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    );
  }

  // Part B: Continuously Expanding Aurora Radar Ripples + Orbital Ring + Hero Card
  const f = localFrame - Math.round(7.83 * FPS);
  const isRiskRule = t >= 11.63;
  const cardPop = snappySpring(
    isRiskRule ? localFrame - Math.round(11.63 * FPS) : f,
    0,
    300,
    14
  );

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        paddingBottom: 56,
        overflow: 'hidden',
      }}
    >
      {/* Continuously Expanding Concentric Shockwave Rings */}
      {[0, 1, 2, 3, 4, 5].map((n) => {
        const phase = ((f * 0.03 + n / 6) % 1);
        const size = 280 + phase * 1280;
        const opacity = Math.sin(phase * Math.PI) * (0.45 + pulse * 0.25);
        const borderCol = isRiskRule
          ? n % 2 === 0
            ? '#00E5FF'
            : '#A855F7'
          : n % 2 === 0
            ? '#EF4444'
            : '#F5B841';
        return (
          <div
            key={n}
            style={{
              position: 'absolute',
              width: size,
              height: size,
              borderRadius: '50%',
              border: `3px solid ${borderCol}`,
              opacity,
              pointerEvents: 'none',
            }}
          />
        );
      })}

      {/* Rotating Outer Dashed Orbit */}
      <div
        style={{
          position: 'absolute',
          width: 1120,
          height: 1120,
          borderRadius: '50%',
          border: `2px dashed ${isRiskRule ? 'rgba(0,229,255,0.28)' : 'rgba(245,184,65,0.28)'}`,
          transform: `rotate(${frame * 0.9}deg)`,
          pointerEvents: 'none',
        }}
      />

      {!isRiskRule ? (
        <div
          style={{
            width: 960,
            padding: '48px 56px',
            borderRadius: 32,
            backgroundColor: 'rgba(18, 20, 30, 0.92)',
            border: `2.5px solid rgba(239, 68, 68, ${0.55 + pulse * 0.35})`,
            boxShadow: `0 28px 90px rgba(239, 68, 68, ${0.28 + pulse * 0.2})`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 20,
            transform: `scale(${0.84 + cardPop * 0.16 + pulse * 0.04}) rotate(${Math.sin(frame * 0.32) * 1.4}deg)`,
            opacity: cardPop,
          }}
        >
          <div style={{ transform: `scale(${1 + pulse * 0.18})` }}>
            <AlertOctagon size={68} color="#F87171" strokeWidth={2.5} />
          </div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 96, fontWeight: 900, color: '#FFFFFF', lineHeight: 1 }}>
            -$2,096
          </div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 40, fontWeight: 900, color: '#FCA5A5' }}>
            眨眼蒸发两千多刀 · 高点上车全套牢
          </div>
        </div>
      ) : (
        <div
          style={{
            width: 1020,
            padding: '48px 56px',
            borderRadius: 32,
            background:
              'linear-gradient(135deg, rgba(15, 23, 42, 0.94), rgba(49, 27, 94, 0.94))',
            border: `2.5px solid rgba(0, 229, 255, ${0.65 + pulse * 0.35})`,
            boxShadow: `0 28px 96px rgba(0, 229, 255, ${0.26 + pulse * 0.22})`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 22,
            transform: `scale(${0.84 + cardPop * 0.16 + pulse * 0.04}) translateY(${Math.sin(frame * 0.22) * 5}px)`,
            opacity: cardPop,
          }}
        >
          <div
            style={{
              width: 86,
              height: 86,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #00E5FF, #8B5CF6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `scale(${1 + pulse * 0.16})`,
            }}
          >
            <ShieldCheck size={50} color="#FFFFFF" strokeWidth={2.6} />
          </div>
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 64,
              fontWeight: 900,
              background: 'linear-gradient(90deg, #00E5FF, #FFFFFF, #C084FC)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            冷静别慌 · 风控第一条
          </div>
          <div style={{ display: 'flex', gap: 18 }}>
            {['✕ 别追高', '✕ 别乱抄', '✓ 守住仓位', '✓ 稳住节奏'].map((pill, i) => (
              <div
                key={i}
                style={{
                  padding: '10px 22px',
                  borderRadius: 999,
                  backgroundColor:
                    i < 2 ? 'rgba(239, 68, 68, 0.2)' : 'rgba(0, 229, 255, 0.2)',
                  border:
                    i < 2
                      ? '1.5px solid rgba(239, 68, 68, 0.5)'
                      : '1.5px solid rgba(0, 229, 255, 0.5)',
                  fontFamily: FONT_SANS,
                  fontSize: 22,
                  fontWeight: 800,
                  color: '#FFFFFF',
                  transform: `translateY(${Math.sin(frame * 0.34 + i * 1.3) * 6}px)`,
                }}
              >
                {pill}
              </div>
            ))}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
