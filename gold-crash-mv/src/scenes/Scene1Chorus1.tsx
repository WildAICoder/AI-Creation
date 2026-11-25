import React from 'react';
import { AbsoluteFill } from 'remotion';
import {
  TrendingDown,
  Activity,
  Gauge,
  Wallet,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import {
  COLORS,
  FONT_MONO,
  FONT_SANS,
  FPS,
  getBeatPulse,
  snappySpring,
} from '../theme';
import { KineticFullScreen } from '../components/KineticFullScreen';
import { StampBadge } from '../components/StampBadge';
import { getImpactShake } from '../components/KineticFX';

interface SceneProps {
  frame: number;
  localFrame: number;
}

export const Scene1Chorus1: React.FC<SceneProps> = ({ frame, localFrame }) => {
  const pulse = getBeatPulse(frame);
  const t = localFrame / FPS; // relative to 6.10s

  // 0.00 - 1.96s: 掉掉掉
  if (t < 1.96) {
    return (
      <KineticFullScreen
        frame={frame}
        localFrame={localFrame}
        bigChar="掉"
        tickerText="GOLD CRASH • 5598 → 3502 • 暴跌预警 • DROP DROP DROP"
        ribbonAngle={-6}
        accentColor="#DC2626"
        badgeText="-$2,096"
        centerIcon={
          <div style={{ transform: `translateY(${Math.sin(localFrame * 0.55) * 8}px)` }}>
            <TrendingDown size={94} color="#DC2626" strokeWidth={2.9} />
          </div>
        }
      />
    );
  }

  // 1.96 - 3.85s: 跳跳跳 (Dual Neon ECG Waves)
  if (t < 3.85) {
    const f = localFrame - Math.round(1.96 * FPS);
    const ecgShift = -((f * 20) % 480);
    return (
      <AbsoluteFill>
        <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0, opacity: 0.85 }}>
          <g transform={`translate(${ecgShift}, 540)`}>
            {Array.from({ length: 7 }).map((_, idx) => (
              <path
                key={idx}
                d={`M ${idx * 480} 0 L ${idx * 480 + 130} 0 L ${idx * 480 + 165} -55 L ${idx * 480 + 195} 36 L ${idx * 480 + 230} -195 L ${idx * 480 + 265} 145 L ${idx * 480 + 300} -30 L ${idx * 480 + 340} 0 L ${idx * 480 + 480} 0`}
                fill="none"
                stroke="#EC4899"
                strokeWidth="8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}
          </g>
          <g transform={`translate(${ecgShift * 0.65}, 540)`} opacity="0.35">
            {Array.from({ length: 7 }).map((_, idx) => (
              <path
                key={idx}
                d={`M ${idx * 480} 0 L ${idx * 480 + 140} 0 L ${idx * 480 + 210} -120 L ${idx * 480 + 260} 90 L ${idx * 480 + 320} 0 L ${idx * 480 + 480} 0`}
                fill="none"
                stroke="#00E5FF"
                strokeWidth="5"
                strokeLinecap="round"
              />
            ))}
          </g>
        </svg>

        <KineticFullScreen
          frame={frame}
          localFrame={f}
          bigChar="跳"
          tickerText="HEARTBEAT SPIKE • 心跳狂飙 • 168 BPM • HOLD ON"
          ribbonAngle={5.5}
          accentColor="#EC4899"
          badgeText="168 BPM"
          centerIcon={
            <div style={{ transform: `scale(${1 + pulse * 0.24})` }}>
              <Activity size={94} color="#EC4899" strokeWidth={2.9} />
            </div>
          }
        />
      </AbsoluteFill>
    );
  }

  // 3.85 - 5.78s: 飙飙飙
  if (t < 5.78) {
    const f = localFrame - Math.round(3.85 * FPS);
    return (
      <KineticFullScreen
        frame={frame}
        localFrame={f}
        bigChar="飙"
        tickerText="BLOOD PRESSURE MAX • 血压直冲红区 • WARNING"
        ribbonAngle={-6.5}
        accentColor="#EA580C"
        badgeText="MAX!!"
        centerIcon={
          <div style={{ transform: `rotate(${Math.sin(f * 0.8) * 14}deg)` }}>
            <Gauge size={94} color="#EA580C" strokeWidth={2.9} />
          </div>
        }
      />
    );
  }

  // 5.78 - 7.64s: 少少少
  if (t < 7.64) {
    const f = localFrame - Math.round(5.78 * FPS);
    return (
      <KineticFullScreen
        frame={frame}
        localFrame={f}
        bigChar="少"
        secondaryWord="缩水"
        tickerText="ACCOUNT BALANCE • 账面缩水 -37% • 冷静稳住节奏"
        ribbonAngle={-5.5}
        accentColor="#7C3AED"
        badgeText="-37.4%"
        centerIcon={
          <div style={{ transform: `rotate(${Math.sin(f * 0.6) * 10}deg)` }}>
            <Wallet size={90} color="#7C3AED" strokeWidth={2.7} />
          </div>
        }
      />
    );
  }

  // 7.64 - 11.82s: 3-Card Stamped Cascade with Impact Camera Shakes + Laser Scanline!
  if (t < 11.82) {
    const f = localFrame - Math.round(7.64 * FPS);
    const shake = getImpactShake(f, [38, 54, 70], 13);
    const scanY = (f * 9) % 360;

    const cards = [
      {
        id: '#01',
        title: '追高仓位 #01',
        entry: '入场 $5,598',
        loss: '-$2,096 / oz',
        stamp: '已套牢 #1',
        enterDelay: 0,
        stampDelay: 38,
      },
      {
        id: '#02',
        title: '高点金饰 #02',
        entry: '买入 ¥1,713/g',
        loss: '-¥623 / g',
        stamp: '已套牢 #2',
        enterDelay: 10,
        stampDelay: 54,
      },
      {
        id: '#03',
        title: '满仓梭哈 #03',
        entry: '杠杆追涨',
        loss: '回撤 -37.4%',
        stamp: '已套牢 #3',
        enterDelay: 20,
        stampDelay: 70,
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
            display: 'flex',
            gap: 34,
            alignItems: 'center',
            transform: `translate(${shake.x}px, ${shake.y}px)`,
          }}
        >
          {cards.map((c, idx) => {
            const enter = snappySpring(f, c.enterDelay, 280, 16);
            const bob = Math.sin(frame * 0.22 + idx * 1.6) * 7;
            const stamped = f >= c.stampDelay;
            return (
              <div
                key={idx}
                style={{
                  width: 470,
                  height: 334,
                  padding: '32px 34px',
                  borderRadius: 24,
                  backgroundColor: 'rgba(21, 23, 31, 0.94)',
                  border: stamped
                    ? `2px solid rgba(239, 68, 68, ${0.55 + pulse * 0.35})`
                    : '1px solid rgba(255, 255, 255, 0.12)',
                  boxShadow: stamped
                    ? `0 22px 54px rgba(239, 68, 68, ${0.22 + pulse * 0.14})`
                    : '0 20px 52px rgba(0,0,0,0.5)',
                  transform: `translateY(${(1 - enter) * 60 + bob}px) scale(${0.9 + enter * 0.1 + pulse * 0.02})`,
                  opacity: enter,
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  overflow: 'hidden',
                }}
              >
                {/* Sweeping Red Scanner Line */}
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    top: scanY,
                    height: 3,
                    background: 'linear-gradient(90deg, transparent, rgba(239,68,68,0.6), transparent)',
                  }}
                />

                <div>
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 16,
                      color: COLORS.gold,
                      letterSpacing: '0.08em',
                      marginBottom: 8,
                    }}
                  >
                    POSITION {c.id}
                  </div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 34, fontWeight: 900, color: '#FFFFFF' }}>
                    {c.title}
                  </div>
                </div>

                <div
                  style={{
                    borderTop: '1px solid rgba(255,255,255,0.08)',
                    paddingTop: 18,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                  }}
                >
                  <div style={{ fontFamily: FONT_MONO, fontSize: 22, color: '#94A3B8' }}>{c.entry}</div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 34, fontWeight: 900, color: '#F87171' }}>
                    {c.loss}
                  </div>
                </div>

                <StampBadge
                  text={c.stamp}
                  frame={f}
                  delay={c.stampDelay}
                  rotate={idx === 1 ? -14 : -9}
                  fontSize={36}
                  style={{
                    position: 'absolute',
                    top: '42%',
                    left: '50%',
                    marginLeft: -115,
                  }}
                />
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    );
  }

  // 11.82 - 15.65s: Luminous Aurora Shield Hero Card with Rotating Orbital Halo + Glare Sweep!
  const f = localFrame - Math.round(11.82 * FPS);
  const heroPop = snappySpring(f, 8, 280, 15);
  const arrowPop = snappySpring(f, 3, 280, 16);
  const glareX = -260 + ((f * 26) % 1100);

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        paddingBottom: 60,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 56 }}>
        {/* Left: Wobbling Rejected Bad-Habit Cards */}
        <div style={{ display: 'flex', gap: 16, opacity: 0.62 }}>
          {['盲目追高', '情绪乱抄', '满仓梭哈'].map((txt, i) => (
            <div
              key={i}
              style={{
                width: 148,
                height: 280,
                borderRadius: 18,
                border: '2px solid rgba(239, 68, 68, 0.55)',
                backgroundColor: 'rgba(239, 68, 68, 0.08)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 14,
                transform: `rotate(${-10 + i * 3 + Math.sin(frame * 0.25 + i) * 3}deg) translateY(${Math.cos(frame * 0.22 + i) * 6}px)`,
              }}
            >
              <span style={{ fontSize: 32, color: '#EF4444', fontWeight: 900 }}>✕</span>
              <span
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 22,
                  fontWeight: 800,
                  color: '#FCA5A5',
                  writingMode: 'vertical-rl',
                  letterSpacing: '0.18em',
                }}
              >
                {txt}
              </span>
            </div>
          ))}
        </div>

        {/* Animated Pulsing Arrow */}
        <div
          style={{
            transform: `translateX(${Math.sin(frame * 0.45) * 10}px) scale(${0.6 + arrowPop * 0.4 + pulse * 0.12})`,
            opacity: arrowPop,
          }}
        >
          <ArrowRight size={72} color="#00E5FF" strokeWidth={2.8} />
        </div>

        {/* Right: Glowing Aurora Shield Hero Card */}
        <div
          style={{
            width: 690,
            padding: '44px 48px',
            borderRadius: 28,
            background:
              'linear-gradient(135deg, rgba(37, 99, 235, 0.34) 0%, rgba(124, 58, 237, 0.38) 100%)',
            border: `2.5px solid rgba(0, 229, 255, ${0.65 + pulse * 0.3})`,
            boxShadow: `0 24px 80px rgba(124, 58, 237, ${0.38 + pulse * 0.24})`,
            transform: `scale(${0.8 + heroPop * 0.2 + pulse * 0.035}) translateY(${Math.sin(frame * 0.18) * 5}px)`,
            opacity: heroPop,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 20,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Specular Light Glare Sweep */}
          <div
            style={{
              position: 'absolute',
              top: -80,
              bottom: -80,
              left: glareX,
              width: 140,
              background:
                'linear-gradient(90deg, transparent, rgba(255,255,255,0.22), transparent)',
              transform: 'skewX(-20deg)',
              pointerEvents: 'none',
            }}
          />

          <div style={{ position: 'relative', width: 92, height: 92 }}>
            <div
              style={{
                position: 'absolute',
                inset: -10,
                borderRadius: '50%',
                border: '2.5px dashed rgba(0, 229, 255, 0.65)',
                transform: `rotate(${frame * 2.8}deg)`,
              }}
            />
            <div
              style={{
                width: 92,
                height: 92,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #00E5FF, #8B5CF6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 40px rgba(0, 229, 255, 0.55)',
                transform: `scale(${1 + pulse * 0.1})`,
              }}
            >
              <ShieldCheck size={50} color="#FFFFFF" strokeWidth={2.6} />
            </div>
          </div>

          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 52,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: '0.04em',
            }}
          >
            冷静别慌 · 风控第一条
          </div>

          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 18,
              color: '#A5F3FC',
              letterSpacing: '0.16em',
            }}
          >
            RISK CONTROL PROTOCOL · ACTIVE
          </div>

          <div style={{ display: 'flex', gap: 16, marginTop: 8 }}>
            {['✓ 不追高', '✓ 不乱抄', '✓ 守仓位'].map((tag, idx) => (
              <div
                key={idx}
                style={{
                  padding: '10px 22px',
                  borderRadius: 999,
                  backgroundColor: 'rgba(255,255,255,0.14)',
                  border: '1px solid rgba(255,255,255,0.28)',
                  fontFamily: FONT_SANS,
                  fontSize: 22,
                  fontWeight: 800,
                  color: '#FFFFFF',
                  transform: `translateY(${Math.sin(frame * 0.32 + idx * 1.4) * 5}px)`,
                }}
              >
                {tag}
              </div>
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
