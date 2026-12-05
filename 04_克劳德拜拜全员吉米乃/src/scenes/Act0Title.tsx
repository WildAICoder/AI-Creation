import React from "react";
import { AbsoluteFill, interpolate, spring } from "remotion";
import { ClaudeMascot, GeminiStar } from "../components/Mascots";
import { FPS, getBeatPulse } from "../theme";

export const Act0Title: React.FC<{ frame: number }> = ({ frame }) => {
  const beatPulse = getBeatPulse(frame);
  const titlePop = spring({ frame, fps: FPS, config: { damping: 14, stiffness: 210, mass: 0.8 } });
  const barWidth = interpolate(frame, [6, 30], [0, 760], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const creditOpacity = interpolate(frame, [14, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 26,
      }}
    >
      <div
        style={{
          fontFamily: "CascadiaCode, monospace",
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: "0.22em",
          color: "#94A3B8",
          padding: "8px 22px",
          borderRadius: 999,
          border: "1px solid rgba(255,255,255,0.12)",
          backgroundColor: "rgba(19, 21, 29, 0.72)",
        }}
      >
        CLAUDE BAN WAVE · CODE MOTION MV · 123 BPM
      </div>

      {/* Official Claude Starburst -> Official Google Gemini Sparkle Duel */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 38,
          transform: `scale(${interpolate(titlePop, [0, 1], [0.82, 1])})`,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          <ClaudeMascot
            size={112}
            mood="angry"
            style={{ transform: `rotate(-5deg) scale(${1 + beatPulse * 0.04})` }}
          />
          <span style={{ fontFamily: "CascadiaCode, monospace", fontSize: 15, fontWeight: 800, color: "#D97757" }}>
            Claude
          </span>
        </div>

        <span
          style={{
            fontFamily: "CascadiaCode, monospace",
            fontSize: 44,
            fontWeight: 900,
            color: "#64748B",
            marginBottom: 22,
          }}
        >
          ➜
        </span>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          <GeminiStar
            size={112}
            framed
            style={{ transform: `rotate(5deg) scale(${1 + beatPulse * 0.06})` }}
          />
          <span style={{ fontFamily: "CascadiaCode, monospace", fontSize: 15, fontWeight: 800, color: "#93C5FD" }}>
            Gemini
          </span>
        </div>
      </div>

      <div
        style={{
          fontSize: 92,
          fontWeight: 900,
          letterSpacing: "0.04em",
          lineHeight: 1.1,
          display: "flex",
          alignItems: "center",
          gap: 18,
          transform: `translateY(${interpolate(titlePop, [0, 1], [24, 0])}px)`,
        }}
      >
        <span style={{ color: "#E88462" }}>克劳德拜拜</span>
        <span style={{ color: "rgba(255,255,255,0.28)", fontSize: 64 }}>·</span>
        <span
          style={{
            background: "linear-gradient(90deg, #4285F4 0%, #9B72CB 52%, #D96570 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          全员吉米乃
        </span>
      </div>

      <div
        style={{
          width: barWidth,
          height: 5,
          borderRadius: 999,
          background: "linear-gradient(90deg, #D97757 0%, #EF4444 32%, #4285F4 68%, #D96570 100%)",
          boxShadow: "0 0 24px rgba(66, 133, 244, 0.55)",
        }}
      />

      <div
        style={{
          marginTop: 6,
          padding: "10px 26px",
          borderRadius: 999,
          backgroundColor: "rgba(255, 255, 255, 0.06)",
          border: "1px solid rgba(255, 255, 255, 0.14)",
          color: "#E2E8F0",
          fontSize: 20,
          fontWeight: 700,
          letterSpacing: "0.06em",
          opacity: creditOpacity,
        }}
      >
        ✦ Gemini 纯代码制作 · Suno 123 BPM 喜剧对唱
      </div>
    </AbsoluteFill>
  );
};
