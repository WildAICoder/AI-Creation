import React from "react";
import { AbsoluteFill, interpolate, spring } from "remotion";
import { ClaudeMascot, GeminiStar } from "../components/Mascots";
import { FPS } from "../theme";

/**
 * Act 2 (528..765): Dry-Silence Male Battle Cry (Exact 0.1s vocal alignment!)
 * 又封号！(528) / 克劳德我不忍了！(555) / 全员听我口令(609) / 连夜打包转战吉米乃——！(651..765)
 */
export const Act2Spoken1: React.FC<{ frame: number }> = ({ frame }) => {
  const s1 = spring({ frame: Math.max(0, frame - 528), fps: FPS, config: { damping: 12, stiffness: 290 } });
  const s2 = spring({ frame: Math.max(0, frame - 555), fps: FPS, config: { damping: 14, stiffness: 250 } });
  const s3 = spring({ frame: Math.max(0, frame - 609), fps: FPS, config: { damping: 14, stiffness: 240 } });
  const s4 = spring({ frame: Math.max(0, frame - 651), fps: FPS, config: { damping: 12, stiffness: 220 } });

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
          padding: "14px 40px",
          borderRadius: 20,
          backgroundColor: "rgba(239, 68, 68, 0.22)",
          border: "3px solid #EF4444",
          color: "#FF6B6B",
          fontSize: 64,
          fontWeight: 900,
          letterSpacing: "0.08em",
          transform: `scale(${interpolate(s1, [0, 1], [1.65, 1])})`,
          boxShadow: "0 0 50px rgba(239, 68, 68, 0.35)",
        }}
      >
        🚫 又封号！
      </div>

      {frame >= 555 && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            transform: `translateY(${interpolate(s2, [0, 1], [28, 0])}px)`,
          }}
        >
          <ClaudeMascot size={82} mood="banned" />
          <div style={{ fontSize: 78, fontWeight: 900, color: "#FFFFFF", letterSpacing: "0.04em" }}>
            <span style={{ color: "#E88462" }}>克劳德</span>
            <span>我不忍了！</span>
          </div>
        </div>
      )}

      {frame >= 609 && (
        <div
          style={{
            padding: "12px 34px",
            borderRadius: 999,
            backgroundColor: "rgba(251, 191, 36, 0.16)",
            border: "2px solid #FBBF24",
            color: "#FDE68A",
            fontSize: 38,
            fontWeight: 900,
            letterSpacing: "0.1em",
            transform: `scale(${interpolate(s3, [0, 1], [0.7, 1])})`,
          }}
        >
          📢 全员听我口令
        </div>
      )}

      {frame >= 651 && (
        <div
          style={{
            marginTop: 6,
            padding: "20px 46px",
            borderRadius: 26,
            background: "linear-gradient(90deg, #1C7ED6 0%, #4285F4 38%, #9B72CB 72%, #D96570 100%)",
            boxShadow: "0 24px 70px rgba(66, 133, 244, 0.55)",
            display: "flex",
            alignItems: "center",
            gap: 24,
            transform: `scale(${interpolate(s4, [0, 1], [0.65, 1])})`,
          }}
        >
          <GeminiStar size={74} framed />
          <span style={{ fontSize: 62, fontWeight: 900, color: "#FFFFFF", letterSpacing: "0.04em" }}>
            连夜打包 · 转战吉米乃！
          </span>
        </div>
      )}
    </AbsoluteFill>
  );
};
