import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { ClaudeMascot, GeminiStar } from "../components/Mascots";

const SPECTRUM_BARS = [
  22, 38, 62, 48, 84, 70, 52, 92, 76, 44, 68, 96, 82, 58, 90, 64, 48, 78, 94, 66, 54, 74, 42, 28,
];

/**
 * 3:4 Vertical High-CTR Cover Poster (1200 x 1600) — Xiaohongshu / Douyin / WeChat Channels
 */
export const Cover3x4: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0B0D1D",
        fontFamily: "NotoSansSC, -apple-system, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Full-bleed text-free 3D Hero Illustration */}
      <Img
        src={staticFile("hero-3x4.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center center",
        }}
      />

      {/* Readability Vignette: darkens ONLY top headline zone & very bottom dock, leaving center 3D hero 100% vibrant */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(8,10,22,0.88) 0%, rgba(10,12,26,0.58) 28%, rgba(10,12,26,0.02) 44%, rgba(10,12,26,0.0) 72%, rgba(8,10,22,0.88) 92%, rgba(8,10,22,0.96) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Main Content Container */}
      <AbsoluteFill
        style={{
          padding: "48px 54px 34px 54px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* TOP SAFE ZONE (Top ~34%) */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {/* Top Eyebrow Row */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "10px 22px",
                borderRadius: 999,
                background: "linear-gradient(90deg, rgba(66,133,244,0.28), rgba(155,114,203,0.28))",
                border: "1.5px solid rgba(147,197,253,0.5)",
                color: "#E0F2FE",
                fontSize: 22,
                fontWeight: 800,
                backdropFilter: "blur(10px)",
              }}
            >
              <span>🎵</span>
              <span>123 BPM 戏精对唱洗脑 MV</span>
            </div>

            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "10px 22px",
                borderRadius: 999,
                backgroundColor: "rgba(239, 68, 68, 0.22)",
                border: "1.5px solid rgba(248, 113, 113, 0.55)",
                color: "#FECACA",
                fontSize: 22,
                fontWeight: 800,
              }}
            >
              <span style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#EF4444" }} />
              <span>AI 封号大迁徙</span>
            </div>
          </div>

          {/* Line 1: Giant Hero Headline (Chromium-safe liquid gold gradient!) */}
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 16,
              marginTop: 6,
            }}
          >
            <span
              style={{
                fontSize: 120,
                fontWeight: 900,
                lineHeight: 1.06,
                color: "#FFFFFF",
                letterSpacing: "0.02em",
                whiteSpace: "nowrap",
                filter: "drop-shadow(0 6px 0 rgba(10,12,22,0.92)) drop-shadow(0 12px 28px rgba(0,0,0,0.65))",
              }}
            >
              克劳德
            </span>
            <span
              style={{
                display: "inline-block",
                fontSize: 124,
                fontWeight: 900,
                lineHeight: 1.06,
                letterSpacing: "0.02em",
                whiteSpace: "nowrap",
                background: "linear-gradient(180deg, #FFFCE0 0%, #FFE066 38%, #F59E0B 78%, #F97316 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
                textShadow: "none",
                filter:
                  "drop-shadow(0 6px 0 rgba(10,12,22,0.95)) drop-shadow(0 0 28px rgba(250,204,21,0.55))",
              }}
            >
              拜拜！
            </span>
          </div>

          {/* Line 2: Sub-Hook Pill + Right Tilted Red Rubber Stamp */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 4 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <span
                style={{
                  fontSize: 52,
                  fontWeight: 900,
                  color: "#F8FAFC",
                  whiteSpace: "nowrap",
                  filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.75))",
                }}
              >
                全员冲向
              </span>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "10px 28px 12px",
                  borderRadius: 18,
                  background: "linear-gradient(90deg, #2563EB 0%, #7C3AED 55%, #EC4899 100%)",
                  boxShadow: "0 12px 30px rgba(124, 58, 237, 0.55)",
                  transform: "rotate(-2deg)",
                }}
              >
                <GeminiStar size={40} glow={false} />
                <span style={{ fontSize: 52, fontWeight: 900, color: "#FFFFFF", whiteSpace: "nowrap" }}>
                  吉米乃！
                </span>
              </div>
            </div>

            {/* Tilted Bold Red Rubber Stamp */}
            <div
              style={{
                display: "inline-flex",
                flexDirection: "column",
                alignItems: "center",
                padding: "10px 22px",
                borderRadius: 14,
                border: "4px solid #EF4444",
                outline: "2px dashed #EF4444",
                outlineOffset: -8,
                backgroundColor: "rgba(239, 68, 68, 0.18)",
                color: "#FF6B6B",
                transform: "rotate(7deg)",
                boxShadow: "0 10px 28px rgba(239,68,68,0.35)",
              }}
            >
              <span style={{ fontSize: 34, fontWeight: 900, whiteSpace: "nowrap", lineHeight: 1.1 }}>
                秒封 -$200
              </span>
              <span style={{ fontFamily: "CascadiaCode, monospace", fontSize: 13, fontWeight: 800, marginTop: 3 }}>
                NO REFUND
              </span>
            </div>
          </div>
        </div>

        {/* CENTER 44% COMPLETELY OPEN FOR 3D HERO SUBJECT */}
        <div style={{ flex: 1 }} />

        {/* BOTTOM FROSTED GLASS KPI DOCK + RIBBON + SPECTRUM */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Compact Translucent Frosted Glass KPI Bar */}
          <div
            style={{
              padding: "18px 26px",
              borderRadius: 22,
              backgroundColor: "rgba(13, 16, 30, 0.78)",
              border: "1.5px solid rgba(255, 255, 255, 0.16)",
              backdropFilter: "blur(18px)",
              boxShadow: "0 18px 46px rgba(0, 0, 0, 0.55)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 18,
            }}
          >
            {/* Left Metric: Claude Ban */}
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <ClaudeMascot size={56} mood="banned" />
              <div>
                <div style={{ fontFamily: "CascadiaCode, monospace", fontSize: 15, fontWeight: 800, color: "#FCA5A5" }}>
                  刚续费发“你好”
                </div>
                <div style={{ fontSize: 30, fontWeight: 900, color: "#FF6B6B", whiteSpace: "nowrap" }}>
                  0.3秒直接封爆
                </div>
              </div>
            </div>

            <span style={{ fontFamily: "CascadiaCode, monospace", fontSize: 34, fontWeight: 900, color: "#64748B" }}>
              ➜
            </span>

            {/* Right Metric: Gemini Smooth */}
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <GeminiStar size={56} framed />
              <div>
                <div style={{ fontFamily: "CascadiaCode, monospace", fontSize: 15, fontWeight: 800, color: "#93C5FD" }}>
                  贴码接着干 · 零申诉
                </div>
                <div style={{ fontSize: 30, fontWeight: 900, color: "#38BDF8", whiteSpace: "nowrap" }}>
                  全群上岸 499/500
                </div>
              </div>
            </div>
          </div>

          {/* Electric Yellow Catchphrase Ribbon */}
          <div
            style={{
              height: 60,
              borderRadius: 14,
              background: "linear-gradient(90deg, #FDE047 0%, #FACC15 55%, #F59E0B 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 10px 28px rgba(250, 204, 21, 0.32)",
            }}
          >
            <span
              style={{
                fontSize: 31,
                fontWeight: 900,
                color: "#0F172A",
                letterSpacing: "0.04em",
                whiteSpace: "nowrap",
              }}
            >
              哦拜拜拜拜！封号狂魔请走开 · 以后全员锁死吉米乃 ✦
            </span>
          </div>

          {/* 24-Bar Fire-to-Cyan Spectrum Strip */}
          <div
            style={{
              height: 30,
              display: "flex",
              alignItems: "flex-end",
              gap: 8,
              padding: "0 12px",
            }}
          >
            {SPECTRUM_BARS.map((pct, idx) => {
              const isRight = idx >= 12;
              return (
                <div
                  key={idx}
                  style={{
                    flex: 1,
                    height: `${pct}%`,
                    borderRadius: "4px 4px 0 0",
                    background: isRight
                      ? "linear-gradient(180deg, #38BDF8, #8B5CF6)"
                      : "linear-gradient(180deg, #FACC15, #EF4444)",
                  }}
                />
              );
            })}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
