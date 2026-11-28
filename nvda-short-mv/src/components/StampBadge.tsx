import React from 'react';
import { interpolate } from 'remotion';
import { FONT_MONO, FONT_SANS, popSpring } from '../theme';

interface StampBadgeProps {
  text: string;
  subtext?: string;
  color?: string;
  bgColor?: string;
  rotate?: number;
  localFrame: number;
  delay?: number;
  size?: 'sm' | 'md' | 'lg';
}

export const StampBadge: React.FC<StampBadgeProps> = ({
  text,
  subtext,
  color = '#EF4444',
  bgColor = 'rgba(239, 68, 68, 0.12)',
  rotate = -11,
  localFrame,
  delay = 0,
  size = 'md',
}) => {
  if (localFrame < delay) return null;

  const p = popSpring(localFrame, delay);
  const scale = interpolate(p, [0, 1], [2.25, 1]);
  const opacity = interpolate(localFrame - delay, [0, 3], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const pad =
    size === 'lg' ? '14px 28px' : size === 'sm' ? '7px 14px' : '10px 22px';
  const fontSize = size === 'lg' ? 38 : size === 'sm' ? 20 : 28;
  const subSize = size === 'lg' ? 14 : size === 'sm' ? 10 : 12;

  return (
    <div
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: pad,
        borderRadius: 14,
        border: `4px solid ${color}`,
        backgroundColor: bgColor,
        boxShadow: `0 12px 30px ${color}33, inset 0 0 0 2px ${color}44`,
        transform: `rotate(${rotate}deg) scale(${scale.toFixed(3)})`,
        opacity,
        userSelect: 'none',
      }}
    >
      <div
        style={{
          fontFamily: FONT_SANS,
          fontSize,
          fontWeight: 900,
          letterSpacing: '0.04em',
          color,
          lineHeight: 1.1,
          whiteSpace: 'nowrap',
        }}
      >
        {text}
      </div>
      {subtext && (
        <div
          style={{
            marginTop: 4,
            fontFamily: FONT_MONO,
            fontSize: subSize,
            fontWeight: 700,
            letterSpacing: '0.12em',
            color,
            opacity: 0.88,
            whiteSpace: 'nowrap',
          }}
        >
          {subtext}
        </div>
      )}
    </div>
  );
};
