import React from 'react';
import { getSpectrumBands } from '../theme';

export type SpectrumPalette = 'fire' | 'aurora' | 'white' | 'lightAurora' | 'goldRed';

interface SpectrumBarProps {
  frame: number;
  visible: boolean;
  palette: SpectrumPalette;
}

export const SpectrumBar: React.FC<SpectrumBarProps> = ({
  frame,
  visible,
  palette,
}) => {
  if (!visible) return null;

  const bands = getSpectrumBands(frame);
  // Lookback 6 frames for floating DJ peak-hold dots!
  const prev1 = getSpectrumBands(Math.max(0, frame - 2));
  const prev2 = getSpectrumBands(Math.max(0, frame - 5));
  const count = bands.length;

  const getBarColor = (idx: number): string => {
    const ratio = idx / Math.max(1, count - 1);
    if (palette === 'white') {
      return 'rgba(255, 255, 255, 0.92)';
    }
    if (palette === 'fire') {
      return ratio < 0.45 ? '#EF4444' : ratio < 0.78 ? '#F97316' : '#FACC15';
    }
    if (palette === 'goldRed') {
      return ratio < 0.45 ? '#F5B841' : ratio < 0.75 ? '#EF4444' : '#EC4899';
    }
    if (palette === 'lightAurora') {
      if (ratio < 0.35) return '#3B82F6';
      if (ratio < 0.7) return '#8B5CF6';
      return '#EC4899';
    }
    if (ratio < 0.33) return '#00E5FF';
    if (ratio < 0.68) return '#7C3AED';
    return '#EC4899';
  };

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 18,
        left: 68,
        right: 68,
        height: 58,
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        gap: 10,
        zIndex: 35,
        pointerEvents: 'none',
      }}
    >
      {bands.map((val, i) => {
        const h = Math.max(8, Math.round(8 + (val / 100) * 44));
        const peakVal = Math.max(val, prev1[i] ?? 0, prev2[i] ?? 0);
        const peakBottom = Math.max(h + 5, Math.round(10 + (peakVal / 100) * 48));
        const color = getBarColor(i);
        return (
          <div
            key={i}
            style={{
              flex: 1,
              height: '100%',
              position: 'relative',
              display: 'flex',
              alignItems: 'flex-end',
            }}
          >
            {/* Floating DJ Peak-Hold Cap */}
            <div
              style={{
                position: 'absolute',
                left: 2,
                right: 2,
                bottom: peakBottom,
                height: 4,
                borderRadius: 3,
                backgroundColor: color,
                opacity: 0.72,
              }}
            />
            {/* Main Equalizer Pillar */}
            <div
              style={{
                width: '100%',
                height: h,
                borderRadius: 6,
                backgroundColor: color,
                opacity: palette === 'white' ? 0.9 : 0.95,
                boxShadow:
                  palette !== 'lightAurora'
                    ? `0 0 14px ${color}77`
                    : `0 2px 10px ${color}44`,
              }}
            />
          </div>
        );
      })}
    </div>
  );
};
