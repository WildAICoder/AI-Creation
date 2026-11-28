import React from "react";
import { interpolate, spring } from "remotion";
import { FPS } from "../theme";

export interface LyricPhase {
  startFrame: number;
  text: string;
  highlight: string;
  pillColor?: string;
}

export interface LyricCue {
  startFrame: number;
  endFrame: number;
  speaker: "male" | "female" | "both";
  phases: LyricPhase[];
}

export interface KineticSubtitleProps {
  frame: number;
  cues: LyricCue[];
  isLight: boolean;
  visible?: boolean;
}

export const KineticSubtitle: React.FC<KineticSubtitleProps> = ({
  frame,
  cues,
  isLight,
  visible = true,
}) => {
  if (!visible) return null;

  const active = cues.find((c) => frame >= c.startFrame && frame < c.endFrame);
  if (!active) return null;

  let activePhase = active.phases[0];
  for (const p of active.phases) {
    if (frame >= p.startFrame) {
      activePhase = p;
    }
  }

  const localPhase = frame - activePhase.startFrame;
  const pillPop = spring({
    frame: Math.max(0, localPhase),
    fps: FPS,
    config: { damping: 14, stiffness: 280, mass: 0.55 },
  });

  const lineEnter = interpolate(frame - active.startFrame, [0, 5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const defaultPill =
    active.speaker === "female"
      ? "#6366F1"
      : active.speaker === "both"
        ? "#EC4899"
        : "#EF4444";
  const pillBg = activePhase.pillColor ?? defaultPill;
  const textColor = isLight ? "#1A1D24" : "#FFFFFF";

  const idx = activePhase.highlight ? activePhase.text.indexOf(activePhase.highlight) : -1;
  const before = idx >= 0 ? activePhase.text.slice(0, idx) : activePhase.text;
  const match = idx >= 0 ? activePhase.highlight : "";
  const after = idx >= 0 ? activePhase.text.slice(idx + activePhase.highlight.length) : "";

  return (
    <div
      style={{
        position: "absolute",
        left: 80,
        right: 80,
        bottom: 62,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        pointerEvents: "none",
        zIndex: 45,
        opacity: lineEnter,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          flexWrap: "nowrap",
          fontSize: 46,
          fontWeight: 900,
          letterSpacing: "0.04em",
          color: textColor,
          textShadow: isLight
            ? "0 2px 12px rgba(255,255,255,0.85)"
            : "0 4px 20px rgba(0,0,0,0.65)",
          padding: "8px 24px",
          borderRadius: 18,
          backgroundColor: isLight ? "rgba(255,255,255,0.72)" : "rgba(11,12,16,0.52)",
          backdropFilter: "blur(8px)",
        }}
      >
        <span>{before}</span>
        {match && (
          <span
            style={{
              display: "inline-block",
              margin: "0 6px",
              padding: "2px 16px 4px",
              borderRadius: 12,
              backgroundColor: pillBg,
              color: "#FFFFFF",
              transform: `scale(${interpolate(pillPop, [0, 1], [0.84, 1])})`,
              boxShadow: `0 6px 20px ${pillBg}66`,
              textShadow: "none",
            }}
          >
            {match}
          </span>
        )}
        <span>{after}</span>
      </div>
    </div>
  );
};
