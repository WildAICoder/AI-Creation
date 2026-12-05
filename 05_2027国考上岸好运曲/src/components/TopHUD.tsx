import React from 'react';
import { getBeatPulse, FONT_MONO, FONT_SANS, PALETTE, WorldTheme } from '../theme';

export interface HudState {
  code: string;
  subtitle: string;
  metricLabel: string;
  metricValue: string;
  metricProgress: number; // 0..1
  caption: string;
  accent?: 'red' | 'gold' | 'jade';
}

interface TopHUDProps {
  frame: number;
  theme: WorldTheme;
  hud: HudState;
  visible: boolean;
}

export const TopHUD: React.FC<TopHUDProps> = ({ frame, theme, hud, visible }) => {
  if (!visible) return null;

  const isPopRed = theme === 'popVermilion';
  const pulse = getBeatPulse(frame);
  const accentColor =
    hud.accent === 'jade'
      ? '#34D399'
      : hud.accent === 'gold'
      ? PALETTE.brightGold
      : '#FFE066';

  const barGradient =
    hud.accent === 'jade'
      ? 'linear-gradient(90deg, #34D399, #FFD65A)'
      : 'linear-gradient(90deg, #FFD65A, #FFF3B0)';

  // Festive rich crimson frosted glass on golden canvases; deep garnet on red pop canvas
  const pillBg = isPopRed ? 'rgba(66, 8, 12, 0.88)' : 'rgba(154, 18, 24, 0.92)';

  return (
    <div
      style={{
        position: 'absolute',
        top: 32,
        left: 48,
        right: 48,
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        pointerEvents: 'none',
        zIndex: 40,
      }}
    >
      {/* Top-Left Section Telemetry Pill */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          gap: 12,
          padding: '10px 18px',
          borderRadius: 999,
          background: pillBg,
          border: '1.5px solid rgba(255, 224, 120, 0.65)',
          boxShadow: '0 8px 24px rgba(122, 12, 20, 0.24)',
        }}
      >
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: '50%',
            background: accentColor,
            boxShadow: `0 0 ${8 + pulse * 10}px ${accentColor}`,
            transform: `scale(${1 + pulse * 0.25})`,
          }}
        />
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 15,
            fontWeight: 800,
            color: PALETTE.brightGold,
            letterSpacing: '0.08em',
            whiteSpace: 'nowrap',
          }}
        >
          {hud.code}
        </span>
        <span style={{ color: 'rgba(255,224,130,0.48)', fontSize: 15 }}>·</span>
        <span
          style={{
            fontFamily: FONT_SANS,
            fontSize: 16,
            fontWeight: 800,
            color: '#FFFDF8',
            whiteSpace: 'nowrap',
          }}
        >
          {hud.subtitle}
        </span>
      </div>

      {/* Top-Center Compact Festive Badge */}
      <div
        style={{
          padding: '8px 20px',
          borderRadius: 999,
          background: isPopRed ? 'rgba(255, 214, 90, 0.20)' : 'rgba(255, 252, 242, 0.85)',
          border: isPopRed ? '1.5px solid rgba(255, 214, 90, 0.55)' : '1.5px solid rgba(217, 38, 38, 0.38)',
          color: isPopRed ? '#FFF3C4' : '#A81414',
          fontFamily: FONT_SANS,
          fontSize: 15,
          fontWeight: 900,
          letterSpacing: '0.06em',
          whiteSpace: 'nowrap',
          boxShadow: '0 6px 18px rgba(154, 18, 24, 0.12)',
        }}
      >
        ✦ 2027 国考 · 上岸好运加持
      </div>

      {/* Top-Right Comedic Telemetry Narrator Card */}
      <div
        style={{
          width: 318,
          padding: '12px 18px',
          borderRadius: 16,
          background: pillBg,
          border: '1.5px solid rgba(255, 224, 120, 0.65)',
          boxShadow: '0 12px 30px rgba(122, 12, 20, 0.26)',
          display: 'flex',
          flexDirection: 'column',
          gap: 7,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            gap: 10,
          }}
        >
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 13,
              fontWeight: 700,
              color: 'rgba(255, 236, 179, 0.88)',
              letterSpacing: '0.06em',
              whiteSpace: 'nowrap',
            }}
          >
            {hud.metricLabel}
          </span>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 19,
              fontWeight: 900,
              color: accentColor,
              whiteSpace: 'nowrap',
            }}
          >
            {hud.metricValue}
          </span>
        </div>

        <div
          style={{
            width: '100%',
            height: 6,
            borderRadius: 99,
            background: 'rgba(255, 255, 255, 0.18)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${Math.max(4, Math.min(100, hud.metricProgress * 100))}%`,
              height: '100%',
              borderRadius: 99,
              background: barGradient,
            }}
          />
        </div>

        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 14,
            fontWeight: 700,
            color: '#FFF6E8',
            opacity: 0.96,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {hud.caption}
        </div>
      </div>
    </div>
  );
};
