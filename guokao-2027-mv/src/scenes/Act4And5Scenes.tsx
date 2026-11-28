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
import { KineticFullScreen } from '../components/KineticFullScreen';
import { ExamCandidateMascot, KoiGoddessMascot, OfficialExamSeal } from '../components/Mascots';
import { StampBadge } from '../components/StampBadge';
import { SPOKEN2_FLIP_FRAME } from '../data/timeline';

// ============================================================================
// ACT 4-1: 哦，来，来来来，上岸好运排成排 (f = 1281..1404 · Full-Bleed China Red Pop)
// ============================================================================
export const C1LaiScene: React.FC<{ frame: number; startFrame: number }> = ({ frame, startFrame }) => {
  return (
    <KineticFullScreen
      frame={frame}
      sceneStart={startFrame}
      corners={['来', '来', '来', '来']}
      cornerDelays={[5, 20, 33, 44]}
      tickerText="2027 GUOKAO GOOD LUCK · 上岸好运排成排 · 锦鲤护体 · 金榜题名"
      centerBadgeTitle="好运排成排"
      centerBadgeSub="KOI BLESSING MAX"
      medallionBg="#FFF8EC"
      tickerBg="#7A0C14"
      tickerColor="#FFE484"
      cornerColor="#FFE999"
    >
      <KoiGoddessMascot mood="crown" size={186} />
    </KineticFullScreen>
  );
};

// ============================================================================
// ACT 4-2: 哦，嗨，嗨嗨嗨，笔试高分我来摘 (f = 1404..1514 · Full-Bleed Sun Gold Pop!)
// ============================================================================
export const C1HaiScene: React.FC<{ frame: number; startFrame: number }> = ({ frame, startFrame }) => {
  return (
    <KineticFullScreen
      frame={frame}
      sceneStart={startFrame}
      corners={['嗨', '嗨', '嗨', '摘']}
      cornerDelays={[2, 14, 24, 50]}
      tickerText="TOP WRITTEN SCORE · 笔试高分我来摘 · 岗位第一名 · 气场全开"
      centerBadgeTitle="高分我来摘"
      centerBadgeSub="RANK #1 TARGET"
      medallionBg="#FFFDF8"
      tickerBg="#B8141E"
      tickerColor="#FFF7CC"
      cornerColor="#8B0E16"
    >
      <ExamCandidateMascot mood="hyped" size={182} />
    </KineticFullScreen>
  );
};

// ============================================================================
// ACT 4-3: 所有陷阱快走开，笔下生花放光彩 (f = 1514..1626 · Radiant Gold!)
// ============================================================================
export const C1BloomScene: React.FC<{ frame: number; startFrame: number }> = ({ frame, startFrame }) => {
  const localF = frame - startFrame;
  const pLeft = snappySpring(localF, 0);
  const pRight = snappySpring(localF, 6);
  const pulse = getBeatPulse(frame);

  const traps = [
    { label: '偷换概念坑', kickDelay: 12 },
    { label: '无中生有坑', kickDelay: 22 },
    { label: '绝对化表述', kickDelay: 32 },
  ];

  const bloomScale = interpolate(snappySpring(localF, 24, 180, 16), [0, 1], [0.4, 1]);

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
      {/* Left Card: Bright Ivory-White Card Clearing Traps */}
      <div
        style={{
          width: 590,
          height: 500,
          borderRadius: 26,
          background: '#FFFDF7',
          border: '3px solid #D92626',
          padding: 32,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          overflow: 'hidden',
          boxShadow: '0 24px 60px rgba(154, 18, 24, 0.20)',
          transform: `translateY(${interpolate(pLeft, [0, 1], [36, 0])}px)`,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: FONT_SANS, fontSize: 26, fontWeight: 900, color: '#991B1B' }}>
            🛡️ 选项陷阱 · 统统踢飞
          </span>
          <span
            style={{
              padding: '4px 14px',
              borderRadius: 99,
              background: '#D92626',
              color: '#FFFDF8',
              fontFamily: FONT_MONO,
              fontSize: 15,
              fontWeight: 900,
            }}
          >
            CLEAR ALL
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {traps.map((t) => {
            const kp = snappySpring(localF, t.kickDelay, 240, 18);
            const tx = interpolate(kp, [0, 1], [0, 190]);
            const rot = interpolate(kp, [0, 1], [0, 14]);
            const op = interpolate(kp, [0, 0.7, 1], [1, 0.7, 0.28]);
            return (
              <div
                key={t.label}
                style={{
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '16px 24px',
                  borderRadius: 16,
                  background: '#FEF2F2',
                  border: '2px solid #EF4444',
                  transform: `translateX(${tx}px) rotate(${rot}deg)`,
                  opacity: op,
                }}
              >
                <span style={{ fontFamily: FONT_SANS, fontSize: 24, fontWeight: 900, color: '#991B1B' }}>
                  ⚠️ {t.label}
                </span>
                <span style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 900, color: '#D92626', whiteSpace: 'nowrap' }}>
                  快走开! 💨
                </span>
              </div>
            );
          })}
        </div>

        <div
          style={{
            padding: '12px 20px',
            borderRadius: 14,
            background: '#FEF3C7',
            border: '2px solid #F59E0B',
            textAlign: 'center',
            fontFamily: FONT_SANS,
            fontSize: 20,
            fontWeight: 900,
            color: '#9A3412',
          }}
        >
          出题人套路已识破 · 避坑率 100%！
        </div>
      </div>

      {/* Right Card: Vibrant China Red Golden Lotus Bloom Card */}
      <div
        style={{
          width: 600,
          height: 500,
          borderRadius: 26,
          background: 'linear-gradient(155deg, #D92626 0%, #A81414 100%)',
          border: '3px solid #FFF3B0',
          padding: 32,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxShadow: '0 24px 60px rgba(184, 20, 30, 0.30)',
          transform: `translateY(${interpolate(pRight, [0, 1], [36, 0])}px)`,
        }}
      >
        <div style={{ width: '100%', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: FONT_SANS, fontSize: 26, fontWeight: 900, color: '#FFFDF8' }}>
            ✨ 状元金笔 · 笔下生花
          </span>
          <span style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 800, color: '#FFD65A' }}>
            RADIANCE MAX
          </span>
        </div>

        <div
          style={{
            position: 'relative',
            width: 320,
            height: 290,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${bloomScale * (1 + pulse * 0.05)})`,
          }}
        >
          <svg width="300" height="280" viewBox="0 0 300 280" fill="none">
            <defs>
              <radialGradient id="petalGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFFBEB" />
                <stop offset="60%" stopColor="#FFD65A" />
                <stop offset="100%" stopColor="#F59E0B" />
              </radialGradient>
            </defs>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <ellipse
                key={deg}
                cx="150"
                cy="95"
                rx="22"
                ry="56"
                fill="url(#petalGlow)"
                opacity="0.92"
                stroke="#FFFDF8"
                strokeWidth="2.5"
                transform={`rotate(${deg + localF * 0.6} 150 150)`}
              />
            ))}
            <circle cx="150" cy="150" r="34" fill="#B8141E" stroke="#FFF3B0" strokeWidth="5" />
            <path d="M150 124 L164 152 L150 176 L136 152 Z" fill="#FFF7CC" />
            <circle cx="150" cy="150" r="5" fill="#D92626" />
          </svg>
        </div>

        <div
          style={{
            fontFamily: FONT_SERIF,
            fontSize: 36,
            fontWeight: 900,
            letterSpacing: '0.1em',
            color: '#FFF7CC',
            textShadow: '0 4px 18px rgba(255, 214, 90, 0.5)',
            whiteSpace: 'nowrap',
          }}
        >
          妙笔生花 · 大放光彩
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// ACT 4-4: 考场封神真痛快，全员上岸笑开怀 (f = 1626..1746 · Golden Sunrise!)
// ============================================================================
export const C1GloryScene: React.FC<{ frame: number; startFrame: number }> = ({ frame, startFrame }) => {
  const localF = frame - startFrame;
  const p = bouncySpring(localF, 0);
  const duetLit = frame >= 1688;
  const duetP = bouncySpring(frame, 1688);
  const pulse = getBeatPulse(frame);

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 28,
        padding: '132px 100px 148px 100px',
      }}
    >
      <div
        style={{
          width: 1120,
          borderRadius: 30,
          background: 'linear-gradient(145deg, #D92626 0%, #A81414 100%)',
          border: '4px solid #FFF3B0',
          boxShadow: '0 28px 72px rgba(184, 20, 30, 0.36)',
          padding: '36px 52px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 24,
          transform: `scale(${interpolate(p, [0, 1], [0.84, 1])})`,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 16,
            padding: '6px 24px',
            borderRadius: 99,
            background: '#FFD65A',
            color: '#6B0F12',
            fontFamily: FONT_MONO,
            fontSize: 18,
            fontWeight: 900,
            letterSpacing: '0.12em',
            whiteSpace: 'nowrap',
          }}
        >
          <span>🎊 2027 GUOKAO HONOR ROLL</span>
          <span>·</span>
          <span>考场封神榜</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 52 }}>
          <div style={{ transform: `translateY(${-pulse * 12}px)` }}>
            <ExamCandidateMascot mood="victory" size={172} />
          </div>
          <div style={{ background: '#FFFDF8', padding: 10, borderRadius: 22, border: '3px solid #FFD65A' }}>
            <OfficialExamSeal textTop="考场" textBottom="封神" size={116} />
          </div>
          <div style={{ transform: `translateY(${-pulse * 12}px)` }}>
            <KoiGoddessMascot mood="crown" size={176} />
          </div>
        </div>

        <div
          style={{
            padding: '16px 56px',
            borderRadius: 20,
            background: duetLit
              ? 'linear-gradient(90deg, #FFD65A 0%, #FFF7CC 50%, #FFD65A 100%)'
              : 'rgba(255, 248, 236, 0.18)',
            border: '2.5px solid #FFF3B0',
            color: duetLit ? '#7A0C14' : '#FFF7CC',
            fontFamily: FONT_SERIF,
            fontSize: 52,
            fontWeight: 900,
            letterSpacing: '0.12em',
            transform: `scale(${duetLit ? interpolate(duetP, [0, 1], [0.88, 1.04]) : 1})`,
            boxShadow: duetLit ? '0 14px 40px rgba(255, 243, 176, 0.55)' : 'none',
            whiteSpace: 'nowrap',
          }}
        >
          全员上岸 · 笑开怀！
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// ACT 5: SPOKEN BREAK 2 (RADIANT GOLD -> WARM CREAM FLIP AT f = 1860!)
// ============================================================================
export const Spoken2Scene: React.FC<{ frame: number; startFrame: number }> = ({ frame, startFrame }) => {
  const isFemaleTurn = frame >= SPOKEN2_FLIP_FRAME;

  if (!isFemaleTurn) {
    // Male Radiant Gold Festive Laugh Skit (1746..1860)
    const p1 = bouncySpring(frame, startFrame + 3);
    const p2 = snappySpring(frame, 1810);

    return (
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 30,
          padding: 80,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 28, transform: `scale(${interpolate(p1, [0, 1], [0.6, 1])})` }}>
          <ExamCandidateMascot mood="victory" size={166} />
          <div
            style={{
              padding: '14px 48px',
              borderRadius: 22,
              background: 'linear-gradient(90deg, #D92626, #B8141E)',
              border: '4px solid #FFF7CC',
              color: '#FFFDF8',
              fontFamily: FONT_SANS,
              fontSize: 76,
              fontWeight: 900,
              letterSpacing: '0.08em',
              boxShadow: '0 18px 44px rgba(184, 20, 30, 0.34)',
              whiteSpace: 'nowrap',
            }}
          >
            哈 哈 ！
          </div>
        </div>

        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 54,
            fontWeight: 900,
            color: '#7A0C14',
            letterSpacing: '0.05em',
            whiteSpace: 'nowrap',
          }}
        >
          🔔 考场交卷铃响了，
        </div>

        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 66,
            fontWeight: 900,
            color: '#C81D25',
            letterSpacing: '0.06em',
            textShadow: '0 4px 0 #FFFDF8',
            transform: `scale(${interpolate(p2, [0, 1], [0.82, 1])})`,
            opacity: frame >= 1806 ? 1 : 0.45,
            whiteSpace: 'nowrap',
          }}
        >
          这 把 稳 进 面 吧 —— ！
        </div>

        <div
          style={{
            marginTop: 8,
            padding: '14px 36px',
            borderRadius: 16,
            background: '#FFFDF8',
            border: '2.5px solid #D92626',
            color: '#991B1B',
            fontFamily: FONT_MONO,
            fontSize: 22,
            fontWeight: 900,
            boxShadow: '0 10px 24px rgba(154, 18, 24, 0.14)',
            whiteSpace: 'nowrap',
          }}
        >
          ✨ 交卷丝滑如德芙 · 坐等进面喜报 ✨
        </div>
      </AbsoluteFill>
    );
  }

  // Female Instant Warm Gold Cream Flip (1860..2050)
  const fRel = frame - SPOKEN2_FLIP_FRAME;
  const pCard = bouncySpring(fRel, 0);
  const pRank = bouncySpring(frame, 1924);
  const pSeat = snappySpring(frame, 1954);

  return (
    <AbsoluteFill
      style={{
        background: '#FFF8EC',
        backgroundImage:
          'linear-gradient(to right, rgba(217, 38, 38, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(217, 38, 38, 0.045) 1px, transparent 1px)',
        backgroundSize: '48px 48px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 28,
        padding: 72,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          gap: 28,
          transform: `scale(${interpolate(pCard, [0, 1], [0.7, 1])})`,
        }}
      >
        <KoiGoddessMascot mood="wink" size={162} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div
            style={{
              display: 'inline-flex',
              padding: '10px 28px',
              borderRadius: 99,
              background: '#FEF3C7',
              border: '2.5px solid #F59E0B',
              color: '#B91C1C',
              fontFamily: FONT_SANS,
              fontSize: 40,
              fontWeight: 900,
              width: 'fit-content',
              whiteSpace: 'nowrap',
            }}
          >
            嘻嘻嘻~ 放心吧 🎵
          </div>
          <div
            style={{
              display: 'inline-flex',
              padding: '8px 24px',
              borderRadius: 99,
              background: '#D1FAE5',
              border: '2px solid #10B981',
              color: '#065F46',
              fontFamily: FONT_SANS,
              fontSize: 26,
              fontWeight: 900,
              width: 'fit-content',
              whiteSpace: 'nowrap',
            }}
          >
            ✓ 进面资格已锁定 · 稳如泰山
          </div>
        </div>
      </div>

      <div
        style={{
          width: 980,
          padding: '32px 44px',
          borderRadius: 28,
          background: '#FFFFFF',
          border: '3px solid #D92626',
          boxShadow: '0 24px 60px rgba(217, 38, 38, 0.18)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
          position: 'relative',
          transform: `scale(${interpolate(pRank, [0, 1], [0.85, 1])})`,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 18 }}>
          <span style={{ fontSize: 52 }}>👑</span>
          <span
            style={{
              fontFamily: FONT_SERIF,
              fontSize: 66,
              fontWeight: 900,
              color: '#D92626',
              letterSpacing: '0.08em',
              whiteSpace: 'nowrap',
            }}
          >
            笔试第一名
          </span>
          <span style={{ fontSize: 52 }}>👑</span>
        </div>

        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 46,
            fontWeight: 900,
            color: '#2A1110',
            opacity: interpolate(pSeat, [0, 0.5], [0.25, 1], { extrapolateRight: 'clamp' }),
            transform: `translateY(${interpolate(pSeat, [0, 1], [16, 0])}px)`,
            whiteSpace: 'nowrap',
          }}
        >
          早就给你留好位子啦 ~ ✨
        </div>

        <StampBadge
          text="VIP 留位"
          subtext="NO.1 SEAT"
          frame={frame}
          slamFrame={1950}
          color="#D92626"
          bgColor="rgba(255, 248, 236, 0.96)"
          rotate={-10}
          fontSize={28}
          style={{ position: 'absolute', top: 22, right: 28 }}
        />
      </div>
    </AbsoluteFill>
  );
};
