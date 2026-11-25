import React from 'react';
import { FPS, FONT_SANS, getBeatPulse, snappySpring } from '../theme';

export interface LyricCue {
  startSec: number;
  endSec: number;
  prefix: string;
  highlight: string;
  suffix?: string;
  highlightDelaySec?: number;
  pillBg?: string;
  pillText?: string;
  speaker?: 'female' | 'male';
  hideBottomSubtitle?: boolean;
}

interface KineticSubtitleProps {
  cue: LyricCue | null;
  frame: number;
  lightMode?: boolean;
  vividMode?: boolean;
}

export const KineticSubtitle: React.FC<KineticSubtitleProps> = ({
  cue,
  frame,
  lightMode = false,
  vividMode = false,
}) => {
  if (!cue || cue.hideBottomSubtitle) return null;

  const startFrame = Math.round(cue.startSec * FPS);
  const localFrame = Math.max(0, frame - startFrame);
  const enter = snappySpring(localFrame, 0, 290, 16);
  const pulse = getBeatPulse(frame);

  const hlDelayFrames = Math.round((cue.highlightDelaySec ?? 0.2) * FPS);
  const hlPop = snappySpring(localFrame, hlDelayFrames, 340, 13);
  const hlTilt = localFrame >= hlDelayFrames ? Math.sin((localFrame - hlDelayFrames) * 0.28) * 1.4 : 0;

  const textColor = lightMode ? '#0F172A' : '#FFFFFF';
  const pillBg =
    cue.pillBg ||
    (cue.speaker === 'male'
      ? 'linear-gradient(135deg, #0EA5E9, #6366F1)'
      : 'linear-gradient(135deg, #EF4444, #F97316)');
  const pillText = cue.pillText || '#FFFFFF';

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 88,
        left: 80,
        right: 80,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 40,
        pointerEvents: 'none',
        transform: `translateY(${(1 - enter) * 22 - pulse * 3}px) scale(${0.92 + enter * 0.08})`,
        opacity: Math.min(1, enter * 1.5),
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          flexWrap: 'nowrap',
          gap: 12,
          padding: vividMode ? '10px 26px' : '8px 20px',
          borderRadius: 20,
          backgroundColor: vividMode
            ? 'rgba(13, 14, 22, 0.62)'
            : lightMode
              ? 'rgba(255, 255, 255, 0.84)'
              : 'rgba(13, 14, 19, 0.6)',
          border: lightMode
            ? '1px solid rgba(15,23,42,0.08)'
            : '1px solid rgba(255,255,255,0.1)',
          backdropFilter: 'blur(12px)',
          boxShadow: vividMode
            ? '0 12px 32px rgba(0,0,0,0.36)'
            : lightMode
              ? '0 10px 28px rgba(15,23,42,0.1)'
              : '0 10px 28px rgba(0,0,0,0.4)',
        }}
      >
        {cue.prefix && (
          <span
            style={{
              fontFamily: FONT_SANS,
              fontSize: 46,
              fontWeight: 800,
              color: textColor,
              letterSpacing: '0.02em',
              lineHeight: 1.2,
              textShadow: lightMode
                ? 'none'
                : '0 3px 14px rgba(0,0,0,0.45)',
            }}
          >
            {cue.prefix}
          </span>
        )}

        {cue.highlight && (
          <span
            style={{
              display: 'inline-block',
              fontFamily: FONT_SANS,
              fontSize: 47,
              fontWeight: 900,
              color: pillText,
              background: pillBg,
              padding: '4px 20px 6px 20px',
              borderRadius: 14,
              lineHeight: 1.18,
              letterSpacing: '0.02em',
              transform: `scale(${0.72 + hlPop * 0.28 + pulse * 0.055}) rotate(${hlTilt}deg)`,
              boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
            }}
          >
            {cue.highlight}
          </span>
        )}

        {cue.suffix && (
          <span
            style={{
              fontFamily: FONT_SANS,
              fontSize: 46,
              fontWeight: 800,
              color: textColor,
              letterSpacing: '0.02em',
              lineHeight: 1.2,
            }}
          >
            {cue.suffix}
          </span>
        )}
      </div>
    </div>
  );
};
