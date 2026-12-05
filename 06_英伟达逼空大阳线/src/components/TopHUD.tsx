import React from 'react';
import { FONT_MONO, FONT_SANS, getBeatPulse, WORLD_PALETTES, WorldTheme } from '../theme';

export interface HudTelemetry {
  code: string;
  sectionLabel: string;
  metricLabel: string;
  metricValue: string;
  metricAccent: string;
  progress: number; // 0..1
  caption: string;
}

interface TopHUDProps {
  frame: number;
  theme: WorldTheme;
  hud: HudTelemetry;
  visible: boolean;
}

export const TopHUD: React.FC<TopHUDProps> = ({ frame, theme, hud, visible }) => {
  if (!visible) return null;

  const palette = WORLD_PALETTES[theme];
  const beat = getBeatPulse(frame);
  const dotScale = 1 + beat * 0.35;
  const isPop = theme === 'popGreen' || theme === 'popCrimson' || theme === 'popCoral';

  const leftPillBg = palette.isLight
    ? 'rgba(255, 255, 255, 0.88)'
    : isPop
      ? 'rgba(10, 12, 16, 0.45)'
      : 'rgba(17, 20, 28, 0.84)';
  const leftBorder = palette.isLight
    ? 'rgba(15, 23, 42, 0.12)'
    : isPop
      ? 'rgba(255, 255, 255, 0.25)'
      : 'rgba(255, 255, 255, 0.12)';

  const centerBg = palette.isLight
    ? 'rgba(255, 255, 255, 0.78)'
    : 'rgba(15, 18, 26, 0.52)';

  return (
    <div
      style={{
        position: 'absolute',
        top: 32,
        left: 44,
        right: 44,
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        zIndex: 40,
        pointerEvents: 'none',
      }}
    >
      {/* Top-Left Scene Tag */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 12,
          padding: '10px 18px',
          borderRadius: 999,
          backgroundColor: leftPillBg,
          border: `1px solid ${leftBorder}`,
          backdropFilter: 'blur(12px)',
          boxShadow: palette.isLight
            ? '0 6px 20px rgba(15,23,42,0.06)'
            : '0 8px 24px rgba(0,0,0,0.32)',
        }}
      >
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: '50%',
            backgroundColor: hud.metricAccent,
            boxShadow: `0 0 12px ${hud.metricAccent}`,
            transform: `scale(${dotScale.toFixed(2)})`,
          }}
        />
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: '0.06em',
            color: palette.isLight ? '#0F172A' : '#F8FAFC',
          }}
        >
          {hud.code}
        </span>
        <span
          style={{
            width: 1,
            height: 14,
            backgroundColor: palette.isLight
              ? 'rgba(15,23,42,0.18)'
              : 'rgba(255,255,255,0.22)',
          }}
        />
        <span
          style={{
            fontFamily: FONT_SANS,
            fontSize: 15,
            fontWeight: 700,
            color: palette.isLight ? '#334155' : 'rgba(248,250,252,0.88)',
          }}
        >
          {hud.sectionLabel}
        </span>
      </div>

      {/* Top-Center Signature Credit Pill */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          padding: '8px 16px',
          borderRadius: 999,
          backgroundColor: centerBg,
          border: `1px solid ${leftBorder}`,
          backdropFilter: 'blur(10px)',
          marginTop: 2,
        }}
      >
        <span style={{ color: '#76B900', fontSize: 15, fontWeight: 900 }}>✦</span>
        <span
          style={{
            fontFamily: FONT_SANS,
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: '0.04em',
            color: palette.isLight ? '#334155' : 'rgba(248,250,252,0.86)',
          }}
        >
          NVDA 11天大反转 · CODE MOTION MV
        </span>
      </div>

      {/* Top-Right Comedic Telemetry Narrator Card */}
      <div
        style={{
          width: 318,
          padding: '13px 18px',
          borderRadius: 16,
          backgroundColor: 'rgba(15, 18, 25, 0.88)',
          border: `1px solid ${hud.metricAccent}55`,
          boxShadow: `0 12px 32px rgba(0,0,0,0.34), 0 0 20px ${hud.metricAccent}18`,
          backdropFilter: 'blur(14px)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            gap: 8,
          }}
        >
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: '0.08em',
              color: '#94A3B8',
            }}
          >
            {hud.metricLabel}
          </span>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 20,
              fontWeight: 800,
              color: hud.metricAccent,
              letterSpacing: '-0.02em',
            }}
          >
            {hud.metricValue}
          </span>
        </div>

        {/* Thin gradient progress bar */}
        <div
          style={{
            marginTop: 8,
            width: '100%',
            height: 6,
            borderRadius: 99,
            backgroundColor: 'rgba(255,255,255,0.10)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${Math.max(4, Math.min(100, hud.progress * 100)).toFixed(1)}%`,
              height: '100%',
              borderRadius: 99,
              background: `linear-gradient(90deg, ${hud.metricAccent}, #FFFFFF)`,
            }}
          />
        </div>

        {/* Witty comedic micro-caption */}
        <div
          style={{
            marginTop: 7,
            fontFamily: FONT_SANS,
            fontSize: 13.5,
            fontWeight: 600,
            color: '#E2E8F0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span>{hud.caption}</span>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 11,
              color: '#64748B',
            }}
          >
            LIVE
          </span>
        </div>
      </div>
    </div>
  );
};
