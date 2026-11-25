import React from 'react';
import { AbsoluteFill } from 'remotion';
import {
  TrendingUp,
  ArrowRight,
  Flame,
  DollarSign,
  TrendingDown,
  Store,
} from 'lucide-react';
import {
  COLORS,
  FONT_MONO,
  FONT_SANS,
  FPS,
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

export const Scene5Verse2: React.FC<SceneProps> = ({ frame, localFrame }) => {
  const pulse = getBeatPulse(frame);
  const t = localFrame / FPS; // relative to 59.75s

  // Part A: Dual Macro Cards with Live Flowing Capital Particles & Beat-Pulsing Rows!
  if (t < 7.6) {
    const leftPop = snappySpring(localFrame, 0, 280, 16);
    const rightPop = snappySpring(localFrame, Math.round(3.4 * FPS), 280, 16);
    const flowPct = clampInterpolate(t, [4.0, 7.2], [12, 92]);
    const bobL = Math.sin(frame * 0.22) * 5;
    const bobR = Math.sin(frame * 0.22 + Math.PI) * 5;

    return (
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          paddingBottom: 60,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 34, position: 'relative' }}>
          {/* Left Card: FED Hawkish & USD/Treasury Surge */}
          <div
            style={{
              width: 680,
              height: 454,
              padding: '34px 38px',
              borderRadius: 26,
              backgroundColor: 'rgba(20, 22, 31, 0.94)',
              border: `2px solid rgba(239, 68, 68, ${0.42 + pulse * 0.35})`,
              boxShadow: `0 24px 64px rgba(239, 68, 68, ${0.16 + pulse * 0.12})`,
              transform: `translateX(${(1 - leftPop) * -60}px) translateY(${bobL}px) scale(${1 + pulse * 0.015})`,
              opacity: leftPop,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: 14,
                  backgroundColor: 'rgba(239, 68, 68, 0.18)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: `scale(${1 + pulse * 0.18})`,
                }}
              >
                <Flame size={32} color="#F87171" />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 15,
                    color: '#F87171',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                  }}
                >
                  CAUSE #01 · MACRO REPRICING
                </div>
                <div style={{ fontFamily: FONT_SANS, fontSize: 32, fontWeight: 900, color: '#FFFFFF' }}>
                  联储放鹰 · 利率美元双强
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[
                { label: '美联储加息预期', val: '重定价 ↑', color: '#EF4444', delay: 6 },
                { label: '美元指数 (DXY)', val: '强势拉升 ↑', color: '#10B981', delay: 28 },
                { label: '美债收益率 (UST)', val: '高位攀升 ↑', color: '#38BDF8', delay: 50 },
              ].map((row, idx) => {
                const rp = snappySpring(localFrame, row.delay, 280, 15);
                return (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '16px 22px',
                      borderRadius: 14,
                      backgroundColor: 'rgba(255,255,255,0.05)',
                      border: `1.5px solid ${row.color}55`,
                      opacity: rp,
                      transform: `translateX(${(1 - rp) * -32}px) scale(${1 + (Math.floor(frame / 14) % 3 === idx ? pulse * 0.035 : 0)})`,
                    }}
                  >
                    <span style={{ fontFamily: FONT_SANS, fontSize: 24, fontWeight: 700, color: '#E2E8F0' }}>
                      {row.label}
                    </span>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 8,
                        fontFamily: FONT_SANS,
                        fontSize: 24,
                        fontWeight: 900,
                        color: row.color,
                      }}
                    >
                      <TrendingUp
                        size={24}
                        style={{ transform: `translateY(${Math.sin(frame * 0.45 + idx) * -3}px)` }}
                      />
                      {row.val}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Center Animated Streaming Flow Arrow + Moving Capital Dots */}
          <div
            style={{
              position: 'relative',
              width: 68,
              height: 68,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: rightPop,
            }}
          >
            {[0, 1, 2].map((d) => {
              const p = ((frame * 0.06 + d / 3) % 1);
              return (
                <div
                  key={d}
                  style={{
                    position: 'absolute',
                    left: -26 + p * 110,
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    backgroundColor: '#00E5FF',
                    boxShadow: '0 0 12px #00E5FF',
                    opacity: Math.sin(p * Math.PI),
                  }}
                />
              );
            })}
            <div style={{ transform: `translateX(${Math.sin(frame * 0.45) * 6}px) scale(${1 + pulse * 0.14})` }}>
              <ArrowRight size={58} color="#00E5FF" strokeWidth={2.8} />
            </div>
          </div>

          {/* Right Card: Non-Yielding Gold -> Capital Rotation */}
          <div
            style={{
              width: 680,
              height: 454,
              padding: '34px 38px',
              borderRadius: 26,
              backgroundColor: 'rgba(20, 22, 31, 0.94)',
              border: `2px solid rgba(139, 92, 246, ${0.48 + pulse * 0.35})`,
              boxShadow: `0 24px 64px rgba(139, 92, 246, ${0.18 + pulse * 0.14})`,
              transform: `translateX(${(1 - rightPop) * 60}px) translateY(${bobR}px) scale(${1 + pulse * 0.015})`,
              opacity: rightPop,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: 14,
                  backgroundColor: 'rgba(139, 92, 246, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: `rotate(${Math.sin(frame * 0.35) * 8}deg)`,
                }}
              >
                <DollarSign size={32} color="#C084FC" />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 15,
                    color: '#C084FC',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                  }}
                >
                  CAUSE #02 · CAPITAL ROTATION
                </div>
                <div style={{ fontFamily: FONT_SANS, fontSize: 32, fontWeight: 900, color: '#FFFFFF' }}>
                  黄金无息 · 资金换赛场
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: 8,
                    fontFamily: FONT_SANS,
                    fontSize: 22,
                    fontWeight: 700,
                  }}
                >
                  <span style={{ color: COLORS.gold }}>黄金资产 · 0% 利息</span>
                  <span style={{ color: '#F87171', fontFamily: FONT_MONO }}>流出 -{Math.round(flowPct)}%</span>
                </div>
                <div
                  style={{
                    height: 24,
                    borderRadius: 999,
                    backgroundColor: 'rgba(255,255,255,0.08)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${Math.max(10, 100 - flowPct)}%`,
                      height: '100%',
                      borderRadius: 999,
                      background: 'linear-gradient(90deg, #F5B841, #EF4444)',
                    }}
                  />
                </div>
              </div>

              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: 8,
                    fontFamily: FONT_SANS,
                    fontSize: 22,
                    fontWeight: 700,
                  }}
                >
                  <span style={{ color: '#38BDF8' }}>生息美元 / 美债赛场</span>
                  <span style={{ color: '#10B981', fontFamily: FONT_MONO }}>涌入 +{Math.round(flowPct)}%</span>
                </div>
                <div
                  style={{
                    height: 24,
                    borderRadius: 999,
                    backgroundColor: 'rgba(255,255,255,0.08)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${Math.min(100, flowPct + pulse * 4)}%`,
                      height: '100%',
                      borderRadius: 999,
                      background: 'linear-gradient(90deg, #00E5FF, #8B5CF6, #EC4899)',
                    }}
                  />
                </div>
              </div>
            </div>

            <div
              style={{
                padding: '12px 18px',
                borderRadius: 12,
                backgroundColor: 'rgba(139, 92, 246, 0.18)',
                border: '1px solid rgba(139, 92, 246, 0.35)',
                fontFamily: FONT_SANS,
                fontSize: 20,
                fontWeight: 800,
                color: '#E9D5FF',
                textAlign: 'center',
              }}
            >
              ⚡ 无息黄金太受伤 · 资金全线撤离换赛场
            </div>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // Part B: Physical Domino Tilt Cascade + Impact Shake + Glowing Gold Shop Board!
  const f = localFrame - Math.round(7.6 * FPS);
  const shake = getImpactShake(f, [54, 112, 174], 12);

  const steps = [
    { num: '01', title: '美股回调急变现', sub: '权益市场剧烈回撤', color: '#EF4444', delay: 0, tiltAt: 46 },
    { num: '02', title: '抛金补仓去换钱', sub: '机构狂卖黄金补保证金', color: '#F59E0B', delay: 54, tiltAt: 104 },
    { num: '03', title: '踩踏带崩金饰店', sub: '流动性踩踏传导国内', color: '#EC4899', delay: 112, tiltAt: 135 },
  ];

  const boardActive = f >= 122;
  const shopPrice = Math.round(clampInterpolate(f, [122, 168], [1706, 1080]));
  const boardPop = boardActive ? snappySpring(f, 122, 300, 15) : 0;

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
          gap: 30,
          alignItems: 'center',
          transform: `translate(${shake.x}px, ${shake.y}px)`,
        }}
      >
        {/* Top Row: Physical Domino Chain Cards */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
          {steps.map((st, idx) => {
            const pop = snappySpring(f, st.delay, 300, 15);
            const tiltSpring = f >= st.tiltAt ? snappySpring(f, st.tiltAt, 240, 14) : 0;
            const dominoTilt = tiltSpring * 4.5 + Math.sin(frame * 0.25 + idx) * 1.2;
            const isCurrent =
              (idx === 0 && f < 54) ||
              (idx === 1 && f >= 54 && f < 112) ||
              (idx === 2 && f >= 112);

            return (
              <React.Fragment key={idx}>
                <div
                  style={{
                    width: 440,
                    padding: '24px 28px',
                    borderRadius: 22,
                    backgroundColor: 'rgba(20, 22, 31, 0.95)',
                    border: `2.5px solid ${isCurrent ? st.color : `${st.color}66`}`,
                    boxShadow: isCurrent
                      ? `0 18px 46px ${st.color}38`
                      : `0 12px 32px ${st.color}18`,
                    opacity: pop,
                    transform: `translateY(${(1 - pop) * 34}px) rotate(${dominoTilt}deg) scale(${isCurrent ? 1.03 + pulse * 0.03 : 0.98})`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 16,
                      fontWeight: 800,
                      color: st.color,
                      marginBottom: 8,
                    }}
                  >
                    DOMINO #{st.num}
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_SANS,
                      fontSize: 30,
                      fontWeight: 900,
                      color: '#FFFFFF',
                      marginBottom: 6,
                    }}
                  >
                    {st.title}
                  </div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 18, color: '#94A3B8' }}>
                    {st.sub}
                  </div>
                </div>
                {idx < 2 && (
                  <div
                    style={{
                      opacity: snappySpring(f, st.delay + 24, 240, 16),
                      transform: `translateX(${Math.sin(frame * 0.45 + idx) * 5}px)`,
                    }}
                  >
                    <ArrowRight size={38} color={st.color} strokeWidth={2.8} />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Bottom Hero: Flashing Digital Gold Shop Price Board ¥1,700 -> ¥1,080 */}
        <div
          style={{
            width: 1440,
            padding: '30px 44px',
            borderRadius: 26,
            backgroundColor: 'rgba(17, 19, 28, 0.96)',
            border: boardActive
              ? `2.5px solid rgba(0, 229, 255, ${0.65 + pulse * 0.35})`
              : '1px solid rgba(255,255,255,0.08)',
            boxShadow: boardActive
              ? `0 22px 72px rgba(0, 229, 255, ${0.24 + pulse * 0.18})`
              : 'none',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            opacity: boardActive ? 0.4 + boardPop * 0.6 : 0.28,
            transform: `scale(${boardActive ? 0.96 + boardPop * 0.04 + pulse * 0.02 : 0.96})`,
            position: 'relative',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: 18,
                backgroundColor: 'rgba(0, 229, 255, 0.16)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${1 + pulse * 0.14})`,
              }}
            >
              <Store size={38} color="#00E5FF" />
            </div>
            <div>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 16,
                  color: '#00E5FF',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                }}
              >
                RETAIL GOLD BOARD · 国内品牌金饰实时牌价
              </div>
              <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
                {['老庙 ¥1080', '周大福 ¥1088', '周生生 ¥1089', '老凤祥 ¥1090'].map((tag, i) => (
                  <span
                    key={i}
                    style={{
                      padding: '6px 14px',
                      borderRadius: 10,
                      backgroundColor: 'rgba(255,255,255,0.08)',
                      border: '1px solid rgba(0,229,255,0.22)',
                      fontFamily: FONT_MONO,
                      fontSize: 18,
                      fontWeight: 700,
                      color: '#E2E8F0',
                      transform: `translateY(${Math.sin(frame * 0.3 + i * 1.1) * 3}px)`,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: 18 }}>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 32,
                color: '#64748B',
                textDecoration: 'line-through',
              }}
            >
              ¥1,706
            </span>
            <div style={{ transform: `translateY(${Math.sin(frame * 0.5) * 4}px)` }}>
              <TrendingDown size={38} color="#EF4444" />
            </div>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 80,
                fontWeight: 900,
                color: '#00E5FF',
                lineHeight: 1,
                textShadow: '0 0 24px rgba(0, 229, 255, 0.45)',
                transform: `scale(${1 + pulse * 0.06})`,
              }}
            >
              ¥{shopPrice}
            </span>
            <span style={{ fontFamily: FONT_SANS, fontSize: 24, color: '#94A3B8' }}>/ 克</span>
          </div>

          <StampBadge
            text="跌破 1100!"
            frame={f}
            delay={174}
            color="#00E5FF"
            bg="rgba(13, 18, 30, 0.94)"
            rotate={-7}
            fontSize={24}
            style={{ position: 'absolute', top: -28, right: 32, padding: '6px 16px' }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
