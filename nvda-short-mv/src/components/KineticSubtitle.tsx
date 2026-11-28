import React from 'react';
import { interpolate } from 'remotion';
import { FONT_SANS, snappySpring, WORLD_PALETTES, WorldTheme } from '../theme';

export type SpeakerRole = 'male' | 'female' | 'duet';

export interface LyricSegment {
  text: string;
  highlight?: boolean;
}

export interface LyricPhase {
  startFrame: number;
  segments: LyricSegment[];
}

export interface LyricCue {
  id: string;
  startFrame: number;
  endFrame: number;
  speaker: SpeakerRole;
  pillColor?: string;
  pillTextColor?: string;
  phases: LyricPhase[];
}

interface KineticSubtitleProps {
  frame: number;
  theme: WorldTheme;
  cue: LyricCue | undefined;
  visible: boolean;
}

export const KineticSubtitle: React.FC<KineticSubtitleProps> = ({
  frame,
  theme,
  cue,
  visible,
}) => {
  if (!visible || !cue) return null;

  // Pick the latest active phase whose startFrame <= frame
  let activePhaseIdx = 0;
  for (let i = 0; i < cue.phases.length; i++) {
    if (frame >= cue.phases[i].startFrame) {
      activePhaseIdx = i;
    }
  }
  const activePhase = cue.phases[activePhaseIdx];
  const phaseAge = frame - activePhase.startFrame;
  const lineAge = frame - cue.startFrame;

  const entryY = interpolate(snappySpring(lineAge, 0, 16, 280), [0, 1], [18, 0]);
  const entryOpacity = interpolate(lineAge, [0, 4], [0, 1], { extrapolateRight: 'clamp' });
  const exitOpacity = interpolate(cue.endFrame - frame, [0, 4], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const palette = WORLD_PALETTES[theme];
  const isPop = theme === 'popGreen' || theme === 'popCrimson' || theme === 'popCoral';

  const defaultPillBg =
    cue.pillColor ??
    (cue.speaker === 'male'
      ? '#EF4444'
      : cue.speaker === 'female'
        ? '#E85D4A'
        : '#76B900');

  const defaultPillText = cue.pillTextColor ?? '#FFFFFF';

  const textColor = palette.isLight ? '#1A1D24' : '#FFFFFF';
  const pillScale = interpolate(snappySpring(phaseAge, 0, 13, 300), [0, 1], [0.84, 1]);

  const speakerTag =
    cue.speaker === 'male'
      ? { label: '空头男', bg: '#EF4444', fg: '#FFFFFF' }
      : cue.speaker === 'female'
        ? { label: '甜妹客服', bg: '#E85D4A', fg: '#FFFFFF' }
        : { label: '男女合唱', bg: '#76B900', fg: '#0A0D0A' };

  return (
    <div
      style={{
        position: 'absolute',
        left: 72,
        right: 72,
        bottom: 62,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 38,
        pointerEvents: 'none',
        opacity: entryOpacity * exitOpacity,
        transform: `translateY(${entryY.toFixed(1)}px)`,
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          flexWrap: 'nowrap',
          gap: 4,
          padding: isPop ? '10px 26px' : '8px 22px',
          borderRadius: 20,
          backgroundColor: isPop
            ? 'rgba(10, 12, 16, 0.36)'
            : palette.isLight
              ? 'rgba(255, 255, 255, 0.78)'
              : 'rgba(11, 12, 16, 0.62)',
          border: palette.isLight
            ? '1px solid rgba(15,23,42,0.08)'
            : '1px solid rgba(255,255,255,0.10)',
          backdropFilter: 'blur(12px)',
          boxShadow: palette.isLight
            ? '0 10px 28px rgba(15,23,42,0.08)'
            : '0 12px 32px rgba(0,0,0,0.34)',
        }}
      >
        {/* Subtle compact speaker badge */}
        <span
          style={{
            marginRight: 14,
            padding: '4px 10px',
            borderRadius: 8,
            backgroundColor: speakerTag.bg,
            color: speakerTag.fg,
            fontFamily: FONT_SANS,
            fontSize: 15,
            fontWeight: 900,
            letterSpacing: '0.04em',
            whiteSpace: 'nowrap',
          }}
        >
          {speakerTag.label}
        </span>

        {activePhase.segments.map((seg, idx) =>
          seg.highlight ? (
            <span
              key={`${activePhaseIdx}-${idx}`}
              style={{
                display: 'inline-block',
                margin: '0 6px',
                padding: '2px 16px 5px 16px',
                borderRadius: 14,
                backgroundColor: defaultPillBg,
                color: defaultPillText,
                fontFamily: FONT_SANS,
                fontSize: 46,
                fontWeight: 900,
                lineHeight: 1.15,
                boxShadow: `0 6px 20px ${defaultPillBg}66`,
                transform: `scale(${pillScale.toFixed(3)})`,
                whiteSpace: 'nowrap',
              }}
            >
              {seg.text}
            </span>
          ) : (
            <span
              key={`${activePhaseIdx}-${idx}`}
              style={{
                fontFamily: FONT_SANS,
                fontSize: 46,
                fontWeight: 900,
                lineHeight: 1.15,
                color: textColor,
                textShadow: palette.isLight ? 'none' : '0 3px 14px rgba(0,0,0,0.45)',
                whiteSpace: 'nowrap',
              }}
            >
              {seg.text}
            </span>
          )
        )}
      </div>
    </div>
  );
};
