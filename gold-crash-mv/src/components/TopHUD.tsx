import React from 'react';
import { COLORS, FONT_MONO, FONT_SANS, getBeatPulse } from '../theme';

export interface HudConfig {
  visible: boolean;
  lightMode?: boolean;
  vividMode?: boolean;
  dotColor: string;
  sectionCode: string;
  sectionLabel: string;
  metricTitle: string;
  metricValue: string;
  metricColor: string;
  progress: number; // 0..100
  barGradient: string;
  microNote: string;
}

interface TopHUDProps {
  config: HudConfig;
  frame: number;
}

export const TopHUD: React.FC<TopHUDProps> = ({ config, frame }) => {
  if (!config.visible) return null;

  const pulse = getBeatPulse(frame);
  const isLight = Boolean(config.lightMode);
  const isVivid = Boolean(config.vividMode);

  const cardBg = isLight
    ? 'rgba(255, 255, 255, 0.88)'
    : isVivid
      ? 'rgba(13, 14, 22, 0.72)'
      : 'rgba(20, 22, 31, 0.86)';

  const cardBorder = isLight
    ? '1px solid rgba(15, 23, 42, 0.1)'
    : '1px solid rgba(255, 255, 255, 0.12)';

  const leftTextColor = isLight ? '#334155' : 'rgba(248, 250, 252, 0.88)';
  const subTextColor = isLight ? '#64748B' : 'rgba(148, 163, 184, 0.9)';

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 120,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        padding: '34px 56px 0 56px',
        pointerEvents: 'none',
        zIndex: 30,
      }}
    >
      {/* Top-Left Telemetry Tag */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: isVivid ? '8px 16px' : '6px 4px',
          borderRadius: 999,
          backgroundColor: isVivid ? 'rgba(13,14,22,0.58)' : 'transparent',
          backdropFilter: isVivid ? 'blur(8px)' : undefined,
        }}
      >
        <div
          style={{
            width: 11,
            height: 11,
            borderRadius: '50%',
            backgroundColor: config.dotColor,
            boxShadow: `0 0 ${10 + pulse * 10}px ${config.dotColor}`,
            transform: `scale(${1 + pulse * 0.22})`,
          }}
        />
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: '0.08em',
            color: leftTextColor,
          }}
        >
          {config.sectionCode}
        </span>
        <span
          style={{
            fontFamily: FONT_SANS,
            fontSize: 18,
            fontWeight: 600,
            color: isVivid ? 'rgba(255,255,255,0.85)' : subTextColor,
          }}
        >
          · {config.sectionLabel}
        </span>
      </div>

      {/* Top-Right Telemetry Gauge Widget */}
      <div
        style={{
          width: 356,
          padding: '14px 18px',
          borderRadius: 16,
          backgroundColor: cardBg,
          border: cardBorder,
          boxShadow: isLight
            ? '0 10px 30px rgba(15, 23, 42, 0.08)'
            : '0 12px 32px rgba(0, 0, 0, 0.35)',
          backdropFilter: 'blur(12px)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            marginBottom: 8,
          }}
        >
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 14,
              fontWeight: 600,
              letterSpacing: '0.04em',
              color: isLight ? '#475569' : '#94A3B8',
            }}
          >
            {config.metricTitle}
          </span>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 22,
              fontWeight: 800,
              color: config.metricColor,
            }}
          >
            {config.metricValue}
          </span>
        </div>

        {/* Progress Bar */}
        <div
          style={{
            width: '100%',
            height: 7,
            borderRadius: 999,
            backgroundColor: isLight
              ? 'rgba(15, 23, 42, 0.08)'
              : 'rgba(255, 255, 255, 0.1)',
            overflow: 'hidden',
            marginBottom: 8,
          }}
        >
          <div
            style={{
              width: `${Math.max(4, Math.min(100, config.progress))}%`,
              height: '100%',
              borderRadius: 999,
              background: config.barGradient,
            }}
          />
        </div>

        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 13,
            fontWeight: 500,
            color: isLight ? '#64748B' : 'rgba(203, 213, 225, 0.78)',
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <span>{config.microNote}</span>
          <span style={{ fontFamily: FONT_MONO, opacity: 0.7, color: COLORS.muted }}>
            LIVE
          </span>
        </div>
      </div>
    </div>
  );
};
