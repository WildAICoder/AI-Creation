import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Calendar, TrendingDown } from 'lucide-react';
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

const KLINE_PTS: [number, number][] = [
  [0.0, 0.42],
  [0.08, 0.32],
  [0.16, 0.22],
  [0.24, 0.08],
  [0.32, 0.14],
  [0.42, 0.24],
  [0.52, 0.21],
  [0.62, 0.36],
  [0.72, 0.48],
  [0.82, 0.66],
  [0.91, 0.84],
  [1.0, 0.94],
];

export const Scene2Verse1: React.FC<SceneProps> = ({ frame, localFrame }) => {
  const pulse = getBeatPulse(frame);
  const t = localFrame / FPS; // relative to 21.75s

  // Part A: Live Animated K-Line Waterfall with Candlesticks + Tracking Crosshair!
  if (t < 7.65) {
    const enter = snappySpring(localFrame, 0, 260, 16);
    const drawProgress =
      t < 4.8
        ? clampInterpolate(t, [0.15, 3.6], [0.02, 0.34])
        : clampInterpolate(t, [4.8, 7.1], [0.34, 1.0]);

    const chartW = 1320;
    const chartH = 380;

    const visiblePts: [number, number][] = [];
    for (let i = 0; i < KLINE_PTS.length; i++) {
      const [px, py] = KLINE_PTS[i];
      if (px <= drawProgress) {
        visiblePts.push([px * chartW, py * chartH]);
      } else if (i > 0) {
        const [prevX, prevY] = KLINE_PTS[i - 1];
        const frac = (drawProgress - prevX) / Math.max(0.001, px - prevX);
        visiblePts.push([
          drawProgress * chartW,
          (prevY + (py - prevY) * frac) * chartH,
        ]);
        break;
      }
    }

    const linePath =
      visiblePts.length > 0
        ? `M ${visiblePts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L ')}`
        : '';
    const lastPt = visiblePts[visiblePts.length - 1] || [0, chartH * 0.42];
    const areaPath =
      visiblePts.length > 1
        ? `${linePath} L ${lastPt[0].toFixed(1)} ${chartH} L 0 ${chartH} Z`
        : '';

    const isCrashing = t >= 5.0;
    const shakeX = isCrashing ? Math.sin(localFrame * 2.6) * 6 : 0;
    const bobY = Math.sin(frame * 0.2) * 4;

    const monthNum =
      t < 4.8 ? 1 : Math.min(11, Math.round(clampInterpolate(t, [4.8, 7.0], [1, 11])));
    const dayNum = monthNum === 1 ? 29 : monthNum === 11 ? 20 : 15;
    const curPrice =
      t < 3.6
        ? Math.round(clampInterpolate(t, [0.15, 3.4], [4820, 5598]))
        : t < 4.8
          ? 5598
          : Math.round(clampInterpolate(t, [4.8, 7.1], [5598, 3502]));

    const peakReached = t >= 2.2;
    const peakPop = peakReached ? snappySpring(localFrame, Math.round(2.2 * FPS), 300, 14) : 0;
    const bottomPop = t >= 6.3 ? snappySpring(localFrame, Math.round(6.3 * FPS), 300, 14) : 0;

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
            padding: '34px 44px 38px 44px',
            borderRadius: 28,
            backgroundColor: 'rgba(20, 22, 31, 0.94)',
            border: isCrashing
              ? `2px solid rgba(239, 68, 68, ${0.5 + pulse * 0.38})`
              : `1.5px solid rgba(245, 184, 65, ${0.38 + pulse * 0.3})`,
            boxShadow: isCrashing
              ? `0 26px 80px rgba(239, 68, 68, ${0.22 + pulse * 0.14})`
              : '0 26px 74px rgba(0,0,0,0.55)',
            transform: `translate(${shakeX}px, ${bobY}px) scale(${0.92 + enter * 0.08 + pulse * 0.015})`,
            opacity: enter,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 24,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '10px 20px',
                  borderRadius: 12,
                  backgroundColor: isCrashing
                    ? 'rgba(239, 68, 68, 0.2)'
                    : 'rgba(245, 184, 65, 0.16)',
                  fontFamily: FONT_MONO,
                  fontSize: 24,
                  fontWeight: 800,
                  color: isCrashing ? '#FCA5A5' : COLORS.gold,
                  transform: `scale(${1 + pulse * 0.05})`,
                }}
              >
                <Calendar size={22} />
                2026.{String(monthNum).padStart(2, '0')}.{String(dayNum).padStart(2, '0')}
              </div>

              <span style={{ fontFamily: FONT_SANS, fontSize: 24, fontWeight: 700, color: '#CBD5E1' }}>
                {isCrashing ? '十个月后 · 断崖大跳水' : '国际金价 · 冲顶避险狂欢'}
              </span>
            </div>

            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 50,
                fontWeight: 900,
                color: isCrashing ? '#FF4D4F' : COLORS.gold,
                transform: `scale(${1 + pulse * 0.05})`,
              }}
            >
              ${curPrice.toLocaleString()}
              <span style={{ fontSize: 20, color: '#64748B', marginLeft: 8 }}>/ oz</span>
            </div>
          </div>

          <div style={{ position: 'relative', width: chartW, height: chartH, margin: '0 auto' }}>
            <svg width={chartW} height={chartH} style={{ overflow: 'visible' }}>
              <defs>
                <linearGradient id="klineStroke" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#F5B841" />
                  <stop offset="30%" stopColor="#FFD166" />
                  <stop offset="55%" stopColor="#F97316" />
                  <stop offset="100%" stopColor="#EF4444" />
                </linearGradient>
                <linearGradient id="klineArea" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="0%"
                    stopColor={isCrashing ? '#EF4444' : '#F5B841'}
                    stopOpacity="0.34"
                  />
                  <stop
                    offset="100%"
                    stopColor={isCrashing ? '#EF4444' : '#F5B841'}
                    stopOpacity="0.0"
                  />
                </linearGradient>
              </defs>

              {[0.1, 0.35, 0.65, 0.92].map((ratio, idx) => (
                <g key={idx}>
                  <line
                    x1={0}
                    y1={chartH * ratio}
                    x2={chartW}
                    y2={chartH * ratio}
                    stroke="rgba(255,255,255,0.08)"
                    strokeDasharray="8 8"
                  />
                  <text
                    x={chartW + 14}
                    y={chartH * ratio + 6}
                    fill="#64748B"
                    fontFamily={FONT_MONO}
                    fontSize="16"
                  >
                    {['$5600', '$4900', '$4200', '$3500'][idx]}
                  </text>
                </g>
              ))}

              {/* Subtle Live Candlestick Volume Bars along the chart */}
              {KLINE_PTS.map(([px, py], i) => {
                if (px > drawProgress) return null;
                const isUp = i === 0 || py <= KLINE_PTS[i - 1][1];
                const barH = 34 + ((i * 23) % 52) + pulse * 14;
                return (
                  <rect
                    key={i}
                    x={px * chartW - 10}
                    y={chartH - barH}
                    width={20}
                    height={barH}
                    rx={4}
                    fill={isUp ? 'rgba(245, 184, 65, 0.24)' : 'rgba(239, 68, 68, 0.28)'}
                  />
                );
              })}

              {areaPath && <path d={areaPath} fill="url(#klineArea)" />}
              {linePath && (
                <path
                  d={linePath}
                  fill="none"
                  stroke="url(#klineStroke)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}

              {/* Live Tracking Laser Crosshair locked onto moving price dot */}
              <line
                x1={lastPt[0]}
                y1={0}
                x2={lastPt[0]}
                y2={chartH}
                stroke={isCrashing ? 'rgba(239,68,68,0.45)' : 'rgba(245,184,65,0.45)'}
                strokeWidth="2"
                strokeDasharray="6 6"
              />
              <line
                x1={0}
                y1={lastPt[1]}
                x2={chartW}
                y2={lastPt[1]}
                stroke={isCrashing ? 'rgba(239,68,68,0.35)' : 'rgba(245,184,65,0.35)'}
                strokeWidth="2"
                strokeDasharray="6 6"
              />

              {/* Pulsing Radar Halo around moving head */}
              <circle
                cx={lastPt[0]}
                cy={lastPt[1]}
                r={18 + pulse * 14}
                fill="none"
                stroke={isCrashing ? '#FF4D4F' : '#FFD166'}
                strokeWidth="3"
                opacity={0.7}
              />
              <circle
                cx={lastPt[0]}
                cy={lastPt[1]}
                r="11"
                fill={isCrashing ? '#FF4D4F' : '#FFD166'}
                stroke="#FFFFFF"
                strokeWidth="4"
              />
            </svg>

            {peakReached && (
              <div
                style={{
                  position: 'absolute',
                  left: 0.24 * chartW - 120,
                  top: -16,
                  padding: '8px 18px',
                  borderRadius: 12,
                  backgroundColor: 'rgba(245, 184, 65, 0.24)',
                  border: '1.5px solid #F5B841',
                  fontFamily: FONT_SANS,
                  fontSize: 20,
                  fontWeight: 800,
                  color: '#FFE58F',
                  transform: `scale(${0.75 + peakPop * 0.25}) translateY(${Math.sin(frame * 0.25) * 4}px)`,
                }}
              >
                👑 1.29 高点 $5,598.75 · 避险王牌
              </div>
            )}

            {t >= 6.3 && (
              <div
                style={{
                  position: 'absolute',
                  right: 12,
                  bottom: 24,
                  padding: '10px 22px',
                  borderRadius: 12,
                  backgroundColor: 'rgba(239, 68, 68, 0.28)',
                  border: '1.5px solid #EF4444',
                  fontFamily: FONT_SANS,
                  fontSize: 22,
                  fontWeight: 900,
                  color: '#FCA5A5',
                  transform: `scale(${0.75 + bottomPop * 0.25 + pulse * 0.05})`,
                }}
              >
                🥶 11.20 低点 $3,502.77 · 全员颤抖
              </div>
            )}
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // Part B: 3 Wave-Bobbing Brand Cards + Impact Shakes + Comet-Trail 5-Step Slide!
  const f = localFrame - Math.round(7.65 * FPS);
  const shake = getImpactShake(f, [42, 56, 70], 11);
  const showSlideOverlay = t >= 11.2;
  const slidePop = showSlideOverlay ? snappySpring(localFrame, Math.round(11.2 * FPS), 280, 15) : 0;

  const brands = [
    { name: '老庙黄金', high: '¥1,722', low: '¥1,080', diff: '-¥642/g', delay: 0, stampDelay: 42 },
    { name: '周生生', high: '¥1,708', low: '¥1,089', diff: '-¥619/g', delay: 8, stampDelay: 56 },
    { name: '周大福', high: '¥1,706', low: '¥1,088', diff: '-¥618/g', delay: 16, stampDelay: 70 },
  ];

  const slideProgress = clampInterpolate(t, [11.3, 14.8], [0, 1]);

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
          gap: 28,
          alignItems: 'center',
          transform: `translate(${shake.x}px, ${shake.y}px)`,
        }}
      >
        {/* Top Row: 3 Brand Jewelry Audit Cards */}
        <div style={{ display: 'flex', gap: 30 }}>
          {brands.map((b, i) => {
            const pop = snappySpring(f, b.delay, 280, 16);
            const bob = Math.sin(frame * 0.24 + i * 1.6) * 6;
            const stamped = f >= b.stampDelay;
            return (
              <div
                key={i}
                style={{
                  width: 470,
                  padding: '26px 30px',
                  borderRadius: 22,
                  backgroundColor: 'rgba(21, 23, 32, 0.94)',
                  border: stamped
                    ? `2px solid rgba(239, 68, 68, ${0.48 + pulse * 0.35})`
                    : '1px solid rgba(245, 184, 65, 0.35)',
                  transform: `translateY(${(1 - pop) * 40 + bob}px) scale(${1 + pulse * 0.015})`,
                  opacity: pop,
                  position: 'relative',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 18,
                  }}
                >
                  <span style={{ fontFamily: FONT_SANS, fontSize: 30, fontWeight: 900, color: '#FFFFFF' }}>
                    {b.name}
                  </span>
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 16,
                      color: COLORS.gold,
                      padding: '4px 12px',
                      borderRadius: 999,
                      backgroundColor: 'rgba(245, 184, 65, 0.14)',
                    }}
                  >
                    品牌金饰
                  </span>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <div style={{ fontSize: 15, color: '#64748B', fontFamily: FONT_SANS }}>年初高点</div>
                    <div
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 34,
                        fontWeight: 800,
                        color: COLORS.gold,
                        textDecoration: stamped ? 'line-through' : 'none',
                        opacity: stamped ? 0.55 : 1,
                      }}
                    >
                      {b.high}
                    </div>
                  </div>

                  <div style={{ transform: `translateY(${Math.sin(frame * 0.45 + i) * 4}px)` }}>
                    <TrendingDown size={32} color="#EF4444" />
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 15, color: '#94A3B8', fontFamily: FONT_SANS }}>11月低点</div>
                    <div style={{ fontFamily: FONT_MONO, fontSize: 38, fontWeight: 900, color: '#00E5FF' }}>
                      {b.low}
                    </div>
                  </div>
                </div>

                <StampBadge
                  text={b.diff}
                  frame={f}
                  delay={b.stampDelay}
                  rotate={-8}
                  fontSize={22}
                  style={{ position: 'absolute', top: 18, right: 122, padding: '5px 14px' }}
                />
              </div>
            );
          })}
        </div>

        {/* Bottom Panel: -37% Drawdown & Live Comet Slide Card */}
        <div
          style={{
            width: 1470,
            padding: '26px 40px',
            borderRadius: 24,
            backgroundColor: 'rgba(20, 22, 31, 0.95)',
            border: showSlideOverlay
              ? `2px solid rgba(236, 72, 153, ${0.58 + pulse * 0.35})`
              : '1px solid rgba(255,255,255,0.08)',
            boxShadow: showSlideOverlay
              ? `0 18px 56px rgba(236, 72, 153, ${0.2 + pulse * 0.14})`
              : 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            opacity: showSlideOverlay ? 0.35 + slidePop * 0.65 : 0.28,
            transform: `scale(${showSlideOverlay ? 0.96 + slidePop * 0.04 + pulse * 0.015 : 0.95})`,
          }}
        >
          <div style={{ display: 'flex', gap: 46, alignItems: 'center' }}>
            <div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 16, color: '#94A3B8' }}>TOTAL DRAWDOWN</div>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 66,
                  fontWeight: 900,
                  color: '#FF4D4F',
                  lineHeight: 1.05,
                  transform: `scale(${1 + pulse * 0.05})`,
                }}
              >
                -37%
              </div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 18, color: '#CBD5E1' }}>
                累计回撤 · 国际金价砸至 $3,502
              </div>
            </div>

            <div style={{ width: 2, height: 96, backgroundColor: 'rgba(255,255,255,0.1)' }} />

            <div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 16, color: '#94A3B8' }}>SINGLE WEEK PLUNGE</div>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 66,
                  fontWeight: 900,
                  color: '#EC4899',
                  lineHeight: 1.05,
                  transform: `scale(${1 + pulse * 0.05})`,
                }}
              >
                -8.9%
              </div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 18, color: '#CBD5E1' }}>
                单周连破五道关口 · 丝滑像滑梯
              </div>
            </div>
          </div>

          {/* Animated 5-Step Neon Slide SVG with Breaking Threshold Flash + Comet Trail */}
          <svg width="460" height="126" viewBox="0 0 460 126">
            <defs>
              <linearGradient id="slideG" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F5B841" />
                <stop offset="50%" stopColor="#EF4444" />
                <stop offset="100%" stopColor="#EC4899" />
              </linearGradient>
            </defs>
            {['3900', '3800', '3700', '3600', '3500'].map((lv, idx) => {
              const broken = slideProgress >= idx * 0.21 + 0.05;
              return (
                <g key={idx}>
                  <line
                    x1={idx * 90 + 18}
                    y1={idx * 22 + 24}
                    x2={idx * 90 + 82}
                    y2={idx * 22 + 24}
                    stroke={broken ? '#EF4444' : 'rgba(255,255,255,0.18)'}
                    strokeWidth={broken ? '3' : '2'}
                    strokeDasharray="4 4"
                  />
                  <text
                    x={idx * 90 + 22}
                    y={idx * 22 + 12}
                    fill={broken ? '#FF6B6B' : '#CBD5E1'}
                    fontFamily={FONT_MONO}
                    fontSize="14"
                    fontWeight="800"
                  >
                    {broken ? `✕ $${lv}` : `$${lv}`}
                  </text>
                </g>
              );
            })}
            <path
              d="M 15 28 C 140 36, 240 68, 440 112"
              fill="none"
              stroke="url(#slideG)"
              strokeWidth="8"
              strokeLinecap="round"
            />
            {/* Comet Ghost Trail Dots */}
            {[0.08, 0.04].map((offset, idx) => {
              const p = Math.max(0, slideProgress - offset);
              return (
                <circle
                  key={idx}
                  cx={15 + p * 425}
                  cy={28 + p * p * 84}
                  r={idx === 0 ? 6 : 9}
                  fill="#EC4899"
                  opacity={idx === 0 ? 0.35 : 0.6}
                />
              );
            })}
            <circle
              cx={15 + slideProgress * 425}
              cy={28 + slideProgress * slideProgress * 84}
              r={13 + pulse * 3}
              fill="#FFFFFF"
              stroke="#EC4899"
              strokeWidth="5"
            />
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};
