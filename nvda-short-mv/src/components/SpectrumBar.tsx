import React from 'react';
import { getSpectrumBands, WORLD_PALETTES, WorldTheme } from '../theme';

interface SpectrumBarProps {
  frame: number;
  theme: WorldTheme;
  visible: boolean;
  overrideColors?: [string, string];
}

export const SpectrumBar: React.FC<SpectrumBarProps> = ({
  frame,
  theme,
  visible,
  overrideColors,
}) => {
  if (!visible) return null;

  const bands = getSpectrumBands(frame);
  const palette = WORLD_PALETTES[theme];
  const [c1, c2] = overrideColors ?? palette.spectrumColors;

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: 46,
        padding: '0 64px',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        gap: 10,
        zIndex: 35,
        pointerEvents: 'none',
      }}
    >
      {bands.map((val, idx) => {
        const h = Math.max(6, Math.round(6 + val * 36));
        const pct = idx / Math.max(1, bands.length - 1);
        const bg = pct < 0.5 ? c1 : c2;
        return (
          <div
            key={idx}
            style={{
              flex: 1,
              height: h,
              borderTopLeftRadius: 6,
              borderTopRightRadius: 6,
              background: `linear-gradient(180deg, ${bg} 0%, ${c1}AA 100%)`,
              opacity: palette.isLight ? 0.85 : 0.92,
            }}
          />
        );
      })}
    </div>
  );
};
