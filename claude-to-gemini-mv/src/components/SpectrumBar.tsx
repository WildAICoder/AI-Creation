import React from "react";
import { getSpectrumBands } from "../theme";

export interface SpectrumBarProps {
  frame: number;
  fromColor: string;
  toColor: string;
  visible?: boolean;
}

/**
 * Sleek minimal bottom-edge 28-band flat rounded-top FFT spectrum bar (zero DJ peak caps)
 */
export const SpectrumBar: React.FC<SpectrumBarProps> = ({
  frame,
  fromColor,
  toColor,
  visible = true,
}) => {
  if (!visible) return null;

  const bands = getSpectrumBands(frame);

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: 46,
        padding: "0 260px",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        gap: 10,
        pointerEvents: "none",
        zIndex: 35,
      }}
    >
      {bands.map((val, i) => {
        const height = Math.round(6 + val * 36);
        return (
          <div
            key={i}
            style={{
              flex: 1,
              height,
              borderRadius: "5px 5px 0 0",
              background: `linear-gradient(180deg, ${toColor} 0%, ${fromColor} 100%)`,
              opacity: 0.78 + val * 0.22,
            }}
          />
        );
      })}
    </div>
  );
};
