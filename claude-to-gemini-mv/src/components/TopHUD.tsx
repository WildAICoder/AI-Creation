import React from "react";
import { interpolate } from "remotion";
import { getBeatPulse } from "../theme";

export interface TopHUDProps {
  frame: number;
  sceneStartFrame: number;
  isLight: boolean;
  code: string;
  subtitle: string;
  metricLabel: string;
  metricValue: string;
  metricProgress: number; // 0..1
  metricCaption: string;
  accentColor: string;
  accentGradient?: string;
  visible?: boolean;
}

export const TopHUD: React.FC<TopHUDProps> = ({
  frame,
  sceneStartFrame,
  isLight,
  code,
  subtitle,
  metricLabel,
  metricValue,
  metricProgress,
  metricCaption,
  accentColor,
  accentGradient,
  visible = true,
}) => {
  if (!visible) return null;

  const beatPulse = getBeatPulse(frame);
  const local = frame - sceneStartFrame;
  const enterOpacity = interpolate(local, [0, 8], [0.65, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const barBg = accentGradient ?? `linear-gradient(90deg, ${accentColor}, #F59E0B)`;

  return (
    <div
      style={{
        position: "absolute",
        top: 34,
        left: 48,
        right: 48,
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        pointerEvents: "none",
        zIndex: 40,
      }}
    >
      {/* Top-Left: Minimal live dot + mono scene code + Chinese subtitle */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 12,
          padding: "10px 18px",
          borderRadius: 999,
          backgroundColor: isLight ? "rgba(255, 255, 255, 0.85)" : "rgba(16, 18, 26, 0.82)",
          border: isLight ? "1px solid rgba(26,29,36,0.1)" : "1px solid rgba(255,255,255,0.12)",
          backdropFilter: "blur(12px)",
          boxShadow: isLight ? "0 8px 24px rgba(15,23,42,0.06)" : "0 8px 24px rgba(0,0,0,0.35)",
          opacity: enterOpacity,
        }}
      >
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            backgroundColor: accentColor,
            boxShadow: `0 0 ${8 + beatPulse * 10}px ${accentColor}`,
            transform: `scale(${1 + beatPulse * 0.28})`,
          }}
        />
        <span
          style={{
            fontFamily: "CascadiaCode, monospace",
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: "0.08em",
            color: accentColor,
          }}
        >
          {code}
        </span>
        <span
          style={{
            color: isLight ? "rgba(26,29,36,0.28)" : "rgba(255,255,255,0.28)",
            fontSize: 16,
          }}
        >
          ·
        </span>
        <span
          style={{
            fontSize: 16,
            fontWeight: 700,
            color: isLight ? "#1A1D24" : "#F8FAFC",
          }}
        >
          {subtitle}
        </span>
      </div>

      {/* Top-Center: Subtle compact creator badge */}
      <div
        style={{
          padding: "8px 16px",
          borderRadius: 999,
          backgroundColor: isLight ? "rgba(255, 255, 255, 0.78)" : "rgba(16, 18, 26, 0.72)",
          border: isLight ? "1px solid rgba(99,102,241,0.18)" : "1px solid rgba(255,255,255,0.10)",
          color: isLight ? "#4338CA" : "#CBD5E1",
          fontSize: 14,
          fontWeight: 600,
          letterSpacing: "0.04em",
        }}
      >
        ✦ Gemini 纯代码制作 · 123 BPM
      </div>

      {/* Top-Right: Comedic Telemetry Narrator Card */}
      <div
        style={{
          width: 318,
          padding: "14px 18px",
          borderRadius: 16,
          backgroundColor: isLight ? "rgba(19, 21, 29, 0.92)" : "rgba(16, 18, 26, 0.90)",
          border: `1px solid ${accentColor}55`,
          boxShadow: `0 12px 30px rgba(0, 0, 0, 0.28), 0 0 0 1px rgba(255,255,255,0.04) inset`,
          color: "#F8FAFC",
          opacity: enterOpacity,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            gap: 8,
          }}
        >
          <span
            style={{
              fontFamily: "CascadiaCode, monospace",
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.09em",
              color: "#94A3B8",
              textTransform: "uppercase",
            }}
          >
            {metricLabel}
          </span>
          <span
            style={{
              fontFamily: "CascadiaCode, monospace",
              fontSize: 20,
              fontWeight: 900,
              color: accentColor,
            }}
          >
            {metricValue}
          </span>
        </div>

        {/* Thin animated progress bar */}
        <div
          style={{
            marginTop: 9,
            height: 6,
            borderRadius: 999,
            backgroundColor: "rgba(255,255,255,0.10)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${Math.max(4, Math.min(100, metricProgress * 100))}%`,
              height: "100%",
              borderRadius: 999,
              background: barBg,
            }}
          />
        </div>

        {/* Witty comedic micro-caption */}
        <div
          style={{
            marginTop: 8,
            fontSize: 13,
            fontWeight: 600,
            color: "#CBD5E1",
            letterSpacing: "0.02em",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {metricCaption}
        </div>
      </div>
    </div>
  );
};
