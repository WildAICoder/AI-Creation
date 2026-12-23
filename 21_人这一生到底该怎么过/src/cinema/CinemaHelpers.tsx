import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { FPS } from "../data/timeline";

export const CROSSFADE_FRAMES = 32; // ~1.07s poetic film dissolve

/** Wraps a full-bleed 1920x1080 shot with smooth cross-dissolve and gentle Ken Burns camera drift */
export const CinemaShot: React.FC<{
  startSec: number;
  endSec: number;
  zoomFrom?: number;
  zoomTo?: number;
  panXFrom?: number;
  panXTo?: number;
  panYFrom?: number;
  panYTo?: number;
  noFadeIn?: boolean;
  noFadeOut?: boolean;
  children: (localSec: number, progress: number, globalFrame: number) => React.ReactNode;
}> = ({
  startSec,
  endSec,
  zoomFrom = 1.0,
  zoomTo = 1.055,
  panXFrom = 0,
  panXTo = 0,
  panYFrom = 0,
  panYTo = 0,
  noFadeIn = false,
  noFadeOut = false,
  children,
}) => {
  const globalFrame = useCurrentFrame();
  const startF = Math.round(startSec * FPS);
  const endF = Math.round(endSec * FPS);

  // Render slightly outside boundaries to allow seamless cross-dissolves
  const visStart = noFadeIn ? startF : startF - CROSSFADE_FRAMES / 2;
  const visEnd = noFadeOut ? endF : endF + CROSSFADE_FRAMES / 2;

  if (globalFrame < visStart || globalFrame > visEnd) {
    return null;
  }

  const fadeIn = noFadeIn
    ? 1
    : interpolate(globalFrame, [visStart, startF + CROSSFADE_FRAMES / 2], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      });

  const fadeOut = noFadeOut
    ? 1
    : interpolate(globalFrame, [endF - CROSSFADE_FRAMES / 2, visEnd], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      });

  const opacity = Math.min(fadeIn, fadeOut);
  const progress = interpolate(globalFrame, [startF, endF], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scale = interpolate(progress, [0, 1], [zoomFrom, zoomTo]);
  const panX = interpolate(progress, [0, 1], [panXFrom, panXTo]);
  const panY = interpolate(progress, [0, 1], [panYFrom, panYTo]);
  const localSec = Math.max(0, (globalFrame - startF) / FPS);

  return (
    <AbsoluteFill style={{ opacity, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          scale: `${scale}`,
          translate: `${panX}px ${panY}px`,
        }}
      >
        {children(localSec, progress, globalFrame)}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Animated falling rain streaks in SVG coordinates (1920x1080) */
export const RainStreaks: React.FC<{
  frame: number;
  count?: number;
  color?: string;
  slant?: number;
  speed?: number;
}> = ({ frame, count = 48, color = "rgba(195, 220, 255, 0.28)", slant = -42, speed = 18 }) => {
  return (
    <g>
      {Array.from({ length: count }, (_, i) => {
        const seedX = ((i * 197 + 41) % 1980) - 30;
        const len = 36 + (i % 5) * 18;
        const spd = speed + (i % 4) * 5;
        const y = ((frame * spd + i * 173) % 1220) - 100;
        const x = seedX + (y / 1080) * slant;
        return (
          <line
            key={i}
            x1={x}
            y1={y}
            x2={x + slant * (len / 450)}
            y2={y + len}
            stroke={color}
            strokeWidth={i % 3 === 0 ? 1.8 : 1.1}
            strokeLinecap="round"
            opacity={0.35 + (i % 4) * 0.16}
          />
        );
      })}
    </g>
  );
};

/** Floating warm golden or moonlight dust motes */
export const FloatingDust: React.FC<{
  frame: number;
  count?: number;
  color?: string;
  bounds?: { x0: number; x1: number; y0: number; y1: number };
}> = ({
  frame,
  count = 36,
  color = "#FFE4A8",
  bounds = { x0: 80, x1: 1840, y0: 60, y1: 960 },
}) => {
  const w = bounds.x1 - bounds.x0;
  const h = bounds.y1 - bounds.y0;
  return (
    <g>
      {Array.from({ length: count }, (_, i) => {
        const baseX = bounds.x0 + ((i * 131 + 29) % Math.max(1, Math.round(w)));
        const baseY = bounds.y0 + ((i * 211 + 53) % Math.max(1, Math.round(h)));
        const driftX = Math.sin(frame * 0.016 + i * 1.3) * 26 + ((frame * (0.2 + (i % 3) * 0.12)) % 80);
        const driftY = -((frame * (0.35 + (i % 4) * 0.15) + i * 40) % Math.max(1, h));
        const y = bounds.y0 + ((baseY - bounds.y0 + driftY + h * 10) % h);
        const x = bounds.x0 + ((baseX - bounds.x0 + driftX + w * 10) % w);
        const r = 1.6 + (i % 4) * 1.15;
        const tw = 0.22 + 0.65 * (0.5 + 0.5 * Math.sin(frame * 0.05 + i * 2.1));
        return <circle key={i} cx={x} cy={y} r={r} fill={color} opacity={tw} />;
      })}
    </g>
  );
};

/** Smooth organic curling steam plumes rising from a hot bowl or mug */
export const SteamPlumes: React.FC<{
  frame: number;
  cx: number;
  cy: number;
  spread?: number;
  height?: number;
  color?: string;
  count?: number;
}> = ({
  frame,
  cx,
  cy,
  spread = 48,
  height = 170,
  color = "rgba(255, 248, 236, 0.52)",
  count = 5,
}) => {
  return (
    <g>
      {Array.from({ length: count }, (_, i) => {
        const offsetRatio = count === 1 ? 0 : (i / (count - 1)) * 2 - 1;
        const x0 = cx + offsetRatio * spread;
        const phase = frame * 0.045 + i * 1.45;
        const w1 = Math.sin(phase) * 18;
        const w2 = Math.cos(phase * 0.85) * 24;
        const rise = (frame * 0.9 + i * 24) % 45;
        const alpha = Math.sin(((rise / 45) * Math.PI)) * 0.72 + 0.18;
        return (
          <path
            key={i}
            d={`M ${x0} ${cy - rise * 0.3} C ${x0 + w1} ${cy - height * 0.38}, ${x0 - w2} ${cy - height * 0.68}, ${x0 + w1 * 0.7} ${cy - height - rise * 0.5}`}
            fill="none"
            stroke={color}
            strokeWidth={4 + (i % 2) * 2}
            strokeLinecap="round"
            opacity={alpha * 0.65}
          />
        );
      })}
    </g>
  );
};

/** Tumbling golden autumn ginkgo leaves */
export const FallingGinkgoLeaves: React.FC<{ frame: number; count?: number }> = ({
  frame,
  count = 26,
}) => {
  return (
    <g>
      {Array.from({ length: count }, (_, i) => {
        const startX = ((i * 173 + 60) % 2100) - 100;
        const fallSpeed = 1.4 + (i % 4) * 0.45;
        const y = ((frame * fallSpeed + i * 97) % 1240) - 80;
        const swayX = Math.sin(frame * 0.032 + i * 1.7) * 58;
        const windDrift = frame * (0.45 + (i % 3) * 0.15);
        const x = ((startX + windDrift + swayX + 2200) % 2120) - 100;
        const rot = frame * (1.2 + (i % 3) * 0.6) * (i % 2 === 0 ? 1 : -1) + i * 40;
        const s = 0.65 + (i % 4) * 0.22;
        const col = i % 3 === 0 ? "#F7CA52" : i % 3 === 1 ? "#E8A638" : "#FCE084";
        return (
          <g key={i} transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s})`} opacity={0.85}>
            {/* Fan-shaped ginkgo leaf */}
            <path d="M 0 12 L 0 4 C -14 -2, -16 -14, -3 -16 C -1 -12, 0 -10, 0 -10 C 0 -10, 1 -12, 3 -16 C 16 -14, 14 -2, 0 4 Z" fill={col} />
          </g>
        );
      })}
    </g>
  );
};
