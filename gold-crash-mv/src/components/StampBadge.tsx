import React from 'react';
import { FONT_SANS, snappySpring } from '../theme';

interface StampBadgeProps {
  text: string;
  frame: number;
  delay?: number;
  color?: string;
  bg?: string;
  rotate?: number;
  fontSize?: number;
  style?: React.CSSProperties;
}

export const StampBadge: React.FC<StampBadgeProps> = ({
  text,
  frame,
  delay = 0,
  color = '#FF4D4F',
  bg = 'rgba(239, 68, 68, 0.16)',
  rotate = -11,
  fontSize = 30,
  style,
}) => {
  if (frame < delay) return null;
  const s = snappySpring(frame, delay, 320, 16);
  const scale = 1.9 - s * 0.9;
  const opacity = Math.min(1, s * 1.8);

  return (
    <div
      style={{
        display: 'inline-block',
        padding: '8px 20px',
        border: `4px solid ${color}`,
        borderRadius: 12,
        backgroundColor: bg,
        color,
        fontFamily: FONT_SANS,
        fontSize,
        fontWeight: 900,
        letterSpacing: '0.04em',
        transform: `rotate(${rotate}deg) scale(${scale})`,
        opacity,
        boxShadow: `0 6px 24px ${color}40`,
        backdropFilter: 'blur(4px)',
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {text}
    </div>
  );
};
