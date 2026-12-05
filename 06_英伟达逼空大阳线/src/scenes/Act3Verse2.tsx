import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';
import { BearShortMascot, JensenJacketMascot, SweetCSMascot } from '../components/Mascots';
import { StampBadge } from '../components/StampBadge';
import { FONT_MONO, FONT_SANS, popSpring, snappySpring } from '../theme';

/**
 * Scene 3A: 哎呀恭喜大空头，才过短短十一天 (f769 -> f894, 125 frames, Warm Cream)
 */
export const Scene3A11Days: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const leftP = snappySpring(localFrame, 2);
  const rightP = snappySpring(localFrame, 16);
  const dayNum = Math.round(
    interpolate(localFrame, [42, 84], [12, 23], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const elapsed = dayNum - 12;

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
      {/* Left: Warm Cream Mocking VIP Greeting Card */}
      <div
        style={{
          width: 720,
          height: 490,
          borderRadius: 28,
          backgroundColor: '#FFFFFF',
          border: '1.5px solid rgba(26, 29, 36, 0.10)',
          boxShadow: '0 24px 54px rgba(26, 29, 36, 0.08)',
          padding: '38px 42px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          transform: `translateY(${interpolate(leftP, [0, 1], [32, 0])}px)`,
          opacity: leftP,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span
            style={{
              padding: '7px 16px',
              borderRadius: 99,
              backgroundColor: '#FEE2E2',
              color: '#DC2626',
              fontFamily: FONT_MONO,
              fontSize: 15,
              fontWeight: 800,
            }}
          >
            VIP CONGRATS · 券商甜妹播报
          </span>
          <span style={{ fontFamily: FONT_MONO, fontSize: 15, color: '#64748B' }}>2026-11-23</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          <SweetCSMascot mood="wink" size={160} />
          <div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 48, fontWeight: 900, color: '#1A1D24', lineHeight: 1.2 }}>
              哎呀，恭喜大空头~
            </div>
            <div style={{ marginTop: 12, fontFamily: FONT_SANS, fontSize: 24, fontWeight: 700, color: '#E85D4A' }}>
              您的“稳吃大肉”体验卡已光速到期 ✨
            </div>
          </div>
        </div>

        <div
          style={{
            padding: '16px 22px',
            borderRadius: 16,
            backgroundColor: '#F6F2EA',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontFamily: FONT_SANS,
            fontSize: 20,
            fontWeight: 700,
            color: '#334155',
          }}
        >
          <span>11月12日 辞职 → 11月23日 复职</span>
          <span style={{ color: '#10B981', fontFamily: FONT_MONO, fontWeight: 900 }}>PLOT TWIST ✓</span>
        </div>
      </div>

      {/* Right: Flipping Calendar Widget */}
      <div
        style={{
          width: 620,
          height: 490,
          borderRadius: 28,
          backgroundColor: '#FFFFFF',
          border: '1.5px solid rgba(232, 93, 74, 0.25)',
          boxShadow: '0 24px 54px rgba(26, 29, 36, 0.08)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          transform: `translateY(${interpolate(rightP, [0, 1], [32, 0])}px)`,
          opacity: rightP,
        }}
      >
        <div
          style={{
            height: 82,
            backgroundColor: '#E85D4A',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 34px',
            color: '#FFFFFF',
            fontFamily: FONT_MONO,
            fontSize: 24,
            fontWeight: 900,
          }}
        >
          <span>NOVEMBER 2026</span>
          <span>Δ {elapsed} DAYS</span>
        </div>

        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
          }}
        >
          <div style={{ fontFamily: FONT_MONO, fontSize: 168, fontWeight: 900, color: '#1A1D24', lineHeight: 1 }}>
            {dayNum}
          </div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 26, fontWeight: 800, color: dayNum === 23 ? '#10B981' : '#64748B' }}>
            {dayNum === 23 ? '🎉 董事会全票请回官复原职！' : '猎头满街乱窜中...'}
          </div>
        </div>

        <div style={{ position: 'absolute', bottom: 32, right: 28 }}>
          <StampBadge
            text="短短11天"
            subtext="ONLY 11 DAYS"
            color="#E85D4A"
            bgColor="rgba(232, 93, 74, 0.10)"
            rotate={-10}
            localFrame={localFrame}
            delay={78}
            size="sm"
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 3B: 脱了皮衣换夹克，全票请回打肿脸 (f894 -> f1012, 118 frames, Light Pastel)
 */
export const Scene3BJacketFlip: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const leftP = snappySpring(localFrame, 2);
  const rightP = popSpring(localFrame, 22);
  const votePct = Math.round(
    interpolate(localFrame, [46, 86], [0, 100], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '98px 96px 142px 96px',
        gap: 28,
      }}
    >
      {/* Wardrobe Comparison Row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1420 }}>
        {/* Left Dimmed Card: Black Leather Jacket */}
        <div
          style={{
            flex: 1,
            height: 360,
            borderRadius: 26,
            backgroundColor: 'rgba(255,255,255,0.72)',
            border: '1.5px solid rgba(15, 23, 42, 0.10)',
            padding: '28px 34px',
            display: 'flex',
            alignItems: 'center',
            gap: 28,
            opacity: leftP * 0.72,
            transform: `translateX(${interpolate(leftP, [0, 1], [-24, 0])}px)`,
          }}
        >
          <JensenJacketMascot outfit="leather" size={168} />
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: '#64748B', fontWeight: 700 }}>
              11.12 · PREVIOUS OUTFIT
            </div>
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 40,
                fontWeight: 900,
                color: '#475569',
                textDecoration: 'line-through',
                marginTop: 6,
              }}
            >
              标志性黑皮衣
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 20, color: '#64748B', marginTop: 10 }}>
              暂时下线休年假中...
            </div>
          </div>
        </div>

        {/* Center Transition Arrow */}
        <div
          style={{
            width: 82,
            height: 82,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #65A30D 0%, #10B981 100%)',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 40,
            fontWeight: 900,
            boxShadow: '0 14px 36px rgba(101, 163, 13, 0.35)',
            transform: `scale(${rightP.toFixed(3)})`,
          }}
        >
          →
        </div>

        {/* Right Radiant Card: Executive Admin Jacket */}
        <div
          style={{
            flex: 1.15,
            height: 360,
            borderRadius: 26,
            backgroundColor: '#FFFFFF',
            border: '2.5px solid #65A30D',
            boxShadow: '0 24px 60px rgba(101, 163, 13, 0.18)',
            padding: '28px 34px',
            display: 'flex',
            alignItems: 'center',
            gap: 28,
            position: 'relative',
            transform: `scale(${interpolate(rightP, [0, 1], [0.85, 1]).toFixed(3)})`,
            opacity: rightP,
          }}
        >
          <JensenJacketMascot outfit="adminJacket" size={180} />
          <div>
            <span
              style={{
                padding: '5px 14px',
                borderRadius: 99,
                backgroundColor: '#ECFCCB',
                color: '#3F6212',
                fontFamily: FONT_MONO,
                fontSize: 14,
                fontWeight: 800,
              }}
            >
              11.23 · NEW SKIN UNLOCKED
            </span>
            <div style={{ fontFamily: FONT_SANS, fontSize: 44, fontWeight: 900, color: '#0F172A', marginTop: 8 }}>
              稀有“行政夹克”
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 21, fontWeight: 700, color: '#10B981', marginTop: 8 }}>
              ✓ 官复原职 · 霸气接管全场
            </div>
          </div>

          <div style={{ position: 'absolute', top: 20, right: 20 }}>
            <StampBadge
              text="打肿脸"
              subtext="SLAPPED"
              color="#E85D4A"
              bgColor="rgba(232,93,74,0.12)"
              rotate={12}
              localFrame={localFrame}
              delay={68}
              size="sm"
            />
          </div>
        </div>
      </div>

      {/* Bottom Unanimous Board Vote Bar */}
      <div
        style={{
          width: 1420,
          padding: '22px 34px',
          borderRadius: 20,
          backgroundColor: '#FFFFFF',
          border: '1.5px solid rgba(15, 23, 42, 0.08)',
          boxShadow: '0 14px 36px rgba(15, 23, 42, 0.06)',
          display: 'flex',
          alignItems: 'center',
          gap: 28,
        }}
      >
        <div style={{ fontFamily: FONT_SANS, fontSize: 24, fontWeight: 900, color: '#0F172A', whiteSpace: 'nowrap' }}>
          董事会复职投票
        </div>
        <div
          style={{
            flex: 1,
            height: 22,
            borderRadius: 99,
            backgroundColor: '#E2E8F0',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${votePct}%`,
              height: '100%',
              borderRadius: 99,
              background: 'linear-gradient(90deg, #65A30D 0%, #10B981 55%, #0EA5E9 100%)',
            }}
          />
        </div>
        <div style={{ fontFamily: FONT_MONO, fontSize: 30, fontWeight: 900, color: '#65A30D', whiteSpace: 'nowrap' }}>
          {votePct}% 全票通过
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 3C: 单日暴涨三十一，一根垂直大阳线 (f1012 -> f1125, 113 frames, Obsidian + Green Rocket)
 */
export const Scene3CVerticalCandle: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const rocketProgress = interpolate(localFrame, [34, 72], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const candleH = interpolate(rocketProgress, [0, 1], [18, 355]);
  const shattered = localFrame >= 64;
  const shardFly = interpolate(localFrame, [64, 96], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pct = interpolate(rocketProgress, [0, 1], [0.8, 31.48]);
  const price = interpolate(rocketProgress, [0, 1], [125.0, 165.05]);

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '100px 96px 142px 96px',
      }}
    >
      <div
        style={{
          width: 1420,
          height: 520,
          borderRadius: 28,
          backgroundColor: '#11141C',
          border: '1.5px solid rgba(34, 197, 94, 0.45)',
          boxShadow: '0 28px 70px rgba(0,0,0,0.52), 0 0 48px rgba(34, 197, 94, 0.16)',
          padding: '32px 44px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 16, color: '#4ADE80', fontWeight: 800 }}>
              NASDAQ: NVDA · NOV 23, 2026 · INTRADAY CHART
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 22, marginTop: 6 }}>
              <span style={{ fontFamily: FONT_MONO, fontSize: 64, fontWeight: 900, color: '#FFFFFF' }}>
                ${price.toFixed(2)}
              </span>
              <span
                style={{
                  padding: '6px 18px',
                  borderRadius: 12,
                  backgroundColor: 'rgba(34, 197, 94, 0.22)',
                  color: '#4ADE80',
                  fontFamily: FONT_MONO,
                  fontSize: 32,
                  fontWeight: 900,
                }}
              >
                ▲ +{pct.toFixed(2)}%
              </span>
            </div>
          </div>

          <StampBadge
            text="垂直大阳线"
            subtext="SHORT SQUEEZE!"
            color="#22C55E"
            bgColor="rgba(34,197,94,0.14)"
            rotate={8}
            localFrame={localFrame}
            delay={64}
            size="md"
          />
        </div>

        {/* SVG Chart with Short Entry Pin & Vertical Roof-Smashing Green Candle */}
        <svg width="1332" height="360" viewBox="0 0 1332 360" style={{ overflow: 'visible' }}>
          {/* Resistance ceiling line that gets smashed! */}
          <line
            x1="0"
            y1="82"
            x2="1332"
            y2="82"
            stroke="#EF4444"
            strokeWidth="2.5"
            strokeDasharray="10 10"
            opacity={shattered ? 0.35 : 0.8}
          />
          <text x="16" y="70" fill="#FCA5A5" fontFamily="CascadiaCode" fontSize="16" fontWeight="700">
            SHORT STOP-LOSS CEILING ($148.00) — SMASHED!
          </text>

          {/* Small prior red candles leading down to $125 */}
          {[
            { x: 140, y: 185, h: 42 },
            { x: 250, y: 215, h: 48 },
            { x: 360, y: 245, h: 52 },
            { x: 470, y: 270, h: 46 },
            { x: 580, y: 288, h: 38 },
          ].map((c, idx) => (
            <g key={idx}>
              <line x1={c.x + 22} y1={c.y - 12} x2={c.x + 22} y2={c.y + c.h + 12} stroke="#EF4444" strokeWidth="3" />
              <rect x={c.x} y={c.y} width={44} height={c.h} rx={6} fill="#EF4444" opacity="0.85" />
            </g>
          ))}

          {/* Entry Pin at $125 */}
          <g transform="translate(550, 326)">
            <rect x="0" y="0" width="215" height="36" rx="8" fill="#EF4444" />
            <text x="107" y="24" textAnchor="middle" fill="#FFFFFF" fontFamily="NotoSansSC" fontSize="16" fontWeight="900">
              ▼ 你的空单开仓 $125
            </text>
          </g>

          {/* GIANT VERTICAL GREEN CANDLE shooting straight up! */}
          <g>
            <line
              x1="930"
              y1={325 - candleH - 22}
              x2="930"
              y2="334"
              stroke="#4ADE80"
              strokeWidth="6"
            />
            <rect
              x="874"
              y={325 - candleH}
              width="112"
              height={candleH}
              rx="12"
              fill="url(#verticalGreenGrad)"
              stroke="#BBF7D0"
              strokeWidth="2.5"
            />
            <defs>
              <linearGradient id="verticalGreenGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#86EFAC" />
                <stop offset="45%" stopColor="#22C55E" />
                <stop offset="100%" stopColor="#15803D" />
              </linearGradient>
            </defs>
          </g>

          {/* Shatter Shards when smashing through ceiling */}
          {shattered &&
            [-130, -85, -45, 50, 95, 145].map((dx, i) => {
              const x = 930 + dx * (0.3 + shardFly * 1.15);
              const y = 78 - Math.abs(dx) * 0.4 * shardFly + shardFly * shardFly * 75;
              const rot = dx * shardFly * 2;
              return (
                <rect
                  key={i}
                  x={x}
                  y={y}
                  width={18}
                  height={10}
                  rx={3}
                  fill={i % 2 === 0 ? '#4ADE80' : '#FDE047'}
                  opacity={1 - shardFly * 0.85}
                  transform={`rotate(${rot} ${x} ${y})`}
                />
              );
            })}
        </svg>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 3D: 市值飙升近万亿，你的空单化成烟 (f1125 -> f1240, 115 frames, Deep Aurora)
 */
export const Scene3DTrillionSmoke: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const leftP = snappySpring(localFrame, 2);
  const rightP = snappySpring(localFrame, 28);
  const capVal = Math.round(
    interpolate(localFrame, [4, 52], [1800, 9520], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const smokeRise = interpolate(localFrame, [54, 114], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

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
      {/* Left: +$9,520亿 Market Cap Surge Card */}
      <div
        style={{
          width: 710,
          height: 500,
          borderRadius: 28,
          backgroundColor: 'rgba(17, 22, 40, 0.90)',
          border: '1.5px solid rgba(118, 185, 0, 0.5)',
          boxShadow: '0 24px 64px rgba(0,0,0,0.48), 0 0 42px rgba(118,185,0,0.16)',
          padding: '38px 42px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          transform: `translateY(${interpolate(leftP, [0, 1], [32, 0])}px)`,
          opacity: leftP,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 800, color: '#BEF264' }}>
            MARKET CAP EXPLOSION · ALL-TIME RECORD
          </span>
          <span
            style={{
              padding: '5px 14px',
              borderRadius: 99,
              backgroundColor: 'rgba(56,189,248,0.18)',
              color: '#38BDF8',
              fontFamily: FONT_MONO,
              fontSize: 14,
              fontWeight: 800,
            }}
          >
            1-DAY GAIN
          </span>
        </div>

        <div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 24, color: '#94A3B8', fontWeight: 700 }}>
            单日市值狂飙（逼近一万亿美元）
          </div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 92,
              fontWeight: 900,
              background: 'linear-gradient(90deg, #BEF264 0%, #76B900 50%, #38BDF8 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              lineHeight: 1.1,
              marginTop: 8,
            }}
          >
            +${capVal}亿
          </div>
        </div>

        <div
          style={{
            padding: '16px 22px',
            borderRadius: 16,
            backgroundColor: 'rgba(118, 185, 0, 0.12)',
            border: '1px solid rgba(118, 185, 0, 0.30)',
            fontFamily: FONT_SANS,
            fontSize: 21,
            fontWeight: 700,
            color: '#ECFCCB',
          }}
        >
          ⚡ 刷新美股单日市值暴增历史纪录！
        </div>
      </div>

      {/* Right: Short Position Dissolving into Smoke */}
      <div
        style={{
          width: 670,
          height: 500,
          borderRadius: 28,
          backgroundColor: 'rgba(19, 21, 28, 0.90)',
          border: '1.5px solid rgba(239, 68, 68, 0.42)',
          boxShadow: '0 24px 64px rgba(0,0,0,0.48)',
          padding: '38px 42px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          overflow: 'hidden',
          transform: `translateY(${interpolate(rightP, [0, 1], [32, 0])}px)`,
          opacity: rightP,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 800, color: '#FCA5A5' }}>
            MARGIN CALL RECEIPT
          </span>
          <BearShortMascot mood="rekt" size={88} />
        </div>

        <div style={{ opacity: interpolate(smokeRise, [0, 1], [1, 0.45]) }}>
          <div style={{ fontFamily: FONT_SANS, fontSize: 24, color: '#94A3B8', fontWeight: 700 }}>
            NVDA 10X 做空仓位
          </div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 66, fontWeight: 900, color: '#EF4444', marginTop: 8 }}>
            $0.00
          </div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 22, color: '#FCA5A5', marginTop: 6 }}>
            LIQUIDATED · -100.00%
          </div>
        </div>

        {/* Rising smoke wisps */}
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 110 + i * 135,
              bottom: 60 + smokeRise * (160 + i * 32),
              fontSize: 48,
              opacity: interpolate(smokeRise, [0, 0.2, 1], [0, 0.85, 0.15]),
              transform: `scale(${(0.8 + smokeRise * 0.7).toFixed(2)})`,
              pointerEvents: 'none',
            }}
          >
            💨
          </div>
        ))}

        <div style={{ position: 'absolute', bottom: 40, right: 32 }}>
          <StampBadge
            text="化成青烟"
            subtext="VAPORIZED"
            color="#EF4444"
            rotate={-11}
            localFrame={localFrame}
            delay={64}
            size="md"
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
