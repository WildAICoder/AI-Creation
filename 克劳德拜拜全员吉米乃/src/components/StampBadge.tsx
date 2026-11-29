import React from "react";
import { interpolate, spring } from "remotion";

export interface StampBadgeProps {
  text: string;
  subtext?: string;
  color?: string;
  bg?: string;
  rotate?: number;
  frame: number;
  fps: number;
  delay?: number;
  fontSize?: number;
  style?: React.CSSProperties;
}

export const StampBadge: React.FC<StampBadgeProps> = ({
  text,
  subtext,
  color = "#EF4444",
  bg = "rgba(239, 68, 68, 0.12)",
  rotate = -11,
  frame,
  fps,
  delay = 0,
  fontSize = 34,
  style,
}) => {
  const local = frame - delay;
  if (local < 0) return null;

  const slam = spring({
    frame: local,
    fps,
    config: { damping: 14, stiffness: 280, mass: 0.6 },
  });

  const scale = interpolate(slam, [0, 1], [2.3, 1]);
  const opacity = interpolate(local, [0, 4], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "10px 24px",
        borderRadius: 12,
        border: `4px solid ${color}`,
        outline: `2px dashed ${color}`,
        outlineOffset: -8,
        backgroundColor: bg,
        color,
        fontWeight: 900,
        letterSpacing: "0.06em",
        transform: `rotate(${rotate}deg) scale(${scale})`,
        opacity,
        boxShadow: `0 10px 28px ${color}33`,
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      <span style={{ fontSize, lineHeight: 1.1 }}>{text}</span>
      {subtext && (
        <span
          style={{
            marginTop: 4,
            fontSize: Math.max(13, Math.round(fontSize * 0.42)),
            fontFamily: "CascadiaCode, monospace",
            letterSpacing: "0.12em",
            opacity: 0.9,
          }}
        >
          {subtext}
        </span>
      )}
    </div>
  );
};
