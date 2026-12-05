import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';
import { FONT_MONO, FONT_SANS, popSpring, snappySpring } from '../theme';

export const Act0Intro: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const eyebrowP = snappySpring(localFrame, 1);
  const titleP = popSpring(localFrame, 4);
  const barWidth = interpolate(localFrame, [6, 22], [0, 760], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const subP = snappySpring(localFrame, 10);

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 24,
      }}
    >
      {/* Eyebrow mono tag */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 12,
          padding: '9px 22px',
          borderRadius: 999,
          backgroundColor: 'rgba(118, 185, 0, 0.14)',
          border: '1px solid rgba(118, 185, 0, 0.45)',
          fontFamily: FONT_MONO,
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: '0.14em',
          color: '#BEF264',
          opacity: eyebrowP,
          transform: `translateY(${interpolate(eyebrowP, [0, 1], [16, 0])}px)`,
        }}
      >
        <span>NVDA · NOV 2026</span>
        <span style={{ opacity: 0.45 }}>|</span>
        <span>CODE MOTION MV · 123 BPM</span>
      </div>

      {/* Giant split-color Chinese headline */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          fontFamily: FONT_SANS,
          fontSize: 112,
          fontWeight: 900,
          letterSpacing: '0.03em',
          lineHeight: 1.08,
          transform: `scale(${interpolate(titleP, [0, 1], [0.85, 1]).toFixed(3)})`,
          opacity: titleP,
        }}
      >
        <span style={{ color: '#F8FAFC' }}>做空老黄</span>
        <span
          style={{
            marginLeft: 18,
            padding: '4px 28px 10px 28px',
            borderRadius: 22,
            background: 'linear-gradient(135deg, #EF4444 0%, #F97316 100%)',
            color: '#FFFFFF',
            boxShadow: '0 16px 46px rgba(239, 68, 68, 0.45)',
          }}
        >
          我是菜
        </span>
      </div>

      {/* Thin warm-to-cool glowing horizontal divider bar */}
      <div
        style={{
          width: barWidth,
          height: 5,
          borderRadius: 99,
          background: 'linear-gradient(90deg, #EF4444 0%, #F59E0B 48%, #76B900 100%)',
          boxShadow: '0 0 24px rgba(118, 185, 0, 0.55)',
        }}
      />

      {/* Subtitle + credit pill */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 18,
          opacity: subP,
          transform: `translateY(${interpolate(subP, [0, 1], [14, 0])}px)`,
        }}
      >
        <span
          style={{
            fontFamily: FONT_SANS,
            fontSize: 28,
            fontWeight: 700,
            color: '#CBD5E1',
            letterSpacing: '0.06em',
          }}
        >
          11天辞职又全票复职 · 男女戏精对唱小品版
        </span>
      </div>
    </AbsoluteFill>
  );
};
