import React from 'react';
import { getSpectrumBands, SpectrumPalette } from '../theme';

interface SpectrumBarProps {
  frame: number;
  palette: SpectrumPalette;
  visible: boolean;
}

const PALETTE_GRADIENTS: Record<SpectrumPalette, string> = {
  // Vibrant China Red bars popping cleanly against golden yellow backdrops
  crimsonGold: 'linear-gradient(180deg, #B8141E 0%, #E63928 62%, #FF6B35 100%)',
  goldRed: 'linear-gradient(180deg, #D92626 0%, #F59E0B 100%)',
  jadeGold: 'linear-gradient(180deg, #059669 0%, #D92626 100%)',
  popWhite: 'linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(255,230,145,0.78) 100%)',
  popCrimson: 'linear-gradient(180deg, #8B0E16 0%, #D92626 100%)',
  solarFlame: 'linear-gradient(180deg, #991B1B 0%, #D92626 55%, #EA580C 100%)',
};

export const SpectrumBar: React.FC<SpectrumBarProps> = ({ frame, palette, visible }) => {
  if (!visible) return null;
  const bands = getSpectrumBands(frame);
  const bg = PALETTE_GRADIENTS[palette];

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 0,
        left: 90,
        right: 90,
        height: 44,
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        gap: 10,
        pointerEvents: 'none',
        zIndex: 35,
      }}
    >
      {bands.map((energy, i) => {
        const h = Math.round(6 + energy * 36);
        return (
          <div
            key={i}
            style={{
              flex: 1,
              height: h,
              borderTopLeftRadius: 6,
              borderTopRightRadius: 6,
              background: bg,
              opacity: 0.76 + energy * 0.24,
            }}
          />
        );
      })}
    </div>
  );
};
