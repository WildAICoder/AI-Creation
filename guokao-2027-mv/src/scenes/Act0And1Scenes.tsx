import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';
import {
  bouncySpring,
  FONT_MONO,
  FONT_SANS,
  FONT_SERIF,
  getBeatPulse,
  snappySpring,
} from '../theme';
import { ExamCandidateMascot, KoiGoddessMascot, OfficialExamSeal } from '../components/Mascots';
import { StampBadge } from '../components/StampBadge';

// ============================================================================
// ACT 0: HIGH-IMPACT VIRAL 2027 GUOKAO POSTER COVER (f = 0..54)
// ============================================================================
export const TitleSplashScene: React.FC<{ frame: number }> = ({ frame }) => {
  const pMain = bouncySpring(frame, 0);
  const pSub = bouncySpring(frame, 5);
  const pFooter = snappySpring(frame, 10, 260, 18);
  const pulse = getBeatPulse(frame);
  const sunRotate = frame * 0.7;

  // Confetti / golden spark particles bursting outward
  const confetti = [
    { x: 180, y: 170, rot: -24, color: '#D92626', w: 28, h: 12 },
    { x: 310, y: 290, rot: 38, color: '#FFFDF8', w: 20, h: 20 },
    { x: 1620, y: 180, rot: 28, color: '#D92626', w: 30, h: 12 },
    { x: 1710, y: 340, rot: -42, color: '#FFFDF8', w: 22, h: 14 },
    { x: 220, y: 820, rot: 18, color: '#EA580C', w: 26, h: 12 },
    { x: 1680, y: 800, rot: -30, color: '#D92626', w: 32, h: 13 },
    { x: 460, y: 150, rot: 55, color: '#B8141E', w: 18, h: 18 },
    { x: 1450, y: 165, rot: -18, color: '#EA580C', w: 24, h: 11 },
    { x: 1520, y: 890, rot: 45, color: '#FFFDF8', w: 22, h: 22 },
    { x: 390, y: 900, rot: -35, color: '#D92626', w: 26, h: 12 },
  ];

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      {/* 1. Radiant Rotating 16-Ray Golden Sunburst Backdrop */}
      <AbsoluteFill
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        <svg
          width="2400"
          height="2400"
          viewBox="-1200 -1200 2400 2400"
          style={{ transform: `rotate(${sunRotate}deg)`, opacity: 0.48 }}
        >
          {Array.from({ length: 16 }).map((_, i) => (
            <polygon
              key={i}
              points="0,0 -88,-1200 88,-1200"
              fill={i % 2 === 0 ? '#FFF9DC' : '#F59E0B'}
              opacity={i % 2 === 0 ? 0.65 : 0.25}
              transform={`rotate(${i * 22.5})`}
            />
          ))}
        </svg>
      </AbsoluteFill>

      {/* 2. Giant Architectural Watermark "2027" Behind */}
      <AbsoluteFill
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 580,
            fontWeight: 900,
            color: '#D92626',
            opacity: 0.08,
            letterSpacing: '-0.04em',
            transform: `scale(${1 + pulse * 0.03})`,
            userSelect: 'none',
          }}
        >
          2027
        </div>
      </AbsoluteFill>

      {/* 3. Festive Top & Bottom Framing Ribbon Strips */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 52,
          background: 'linear-gradient(90deg, #B8141E 0%, #D92626 50%, #B8141E 100%)',
          borderBottom: '3px solid #FFF3B0',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 36,
          color: '#FFF7CC',
          fontFamily: FONT_MONO,
          fontSize: 18,
          fontWeight: 900,
          letterSpacing: '0.16em',
          whiteSpace: 'nowrap',
        }}
      >
        <span>✦ 2027 国考好运专列 ✦</span>
        <span>逢考必过</span>
        <span>✦ 锦鲤护体 ✦</span>
        <span>笔试第一</span>
        <span>✦ 一战成公 ✦</span>
      </div>

      {/* 4. Decorative Festive Confetti & Sparkles */}
      {confetti.map((c, idx) => {
        const cp = bouncySpring(frame, idx % 5);
        const floatY = Math.sin(frame * 0.16 + idx) * 10;
        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              left: c.x,
              top: c.y + floatY,
              width: c.w,
              height: c.h,
              borderRadius: c.w === c.h ? '50%' : 6,
              background: c.color,
              transform: `rotate(${c.rot + frame * 1.4}deg) scale(${interpolate(cp, [0, 1], [0.2, 1])})`,
              opacity: 0.85,
              boxShadow: '0 4px 10px rgba(154,18,24,0.2)',
            }}
          />
        );
      })}

      {/* 5. Center Hero Poster Lockup */}
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 18,
          paddingTop: 28,
        }}
      >
        {/* High-CTR Hook Eyebrow Pill */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 12,
            padding: '10px 30px',
            borderRadius: 999,
            background: 'linear-gradient(90deg, #B8141E 0%, #E63928 50%, #B8141E 100%)',
            border: '3px solid #FFF7CC',
            color: '#FFFDF8',
            fontFamily: FONT_SANS,
            fontSize: 26,
            fontWeight: 900,
            letterSpacing: '0.1em',
            boxShadow: '0 14px 34px rgba(184, 20, 30, 0.36)',
            transform: `scale(${interpolate(pMain, [0, 1], [0.65, 1])})`,
            whiteSpace: 'nowrap',
          }}
        >
          <span>🔥</span>
          <span>刷到即接好运 · 2027 国考上岸神曲</span>
          <span>🔥</span>
        </div>

        {/* Row 1: Giant Explosive "2027 国考" + Flanking Mascots */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 32,
            transform: `scale(${interpolate(pMain, [0, 1], [0.55, 1]) * (1 + pulse * 0.035)})`,
            marginTop: 6,
          }}
        >
          {/* Left Hero Koi leaping in */}
          <div style={{ transform: `rotate(-8deg) translateY(${-pulse * 14}px)` }}>
            <KoiGoddessMascot mood="crown" size={186} />
          </div>

          {/* Giant 3D Extruded "2027" */}
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 212,
              fontWeight: 900,
              lineHeight: 0.92,
              letterSpacing: '-0.03em',
              color: '#D92626',
              WebkitTextStroke: '8px #FFFDF8',
              paintOrder: 'stroke fill',
              textShadow:
                '0 8px 0 #8B0E16, 0 15px 0 #5C080D, 0 26px 46px rgba(139, 14, 22, 0.44)',
              whiteSpace: 'nowrap',
            }}
          >
            2027
          </div>

          {/* Bold Red-Gold Ticket Block "国考" */}
          <div
            style={{
              padding: '18px 34px',
              borderRadius: 26,
              background: 'linear-gradient(155deg, #D92626 0%, #991B1B 100%)',
              border: '5px solid #FFF7CC',
              boxShadow: '0 14px 0 #7A0C14, 0 26px 46px rgba(139, 14, 22, 0.40)',
              transform: 'rotate(-3deg)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              lineHeight: 1.05,
            }}
          >
            <span
              style={{
                fontFamily: FONT_SERIF,
                fontSize: 96,
                fontWeight: 900,
                color: '#FFD65A',
                letterSpacing: '0.08em',
                whiteSpace: 'nowrap',
              }}
            >
              国考
            </span>
          </div>

          {/* Right Victory Candidate */}
          <div style={{ transform: `rotate(8deg) translateY(${-pulse * 14}px)` }}>
            <ExamCandidateMascot mood="victory" size={172} />
          </div>
        </div>

        {/* Row 2: MASSIVE EXAGGERATED "稳 稳 上 岸 !" Centerpiece */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: -6,
            transform: `rotate(-2deg) scale(${interpolate(pSub, [0, 1], [0.45, 1]) * (1 + pulse * 0.04)})`,
          }}
        >
          <div
            style={{
              padding: '14px 66px 20px 66px',
              borderRadius: 34,
              background: 'linear-gradient(90deg, #B8141E 0%, #E63928 50%, #B8141E 100%)',
              border: '6px solid #FFFDF8',
              boxShadow: '0 14px 0 #7A0C14, 0 32px 64px rgba(154, 18, 24, 0.45)',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              gap: 24,
            }}
          >
            <div style={{ background: '#FFFDF8', padding: 6, borderRadius: 18, border: '3px solid #FFD65A' }}>
              <OfficialExamSeal textTop="金榜" textBottom="题名" size={92} />
            </div>
            <span
              style={{
                fontFamily: FONT_SERIF,
                fontSize: 146,
                fontWeight: 900,
                lineHeight: 1,
                letterSpacing: '0.1em',
                background: 'linear-gradient(180deg, #FFFFFF 0%, #FFF3B0 42%, #FFD65A 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 8px 0 rgba(107, 10, 16, 0.85))',
                whiteSpace: 'nowrap',
              }}
            >
              稳稳上岸!
            </span>
          </div>

          {/* Slammed Tilted Stamp cleanly clear of mascot */}
          <StampBadge
            text="一战成公"
            subtext="NO.1 必胜"
            frame={frame}
            slamFrame={12}
            color="#D92626"
            bgColor="rgba(255, 250, 232, 0.98)"
            rotate={10}
            fontSize={36}
            style={{ position: 'absolute', bottom: -16, right: -110 }}
          />
        </div>

        {/* Row 3: 3 Bold Blessing Benefit Pills */}
        <div
          style={{
            marginTop: 18,
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 24,
            transform: `translateY(${interpolate(pFooter, [0, 1], [28, 0])}px)`,
            opacity: interpolate(pFooter, [0, 0.4], [0, 1], { extrapolateRight: 'clamp' }),
          }}
        >
          {[
            { icon: '🎯', text: '会的题全对' },
            { icon: '🧧', text: '猜的题全中' },
            { icon: '👑', text: '笔试第一稳进面' },
          ].map((pill) => (
            <div
              key={pill.text}
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                gap: 10,
                padding: '12px 30px',
                borderRadius: 99,
                background: '#FFFDF8',
                border: '3px solid #D92626',
                boxShadow: '0 10px 24px rgba(154, 18, 24, 0.22)',
                color: '#8B0E16',
                fontFamily: FONT_SANS,
                fontSize: 28,
                fontWeight: 900,
                whiteSpace: 'nowrap',
              }}
            >
              <span>{pill.icon}</span>
              <span>{pill.text}</span>
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ============================================================================
// ACT 1-1: 二零二七迎国考，鸿运当头精神好 (f = 54..175 · Golden Backdrop!)
// ============================================================================
export const V1HongyunScene: React.FC<{ frame: number; startFrame: number }> = ({ frame, startFrame }) => {
  const localF = frame - startFrame;
  const pLeft = snappySpring(localF, 0);
  const pRight = snappySpring(localF, 5);
  const pulse = getBeatPulse(frame);
  const sunRise = interpolate(snappySpring(localF, 12, 140, 18), [0, 1], [34, 0]);

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 50,
        padding: '132px 92px 146px 92px',
      }}
    >
      {/* Left Card: Warm Cream-White & China Red 2027 Calendar */}
      <div
        style={{
          width: 570,
          height: 496,
          borderRadius: 26,
          background: '#FFFDF7',
          border: '3px solid #D92626',
          boxShadow: '0 24px 60px rgba(154, 18, 24, 0.22)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          transform: `translateY(${interpolate(pLeft, [0, 1], [36, 0])}px)`,
        }}
      >
        <div
          style={{
            height: 88,
            background: 'linear-gradient(90deg, #D92626 0%, #EA580C 100%)',
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 32px',
            borderBottom: '3px solid #FFD65A',
          }}
        >
          <span style={{ fontFamily: FONT_MONO, fontSize: 21, fontWeight: 900, color: '#FFF3C4', letterSpacing: '0.1em' }}>
            2027 EXAM DAY
          </span>
          <span
            style={{
              padding: '5px 16px',
              borderRadius: 99,
              background: '#FFD65A',
              color: '#7A0C14',
              fontFamily: FONT_SANS,
              fontSize: 16,
              fontWeight: 900,
              whiteSpace: 'nowrap',
            }}
          >
            宜：逢考必过
          </span>
        </div>

        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 14,
            padding: 28,
          }}
        >
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 136,
              fontWeight: 900,
              lineHeight: 1,
              color: '#D92626',
              transform: `scale(${1 + pulse * 0.04})`,
            }}
          >
            2027
          </div>
          <div
            style={{
              fontFamily: FONT_SERIF,
              fontSize: 40,
              fontWeight: 900,
              color: '#5C0B0E',
              letterSpacing: '0.12em',
              whiteSpace: 'nowrap',
            }}
          >
            国家公务员笔试大吉
          </div>
          <div
            style={{
              padding: '8px 24px',
              borderRadius: 12,
              background: '#FEF3C7',
              border: '2px solid #F59E0B',
              color: '#9A3412',
              fontFamily: FONT_SANS,
              fontSize: 20,
              fontWeight: 900,
              whiteSpace: 'nowrap',
            }}
          >
            🏮 旗开得胜 · 马到成功 · 稳稳上岸
          </div>
        </div>
      </div>

      {/* Right Card: Vibrant China Red Sunrise + Victory Candidate */}
      <div
        style={{
          width: 600,
          height: 496,
          borderRadius: 26,
          background: 'linear-gradient(155deg, #D92626 0%, #A81414 100%)',
          border: '3px solid #FFF3B0',
          boxShadow: '0 24px 60px rgba(184, 20, 30, 0.30)',
          padding: 34,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'relative',
          overflow: 'hidden',
          transform: `translateY(${interpolate(pRight, [0, 1], [36, 0])}px)`,
        }}
      >
        <div style={{ width: '100%', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', zIndex: 2 }}>
          <span style={{ fontFamily: FONT_SANS, fontSize: 25, fontWeight: 900, color: '#FFF7CC' }}>
            ☀️ 朝阳升起 · 元气满格
          </span>
          <span
            style={{
              padding: '5px 14px',
              borderRadius: 99,
              background: '#FFD65A',
              color: '#7A0C14',
              fontFamily: FONT_MONO,
              fontSize: 16,
              fontWeight: 900,
            }}
          >
            STATUS: 100%
          </span>
        </div>

        <div
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 32,
            zIndex: 2,
          }}
        >
          <svg
            width="190"
            height="190"
            viewBox="0 0 180 180"
            style={{ transform: `translateY(${sunRise}px) rotate(${localF * 0.8}deg)` }}
          >
            <defs>
              <radialGradient id="sunGold" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFFBEB" />
                <stop offset="55%" stopColor="#FFD65A" />
                <stop offset="100%" stopColor="#F59E0B" />
              </radialGradient>
            </defs>
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
              <rect
                key={deg}
                x="86"
                y="8"
                width="8"
                height="26"
                rx="4"
                fill="#FFE484"
                opacity="0.92"
                transform={`rotate(${deg} 90 90)`}
              />
            ))}
            <circle cx="90" cy="90" r="46" fill="url(#sunGold)" stroke="#FFFDF8" strokeWidth="4" />
          </svg>

          <div style={{ transform: `translateY(${-pulse * 12}px)` }}>
            <ExamCandidateMascot mood="victory" size={172} />
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'row', gap: 14, width: '100%', zIndex: 2 }}>
          {['精神抖擞 ✓', '状态拉满 ✓', '鸿运当头 ✓'].map((t, idx) => (
            <div
              key={t}
              style={{
                flex: 1,
                padding: '10px 8px',
                borderRadius: 12,
                background: idx === 2 ? '#FFD65A' : 'rgba(255, 248, 236, 0.16)',
                border: '1.5px solid #FFD65A',
                color: idx === 2 ? '#6B0F12' : '#FFF8EB',
                textAlign: 'center',
                fontFamily: FONT_SANS,
                fontSize: 18,
                fontWeight: 900,
                whiteSpace: 'nowrap',
              }}
            >
              {t}
            </div>
          ))}
        </div>

        <StampBadge
          text="鸿运当头"
          subtext="大吉大利"
          frame={localF}
          slamFrame={52}
          color="#FFD65A"
          bgColor="rgba(168, 20, 24, 0.94)"
          rotate={-8}
          fontSize={28}
          style={{ position: 'absolute', top: 96, right: 24, zIndex: 5 }}
        />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// ACT 1-2: 真题模考分数飙，高频考点记超牢 (f = 175..294 · Radiant Gold!)
// ============================================================================
export const V1ScoreScene: React.FC<{ frame: number; startFrame: number }> = ({ frame, startFrame }) => {
  const localF = frame - startFrame;
  const pLeft = snappySpring(localF, 0);
  const pRight = snappySpring(localF, 5);
  const liveScore = interpolate(localF, [6, 56], [68.5, 91.5], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const bars = [
    { label: '一模', val: 68, h: 118 },
    { label: '二模', val: 75, h: 156 },
    { label: '三模', val: 83, h: 202 },
    { label: '今日', val: 92, h: 246 },
  ];

  const topics = [
    { name: '图推核心规律', status: '牢记 100%', delay: 14 },
    { name: '资料速算公式', status: '牢记 100%', delay: 24 },
    { name: '逻辑推理模板', status: '牢记 100%', delay: 34 },
    { name: '申论高分金句', status: '牢记 100%', delay: 44 },
  ];

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 48,
        padding: '132px 92px 146px 92px',
      }}
    >
      {/* Left Card: Bright Ivory-White Card with Red-Gold Rising Bars */}
      <div
        style={{
          width: 600,
          height: 500,
          borderRadius: 26,
          background: '#FFFDF7',
          border: '3px solid #D92626',
          padding: 32,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          boxShadow: '0 24px 60px rgba(154, 18, 24, 0.20)',
          transform: `translateX(${interpolate(pLeft, [0, 1], [-40, 0])}px)`,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: FONT_SANS, fontSize: 25, fontWeight: 900, color: '#991B1B' }}>
            📈 真题模考 · 分数狂飙
          </span>
          <span
            style={{
              padding: '5px 16px',
              borderRadius: 99,
              background: '#D92626',
              border: '2px solid #FFD65A',
              color: '#FFFDF8',
              fontFamily: FONT_MONO,
              fontSize: 20,
              fontWeight: 900,
            }}
          >
            {liveScore.toFixed(1)} 分 ↗
          </span>
        </div>

        <div
          style={{
            height: 280,
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'flex-end',
            justifyContent: 'space-around',
            padding: '0 22px',
            borderBottom: '2px solid rgba(217, 38, 38, 0.22)',
          }}
        >
          {bars.map((b, idx) => {
            const bp = bouncySpring(localF, idx * 7 + 4);
            const curH = interpolate(bp, [0, 1], [16, b.h]);
            const isPeak = idx === 3;
            return (
              <div key={b.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: isPeak ? 24 : 19,
                    fontWeight: 900,
                    color: isPeak ? '#D92626' : '#9A3412',
                  }}
                >
                  {b.val}
                </span>
                <div
                  style={{
                    width: 82,
                    height: curH,
                    borderTopLeftRadius: 14,
                    borderTopRightRadius: 14,
                    background: isPeak
                      ? 'linear-gradient(180deg, #E63928 0%, #D92626 55%, #F59E0B 100%)'
                      : 'linear-gradient(180deg, #F59E0B 0%, #EA580C 100%)',
                    border: isPeak ? '3px solid #FFD65A' : '1.5px solid #F59E0B',
                    boxShadow: isPeak ? '0 10px 24px rgba(217, 38, 38, 0.35)' : 'none',
                  }}
                />
                <span style={{ fontFamily: FONT_SANS, fontSize: 18, fontWeight: 900, color: '#5C0B0E', marginBottom: 6 }}>
                  {b.label}
                </span>
              </div>
            );
          })}
        </div>

        <div style={{ textAlign: 'center', fontFamily: FONT_SANS, fontSize: 19, fontWeight: 900, color: '#B91C1C' }}>
          🚀 每套真题稳步涨分 · 考场直接飙出最高分！
        </div>
      </div>

      {/* Right Card: Bright Ivory-White Card with Golden Memory Vault */}
      <div
        style={{
          width: 600,
          height: 500,
          borderRadius: 26,
          background: '#FFFDF7',
          border: '3px solid #D92626',
          padding: 32,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          boxShadow: '0 24px 60px rgba(154, 18, 24, 0.20)',
          position: 'relative',
          transform: `translateX(${interpolate(pRight, [0, 1], [40, 0])}px)`,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: FONT_SANS, fontSize: 25, fontWeight: 900, color: '#991B1B' }}>
            🔒 高频考点 · 黄金记忆库
          </span>
          <span style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: '#059669' }}>
            MEMORY LOCKED
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
          {topics.map((tp) => {
            const sp = bouncySpring(localF, tp.delay);
            return (
              <div
                key={tp.name}
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '15px 22px',
                  borderRadius: 16,
                  background: '#FFFBEB',
                  border: '2px solid #F5B82E',
                  transform: `translateX(${interpolate(sp, [0, 1], [34, 0])}px)`,
                  opacity: interpolate(sp, [0, 0.4], [0, 1], { extrapolateRight: 'clamp' }),
                }}
              >
                <span style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 900, color: '#5C0B0E' }}>
                  📚 {tp.name}
                </span>
                <span
                  style={{
                    padding: '5px 14px',
                    borderRadius: 99,
                    background: '#D92626',
                    border: '1.5px solid #FFD65A',
                    color: '#FFF7CC',
                    fontFamily: FONT_MONO,
                    fontSize: 16,
                    fontWeight: 900,
                    whiteSpace: 'nowrap',
                  }}
                >
                  ✓ {tp.status}
                </span>
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontFamily: FONT_SANS, fontSize: 18, fontWeight: 900, color: '#9A3412' }}>
            核心考点倒背如流，提笔就有！
          </span>
          <StampBadge
            text="记超牢!"
            frame={localF}
            slamFrame={60}
            color="#D92626"
            bgColor="rgba(254, 243, 199, 0.96)"
            rotate={-8}
            fontSize={24}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// ACT 1-3: 下笔如飞思路妙，标准答案全找到 (f = 294..413 · Radiant Gold!)
// ============================================================================
export const V1PenScene: React.FC<{ frame: number; startFrame: number }> = ({ frame, startFrame }) => {
  const localF = frame - startFrame;
  const pLeft = snappySpring(localF, 0);
  const pRight = snappySpring(localF, 5);
  const pulse = getBeatPulse(frame);

  const penProgress = interpolate(localF, [6, 76], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const rows = [
    { q: 61, ans: 2 },
    { q: 62, ans: 1 },
    { q: 63, ans: 3 },
    { q: 64, ans: 0 },
    { q: 65, ans: 2 },
  ];

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 48,
        padding: '132px 92px 146px 92px',
      }}
    >
      {/* Left Card: Vibrant China Red Golden Flow Card */}
      <div
        style={{
          width: 580,
          height: 500,
          borderRadius: 26,
          background: 'linear-gradient(155deg, #D92626 0%, #A81414 100%)',
          border: '3px solid #FFF3B0',
          padding: 32,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          boxShadow: '0 24px 60px rgba(184, 20, 30, 0.28)',
          transform: `translateY(${interpolate(pLeft, [0, 1], [34, 0])}px)`,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: FONT_SANS, fontSize: 25, fontWeight: 900, color: '#FFF7CC' }}>
            🖋️ 下笔如飞 · 妙笔生风
          </span>
          <span style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 900, color: '#FFD65A' }}>
            FLOW: MAX ⚡
          </span>
        </div>

        <div
          style={{
            height: 220,
            borderRadius: 20,
            background: 'rgba(110, 12, 18, 0.45)',
            border: '2px solid rgba(255, 224, 120, 0.50)',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg width="500" height="190" viewBox="0 0 500 190">
            <path
              d="M 24 128 Q 95 44, 168 108 T 318 96 T 464 62"
              fill="none"
              stroke="rgba(255, 240, 180, 0.28)"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M 24 128 Q 95 44, 168 108 T 318 96 T 464 62"
              fill="none"
              stroke="#FFD65A"
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray="620"
              strokeDashoffset={620 * (1 - penProgress)}
            />
            <circle
              cx={24 + penProgress * 440}
              cy={124 - penProgress * 56 + Math.sin(penProgress * Math.PI * 3) * 24}
              r={12 + pulse * 5}
              fill="#FFFDF8"
              stroke="#F59E0B"
              strokeWidth="4"
            />
          </svg>
        </div>

        <div style={{ display: 'flex', flexDirection: 'row', gap: 14 }}>
          {['审题秒懂 ✓', '思路超妙 ✓', '下笔如飞 ✓'].map((tag) => (
            <div
              key={tag}
              style={{
                flex: 1,
                padding: '12px 10px',
                borderRadius: 14,
                background: 'rgba(255, 248, 236, 0.16)',
                border: '1.5px solid #FFD65A',
                textAlign: 'center',
                fontFamily: FONT_SANS,
                fontSize: 19,
                fontWeight: 900,
                color: '#FFFDF8',
                whiteSpace: 'nowrap',
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>

      {/* Right Card: Clean Warm White Answer Sheet */}
      <div
        style={{
          width: 600,
          height: 500,
          borderRadius: 26,
          background: '#FFFDF8',
          border: '3px solid #D92626',
          padding: 30,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          boxShadow: '0 24px 60px rgba(154, 18, 24, 0.22)',
          position: 'relative',
          transform: `translateY(${interpolate(pRight, [0, 1], [34, 0])}px)`,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: FONT_SANS, fontSize: 25, fontWeight: 900, color: '#991B1B' }}>
            🎯 标准答案 · 精准锁定
          </span>
          <span
            style={{
              padding: '5px 14px',
              borderRadius: 99,
              background: '#D1FAE5',
              color: '#065F46',
              fontFamily: FONT_MONO,
              fontSize: 16,
              fontWeight: 900,
            }}
          >
            100% MATCH ✓
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
          {rows.map((r, rIdx) => {
            const revealed = localF >= rIdx * 10 + 10;
            return (
              <div
                key={r.q}
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '8px 18px',
                  borderRadius: 12,
                  background: revealed ? '#FEF3C7' : 'rgba(185, 28, 28, 0.05)',
                  border: revealed ? '2px solid #F59E0B' : '1px solid rgba(185, 28, 28, 0.16)',
                }}
              >
                <span style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 900, color: '#7A0C14', width: 58 }}>
                  #{r.q}
                </span>
                <div style={{ display: 'flex', flexDirection: 'row', gap: 20 }}>
                  {['A', 'B', 'C', 'D'].map((col, cIdx) => {
                    const isAns = revealed && cIdx === r.ans;
                    return (
                      <div
                        key={col}
                        style={{
                          width: 68,
                          height: 32,
                          borderRadius: 8,
                          border: `2px solid ${isAns ? '#059669' : '#B91C1C'}`,
                          background: isAns ? '#10B981' : 'transparent',
                          color: isAns ? '#FFFFFF' : '#991B1B',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontFamily: FONT_MONO,
                          fontSize: 17,
                          fontWeight: 900,
                        }}
                      >
                        {isAns ? `${col} ✓` : `[${col}]`}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <StampBadge
          text="全找到!"
          subtext="标准答案"
          frame={localF}
          slamFrame={60}
          color="#D92626"
          bgColor="rgba(255, 248, 236, 0.96)"
          rotate={-9}
          fontSize={32}
          style={{ position: 'absolute', bottom: 32, right: 30 }}
        />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// ACT 1-4: 考场铃声刚一敲，胸有成竹自信笑 (f = 413..538 · Golden Sunrise!)
// ============================================================================
export const V1BellScene: React.FC<{ frame: number; startFrame: number }> = ({ frame, startFrame }) => {
  const localF = frame - startFrame;
  const p = bouncySpring(localF, 0);
  const pulse = getBeatPulse(frame);
  const bellSwing = Math.sin(localF * 1.1) * 12;

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 34,
        padding: '132px 110px 148px 110px',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 58,
          transform: `scale(${interpolate(p, [0, 1], [0.86, 1])})`,
        }}
      >
        <div style={{ transform: `translateY(${-pulse * 10}px)` }}>
          <ExamCandidateMascot mood="hyped" size={184} />
        </div>

        {/* Golden-Red Exam Bell with Crimson Sound Rings */}
        <div
          style={{
            position: 'relative',
            width: 244,
            height: 244,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {[0, 1].map((w) => {
            const prog = ((localF + w * 12) % 24) / 24;
            return (
              <div
                key={w}
                style={{
                  position: 'absolute',
                  width: 150 + prog * 150,
                  height: 150 + prog * 150,
                  borderRadius: '50%',
                  border: '4px solid #D92626',
                  opacity: (1 - prog) * 0.65,
                }}
              />
            );
          })}
          <svg width="194" height="194" viewBox="0 0 180 180" style={{ transform: `rotate(${bellSwing}deg)`, filter: 'drop-shadow(0 12px 24px rgba(154,18,24,0.3))' }}>
            <circle cx="90" cy="90" r="74" fill="#D92626" stroke="#FFF8DC" strokeWidth="7" />
            <circle cx="90" cy="90" r="55" fill="#FFD65A" stroke="#7A0C14" strokeWidth="4" />
            <circle cx="90" cy="90" r="14" fill="#7A0C14" />
            <text x="90" y="64" textAnchor="middle" fontSize="22" fontWeight="900" fill="#7A0C14" fontFamily={FONT_SANS}>
              开考铃
            </text>
            <text x="90" y="130" textAnchor="middle" fontSize="20" fontWeight="900" fill="#7A0C14" fontFamily={FONT_SANS}>
              旗开得胜
            </text>
          </svg>
        </div>

        {/* Vibrant China Red Confidence Card */}
        <div
          style={{
            padding: '24px 38px',
            borderRadius: 24,
            background: 'linear-gradient(150deg, #D92626 0%, #A81414 100%)',
            border: '3px solid #FFF3B0',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
            transform: `scale(${1 + pulse * 0.05})`,
            boxShadow: '0 20px 50px rgba(184, 20, 30, 0.34)',
          }}
        >
          <span style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 800, color: '#FFF3C4', letterSpacing: '0.1em' }}>
            🎍 CONFIDENCE LEVEL
          </span>
          <span style={{ fontFamily: FONT_SERIF, fontSize: 56, fontWeight: 900, color: '#FFD65A', lineHeight: 1.05, whiteSpace: 'nowrap' }}>
            胸有成竹
          </span>
          <span style={{ fontFamily: FONT_SANS, fontSize: 21, fontWeight: 800, color: '#FFFDF8', whiteSpace: 'nowrap' }}>
            淡定从容 · 自信开笑 😎
          </span>
        </div>
      </div>

      {/* Bottom Banner */}
      <div
        style={{
          width: 1040,
          padding: '22px 42px',
          borderRadius: 22,
          background: '#FFFDF8',
          border: '3px solid #D92626',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxShadow: '0 16px 40px rgba(154, 18, 24, 0.22)',
        }}
      >
        <span style={{ fontFamily: FONT_SERIF, fontSize: 34, fontWeight: 900, color: '#8B0E16', whiteSpace: 'nowrap' }}>
          🔔 考场铃响 · 气定神闲
        </span>
        <span style={{ fontFamily: FONT_SANS, fontSize: 28, fontWeight: 900, color: '#D92626', whiteSpace: 'nowrap' }}>
          胜券在握 · 准备封神！✨
        </span>
      </div>
    </AbsoluteFill>
  );
};
