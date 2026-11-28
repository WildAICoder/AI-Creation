import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';
import { BearShortMascot, JensenJacketMascot } from '../components/Mascots';
import { StampBadge } from '../components/StampBadge';
import { FONT_MONO, FONT_SANS, popSpring, snappySpring } from '../theme';

/**
 * Scene 1A: 老黄辞职刚跑路，英伟达砸到一二五 (f44 -> f168, 124 frames)
 */
export const Scene1ADrop125: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const leftP = snappySpring(localFrame, 2);
  const rightP = snappySpring(localFrame, 12);
  const exitSlide = interpolate(localFrame, [8, 52], [0, 75], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const price = interpolate(localFrame, [35, 92], [148.6, 125.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const dropProgress = interpolate(localFrame, [32, 92], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const candles = [
    { x: 40, h: 42, y: 40, up: true },
    { x: 96, h: 52, y: 50, up: false },
    { x: 152, h: 68, y: 72, up: false },
    { x: 208, h: 92, y: 98, up: false },
    { x: 264, h: 125, y: 128, up: false },
  ];

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '105px 96px 145px 96px',
        gap: 44,
      }}
    >
      {/* Left Card: Breaking News Resignation Alert */}
      <div
        style={{
          width: 680,
          height: 500,
          borderRadius: 24,
          backgroundColor: '#13151C',
          border: '1.5px solid rgba(239, 68, 68, 0.42)',
          boxShadow: '0 24px 60px rgba(0,0,0,0.45), 0 0 36px rgba(239,68,68,0.12)',
          padding: '32px 36px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          overflow: 'hidden',
          transform: `translateY(${interpolate(leftP, [0, 1], [36, 0])}px)`,
          opacity: leftP,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span
            style={{
              padding: '6px 14px',
              borderRadius: 8,
              backgroundColor: '#EF4444',
              color: '#FFFFFF',
              fontFamily: FONT_MONO,
              fontSize: 15,
              fontWeight: 800,
              letterSpacing: '0.08em',
            }}
          >
            BREAKING · NOV 12
          </span>
          <span style={{ fontFamily: FONT_MONO, fontSize: 15, color: '#94A3B8' }}>
            SEC FORM 8-K
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 28, marginTop: 10 }}>
          <div style={{ transform: `translateX(${exitSlide * 0.5}px)` }}>
            <JensenJacketMascot outfit="leather" size={160} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: FONT_SANS, fontSize: 40, fontWeight: 900, color: '#F8FAFC' }}>
              黄仁勋宣布辞职
            </div>
            <div
              style={{
                marginTop: 10,
                fontFamily: FONT_SANS,
                fontSize: 22,
                fontWeight: 600,
                color: '#94A3B8',
                lineHeight: 1.5,
              }}
            >
              标志性黑皮衣离场，华尔街当场地震
            </div>
            <div
              style={{
                marginTop: 16,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '6px 14px',
                borderRadius: 10,
                backgroundColor: 'rgba(239,68,68,0.14)',
                color: '#FCA5A5',
                fontFamily: FONT_MONO,
                fontSize: 16,
                fontWeight: 700,
              }}
            >
              STATUS: CEO_LEFT_BUILDING →
            </div>
          </div>
        </div>

        <div
          style={{
            padding: '14px 18px',
            borderRadius: 14,
            backgroundColor: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: FONT_MONO,
            fontSize: 16,
            color: '#CBD5E1',
          }}
        >
          <span>TICKER: NASDAQ: NVDA</span>
          <span style={{ color: '#EF4444', fontWeight: 800 }}>PANIC SELLING</span>
        </div>

        {/* Slammed Stamp */}
        <div style={{ position: 'absolute', top: 52, right: 34 }}>
          <StampBadge
            text="已辞职跑路"
            subtext="RESIGNED"
            color="#EF4444"
            rotate={11}
            localFrame={localFrame}
            delay={24}
            size="sm"
          />
        </div>
      </div>

      {/* Right Card: Live NVDA Plunge to $125 */}
      <div
        style={{
          width: 720,
          height: 500,
          borderRadius: 24,
          backgroundColor: '#13151C',
          border: '1.5px solid rgba(239, 68, 68, 0.36)',
          boxShadow: '0 24px 60px rgba(0,0,0,0.45)',
          padding: '32px 36px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          transform: `translateY(${interpolate(rightP, [0, 1], [36, 0])}px)`,
          opacity: rightP,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 16, color: '#94A3B8', fontWeight: 700 }}>
              NVIDIA CORP · REALTIME
            </div>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 74,
                fontWeight: 900,
                color: '#EF4444',
                lineHeight: 1.05,
                marginTop: 4,
              }}
            >
              ${price.toFixed(2)}
            </div>
          </div>
          <div
            style={{
              padding: '10px 18px',
              borderRadius: 12,
              backgroundColor: 'rgba(239, 68, 68, 0.16)',
              border: '1px solid rgba(239, 68, 68, 0.45)',
              fontFamily: FONT_MONO,
              fontSize: 22,
              fontWeight: 800,
              color: '#FCA5A5',
            }}
          >
            ▼ -15.8%
          </div>
        </div>

        {/* Crisp SVG Falling Candlesticks */}
        <svg width="648" height="260" viewBox="0 0 648 260" style={{ overflow: 'visible' }}>
          {/* Dashed floor line at $125 */}
          <line
            x1="0"
            y1="230"
            x2="648"
            y2="230"
            stroke="#EF4444"
            strokeWidth="2"
            strokeDasharray="8 8"
            opacity="0.7"
          />
          <text
            x="640"
            y="220"
            textAnchor="end"
            fill="#FCA5A5"
            fontFamily="CascadiaCode"
            fontSize="16"
            fontWeight="700"
          >
            LOW $125.00
          </text>

          {candles.map((c, idx) => {
            const appear = interpolate(
              dropProgress,
              [idx * 0.16, idx * 0.16 + 0.25],
              [0, 1],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
            );
            const col = c.up ? '#22C55E' : '#EF4444';
            const scaledH = c.h * appear;
            return (
              <g key={idx} opacity={appear}>
                <line
                  x1={c.x * 2 + 30}
                  y1={c.y - 16}
                  x2={c.x * 2 + 30}
                  y2={c.y + scaledH + 14}
                  stroke={col}
                  strokeWidth="4"
                />
                <rect
                  x={c.x * 2 + 8}
                  y={c.y}
                  width={44}
                  height={Math.max(4, scaledH)}
                  rx={6}
                  fill={col}
                />
              </g>
            );
          })}
        </svg>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 1B: 董事放话绝不请，猎头满街找替补 (f168 -> f282, 114 frames)
 */
export const Scene1BBoardHunt: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const leftP = snappySpring(localFrame, 2);
  const candidates = [
    { id: '#01', name: '硅谷职业经理人 A', tag: '无皮衣 PASS', delay: 44 },
    { id: '#02', name: '华尔街西装高管 B', tag: '不懂 GPU PASS', delay: 58 },
    { id: '#03', name: '全网海选 CEO 替补', tag: '404 NOT FOUND', delay: 72 },
  ];

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '105px 96px 145px 96px',
        gap: 44,
      }}
    >
      {/* Left: Official Board Resolution Memo */}
      <div
        style={{
          width: 660,
          height: 500,
          borderRadius: 24,
          backgroundColor: '#13151C',
          border: '1.5px solid rgba(245, 158, 11, 0.42)',
          boxShadow: '0 24px 60px rgba(0,0,0,0.45)',
          padding: '34px 38px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          transform: `translateY(${interpolate(leftP, [0, 1], [30, 0])}px)`,
          opacity: leftP,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 15,
              fontWeight: 800,
              color: '#F59E0B',
              letterSpacing: '0.1em',
            }}
          >
            BOARD OF DIRECTORS · OFFICIAL
          </span>
          <span style={{ fontFamily: FONT_MONO, fontSize: 14, color: '#64748B' }}>2026-11-17</span>
        </div>

        <div style={{ marginTop: 12 }}>
          <div style={{ fontFamily: FONT_SANS, fontSize: 42, fontWeight: 900, color: '#F8FAFC', lineHeight: 1.25 }}>
            “绝不考虑请回
            <br />
            黄仁勋担任 CEO”
          </div>
          <div
            style={{
              marginTop: 18,
              fontFamily: FONT_SANS,
              fontSize: 22,
              color: '#94A3B8',
              lineHeight: 1.5,
            }}
          >
            董事会公开表态：已正式启动全球猎头计划
          </div>
        </div>

        <div
          style={{
            padding: '14px 20px',
            borderRadius: 14,
            backgroundColor: 'rgba(245, 158, 11, 0.10)',
            border: '1px solid rgba(245, 158, 11, 0.30)',
            fontFamily: FONT_MONO,
            fontSize: 16,
            color: '#FCD34D',
            fontWeight: 700,
          }}
        >
          FLAG_STATUS: 话已说满 · 铁板钉钉 (?)
        </div>

        {/* Slammed Stamp */}
        <div style={{ position: 'absolute', bottom: 108, right: 28 }}>
          <StampBadge
            text="绝不请回"
            subtext="NO RETURN"
            color="#EF4444"
            rotate={-12}
            localFrame={localFrame}
            delay={20}
            size="md"
          />
        </div>
      </div>

      {/* Right: 3-Card Headhunter Audit */}
      <div style={{ width: 740, display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 18,
            fontWeight: 800,
            color: '#F59E0B',
            letterSpacing: '0.1em',
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <span>GLOBAL HEADHUNTER SCANNER</span>
          <span>MATCHES: 0</span>
        </div>

        {candidates.map((cand, idx) => {
          const p = popSpring(localFrame, cand.delay);
          const visible = localFrame >= cand.delay;
          return (
            <div
              key={idx}
              style={{
                height: 132,
                borderRadius: 20,
                backgroundColor: '#161922',
                border: '1.5px solid rgba(255,255,255,0.10)',
                padding: '0 28px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                opacity: visible ? p : 0.16,
                transform: `translateX(${visible ? interpolate(p, [0, 1], [44, 0]) : 20}px)`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                <div
                  style={{
                    width: 58,
                    height: 58,
                    borderRadius: 14,
                    backgroundColor: 'rgba(245, 158, 11, 0.14)',
                    border: '1px solid rgba(245, 158, 11, 0.4)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: FONT_MONO,
                    fontSize: 22,
                    fontWeight: 900,
                    color: '#FCD34D',
                  }}
                >
                  {cand.id}
                </div>
                <div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 28, fontWeight: 800, color: '#F8FAFC' }}>
                    {cand.name}
                  </div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: '#64748B', marginTop: 4 }}>
                    CEO REPLACEMENT CANDIDATE
                  </div>
                </div>
              </div>

              <div
                style={{
                  padding: '8px 18px',
                  borderRadius: 10,
                  backgroundColor: 'rgba(239, 68, 68, 0.16)',
                  border: '1px solid rgba(239, 68, 68, 0.45)',
                  fontFamily: FONT_MONO,
                  fontSize: 16,
                  fontWeight: 800,
                  color: '#FCA5A5',
                }}
              >
                ✕ {cand.tag}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 1C: 千亿财报扛不住，连跌几天真离谱 (f282 -> f404, 122 frames)
 */
export const Scene1CEarningsCrash: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const leftP = snappySpring(localFrame, 2);
  const rightP = snappySpring(localFrame, 22);
  const mercuryH = interpolate(localFrame, [45, 108], [32, 96], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const days = [
    { day: 'DAY 1', val: '-4.2%', h: 55 },
    { day: 'DAY 2', val: '-5.1%', h: 74 },
    { day: 'DAY 3', val: '-3.8%', h: 92 },
    { day: 'DAY 4', val: '-4.9%', h: 118 },
  ];

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '105px 96px 145px 96px',
        gap: 44,
      }}
    >
      {/* Left: Explosive Q3 Earnings Card */}
      <div
        style={{
          width: 650,
          height: 500,
          borderRadius: 24,
          backgroundColor: '#13151C',
          border: '1.5px solid rgba(118, 185, 0, 0.45)',
          boxShadow: '0 24px 60px rgba(0,0,0,0.45), 0 0 36px rgba(118,185,0,0.12)',
          padding: '34px 36px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          transform: `translateY(${interpolate(leftP, [0, 1], [32, 0])}px)`,
          opacity: leftP,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 800, color: '#BEF264' }}>
            Q3 EARNINGS · NOV 17
          </span>
          <span
            style={{
              padding: '4px 12px',
              borderRadius: 99,
              backgroundColor: 'rgba(118,185,0,0.2)',
              color: '#BEF264',
              fontFamily: FONT_MONO,
              fontSize: 14,
              fontWeight: 800,
            }}
          >
            BEAT ESTIMATES
          </span>
        </div>

        <div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 22, color: '#94A3B8', fontWeight: 700 }}>
            单季总营收（历史炸裂）
          </div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 82,
              fontWeight: 900,
              color: '#76B900',
              lineHeight: 1.1,
              marginTop: 6,
            }}
          >
            $1,158亿
          </div>
          <div
            style={{
              marginTop: 12,
              display: 'inline-block',
              padding: '8px 18px',
              borderRadius: 12,
              backgroundColor: 'rgba(34, 197, 94, 0.16)',
              color: '#4ADE80',
              fontFamily: FONT_MONO,
              fontSize: 26,
              fontWeight: 900,
            }}
          >
            YoY +103% ▲
          </div>
        </div>

        <div
          style={{
            padding: '14px 18px',
            borderRadius: 14,
            backgroundColor: 'rgba(255,255,255,0.04)',
            fontFamily: FONT_SANS,
            fontSize: 19,
            color: '#CBD5E1',
          }}
        >
          利好出尽？市场根本不买账，照砸不误！
        </div>

        <div style={{ position: 'absolute', bottom: 96, right: 26 }}>
          <StampBadge
            text="照样扛不住"
            subtext="STILL DUMPING"
            color="#EF4444"
            rotate={-10}
            localFrame={localFrame}
            delay={34}
            size="sm"
          />
        </div>
      </div>

      {/* Right: 4-Day Red Drop + Confusion Thermometer */}
      <div
        style={{
          width: 750,
          height: 500,
          borderRadius: 24,
          backgroundColor: '#13151C',
          border: '1.5px solid rgba(239, 68, 68, 0.38)',
          padding: '32px 36px',
          display: 'flex',
          alignItems: 'stretch',
          gap: 32,
          transform: `translateY(${interpolate(rightP, [0, 1], [32, 0])}px)`,
          opacity: rightP,
        }}
      >
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 800, color: '#FCA5A5' }}>
            CONSECUTIVE RED SESSIONS
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, height: 270, paddingTop: 28 }}>
            {days.map((d, idx) => {
              const p = popSpring(localFrame, 46 + idx * 10);
              return (
                <div key={idx} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 15, color: '#94A3B8', marginBottom: 8 }}>
                    {d.day}
                  </span>
                  <div
                    style={{
                      width: '100%',
                      height: Math.round(d.h * p) + 32,
                      borderRadius: 12,
                      background: 'linear-gradient(180deg, #EF4444 0%, #991B1B 100%)',
                      display: 'flex',
                      alignItems: 'flex-end',
                      justifyContent: 'center',
                      paddingBottom: 10,
                      boxShadow: '0 10px 26px rgba(239,68,68,0.3)',
                    }}
                  >
                    <span style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: '#FFFFFF' }}>
                      {d.val}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ fontFamily: FONT_SANS, fontSize: 24, fontWeight: 900, color: '#F8FAFC' }}>
            越是利好越往下砸，散户心态直接崩盘
          </div>
        </div>

        {/* Vertical Blood Pressure / Confusion Gauge */}
        <div
          style={{
            width: 126,
            borderRadius: 18,
            backgroundColor: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.08)',
            padding: '18px 14px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <BearShortMascot mood="panic" size={74} />
          <div
            style={{
              width: 24,
              height: 230,
              borderRadius: 99,
              backgroundColor: 'rgba(255,255,255,0.08)',
              display: 'flex',
              alignItems: 'flex-end',
              overflow: 'hidden',
              padding: 3,
            }}
          >
            <div
              style={{
                width: '100%',
                height: `${mercuryH}%`,
                borderRadius: 99,
                background: 'linear-gradient(0deg, #F59E0B 0%, #EF4444 100%)',
                boxShadow: '0 0 18px #EF4444',
              }}
            />
          </div>
          <span style={{ fontFamily: FONT_SANS, fontSize: 16, fontWeight: 900, color: '#FCA5A5' }}>
            真离谱!
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 1D: 割肉清仓反手赌，做空这波稳暴富 (f404 -> f528, 124 frames)
 */
export const Scene1DShortAllIn: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const cardP = snappySpring(localFrame, 2);
  const clickedSell = localFrame >= 36;
  const clickedShort = localFrame >= 68;

  // Animated cursor gliding from Sell button -> Short button
  const cursorX = interpolate(localFrame, [10, 34, 48, 66], [920, 480, 480, 960], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorY = interpolate(localFrame, [10, 34, 48, 66], [460, 360, 360, 360], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorScale =
    (localFrame >= 34 && localFrame <= 39) || (localFrame >= 66 && localFrame <= 71) ? 0.84 : 1;

  const fantasyProfit = Math.round(
    interpolate(localFrame, [68, 114], [0, 888888], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '105px 96px 145px 96px',
      }}
    >
      <div
        style={{
          width: 1400,
          height: 510,
          borderRadius: 28,
          backgroundColor: '#13151C',
          border: '1.5px solid rgba(249, 115, 22, 0.45)',
          boxShadow: '0 28px 70px rgba(0,0,0,0.5)',
          padding: '36px 44px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          transform: `scale(${interpolate(cardP, [0, 1], [0.94, 1]).toFixed(3)})`,
          opacity: cardP,
        }}
      >
        {/* Top bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <BearShortMascot mood="smug" size={86} />
            <div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: '#F97316', fontWeight: 800 }}>
                RETAIL BROKER TERMINAL · MARGIN 10X
              </div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 34, fontWeight: 900, color: '#F8FAFC' }}>
                自信空头一键翻身控制台
              </div>
            </div>
          </div>

          <div
            style={{
              padding: '12px 24px',
              borderRadius: 16,
              backgroundColor: 'rgba(250, 204, 21, 0.12)',
              border: '1px solid rgba(250, 204, 21, 0.45)',
              textAlign: 'right',
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 13, color: '#FDE047', fontWeight: 700 }}>
              FANTASY TARGET P&L
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 34, fontWeight: 900, color: '#FACC15' }}>
              +${fantasyProfit.toLocaleString()}
            </div>
          </div>
        </div>

        {/* Two giant interactive action buttons */}
        <div style={{ display: 'flex', gap: 36, marginTop: 12 }}>
          {/* Step 1: Panic Sell at $125 */}
          <div
            style={{
              flex: 1,
              height: 220,
              borderRadius: 22,
              backgroundColor: clickedSell ? 'rgba(239, 68, 68, 0.22)' : 'rgba(255,255,255,0.04)',
              border: clickedSell ? '2.5px solid #EF4444' : '1.5px solid rgba(255,255,255,0.12)',
              padding: '26px 32px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 16, color: '#FCA5A5', fontWeight: 800 }}>
              STEP 01 · PANIC LIQUIDATE
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 40, fontWeight: 900, color: '#FFFFFF' }}>
              🔪 $125.00 割肉清仓
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, color: clickedSell ? '#4ADE80' : '#94A3B8', fontWeight: 700 }}>
              {clickedSell ? '✓ EXECUTED · 100% SOLD AT BOTTOM' : 'CLICK TO SELL ALL SHARES'}
            </div>
          </div>

          {/* Step 2: 10X Short All-In */}
          <div
            style={{
              flex: 1,
              height: 220,
              borderRadius: 22,
              background: clickedShort
                ? 'linear-gradient(135deg, rgba(249,115,22,0.34) 0%, rgba(234,179,8,0.28) 100%)'
                : 'rgba(255,255,255,0.04)',
              border: clickedShort ? '2.5px solid #FACC15' : '1.5px solid rgba(255,255,255,0.12)',
              padding: '26px 32px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: clickedShort ? '0 0 42px rgba(250, 204, 21, 0.25)' : 'none',
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 16, color: '#FDE047', fontWeight: 800 }}>
              STEP 02 · REVERSE SHORT 10X
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 40, fontWeight: 900, color: '#FFFFFF' }}>
              🎰 反手梭哈做空 NVDA
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, color: clickedShort ? '#FDE047' : '#94A3B8', fontWeight: 700 }}>
              {clickedShort ? '🔥 ALL-IN SHORT ACTIVE · 稳暴富!' : 'READY TO SHORT ALL-IN'}
            </div>
          </div>
        </div>

        {/* Bottom warning ticker */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: FONT_MONO,
            fontSize: 16,
            color: '#94A3B8',
          }}
        >
          <span>RISK WARNING: UNLIMITED LOSS POTENTIAL</span>
          <span style={{ color: '#F97316', fontWeight: 800 }}>TRADER: “怕什么，稳吃大肉！”</span>
        </div>

        {/* Animated Cursor */}
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          style={{
            position: 'absolute',
            left: cursorX,
            top: cursorY,
            transform: `scale(${cursorScale})`,
            filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.6))',
            pointerEvents: 'none',
          }}
        >
          <path
            d="M8 5 L38 22 L23 26 L18 41 Z"
            fill="#FFFFFF"
            stroke="#0F172A"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </AbsoluteFill>
  );
};
