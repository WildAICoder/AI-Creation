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
// ACT 6-1: 哦，来，来来来，二零二七夺头彩 (f = 2050..2156 · Radiant Gold!)
// Beat 1 (2050..2102): Isometric 3D Rotating Red-Gold Cube + Koi on Top!
// Beat 2 (2102..2156): 2027 夺头彩 Trophy + 4 Bright White-Gold Evidence Cards!
// ============================================================================
export const FCTopScene: React.FC<{ frame: number; startFrame: number }> = ({ frame, startFrame }) => {
  const pulse = getBeatPulse(frame);
  const switchFrame = 2102;

  if (frame < switchFrame) {
    const localF = frame - startFrame;
    const bounceY = -Math.abs(Math.sin(localF * 0.24)) * 34;
    const rotY = localF * 4.5;
    const scaleP = bouncySpring(localF, 0);

    return (
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 18,
          paddingTop: 40,
          paddingBottom: 60,
        }}
      >
        <div
          style={{
            transform: `translateY(${bounceY}px) scale(${interpolate(scaleP, [0, 1], [0.55, 1])})`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div style={{ marginBottom: -36, zIndex: 5 }}>
            <KoiGoddessMascot mood="crown" size={162} />
          </div>

          <svg width="360" height="330" viewBox="0 0 360 330" style={{ filter: 'drop-shadow(0 24px 40px rgba(154,18,24,0.34))' }}>
            <defs>
              <linearGradient id="cubeTop" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFFDF5" />
                <stop offset="100%" stopColor="#FFE082" />
              </linearGradient>
              <linearGradient id="cubeLeft" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#EF3B2D" />
                <stop offset="100%" stopColor="#B8141E" />
              </linearGradient>
              <linearGradient id="cubeRight" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#C81D25" />
                <stop offset="100%" stopColor="#8B0E16" />
              </linearGradient>
            </defs>

            <g transform={`translate(180, 170) scale(${1 + pulse * 0.05}) rotate(${Math.sin(rotY * 0.04) * 5})`}>
              <polygon points="0,-110 120,-48 0,14 -120,-48" fill="url(#cubeTop)" stroke="#B8141E" strokeWidth="3.5" />
              <polygon points="-120,-48 0,14 0,136 -120,74" fill="url(#cubeLeft)" stroke="#FFF3B0" strokeWidth="3.5" />
              <polygon points="120,-48 0,14 0,136 120,74" fill="url(#cubeRight)" stroke="#FFF3B0" strokeWidth="3.5" />

              <text x="0" y="-36" textAnchor="middle" fontSize="34" fontWeight="900" fill="#991B1B" fontFamily={FONT_MONO}>
                2027
              </text>
              <text
                x="-60"
                y="68"
                textAnchor="middle"
                fontSize="48"
                fontWeight="900"
                fill="#FFD65A"
                fontFamily={FONT_SERIF}
                transform="skewY(26)"
              >
                好 运
              </text>
              <text
                x="60"
                y="68"
                textAnchor="middle"
                fontSize="48"
                fontWeight="900"
                fill="#FFFDF8"
                fontFamily={FONT_SERIF}
                transform="skewY(-26)"
              >
                头 彩
              </text>
            </g>
          </svg>
        </div>
      </AbsoluteFill>
    );
  }

  // Beat 2 (2102..2156): 2027 夺头彩 Trophy + 4 Crisp Ivory-Red Evidence Cards
  const b2F = frame - switchFrame;
  const p = bouncySpring(b2F, 0);

  const awards = [
    { no: 'CERT #01', title: '行测拉满', sub: '图推资料全秒杀', icon: '⚡' },
    { no: 'CERT #02', title: '申论一类', sub: '踩点精准拍手赞', icon: '📜' },
    { no: 'CERT #03', title: '进面第一', sub: '稳坐头把交椅', icon: '👑' },
    { no: 'CERT #04', title: '一战成公', sub: '体检政审全绿灯', icon: '🏮' },
  ];

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 30,
        padding: '132px 96px 148px 96px',
      }}
    >
      <div
        style={{
          padding: '20px 56px',
          borderRadius: 24,
          background: 'linear-gradient(90deg, #D92626 0%, #EA580C 50%, #D92626 100%)',
          border: '3.5px solid #FFF7CC',
          boxShadow: '0 20px 52px rgba(184, 20, 30, 0.34)',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          gap: 20,
          transform: `scale(${interpolate(p, [0, 1], [0.8, 1]) * (1 + pulse * 0.03)})`,
        }}
      >
        <span style={{ fontSize: 52 }}>🏆</span>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: '#FFF7CC', letterSpacing: '0.16em' }}>
            2027 GRAND CHAMPION HONOR
          </span>
          <span style={{ fontFamily: FONT_SERIF, fontSize: 50, fontWeight: 900, color: '#FFFDF8', letterSpacing: '0.1em', whiteSpace: 'nowrap' }}>
            2027 · 勇夺头彩
          </span>
        </div>
        <span style={{ fontSize: 52 }}>🏆</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'row', gap: 24, width: '100%', maxWidth: 1260 }}>
        {awards.map((a, idx) => {
          const cp = bouncySpring(b2F, idx * 4 + 2);
          return (
            <div
              key={a.no}
              style={{
                flex: 1,
                height: 270,
                borderRadius: 22,
                background: '#FFFDF7',
                border: '3px solid #D92626',
                padding: '24px 20px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'space-between',
                boxShadow: '0 18px 40px rgba(154, 18, 24, 0.18)',
                transform: `translateY(${interpolate(cp, [0, 1], [34, 0])}px)`,
              }}
            >
              <span style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, color: '#D92626', letterSpacing: '0.1em' }}>
                {a.no}
              </span>
              <span style={{ fontSize: 56 }}>{a.icon}</span>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: FONT_SANS, fontSize: 30, fontWeight: 900, color: '#7A0C14', whiteSpace: 'nowrap' }}>
                  {a.title}
                </div>
                <div style={{ fontFamily: FONT_SANS, fontSize: 16, fontWeight: 800, color: '#B45309', marginTop: 6, whiteSpace: 'nowrap' }}>
                  {a.sub}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// ACT 6-2: 哦，快，快快快，上岸喜讯马上来 (f = 2156..2278 · Golden Sunrise Climax!)
// Concentric Tilted Red & White-Gold Tunnel + 4-Corner "快快快 -> 来" + Offer Push!
// ============================================================================
export const FCKuaiScene: React.FC<{ frame: number; startFrame: number }> = ({ frame, startFrame }) => {
  const localF = frame - startFrame;
  const pulse = getBeatPulse(frame);
  const showOffer = frame >= 2218;
  const offerP = bouncySpring(frame, 2218);

  const cornerChars = ['快', '快', '快', showOffer ? '来' : '快'];
  const cornerFrames = [2166, 2180, 2194, 2216];
  const cornerPos: Array<React.CSSProperties> = [
    { top: 158, left: 86 },
    { top: 158, right: 86 },
    { bottom: 156, left: 86 },
    { bottom: 156, right: 86 },
  ];

  const ringColors = ['#D92626', '#FFFDF8', '#B8141E', '#FFF3B0', '#E63928', '#FFFDF8'];

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <AbsoluteFill style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {ringColors.map((col, idx) => {
          const cycle = (localF * 0.048 + idx / ringColors.length) % 1;
          const size = 240 + cycle * 1180;
          const rot = (idx % 2 === 0 ? 1 : -1) * (10 + cycle * 24);
          const opacity = interpolate(cycle, [0, 0.15, 0.8, 1], [0.18, 0.86, 0.55, 0]);
          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                width: size,
                height: size,
                borderRadius: 42,
                border: `6px solid ${col}`,
                boxShadow: `0 0 24px ${col}66`,
                transform: `rotate(${rot}deg) scale(${1 + pulse * 0.045})`,
                opacity,
              }}
            />
          );
        })}
      </AbsoluteFill>

      {cornerChars.map((ch, idx) => {
        const p = bouncySpring(frame, cornerFrames[idx]);
        const isLastFlip = idx === 3 && showOffer;
        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              ...cornerPos[idx],
              fontFamily: FONT_SERIF,
              fontSize: 176,
              fontWeight: 900,
              lineHeight: 1,
              color: isLastFlip ? '#D92626' : '#8B0E16',
              textShadow: isLastFlip
                ? '0 5px 0 #FFFDF8, 0 0 36px rgba(255, 253, 240, 0.95)'
                : '0 4px 0 rgba(255, 250, 224, 0.88), 0 12px 26px rgba(139, 14, 22, 0.25)',
              transform: `scale(${interpolate(p, [0, 1], [0.25, 1]) * (1 + pulse * 0.05)})`,
              opacity: interpolate(p, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' }),
              whiteSpace: 'nowrap',
            }}
          >
            {ch}
          </div>
        );
      })}

      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22 }}>
        <div
          style={{
            width: 310,
            height: 310,
            borderRadius: '50%',
            background: '#FFFDF8',
            border: '8px solid #D92626',
            boxShadow: '0 24px 60px rgba(184, 20, 30, 0.34), 0 0 42px rgba(255, 250, 224, 0.65)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            transform: `scale(${1 + pulse * 0.05})`,
          }}
        >
          <OfficialExamSeal textTop="捷报" textBottom="速达" size={120} />
          <span style={{ fontFamily: FONT_SANS, fontSize: 30, fontWeight: 900, color: '#991B1B', whiteSpace: 'nowrap' }}>
            2027 必胜！
          </span>
        </div>

        {showOffer && (
          <div
            style={{
              padding: '16px 34px',
              borderRadius: 20,
              background: '#FFFDF8',
              border: '3.5px solid #D92626',
              boxShadow: '0 18px 46px rgba(154, 18, 24, 0.30)',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              gap: 16,
              transform: `scale(${interpolate(offerP, [0, 1], [0.65, 1])})`,
            }}
          >
            <span style={{ fontSize: 36 }}>📩</span>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontFamily: FONT_MONO, fontSize: 14, fontWeight: 900, color: '#D92626', letterSpacing: '0.08em' }}>
                EXPRESS OFFER · 2027 国考上岸喜讯
              </span>
              <span style={{ fontFamily: FONT_SANS, fontSize: 28, fontWeight: 900, color: '#2A1110', whiteSpace: 'nowrap' }}>
                恭喜您拟录用！请准备入职报到 🎉
              </span>
            </div>
          </div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ============================================================================
// ACT 7: WARM GOLD CREAM INTERACTIVE OUTRO + 4-CORNER STAMP STORM (f = 2278..2687)
// ============================================================================
export const OutroScene: React.FC<{ frame: number; startFrame: number }> = ({ frame }) => {
  const pulse = frame >= 2376 ? getBeatPulse(frame) : 0;

  const clickFrame = 2338;
  const clicked = frame >= clickFrame;
  const cursorP = snappySpring(frame, 2306, 140, 20);
  const cursorX = interpolate(cursorP, [0, 1], [340, 22]);
  const cursorY = interpolate(cursorP, [0, 1], [170, 12]);

  const blessP = bouncySpring(frame, clickFrame);
  const wenguoP = bouncySpring(frame, 2374);
  const finalBannerP = bouncySpring(frame, 2588);

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 26,
        padding: 80,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          gap: 24,
          transform: `scale(${1 + pulse * 0.045})`,
        }}
      >
        <KoiGoddessMascot mood={clicked ? 'crown' : 'wink'} size={148} />
        <ExamCandidateMascot mood={clicked ? 'victory' : 'hyped'} size={138} />
      </div>

      <div
        style={{
          fontFamily: FONT_SERIF,
          fontSize: 54,
          fontWeight: 900,
          color: '#7A0C14',
          letterSpacing: '0.08em',
          whiteSpace: 'nowrap',
        }}
      >
        “哦，想上岸呀？”
      </div>

      <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div
          style={{
            padding: '18px 46px',
            borderRadius: 18,
            background: clicked ? '#E5E7EB' : '#FFFFFF',
            border: clicked ? '2.5px solid #9CA3AF' : '3px solid #D92626',
            color: clicked ? '#9CA3AF' : '#B91C1C',
            fontFamily: FONT_SANS,
            fontSize: 32,
            fontWeight: 900,
            boxShadow: clicked ? 'none' : '0 12px 32px rgba(217, 38, 38, 0.16)',
            position: 'relative',
            whiteSpace: 'nowrap',
          }}
        >
          💭 还在犹豫能不能进面？
          {clicked && (
            <div
              style={{
                position: 'absolute',
                left: -12,
                right: -12,
                top: '48%',
                height: 6,
                borderRadius: 99,
                background: '#D92626',
                transform: 'rotate(-5deg)',
              }}
            />
          )}
        </div>

        {frame >= 2300 && frame < 2410 && (
          <svg
            width="46"
            height="46"
            viewBox="0 0 36 36"
            style={{
              position: 'absolute',
              right: -18,
              bottom: -20,
              transform: `translate(${cursorX}px, ${cursorY}px) scale(${frame >= clickFrame && frame < clickFrame + 6 ? 0.82 : 1})`,
              filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.28))',
              zIndex: 20,
            }}
          >
            <path d="M5 3 L30 16 L18 20 L14 32 Z" fill="#2A1110" stroke="#FFFDF8" strokeWidth="2.5" strokeLinejoin="round" />
          </svg>
        )}
      </div>

      {clicked && (
        <div
          style={{
            padding: '22px 58px',
            borderRadius: 24,
            background: 'linear-gradient(90deg, #D92626 0%, #EA580C 50%, #D92626 100%)',
            border: '4px solid #FFD65A',
            boxShadow: '0 20px 54px rgba(217, 38, 38, 0.38)',
            color: '#FFFDF8',
            fontFamily: FONT_SANS,
            fontSize: 44,
            fontWeight: 900,
            letterSpacing: '0.06em',
            transform: `scale(${interpolate(blessP, [0, 1], [0.55, 1]) * (1 + pulse * 0.045)})`,
            whiteSpace: 'nowrap',
          }}
        >
          🧧 赶紧接好运 · 2027 稳过哦 ~ ✨
        </div>
      )}

      {frame >= 2374 && (
        <div
          style={{
            fontFamily: FONT_SERIF,
            fontSize: 34,
            fontWeight: 900,
            color: '#991B1B',
            letterSpacing: '0.12em',
            opacity: interpolate(wenguoP, [0, 0.5], [0, 1], { extrapolateRight: 'clamp' }),
            transform: `translateY(${interpolate(wenguoP, [0, 1], [16, 0])}px)`,
            whiteSpace: 'nowrap',
          }}
        >
          祝 2027 国考全体考生 · 金榜题名 · 一举上岸！
        </div>
      )}

      {frame >= 2588 && (
        <div
          style={{
            marginTop: 4,
            padding: '10px 28px',
            borderRadius: 99,
            background: '#FEF3C7',
            border: '2px solid #F5B82E',
            color: '#7C2D12',
            fontFamily: FONT_MONO,
            fontSize: 18,
            fontWeight: 800,
            letterSpacing: '0.1em',
            opacity: interpolate(finalBannerP, [0, 1], [0, 1]),
            whiteSpace: 'nowrap',
          }}
        >
          ✦ 2027 GUOKAO BLESSING MV · 评论区接上岸好运 ✦
        </div>
      )}

      <StampBadge
        text="一战成公"
        subtext="2027 国考"
        frame={frame}
        slamFrame={2415}
        color="#D92626"
        bgColor="rgba(255, 248, 236, 0.94)"
        rotate={-11}
        fontSize={40}
        style={{ position: 'absolute', top: 76, left: 84 }}
      />

      <StampBadge
        text="金榜题名"
        subtext="笔试第一"
        frame={frame}
        slamFrame={2460}
        color="#B45309"
        bgColor="rgba(254, 243, 199, 0.95)"
        rotate={10}
        fontSize={40}
        style={{ position: 'absolute', top: 76, right: 84 }}
      />

      <StampBadge
        text="所猜全对"
        subtext="锦鲤护体"
        frame={frame}
        slamFrame={2505}
        color="#059669"
        bgColor="rgba(236, 253, 245, 0.95)"
        rotate={9}
        fontSize={40}
        style={{ position: 'absolute', bottom: 82, left: 84 }}
      />

      <StampBadge
        text="稳稳上岸"
        subtext="政审体检全过"
        frame={frame}
        slamFrame={2562}
        color="#D92626"
        bgColor="rgba(255, 243, 196, 0.96)"
        rotate={-9}
        fontSize={40}
        style={{ position: 'absolute', bottom: 82, right: 84 }}
      />
    </AbsoluteFill>
  );
};
