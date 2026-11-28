import React from 'react';
import { interpolate } from 'remotion';
import { FONT_SANS, PALETTE, WorldTheme, snappySpring } from '../theme';

export interface LyricCue {
  id: string;
  startFrame: number;
  endFrame: number;
  speaker: 'male' | 'female' | 'both';
  prefix: string;
  highlight: string;
  suffix?: string;
  pillColor?: string;
  pillTextColor?: string;
}

interface KineticSubtitleProps {
  frame: number;
  cues: LyricCue[];
  theme: WorldTheme;
  visible: boolean;
}

export const KineticSubtitle: React.FC<KineticSubtitleProps> = ({ frame, cues, theme, visible }) => {
  if (!visible) return null;

  const active = cues.find((c) => frame >= c.startFrame && frame < c.endFrame);
  if (!active) return null;

  const localF = frame - active.startFrame;
  const p = snappySpring(localF, 0, 290, 22);
  const pillP = snappySpring(localF, 3, 340, 18);

  const isPaperLight = theme === 'warmGoldCream' || theme === 'festivalGold' || theme === 'popSunGold';
  const textColor = isPaperLight ? PALETTE.inkDark : '#FFFDF8';

  const pillBg =
    active.pillColor ??
    (active.speaker === 'female' ? PALETTE.chinaRed : PALETTE.brightGold);

  const pillText =
    active.pillTextColor ??
    (pillBg === PALETTE.chinaRed || pillBg === '#B8141E' || pillBg === '#7A0C14' || pillBg === '#E63928'
      ? '#FFFDF8'
      : '#5C0B0E');

  const yOffset = interpolate(p, [0, 1], [18, 0]);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 56,
        left: 0,
        right: 0,
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        pointerEvents: 'none',
        zIndex: 42,
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          flexDirection: 'row',
          alignItems: 'center',
          gap: 10,
          padding: '10px 26px',
          borderRadius: 18,
          background: isPaperLight
            ? 'rgba(255, 252, 245, 0.92)'
            : 'rgba(154, 18, 24, 0.92)',
          border: isPaperLight
            ? '2px solid rgba(217, 38, 38, 0.28)'
            : '2px solid rgba(255, 224, 120, 0.75)',
          boxShadow: '0 10px 30px rgba(122, 12, 20, 0.24)',
          transform: `translateY(${yOffset}px)`,
          opacity: interpolate(p, [0, 0.5], [0, 1], { extrapolateRight: 'clamp' }),
        }}
      >
        <span
          style={{
            fontFamily: FONT_SANS,
            fontSize: 44,
            fontWeight: 900,
            color: textColor,
            letterSpacing: '0.04em',
            whiteSpace: 'nowrap',
          }}
        >
          {active.prefix}
        </span>

        <span
          style={{
            display: 'inline-block',
            padding: '2px 16px 4px 16px',
            borderRadius: 12,
            background: pillBg,
            color: pillText,
            fontFamily: FONT_SANS,
            fontSize: 44,
            fontWeight: 900,
            letterSpacing: '0.04em',
            whiteSpace: 'nowrap',
            boxShadow: `0 6px 20px ${pillBg}66`,
            transform: `scale(${interpolate(pillP, [0, 1], [0.78, 1])})`,
          }}
        >
          {active.highlight}
        </span>

        {active.suffix && (
          <span
            style={{
              fontFamily: FONT_SANS,
              fontSize: 44,
              fontWeight: 900,
              color: textColor,
              letterSpacing: '0.04em',
              whiteSpace: 'nowrap',
            }}
          >
            {active.suffix}
          </span>
        )}
      </div>
    </div>
  );
};
