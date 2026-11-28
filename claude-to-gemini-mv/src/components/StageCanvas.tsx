import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { getBeatPulse, LightingWorld, WORLD_PALETTES } from "../theme";

export interface StageCanvasProps {
  world: LightingWorld;
  frame: number;
  sceneStartFrame: number;
  customGlow?: string;
  isDrySpoken?: boolean;
  shake?: { x: number; y: number };
  hideGrid?: boolean;
  flashOnCut?: boolean;
  children: React.ReactNode;
}

export const StageCanvas: React.FC<StageCanvasProps> = ({
  world,
  frame,
  sceneStartFrame,
  customGlow,
  isDrySpoken = false,
  shake = { x: 0, y: 0 },
  hideGrid = false,
  flashOnCut = true,
  children,
}) => {
  const palette = WORLD_PALETTES[world];
  const beatPulse = isDrySpoken ? 0 : getBeatPulse(frame);
  const stageScale = 1 + beatPulse * 0.01;
  const localFrame = frame - sceneStartFrame;
  const cutFlashOpacity =
    flashOnCut && localFrame >= 0 && localFrame < 6
      ? interpolate(localFrame, [0, 6], [0.22, 0], { extrapolateRight: "clamp" })
      : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: palette.bg,
        backgroundImage: palette.bgGradient,
        overflow: "hidden",
      }}
    >
      {/* Crisp 48px editorial hairline grid */}
      {!hideGrid && (
        <AbsoluteFill
          style={{
            backgroundImage: `linear-gradient(to right, ${palette.gridColor} 1px, transparent 1px), linear-gradient(to bottom, ${palette.gridColor} 1px, transparent 1px)`,
            backgroundSize: "48px 48px",
            pointerEvents: "none",
          }}
        />
      )}

      {/* Single restrained scene-tinted radial glow */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 45%, ${customGlow ?? palette.glowColor} 0%, transparent 66%)`,
          pointerEvents: "none",
        }}
      />

      {/* Beat-pulsed & impact-shaken main content stage */}
      <AbsoluteFill
        style={{
          transform: `translate3d(${shake.x}px, ${shake.y}px, 0) scale(${stageScale})`,
          transformOrigin: "center center",
        }}
      >
        {children}
      </AbsoluteFill>

      {/* Clean 6-frame scene cut flash */}
      {cutFlashOpacity > 0 && (
        <AbsoluteFill
          style={{
            backgroundColor: palette.isLight ? "#FFFFFF" : "#E2E8F0",
            opacity: cutFlashOpacity,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
