import React from "react";
import { AbsoluteFill, interpolate, spring } from "remotion";
import { ClaudeMascot, GeminiStar } from "../components/Mascots";
import { StampBadge } from "../components/StampBadge";
import { FPS } from "../theme";

/**
 * Act 7 (2189..2249): Warm Editorial Cream Interactive Button-Cancel Outro + 4-Corner Stamp Storm
 * Audio: "嗯… 还等解封呀？"
 */
export const Act7Outro: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 2189;
  const clicked = local >= 22;
  const cursorX = interpolate(local, [4, 20], [210, 18], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cursorY = interpolate(local, [4, 20], [120, 8], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const slashProgress = interpolate(local, [22, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ctaPop = spring({ frame: Math.max(0, local - 24), fps: FPS, config: { damping: 13, stiffness: 260 } });

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 28,
      }}
    >
      <div
        style={{
          fontSize: 64,
          fontWeight: 900,
          color: "#1A1D24",
          letterSpacing: "0.04em",
        }}
      >
        嗯… 还等解封呀？
      </div>

      {/* Interactive Button-Cancel Gag with Official Claude Starburst Logo */}
      <div style={{ position: "relative" }}>
        <div
          style={{
            padding: "20px 46px",
            borderRadius: 20,
            backgroundColor: clicked ? "#E5E7EB" : "#FFFFFF",
            border: clicked ? "2.5px dashed #9CA3AF" : "2.5px solid #D97757",
            boxShadow: clicked ? "none" : "0 14px 36px rgba(217, 119, 87, 0.2)",
            display: "flex",
            alignItems: "center",
            gap: 16,
            color: clicked ? "#6B7280" : "#1A1D24",
            fontSize: 32,
            fontWeight: 900,
          }}
        >
          <ClaudeMascot size={52} mood={clicked ? "banned" : "wink"} />
          <span>点击重新提交解封申诉</span>
        </div>

        {clicked && (
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 480 100"
            preserveAspectRatio="none"
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            <line
              x1="18"
              y1="88"
              x2={18 + 444 * slashProgress}
              y2={88 - 76 * slashProgress}
              stroke="#EF4444"
              strokeWidth="9"
              strokeLinecap="round"
            />
          </svg>
        )}

        <svg
          width="38"
          height="38"
          viewBox="0 0 36 36"
          style={{
            position: "absolute",
            right: 48,
            bottom: -14,
            transform: `translate(${cursorX}px, ${cursorY}px) scale(${local >= 20 && local <= 24 ? 0.85 : 1})`,
            filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.28))",
          }}
        >
          <path d="M5 3 L31 18 L19 21 L14 33 Z" fill="#1A1D24" stroke="#FFFFFF" strokeWidth="2.5" />
        </svg>
      </div>

      {clicked && (
        <div
          style={{
            marginTop: 8,
            padding: "18px 42px",
            borderRadius: 999,
            background: "linear-gradient(90deg, #1C7ED6 0%, #4285F4 38%, #9B72CB 72%, #D96570 100%)",
            boxShadow: "0 18px 46px rgba(66, 133, 244, 0.35)",
            display: "flex",
            alignItems: "center",
            gap: 16,
            transform: `scale(${interpolate(ctaPop, [0, 1], [0.7, 1])})`,
          }}
        >
          <GeminiStar size={46} framed />
          <span style={{ fontSize: 34, fontWeight: 900, color: "#FFFFFF" }}>
            别等啦，直接开吉米乃哦~ ✨
          </span>
        </div>
      )}

      <div
        style={{
          position: "absolute",
          bottom: 36,
          padding: "8px 22px",
          borderRadius: 999,
          backgroundColor: "rgba(26, 29, 36, 0.06)",
          color: "#475569",
          fontSize: 16,
          fontWeight: 700,
        }}
      >
        ✦ Gemini 纯代码制作 · 克劳德拜拜，全员吉米乃
      </div>

      {/* 4-Corner Colorful Tilted Rubber Stamp Storm */}
      <div style={{ position: "absolute", top: 76, left: 82 }}>
        <StampBadge
          text="BANNED"
          subtext="秒充秒封"
          color="#EF4444"
          bg="rgba(239, 68, 68, 0.10)"
          rotate={-12}
          frame={frame}
          fps={FPS}
          delay={2215}
          fontSize={36}
        />
      </div>
      <div style={{ position: "absolute", top: 76, right: 82 }}>
        <StampBadge
          text="拜拜了您内"
          subtext="BYE CLAUDE"
          color="#D97757"
          bg="rgba(217, 119, 87, 0.12)"
          rotate={10}
          frame={frame}
          fps={FPS}
          delay={2221}
          fontSize={34}
        />
      </div>
      <div style={{ position: "absolute", bottom: 86, left: 82 }}>
        <StampBadge
          text="全员已上岸"
          subtext="SAFE HARBOR"
          color="#10B981"
          bg="rgba(16, 185, 129, 0.12)"
          rotate={8}
          frame={frame}
          fps={FPS}
          delay={2227}
          fontSize={34}
        />
      </div>
      <div style={{ position: "absolute", bottom: 86, right: 82 }}>
        <StampBadge
          text="吉米乃真香 ✦"
          subtext="100% LOCKED"
          color="#4285F4"
          bg="rgba(66, 133, 244, 0.12)"
          rotate={-10}
          frame={frame}
          fps={FPS}
          delay={2233}
          fontSize={34}
        />
      </div>
    </AbsoluteFill>
  );
};
