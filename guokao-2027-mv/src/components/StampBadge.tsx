import React from 'react';
import { interpolate } from 'remotion';
import { snappySpring, FONT_SANS, PALETTE } from '../theme';

interface StampBadgeProps {
  text: string;
  subtext?: string;
  frame: number;
  slamFrame: number;
  color?: string;
  bgColor?: string;
  rotate?: number;
  fontSize?: number;
  style?: React.CSSProperties;
}

export const StampBadge: React.FC<StampBadgeProps> = ({
  text,
  subtext,
  frame,
  slamFrame,
  color = PALETTE.chinaRed,
  bgColor = 'rgba(217, 38, 38, 0.12)',
  rotate = -10,
  fontSize = 32,
  style,
}) => {
  if (frame < slamFrame) return null;
  const p = snappySpring(frame, slamFrame, 380, 18);
  const scale = interpolate(p, [0, 1], [2.4, 1]);
  const opacity = interpolate(p, [0, 0.35], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '10px 24px',
        borderRadius: 14,
        border: `4px solid ${color}`,
        background: bgColor,
        color,
        fontFamily: FONT_SANS,
        fontWeight: 900,
        fontSize,
        letterSpacing: '0.06em',
        whiteSpace: 'nowrap',
        boxShadow: `0 10px 28px ${color}38, inset 0 0 0 2px ${color}44`,
        transform: `rotate(${rotate}deg) scale(${scale})`,
        opacity,
        ...style,
      }}
    >
      <span style={{ whiteSpace: 'nowrap' }}>{text}</span>
      {subtext && (
        <span
          style={{
            fontSize: Math.round(fontSize * 0.44),
            fontWeight: 700,
            marginTop: 2,
            letterSpacing: '0.12em',
            opacity: 0.9,
            whiteSpace: 'nowrap',
          }}
        >
          {subtext}
        </span>
      )}
    </div>
  );
};
