import React from 'react';
import { AbsoluteFill } from 'remotion';
import { FONT_MONO, FONT_SANS, getBeatPulse, snappySpring } from '../theme';

interface KineticFullScreenProps {
  frame: number;
  localFrame: number;
  bigChar: string;
  tickerText: string;
  ribbonAngle?: number;
  badgeText?: string;
  centerIcon: React.ReactNode;
  accentColor: string;
  secondaryWord?: string;
}

/**
 * High-energy disco-pop kinetic full screen:
 * Rotating radial starburst, dual counter-scrolling ticker ribbons,
 * beat-rocking 4-corner giant typography, and spring-bouncing white medallion.
 */
export const KineticFullScreen: React.FC<KineticFullScreenProps> = ({
  frame,
  localFrame,
  bigChar,
  tickerText,
  ribbonAngle = -6.5,
  badgeText,
  centerIcon,
  accentColor,
  secondaryWord,
}) => {
  const pulse = getBeatPulse(frame);
  const pop = snappySpring(localFrame, 0, 320, 14);
  const scrollX = -((localFrame * 14) % 1200);
  const scrollBackX = -1200 + ((localFrame * 10) % 1200);
  const beatWobble = Math.sin(frame * 0.44); // ~126 BPM oscillation

  const repeatedTicker = `${tickerText}  •  `.repeat(10);

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      {/* Rotating Comic Starburst Rays Behind Center */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: 1500,
          height: 1500,
          marginLeft: -750,
          marginTop: -750,
          transform: `rotate(${localFrame * 1.1}deg) scale(${0.92 + pulse * 0.1})`,
          opacity: 0.14 + pulse * 0.1,
          pointerEvents: 'none',
        }}
      >
        <svg width="1500" height="1500" viewBox="0 0 1500 1500">
          {Array.from({ length: 16 }).map((_, i) => (
            <polygon
              key={i}
              points="750,750 712,0 788,0"
              fill="#FFFFFF"
              transform={`rotate(${i * 22.5} 750 750)`}
            />
          ))}
        </svg>
      </div>

      {/* Expanding Beat Shockwave Ring */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: 340 + pulse * 260,
          height: 340 + pulse * 260,
          marginLeft: -(170 + pulse * 130),
          marginTop: -(170 + pulse * 130),
          borderRadius: '50%',
          border: '5px solid rgba(255,255,255,0.45)',
          opacity: pulse * 0.85,
          pointerEvents: 'none',
        }}
      />

      {/* Four Giant Beat-Dancing Corner Characters */}
      {[
        { top: 168, left: 210, dir: -1 },
        { top: 168, right: 210, dir: 1 },
        { bottom: 192, left: 210, dir: 1 },
        { bottom: 192, right: 210, dir: -1 },
      ].map((pos, idx) => {
        const charPop = snappySpring(localFrame, idx * 2, 300, 14);
        const tilt = beatWobble * 6.5 * pos.dir;
        const bobY = Math.sin(frame * 0.42 + idx * 1.5) * 10;
        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              top: pos.top,
              bottom: pos.bottom,
              left: pos.left,
              right: pos.right,
              fontFamily: FONT_SANS,
              fontSize: 170,
              fontWeight: 900,
              color: '#FFFFFF',
              lineHeight: 1,
              opacity: 0.95 * charPop,
              transform: `translateY(${bobY}px) rotate(${tilt}deg) scale(${0.72 + charPop * 0.28 + pulse * 0.1})`,
              textShadow: '0 14px 36px rgba(0, 0, 0, 0.28)',
              userSelect: 'none',
            }}
          >
            {idx === 3 && secondaryWord ? secondaryWord : bigChar}
          </div>
        );
      })}

      {/* Secondary Faint Counter-Scrolling Ticker Tape */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: -180,
          right: -180,
          height: 44,
          marginTop: -22,
          backgroundColor: 'rgba(255, 255, 255, 0.16)',
          display: 'flex',
          alignItems: 'center',
          transform: `rotate(${-ribbonAngle * 0.9}deg)`,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            whiteSpace: 'nowrap',
            fontFamily: FONT_MONO,
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: '0.14em',
            color: 'rgba(255,255,255,0.75)',
            transform: `translateX(${scrollBackX}px)`,
          }}
        >
          {repeatedTicker}
        </div>
      </div>

      {/* Main Diagonal Black Kinetic Ticker Tape */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: -180,
          right: -180,
          height: 70,
          marginTop: -35,
          backgroundColor: '#101118',
          display: 'flex',
          alignItems: 'center',
          transform: `rotate(${ribbonAngle}deg) scaleY(${1 + pulse * 0.06})`,
          boxShadow: '0 16px 40px rgba(0,0,0,0.4)',
          overflow: 'hidden',
          borderTop: '2.5px solid rgba(255,255,255,0.18)',
          borderBottom: '2.5px solid rgba(255,255,255,0.18)',
        }}
      >
        <div
          style={{
            whiteSpace: 'nowrap',
            fontFamily: FONT_MONO,
            fontSize: 27,
            fontWeight: 900,
            letterSpacing: '0.1em',
            color: '#F8FAFC',
            transform: `translateX(${scrollX}px)`,
          }}
        >
          {repeatedTicker}
        </div>
      </div>

      {/* Centered High-Energy Pulsing White Medallion */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: 272,
          height: 272,
          marginLeft: -136,
          marginTop: -136,
          borderRadius: '50%',
          backgroundColor: '#FFFFFF',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 6,
          boxShadow: `0 24px 66px rgba(0,0,0,0.36), 0 0 0 ${12 + pulse * 22}px rgba(255,255,255,0.28)`,
          transform: `scale(${0.6 + pop * 0.4 + pulse * 0.11}) rotate(${beatWobble * 4}deg)`,
        }}
      >
        <div style={{ transform: `scale(${1 + pulse * 0.14})` }}>{centerIcon}</div>
        {badgeText && (
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 24,
              fontWeight: 900,
              color: accentColor,
              letterSpacing: '0.04em',
            }}
          >
            {badgeText}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
