import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { ClaudeMascot, GeminiStar } from "../components/Mascots";

const SPECTRUM_BARS = [
  24, 42, 66, 52, 86, 74, 58, 94, 80, 48, 70, 96, 84, 62, 92, 68, 52, 82, 95, 70, 56, 76, 46, 34, 60, 44, 30, 22,
];

/**
 * 4:3 Horizontal High-CTR Cover Poster (1600 x 1200) — Bilibili / Zhihu / WeChat / X
 */
export const Cover4x3: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0B0D1D",
        fontFamily: "NotoSansSC, -apple-system, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Full-bleed text-free 4:3 3D Hero Illustration */}
      <Img
        src={staticFile("hero-4x3.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center center",
        }}
      />

      {/* Readability Vignette: darkens ONLY left editorial column & bottom anchor, keeping right 52% 3D hero at 100% vibrancy */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(90deg, rgba(8,10,22,0.92) 0%, rgba(10,12,26,0.82) 38%, rgba(10,12,26,0.22) 55%, rgba(10,12,26,0.0) 68%)",
          pointerEvents: "none",
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(8,10,22,0.45) 0%, rgba(8,10,22,0.0) 16%, rgba(8,10,22,0.0) 82%, rgba(8,10,22,0.92) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Main Content Container */}
      <AbsoluteFill
        style={{
          padding: "46px 60px 32px 60px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* TOP STRIP: Left Eyebrow Pills + Top-Right Tilted Red Stamp */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "10px 22px",
                borderRadius: 999,
                background: "linear-gradient(90deg, rgba(66,133,244,0.32), rgba(155,114,203,0.32))",
                border: "1.5px solid rgba(147,197,253,0.52)",
                color: "#E0F2FE",
                fontSize: 21,
                fontWeight: 800,
                backdropFilter: "blur(10px)",
              }}
            >
              <span>🎵</span>
              <span>123 BPM 戏精对唱 MV</span>
            </div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "10px 20px",
                borderRadius: 999,
                backgroundColor: "rgba(239, 68, 68, 0.24)",
                border: "1.5px solid rgba(248, 113, 113, 0.55)",
                color: "#FECACA",
                fontSize: 20,
                fontWeight: 800,
              }}
            >
              <span style={{ width: 9, height: 9, borderRadius: "50%", backgroundColor: "#EF4444" }} />
              <span>AI 封号大迁徙</span>
            </div>
          </div>

          {/* Top-Right Tilted Bold Red Rubber Stamp */}
          <div
            style={{
              display: "inline-flex",
              flexDirection: "column",
              alignItems: "center",
              padding: "10px 24px",
              borderRadius: 14,
              border: "4px solid #EF4444",
              outline: "2px dashed #EF4444",
              outlineOffset: -8,
              backgroundColor: "rgba(15, 17, 26, 0.72)",
              color: "#FF6B6B",
              transform: "rotate(7deg)",
              boxShadow: "0 12px 30px rgba(239,68,68,0.38)",
            }}
          >
            <span style={{ fontSize: 36, fontWeight: 900, whiteSpace: "nowrap", lineHeight: 1.1 }}>
              秒封 -$200
            </span>
            <span style={{ fontFamily: "CascadiaCode, monospace", fontSize: 13, fontWeight: 800, marginTop: 3 }}>
              NO REFUND
            </span>
          </div>
        </div>

        {/* LEFT EDITORIAL POWER COLUMN (Right 52% Completely Open for 3D Hero!) */}
        <div
          style={{
            width: 740,
            display: "flex",
            flexDirection: "column",
            gap: 22,
            marginTop: -12,
          }}
        >
          {/* 2-Line Stacked Power Headline */}
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div
              style={{
                fontSize: 118,
                fontWeight: 900,
                lineHeight: 1.04,
                color: "#FFFFFF",
                letterSpacing: "0.02em",
                whiteSpace: "nowrap",
                filter: "drop-shadow(0 6px 0 rgba(10,12,22,0.92)) drop-shadow(0 14px 28px rgba(0,0,0,0.65))",
              }}
            >
              克劳德拜拜
            </div>
            <div
              style={{
                display: "inline-block",
                width: "fit-content",
                fontSize: 108,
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
              全员吉米乃！
            </div>
          </div>

          {/* Cheeky Sub-Hook Row */}
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span
              style={{
                fontSize: 42,
                fontWeight: 900,
                color: "#E2E8F0",
                whiteSpace: "nowrap",
              }}
            >
              发个你好直接爆？
            </span>
            <div
              style={{
                padding: "8px 24px 10px",
                borderRadius: 16,
                background: "linear-gradient(90deg, #2563EB 0%, #7C3AED 55%, #EC4899 100%)",
                boxShadow: "0 12px 28px rgba(124, 58, 237, 0.55)",
                transform: "rotate(-2deg)",
                fontSize: 38,
                fontWeight: 900,
                color: "#FFFFFF",
                whiteSpace: "nowrap",
              }}
            >
              连夜搬家上岸！
            </div>
          </div>

          {/* Dual Compact Frosted Glass KPI Cards (width 688px) */}
          <div style={{ width: 688, display: "flex", gap: 18 }}>
            <div
              style={{
                flex: 1,
                padding: "18px 20px",
                borderRadius: 20,
                backgroundColor: "rgba(22, 16, 24, 0.80)",
                border: "1.5px solid rgba(239, 68, 68, 0.52)",
                backdropFilter: "blur(16px)",
                display: "flex",
                alignItems: "center",
                gap: 14,
              }}
            >
              <ClaudeMascot size={54} mood="banned" />
              <div>
                <div style={{ fontFamily: "CascadiaCode, monospace", fontSize: 14, fontWeight: 800, color: "#FCA5A5" }}>
                  CLAUDE · 秒封
                </div>
                <div style={{ fontSize: 28, fontWeight: 900, color: "#FF6B6B", whiteSpace: "nowrap" }}>
                  -$200 全报销
                </div>
              </div>
            </div>

            <div
              style={{
                flex: 1,
                padding: "18px 20px",
                borderRadius: 20,
                backgroundColor: "rgba(15, 22, 46, 0.82)",
                border: "1.5px solid rgba(66, 133, 244, 0.58)",
                backdropFilter: "blur(16px)",
                display: "flex",
                alignItems: "center",
                gap: 14,
              }}
            >
              <GeminiStar size={54} framed />
              <div>
                <div style={{ fontFamily: "CascadiaCode, monospace", fontSize: 14, fontWeight: 800, color: "#93C5FD" }}>
                  GEMINI · 真香
                </div>
                <div style={{ fontSize: 28, fontWeight: 900, color: "#38BDF8", whiteSpace: "nowrap" }}>
                  188 t/s 零封号
                </div>
              </div>
            </div>
          </div>

          {/* Aurora Shield Takeaway Quote Pill */}
          <div
            style={{
              width: "fit-content",
              padding: "12px 26px",
              borderRadius: 999,
              backgroundColor: "rgba(15, 23, 42, 0.78)",
              border: "1.5px solid rgba(147, 197, 253, 0.42)",
              backdropFilter: "blur(12px)",
              fontSize: 26,
              fontWeight: 900,
              color: "#E0F2FE",
              whiteSpace: "nowrap",
            }}
          >
            ✦ 不用天天写申诉，代码贴上接着干 · 全群熟人全归队
          </div>
        </div>

        {/* BOTTOM FULL-WIDTH ANCHOR: Electric Yellow Ribbon + 28-Bar Spectrum Strip */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div
            style={{
              height: 56,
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
                letterSpacing: "0.05em",
                whiteSpace: "nowrap",
              }}
            >
              哦拜拜拜拜！祝你风控发大财 · 哦嗨嗨嗨嗨！全员锁死吉米乃 ✦
            </span>
          </div>

          <div
            style={{
              height: 28,
              display: "flex",
              alignItems: "flex-end",
              gap: 8,
              padding: "0 14px",
            }}
          >
            {SPECTRUM_BARS.map((pct, idx) => {
              const isRight = idx >= 14;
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
