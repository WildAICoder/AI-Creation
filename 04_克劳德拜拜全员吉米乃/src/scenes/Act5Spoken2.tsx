import React from "react";
import { AbsoluteFill, interpolate, spring } from "remotion";
import { ClaudeMascot, DevMascot, GeminiStar } from "../components/Mascots";
import { FPS } from "../theme";

/**
 * Act 5 (1704..1974): Dry-Silence Comedy Skit (EXACT 0.1s vocal alignment!)
 * Part A — Male Scream (1704..1838, 56.8s - 61.27s):
 *   1704: 退钱！ / 1734: 克劳德， / 1761..1838: 把我刚充的会员费退回来——！
 * Part B — Instant Warm Cream Flip (1838..1974, 61.27s - 65.8s):
 *   1838: 嘻嘻嘻~ / 1872: 人家风控不退款哦 / 1914: 赶紧来用吉米乃吧~
 */
export const Act5Spoken2: React.FC<{ frame: number }> = ({ frame }) => {
  const isFemalePart = frame >= 1838;

  if (!isFemalePart) {
    const pop1 = spring({ frame: Math.max(0, frame - 1704), fps: FPS, config: { damping: 11, stiffness: 280 } });
    const pop2 = spring({ frame: Math.max(0, frame - 1734), fps: FPS, config: { damping: 14, stiffness: 240 } });
    const pop3 = spring({ frame: Math.max(0, frame - 1761), fps: FPS, config: { damping: 13, stiffness: 230 } });

    return (
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 24,
        }}
      >
        <DevMascot size={120} mood="cry" style={{ transform: `scale(${interpolate(pop1, [0, 1], [0.65, 1])})` }} />

        <div
          style={{
            padding: "14px 48px",
            borderRadius: 22,
            backgroundColor: "#EF4444",
            color: "#FFFFFF",
            fontSize: 78,
            fontWeight: 900,
            letterSpacing: "0.08em",
            boxShadow: "0 0 60px rgba(239, 68, 68, 0.55)",
            transform: `scale(${interpolate(pop1, [0, 1], [1.6, 1])})`,
          }}
        >
          退钱！！
        </div>

        {frame >= 1734 && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              transform: `translateY(${interpolate(pop2, [0, 1], [18, 0])}px)`,
            }}
          >
            <ClaudeMascot size={62} mood="angry" />
            <span style={{ fontSize: 48, fontWeight: 900, color: "#E88462" }}>克劳德，</span>
            {frame >= 1761 && (
              <span
                style={{
                  fontSize: 48,
                  fontWeight: 900,
                  color: "#F8FAFC",
                  opacity: interpolate(pop3, [0, 1], [0, 1]),
                }}
              >
                把我刚充的会员费退回来——！
              </span>
            )}
          </div>
        )}

        {frame >= 1775 && (
          <div
            style={{
              marginTop: 8,
              padding: "16px 36px",
              borderRadius: 16,
              backgroundColor: "#262934",
              border: "2px dashed #4B5563",
              color: "#6B7280",
              fontSize: 24,
              fontWeight: 800,
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <span>🚫</span>
            <span style={{ textDecoration: "line-through" }}>申请退还 $200 会员费</span>
            <span style={{ fontFamily: "CascadiaCode, monospace", fontSize: 16, color: "#9CA3AF" }}>
              (按钮已灰)
            </span>
          </div>
        )}
      </AbsoluteFill>
    );
  }

  // Part B (1838..1974): Instant Warm Cream Flip right on "嘻嘻嘻~"
  const fPop1 = spring({ frame: Math.max(0, frame - 1838), fps: FPS, config: { damping: 13, stiffness: 260 } });
  const fPop2 = spring({ frame: Math.max(0, frame - 1872), fps: FPS, config: { damping: 14, stiffness: 240 } });
  const fPop3 = spring({ frame: Math.max(0, frame - 1914), fps: FPS, config: { damping: 12, stiffness: 240 } });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#F6F2EA",
        backgroundImage:
          "linear-gradient(to right, rgba(26,29,36,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(26,29,36,0.045) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 26,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 22, transform: `scale(${interpolate(fPop1, [0, 1], [0.7, 1])})` }}>
        <ClaudeMascot size={108} mood="wink" />
        <div
          style={{
            padding: "14px 36px",
            borderRadius: 999,
            backgroundColor: "#FFE4E6",
            border: "2.5px solid #FB7185",
            color: "#E11D48",
            fontSize: 48,
            fontWeight: 900,
          }}
        >
          嘻嘻嘻~ 🎵
        </div>
      </div>

      {frame >= 1872 && (
        <div
          style={{
            padding: "16px 38px",
            borderRadius: 18,
            backgroundColor: "#FFFFFF",
            border: "2px solid rgba(26, 29, 36, 0.12)",
            boxShadow: "0 14px 38px rgba(26,29,36,0.08)",
            fontSize: 42,
            fontWeight: 900,
            color: "#1A1D24",
            transform: `translateY(${interpolate(fPop2, [0, 1], [22, 0])}px)`,
          }}
        >
          <span style={{ color: "#EF4444", marginRight: 10 }}>✕</span>
          人家风控不退款哦~
        </div>
      )}

      {frame >= 1914 && (
        <div
          style={{
            marginTop: 6,
            padding: "20px 44px",
            borderRadius: 22,
            background: "linear-gradient(90deg, #1C7ED6 0%, #4285F4 38%, #9B72CB 74%, #D96570 100%)",
            boxShadow: "0 20px 54px rgba(66, 133, 244, 0.38)",
            display: "flex",
            alignItems: "center",
            gap: 18,
            transform: `scale(${interpolate(fPop3, [0, 1], [0.72, 1])})`,
          }}
        >
          <GeminiStar size={56} framed />
          <span style={{ fontSize: 46, fontWeight: 900, color: "#FFFFFF" }}>
            赶紧来用吉米乃吧~ 👋
          </span>
        </div>
      )}
    </AbsoluteFill>
  );
};
