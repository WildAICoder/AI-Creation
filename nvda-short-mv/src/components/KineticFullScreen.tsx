import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';
import { FONT_MONO, FONT_SANS, getBeatPulse, popSpring } from '../theme';

interface KineticFullScreenProps {
  localFrame: number;
  globalFrame: number;
  corners: [string, string, string, string];
  cornerFrames: [number, number, number, number];
  tickerText: string;
  accentColor: string;
  medallionBg?: string;
  medallionLabel?: string;
  medallionSub?: string;
  children: React.ReactNode; // Mascot or emblem inside center circular medallion
}

export const KineticFullScreen: React.FC<KineticFullScreenProps> = ({
  localFrame,
  globalFrame,
  corners,
  cornerFrames,
  tickerText,
  accentColor,
  medallionBg = '#FFFFFF',
  medallionLabel,
  medallionSub,
  children,
}) => {
  const beat = getBeatPulse(globalFrame);
  const tickerX = -((localFrame * 9.5) % 920);
  const medallionScale =
    popSpring(localFrame, 2) * (1 + beat * 0.055);

  const cornerPositions: React.CSSProperties[] = [
    { top: 148, left: 104 },
    { top: 148, right: 104 },
    { bottom: 164, left: 104 },
    { bottom: 164, right: 104 },
  ];

  const repeatedTicker = `${tickerText}   ✦   ${tickerText}   ✦   ${tickerText}   ✦   ${tickerText}`;

  return (
    <AbsoluteFill>
      {/* ONE tilted black diagonal ticker tape (-6deg) */}
      <div
        style={{
          position: 'absolute',
          left: -180,
          right: -180,
          top: '45%',
          height: 82,
          backgroundColor: '#0A0C10',
          borderTop: `3px solid ${accentColor}`,
          borderBottom: `3px solid ${accentColor}`,
          transform: 'rotate(-6deg)',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
          boxShadow: '0 22px 54px rgba(0,0,0,0.42)',
        }}
      >
        <div
          style={{
            display: 'flex',
            whiteSpace: 'nowrap',
            transform: `translateX(${tickerX.toFixed(1)}px)`,
            fontFamily: FONT_MONO,
            fontSize: 30,
            fontWeight: 800,
            letterSpacing: '0.08em',
            color: accentColor,
          }}
        >
          {repeatedTicker}
        </div>
      </div>

      {/* 4 Giant Bold Corner Characters popping sequentially on staccato syllables */}
      {corners.map((char, idx) => {
        const trigger = cornerFrames[idx];
        const visible = localFrame >= trigger;
        const p = popSpring(localFrame, trigger);
        const scale = visible ? interpolate(p, [0, 1], [0.25, 1]) * (1 + beat * 0.03) : 0;
        const rot = idx % 2 === 0 ? -5 : 5;
        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              ...cornerPositions[idx],
              fontFamily: FONT_SANS,
              fontSize: char.length > 1 ? 128 : 178,
              fontWeight: 900,
              lineHeight: 1,
              color: idx === 3 ? accentColor : '#FFFFFF',
              textShadow: '0 14px 36px rgba(0,0,0,0.34)',
              transform: `rotate(${rot}deg) scale(${scale.toFixed(3)})`,
              opacity: visible ? 1 : 0,
              userSelect: 'none',
            }}
          >
            {char}
          </div>
        );
      })}

      {/* Clean Centered Circular Medallion */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '47%',
          transform: `translate(-50%, -50%) scale(${medallionScale.toFixed(3)})`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            width: 300,
            height: 300,
            borderRadius: '50%',
            backgroundColor: medallionBg,
            border: `8px solid ${accentColor}`,
            boxShadow: `0 24px 70px rgba(0,0,0,0.45), 0 0 0 14px rgba(255,255,255,0.14)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {children}
        </div>
        {medallionLabel && (
          <div
            style={{
              marginTop: -22,
              padding: '8px 26px',
              borderRadius: 999,
              backgroundColor: '#0A0C10',
              border: `2px solid ${accentColor}`,
              color: '#FFFFFF',
              fontFamily: FONT_SANS,
              fontSize: 24,
              fontWeight: 900,
              letterSpacing: '0.04em',
              boxShadow: '0 10px 26px rgba(0,0,0,0.4)',
            }}
          >
            {medallionLabel}
            {medallionSub && (
              <span
                style={{
                  marginLeft: 10,
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  color: accentColor,
                }}
              >
                {medallionSub}
              </span>
            )}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
