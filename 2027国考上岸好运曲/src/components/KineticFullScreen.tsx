import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';
import { bouncySpring, FONT_MONO, FONT_SANS, FONT_SERIF, getBeatPulse, PALETTE } from '../theme';

interface KineticFullScreenProps {
  frame: number;
  sceneStart: number;
  corners: [string, string, string, string];
  cornerDelays?: [number, number, number, number];
  tickerText: string;
  centerBadgeTitle: string;
  centerBadgeSub: string;
  medallionBg?: string;
  tickerBg?: string;
  tickerColor?: string;
  cornerColor?: string;
  children: React.ReactNode;
}

export const KineticFullScreen: React.FC<KineticFullScreenProps> = ({
  frame,
  sceneStart,
  corners,
  cornerDelays = [0, 7, 13, 19],
  tickerText,
  centerBadgeTitle,
  centerBadgeSub,
  medallionBg = '#FFF8EC',
  tickerBg = '#1C0709',
  tickerColor = PALETTE.brightGold,
  cornerColor = '#FFE484',
  children,
}) => {
  const localF = Math.max(0, frame - sceneStart);
  const pulse = getBeatPulse(frame);
  const tickerX = -((localF * 7.5) % 1200);
  const centerP = bouncySpring(localF, 2);

  // Strict HUD safe-zone: top >= 158px (clears Top-Right HUD at 32..136px), bottom >= 152px (clears Subtitles + Spectrum)
  const positions: Array<React.CSSProperties> = [
    { top: 158, left: 86 },
    { top: 158, right: 86 },
    { bottom: 156, left: 86 },
    { bottom: 156, right: 86 },
  ];

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      {/* Single tilted diagonal ticker tape behind medallion */}
      <div
        style={{
          position: 'absolute',
          left: -260,
          right: -260,
          top: '46%',
          height: 82,
          background: tickerBg,
          borderTop: `3px solid ${PALETTE.brightGold}`,
          borderBottom: `3px solid ${PALETTE.brightGold}`,
          transform: 'rotate(-6deg)',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          overflow: 'hidden',
          boxShadow: '0 16px 40px rgba(0,0,0,0.35)',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            whiteSpace: 'nowrap',
            transform: `translateX(${tickerX}px)`,
            fontFamily: FONT_MONO,
            fontSize: 30,
            fontWeight: 900,
            color: tickerColor,
            letterSpacing: '0.12em',
          }}
        >
          <span>{`${tickerText}   ✦   ${tickerText}   ✦   ${tickerText}   ✦   ${tickerText}`}</span>
        </div>
      </div>

      {/* 4 Giant Corner Characters popping sequentially on staccato syllables */}
      {corners.map((char, idx) => {
        const p = bouncySpring(localF, cornerDelays[idx]);
        const scale = interpolate(p, [0, 1], [0.25, 1]) * (1 + pulse * 0.045);
        const opacity = interpolate(p, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' });
        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              ...positions[idx],
              fontFamily: FONT_SERIF,
              fontSize: 176,
              fontWeight: 900,
              lineHeight: 1,
              color: cornerColor,
              textShadow: '0 14px 36px rgba(32, 4, 6, 0.45)',
              transform: `scale(${scale}) rotate(${idx % 2 === 0 ? -5 : 5}deg)`,
              opacity,
              whiteSpace: 'nowrap',
              userSelect: 'none',
            }}
          >
            {char}
          </div>
        );
      })}

      {/* Center Circular Medallion */}
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            width: 390,
            height: 390,
            borderRadius: '50%',
            background: medallionBg,
            border: `8px solid ${PALETTE.brightGold}`,
            boxShadow: '0 24px 68px rgba(35, 5, 8, 0.48), inset 0 0 0 4px rgba(217, 38, 38, 0.25)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            transform: `scale(${interpolate(centerP, [0, 1], [0.55, 1]) * (1 + pulse * 0.04)})`,
          }}
        >
          {children}
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 34,
              fontWeight: 900,
              color: '#8B1111',
              letterSpacing: '0.06em',
              whiteSpace: 'nowrap',
            }}
          >
            {centerBadgeTitle}
          </div>
          <div
            style={{
              padding: '4px 16px',
              borderRadius: 99,
              background: '#D92626',
              color: '#FFF9EB',
              fontFamily: FONT_MONO,
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: '0.08em',
              whiteSpace: 'nowrap',
            }}
          >
            {centerBadgeSub}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
