import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { getPianoEnergy } from "../audioUtils";
import { PureCodeNightBokeh } from "../codeCinema/ProceduralCanvas";
import { FPS } from "../data/timeline";
import { FONT_MONO, FONT_SANS, FONT_SERIF } from "../fonts";

const PROMPT_TYPING = "人这一生，到底该怎么过？";
const REPLY_LINE_1 = "大多数人活到一半，才会突然反应过来——";
const REPLY_LINE_2 = "我们根本不是在过日子，我们一直在等日子。";

/** Hypnotic multi-ring AI neural core emblem (shifts emerald -> warm honey-gold on answer!) */
const NeuralOrb: React.FC<{
  frame: number;
  energy: number;
  warmK: number;
  size?: number;
  thinking?: boolean;
}> = ({ frame, energy, warmK, size = 128, thinking = false }) => {
  const isWarm = warmK > 0.45;
  const uid = isWarm ? "w" : thinking ? "t" : "c";
  const accent = isWarm ? "#FFD285" : "#34E0B0";
  const accentMid = isWarm ? "#F4A94B" : "#18B48A";
  const accentEdge = isWarm ? "#8A4B10" : "#074D3E";
  const spin = frame * (thinking ? 3.4 : 1.05);
  const pulse = 0.94 + energy * 0.14 + Math.sin(frame * 0.095) * 0.045;

  return (
    <div style={{ width: size, height: size, position: "relative", flexShrink: 0 }}>
      <svg width={size} height={size} viewBox="0 0 160 160" style={{ overflow: "visible" }}>
        <defs>
          <radialGradient id={`orb_halo_${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={accent} stopOpacity={0.52 + energy * 0.18} />
            <stop offset="38%" stopColor={accentMid} stopOpacity={0.22 + energy * 0.08} />
            <stop offset="72%" stopColor={accentMid} stopOpacity={0.06} />
            <stop offset="100%" stopColor={accentMid} stopOpacity={0} />
          </radialGradient>
          <radialGradient id={`orb_core_${uid}`} cx="38%" cy="35%" r="62%">
            <stop offset="0%" stopColor={isWarm ? "#FFF9E8" : "#E4FFF6"} />
            <stop offset="38%" stopColor={accent} />
            <stop offset="82%" stopColor={accentMid} />
            <stop offset="100%" stopColor={accentEdge} />
          </radialGradient>
          <filter id={`orb_bloom_${uid}`} x="-90%" y="-90%" width="280%" height="280%">
            <feGaussianBlur stdDeviation="7" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {/* Seamless feathered radial bloom (zero hard edge!) */}
        <circle cx="80" cy="80" r={78 * pulse} fill={`url(#orb_halo_${uid})`} />
        {/* Delicate outer telemetry ring */}
        <g transform={`rotate(${spin * 0.35} 80 80)`}>
          <circle
            cx="80"
            cy="80"
            r="60"
            fill="none"
            stroke={accent}
            strokeWidth="0.9"
            strokeDasharray="3 7"
            opacity="0.34"
          />
        </g>
        {/* Three tilted 3D-feel orbital rings */}
        <g transform={`rotate(${spin} 80 80)`}>
          <ellipse cx="80" cy="80" rx="58" ry="21" fill="none" stroke={accent} strokeWidth="1.5" opacity="0.62" />
          <circle cx="138" cy="80" r="3.4" fill={isWarm ? "#FFF6DA" : "#C8FFEC"} />
          <circle cx="22" cy="80" r="1.8" fill={accent} opacity="0.7" />
        </g>
        <g transform={`rotate(${-spin * 0.72 + 58} 80 80)`}>
          <ellipse cx="80" cy="80" rx="55" ry="19" fill="none" stroke={accent} strokeWidth="1.3" opacity="0.46" />
          <circle cx="25" cy="80" r="3" fill={isWarm ? "#FFE6AD" : "#8AF8D8"} />
        </g>
        <g transform={`rotate(${spin * 0.52 + 122} 80 80)`}>
          <ellipse cx="80" cy="80" rx="46" ry="14" fill="none" stroke={isWarm ? "#FFE8BA" : "#B2FFE6"} strokeWidth="1" opacity="0.32" />
        </g>
        {/* Pulsing luminous inner core */}
        <circle cx="80" cy="80" r={21 * pulse} fill={`url(#orb_core_${uid})`} filter={`url(#orb_bloom_${uid})`} />
        {/* Crisp specular highlight crescent */}
        <ellipse cx="73" cy="72" rx={7 * pulse} ry={4.2 * pulse} fill="#FFFFFF" opacity="0.55" transform="rotate(-28 73 72)" />
      </svg>
    </div>
  );
};

/**
 * 100% Pure-Code Realistic Glowing Computer Screen showing GPT-6.3 Desktop App.
 * Opening features a scroll-stopping cinematic entrance, ambient sapphire->gold mood shift,
 * hypnotic orbital AI core, live thinking whispers, desk reflection & golden stream reveal.
 */
export const GptComputerShot: React.FC<{
  mode: "opening" | "closing";
  startSec: number;
  endSec: number;
}> = ({ mode, startSec, endSec }) => {
  const frame = useCurrentFrame();
  const startF = Math.round(startSec * FPS);
  const endF = Math.round(endSec * FPS);
  const fade = 14;

  if (frame < startF - fade || frame > endF + fade) return null;

  const opacity =
    mode === "opening"
      ? interpolate(frame, [endF - fade, endF + fade], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : Math.min(
          interpolate(frame, [startF - fade, startF + fade], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          interpolate(frame, [endF - fade, endF + fade], [1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        );

  const t = Math.max(0, (frame - startF) / FPS);
  const energy = getPianoEnergy(frame);

  // Smooth Apple-keynote arrival zoom
  const camScale =
    mode === "opening"
      ? interpolate(t, [0, 1.4, 5.8, 11.3], [0.91, 0.99, 1.015, 1.075], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        })
      : interpolate(t, [0, endSec - startSec], [1.045, 0.985], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  const camY =
    mode === "opening"
      ? interpolate(t, [0, 1.15], [22, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        })
      : 0;

  // Opening beats synced strictly to voiceover cues:
  // 1.15s "我问 GPT 6.3" | 3.08s "人这一生" | 4.42s "到底该怎么过" | 6.32s "沉默了几秒之后" | 8.10s "它给了我一段话"
  const typedLen = Math.floor(
    interpolate(t, [2.45, 5.3], [0, PROMPT_TYPING.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const isSent = t >= 5.75;
  const isThinking = t >= 5.95 && t < 8.1;
  const isStreaming = t >= 8.1;
  const warmK =
    mode === "closing"
      ? 1
      : interpolate(t, [7.95, 8.85], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.22, 1, 0.36, 1),
        });

  const fullReply = REPLY_LINE_1 + REPLY_LINE_2;
  const streamedLen = Math.floor(
    interpolate(t, [8.1, 11.15], [0, fullReply.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const sLine1 = fullReply.slice(0, Math.min(streamedLen, REPLY_LINE_1.length));
  const sLine2 = streamedLen > REPLY_LINE_1.length ? fullReply.slice(REPLY_LINE_1.length, streamedLen) : "";
  const caretOn = Math.floor(frame / 14) % 2 === 0;

  // Subtle metallic specular light sweep gliding across monitor right in the first 1.8s!
  const sweepX = interpolate(t, [0.15, 2.0], [-450, 1750], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Closing mode diagnostics
  const diagOps =
    mode === "closing"
      ? [5.3, 7.2, 8.9].map((at) =>
          interpolate(t, [at, at + 0.55], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          })
        )
      : [0, 0, 0];
  const stunned = mode === "closing" && t > 2.6;
  const headerTime = mode === "opening" ? "02:13 AM" : t >= 3.2 ? "05:43 AM" : "05:42 AM";
  const lastLineK =
    mode === "closing"
      ? interpolate(t, [0.8, 1.1, 2.5, 3.0], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  // Send button click burst right at t = 5.75s
  const sendBurst =
    mode === "opening" && t >= 5.7 && t < 6.25
      ? interpolate(t, [5.7, 6.25], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      : 0;

  // Subtle ambient backlight shifts: emerald-blue -> warm golden dawn!
  const glowR = Math.round(68 + warmK * 187);
  const glowG = Math.round(188 + warmK * 18);
  const glowB = Math.round(176 - warmK * 52);

  // Opening tiny cinematic thought whispers during "沉默了几秒之后"
  const thinkStep =
    t >= 7.35 ? 2 : t >= 6.65 ? 1 : 0;
  const thinkLines = [
    "正在检索 80 亿种标准答案…",
    "已剔除大道理与一二三点…",
    "正在代入一个会老、会累、也会后悔的普通人…",
  ];

  // Quiet tiny soundwave bars dancing next to orb on piano energy
  const showActiveInputGlow = mode === "opening" && !isSent && (t >= 1.1 || typedLen > 0);

  return (
    <AbsoluteFill style={{ opacity, backgroundColor: "#04060C", overflow: "hidden" }}>
      {/* Rich Pure-Code Out-of-Focus Rainy Midnight City Bokeh Backdrop */}
      <PureCodeNightBokeh warmDawn={mode === "closing" ? 0.65 : warmK * 0.45} />

      {/* Dramatic Ambient Room Backlight Halo + Warm Left Desk-Lamp Rim (Teal/Amber Cinema Contrast) */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 42%, rgba(${glowR}, ${glowG}, ${glowB}, ${
            0.3 + energy * 0.12 + warmK * 0.06
          }) 0%, rgba(18, 32, 56, 0.42) 44%, rgba(4, 6, 12, 0.82) 82%)`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 6% 86%, rgba(255, 178, 96, 0.16) 0%, rgba(255, 152, 68, 0.04) 28%, transparent 56%)",
          pointerEvents: "none",
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 94% 18%, rgba(56, 174, 224, 0.12) 0%, transparent 48%)",
          pointerEvents: "none",
        }}
      />

      {/* Subtle Floating Warm Ambient Bokeh Dust Framing the Room Edges */}
      <svg
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
      >
        <defs>
          <radialGradient id="edge_bokeh_warm" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFE4AE" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#FFBC66" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#FFBC66" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="edge_bokeh_cool" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#9AFCE2" stopOpacity="0.4" />
            <stop offset="55%" stopColor="#2AD4A5" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#2AD4A5" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* Out-of-focus cinematic window bokeh orbs in left/right margins */}
        {[
          { x: 112, y: 245, r: 58, warm: false },
          { x: 148, y: 690, r: 84, warm: true },
          { x: 1810, y: 290, r: 72, warm: true },
          { x: 1775, y: 645, r: 62, warm: false },
        ].map((b, bi) => (
          <circle
            key={`bk_${bi}`}
            cx={b.x}
            cy={b.y + Math.sin(frame * 0.015 + bi * 2.1) * 10}
            r={b.r}
            fill={b.warm ? "url(#edge_bokeh_warm)" : "url(#edge_bokeh_cool)"}
            opacity={0.48 + 0.16 * Math.sin(frame * 0.03 + bi)}
          />
        ))}
        {Array.from({ length: 24 }, (_, i) => {
          const x = ((i * 173 + 64) % 1840) + 40;
          const y = ((i * 127 + 90) % 860) + 40;
          if (x > 250 && x < 1670 && y > 96 && y < 860) return null; // keep center monitor clear
          const tw = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(frame * 0.05 + i * 1.9));
          return (
            <circle
              key={i}
              cx={x}
              cy={y + Math.sin(frame * 0.02 + i) * 14}
              r={2.2 + (i % 3) * 1.8}
              fill={warmK > 0.45 || i % 2 === 0 ? "#FFE0A4" : "#80F0D2"}
              opacity={tw * 0.8}
            />
          );
        })}
      </svg>

      {/* Glossy Dark Desk Surface & Soft Monitor Reflection Beneath Hinge */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 210,
          background:
            "linear-gradient(180deg, rgba(16, 20, 30, 0) 0%, rgba(11, 15, 24, 0.78) 34%, rgba(5, 7, 12, 0.96) 100%)",
          pointerEvents: "none",
        }}
      />
      {/* Faint horizontal desk bevel line reflecting monitor light */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          marginLeft: -720,
          bottom: 158,
          width: 1440,
          height: 1.5,
          background: `linear-gradient(90deg, transparent 0%, rgba(${glowR}, ${glowG}, ${glowB}, 0.26) 28%, rgba(255,255,255,0.22) 50%, rgba(${glowR}, ${glowG}, ${glowB}, 0.26) 72%, transparent 100%)`,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "50%",
          marginLeft: -620,
          bottom: 108,
          width: 1240,
          height: 92,
          borderRadius: "50%",
          background: `radial-gradient(ellipse, rgba(${glowR}, ${glowG}, ${glowB}, ${
            0.24 + energy * 0.08
          }) 0%, transparent 72%)`,
          pointerEvents: "none",
        }}
      />

      {/* Realistic Hardware Laptop Bezel + Screen Display */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          paddingBottom: 82,
          scale: `${camScale}`,
          translate: `0px ${camY}px`,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          {/* Outer Aluminum / Dark Glass Monitor Chassis */}
          <div
            style={{
              width: 1380,
              height: 748,
              borderRadius: 26,
              padding: 12,
              background:
                "linear-gradient(145deg, #3A4154 0%, #161A24 46%, #2C3242 100%)",
              boxShadow: `0 48px 130px rgba(0, 0, 0, 0.88), 0 0 100px rgba(${glowR}, ${glowG}, ${glowB}, ${
                0.22 + energy * 0.1
              }), inset 0 1px 0 rgba(255,255,255,0.22)`,
              position: "relative",
            }}
          >
            {/* Camera Notch Dot at Top Bezel */}
            <div
              style={{
                position: "absolute",
                top: 4,
                left: "50%",
                marginLeft: -4,
                width: 7,
                height: 7,
                borderRadius: "50%",
                backgroundColor: "#0B0D12",
                border: "1px solid rgba(110, 140, 190, 0.42)",
              }}
            />

            {/* Inner Glowing Screen Panel */}
            <div
              style={{
                width: "100%",
                height: "100%",
                borderRadius: 15,
                backgroundColor: "#11151E",
                overflow: "hidden",
                display: "flex",
                flexDirection: "row",
                position: "relative",
              }}
            >
              {/* Soft Opening Metallic Glass Specular Sweep (0.15s -> 2.0s!) */}
              {mode === "opening" && t < 2.15 && (
                <div
                  style={{
                    position: "absolute",
                    top: -160,
                    bottom: -160,
                    left: sweepX,
                    width: 320,
                    transform: "rotate(22deg)",
                    background:
                      "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(180,255,235,0.06) 36%, rgba(255,255,255,0.14) 52%, rgba(255,255,255,0.04) 68%, rgba(255,255,255,0) 100%)",
                    pointerEvents: "none",
                    zIndex: 12,
                  }}
                />
              )}

              {/* Subtle Glass Reflection */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(125deg, rgba(255,255,255,0.05) 0%, transparent 38%, transparent 72%, rgba(255,255,255,0.02) 100%)",
                  pointerEvents: "none",
                  zIndex: 10,
                }}
              />

              {/* Left Sidebar */}
              <div
                style={{
                  width: 266,
                  backgroundColor: "#0B0E15",
                  borderRight: "1px solid rgba(255, 255, 255, 0.08)",
                  padding: "22px 18px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 16,
                }}
              >
                <div style={{ display: "flex", flexDirection: "row", gap: 8 }}>
                  <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#FF5F56" }} />
                  <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#FFBD2E" }} />
                  <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#27C93F" }} />
                </div>

                <div
                  style={{
                    marginTop: 6,
                    padding: "10px 14px",
                    borderRadius: 10,
                    backgroundColor: "rgba(255, 255, 255, 0.07)",
                    color: "rgba(240, 244, 252, 0.9)",
                    fontFamily: FONT_SANS,
                    fontSize: 15,
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "space-between",
                  }}
                >
                  <span>+ 新对话</span>
                  <span style={{ opacity: 0.45, fontFamily: FONT_MONO }}>⌘N</span>
                </div>

                <div style={{ marginTop: 6, display: "flex", flexDirection: "column", gap: 9 }}>
                  <span style={{ fontFamily: FONT_SANS, fontSize: 13, color: "rgba(180,192,216,0.44)", paddingLeft: 8 }}>
                    今天 · 凌晨
                  </span>
                  {(mode === "closing" || isSent) && (
                    <div
                      style={{
                        padding: "10px 12px",
                        borderRadius: 9,
                        backgroundColor: "rgba(255,255,255,0.1)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        color: "#F2F5FC",
                        fontFamily: FONT_SANS,
                        fontSize: 15,
                      }}
                    >
                      人这一生到底该怎么过
                    </div>
                  )}
                  {["季度复盘 PPT 大纲", "周五加班晚餐推荐", "焦虑失眠缓解方法"].map((hist) => (
                    <div
                      key={hist}
                      style={{
                        padding: "8px 12px",
                        color: "rgba(186, 196, 218, 0.38)",
                        fontFamily: FONT_SANS,
                        fontSize: 14,
                      }}
                    >
                      {hist}
                    </div>
                  ))}
                </div>

                {/* Tiny Bottom Midnight Status Footer */}
                <div
                  style={{
                    marginTop: "auto",
                    paddingTop: 14,
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      background: "linear-gradient(135deg, #4A5A78, #283248)",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      fontFamily: FONT_SANS,
                      fontSize: 12,
                      color: "#DCE6FA",
                    }}
                  >
                    我
                  </div>
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <span style={{ fontFamily: FONT_SANS, fontSize: 13, color: "rgba(232,238,248,0.82)" }}>
                      一个普通人
                    </span>
                    <span style={{ fontFamily: FONT_MONO, fontSize: 11, color: "rgba(165,182,212,0.45)" }}>
                      失眠的第 42 夜
                    </span>
                  </div>
                </div>
              </div>

              {/* Main Chat Workspace */}
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  padding: "20px 44px 28px 44px",
                  background: `radial-gradient(ellipse at 50% 34%, rgba(${glowR}, ${glowG}, ${glowB}, ${
                    0.1 + warmK * 0.06
                  }) 0%, #141822 65%)`,
                }}
              >
                {/* Top Bar */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    paddingBottom: 14,
                    borderBottom: "1px solid rgba(255,255,255,0.07)",
                  }}
                >
                  <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 12 }}>
                    <div
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: "50%",
                        backgroundColor: warmK > 0.45 ? "#F4C47C" : "#2AD4A5",
                        boxShadow:
                          warmK > 0.45
                            ? "0 0 14px rgba(244, 196, 124, 0.9)"
                            : "0 0 14px rgba(42, 212, 165, 0.9)",
                      }}
                    />
                    <span style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 700, color: "#F5F8FE", letterSpacing: "0.04em" }}>
                      GPT-6.3
                    </span>
                    <span
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 13,
                        padding: "3px 10px",
                        borderRadius: 6,
                        backgroundColor: warmK > 0.45 ? "rgba(244,196,124,0.16)" : "rgba(42,212,165,0.12)",
                        border: warmK > 0.45 ? "1px solid rgba(244,196,124,0.35)" : "1px solid rgba(42,212,165,0.28)",
                        color: warmK > 0.45 ? "#FFE0A4" : "#80F5D4",
                      }}
                    >
                      {warmK > 0.45 ? "Human Perspective" : "Deep Thinking"}
                    </span>
                  </div>

                  {/* Subtle Live Audio Pulse Bars + Clock */}
                  <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 16 }}>
                    <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 3, height: 18 }}>
                      {[0.6, 1.0, 0.75, 1.15, 0.65].map((m, bi) => {
                        const bh = 4 + Math.min(14, (energy * 26 + Math.abs(Math.sin(frame * 0.16 + bi * 1.1)) * 7) * m);
                        return (
                          <div
                            key={bi}
                            style={{
                              width: 3,
                              height: bh,
                              borderRadius: 99,
                              backgroundColor: warmK > 0.45 ? "rgba(255,214,146,0.75)" : "rgba(42,212,165,0.68)",
                            }}
                          />
                        );
                      })}
                    </div>
                    <span style={{ fontFamily: FONT_MONO, fontSize: 14, color: "rgba(195,210,235,0.58)" }}>
                      {headerTime}
                    </span>
                  </div>
                </div>

                {/* Chat Body */}
                <div
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    gap: 30,
                    padding: "16px 6px",
                  }}
                >
                  {mode === "opening" ? (
                    <>
                      {!isSent && (
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: 18,
                            position: "relative",
                          }}
                        >
                          {/* Subtle concentric light bloom radiating behind the AI core */}
                          <div
                            style={{
                              position: "absolute",
                              top: -40,
                              width: 480,
                              height: 300,
                              borderRadius: "50%",
                              background: `radial-gradient(ellipse, rgba(42, 212, 165, ${
                                0.14 + energy * 0.08
                              }) 0%, transparent 68%)`,
                              pointerEvents: "none",
                            }}
                          />
                          {/* Hypnotic Multi-Ring Neural Core (instant Frame-1 hook!) */}
                          <NeuralOrb frame={frame} energy={energy} warmK={0} size={156} />

                          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
                            <div
                              style={{
                                fontFamily: FONT_SERIF,
                                fontSize: 42,
                                fontWeight: 700,
                                color: "#F8FBFF",
                                letterSpacing: "0.09em",
                                textShadow: "0 0 34px rgba(52, 224, 176, 0.3)",
                              }}
                            >
                              凌晨两点，问它一个问题
                            </div>
                            <div
                              style={{
                                fontFamily: FONT_MONO,
                                fontSize: 13.5,
                                color: "rgba(154, 232, 206, 0.68)",
                                letterSpacing: "0.22em",
                              }}
                            >
                              GPT-6.3 · DEEP REASONING ONLINE
                            </div>
                          </div>

                          {/* Subtle floating suggested prompt pills adding depth & realism */}
                          <div style={{ display: "flex", flexDirection: "row", gap: 12, marginTop: 8, opacity: 0.85 }}>
                            {["如何不再焦虑？", "普通人该怎么活？", "人生有标准答案吗？"].map((chip, ci) => (
                              <div
                                key={chip}
                                style={{
                                  padding: "7px 16px",
                                  borderRadius: 99,
                                  translate: `0px ${Math.sin(frame * 0.045 + ci * 1.4) * 2.5}px`,
                                  backgroundColor: ci === 1 ? "rgba(42, 212, 165, 0.15)" : "rgba(255,255,255,0.045)",
                                  border: ci === 1 ? "1px solid rgba(52, 224, 176, 0.48)" : "1px solid rgba(255,255,255,0.1)",
                                  fontFamily: FONT_SANS,
                                  fontSize: 14,
                                  color: ci === 1 ? "#B8FFE6" : "rgba(202,214,238,0.62)",
                                  boxShadow: ci === 1 ? "0 0 18px rgba(42, 212, 165, 0.16)" : undefined,
                                }}
                              >
                                {chip}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {isSent && (
                        <div style={{ display: "flex", justifyContent: "flex-end" }}>
                          <div
                            style={{
                              padding: "16px 26px",
                              borderRadius: "20px 20px 4px 20px",
                              backgroundColor: "#263042",
                              border: "1px solid rgba(130, 180, 255, 0.22)",
                              color: "#F8FAFF",
                              fontFamily: FONT_SANS,
                              fontSize: 28,
                              letterSpacing: "0.04em",
                              boxShadow: "0 12px 32px rgba(0,0,0,0.35)",
                            }}
                          >
                            {PROMPT_TYPING}
                          </div>
                        </div>
                      )}

                      {(isThinking || isStreaming) && (
                        <div style={{ display: "flex", flexDirection: "row", alignItems: "flex-start", gap: 22 }}>
                          <div style={{ marginTop: -8 }}>
                            <NeuralOrb frame={frame} energy={energy} warmK={warmK} size={62} thinking={isThinking} />
                          </div>

                          <div style={{ flex: 1 }}>
                            {isThinking ? (
                              <div
                                style={{
                                  display: "flex",
                                  flexDirection: "column",
                                  gap: 14,
                                  padding: "18px 24px",
                                  borderRadius: 16,
                                  backgroundColor: "rgba(42, 212, 165, 0.06)",
                                  border: "1px solid rgba(42, 212, 165, 0.22)",
                                }}
                              >
                                <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                                  <span style={{ fontFamily: FONT_MONO, fontSize: 15, color: "#7CECD0", letterSpacing: "0.1em" }}>
                                    ● DEEP THINKING · 沉默思考中
                                  </span>
                                  <span style={{ fontFamily: FONT_MONO, fontSize: 15, color: "rgba(182, 224, 212, 0.72)" }}>
                                    {Math.max(0.1, t - 5.95).toFixed(1)}s
                                  </span>
                                </div>
                                <div style={{ fontFamily: FONT_SANS, fontSize: 23, color: "#E6F4F0", letterSpacing: "0.04em" }}>
                                  {thinkLines[thinkStep]}
                                </div>
                                {/* Subtle pulsing shimmer bars with animated travelling glint */}
                                <div style={{ display: "flex", flexDirection: "column", gap: 9, marginTop: 6 }}>
                                  {[0.88, 0.62].map((w, li) => (
                                    <div
                                      key={li}
                                      style={{
                                        height: 8,
                                        width: `${w * 100}%`,
                                        borderRadius: 99,
                                        overflow: "hidden",
                                        backgroundColor: "rgba(42, 212, 165, 0.1)",
                                        position: "relative",
                                      }}
                                    >
                                      <div
                                        style={{
                                          position: "absolute",
                                          top: 0,
                                          bottom: 0,
                                          width: "42%",
                                          left: `${((frame * 2.2 + li * 38) % 140) - 40}%`,
                                          borderRadius: 99,
                                          background:
                                            "linear-gradient(90deg, rgba(42,212,165,0), rgba(154,248,220,0.48), rgba(42,212,165,0))",
                                        }}
                                      />
                                    </div>
                                  ))}
                                </div>
                              </div>
                            ) : (
                              <div
                                style={{
                                  display: "flex",
                                  flexDirection: "column",
                                  gap: 14,
                                  paddingTop: 6,
                                }}
                              >
                                <div
                                  style={{
                                    fontFamily: FONT_SERIF,
                                    fontSize: 32,
                                    lineHeight: 1.55,
                                    color: "rgba(250, 242, 226, 0.94)",
                                    letterSpacing: "0.05em",
                                  }}
                                >
                                  {sLine1}
                                  {!sLine2 && (
                                    <span
                                      style={{
                                        display: "inline-block",
                                        width: 11,
                                        height: 11,
                                        borderRadius: "50%",
                                        backgroundColor: "#FFD488",
                                        boxShadow: "0 0 14px rgba(255, 212, 136, 0.9)",
                                        marginLeft: 8,
                                        verticalAlign: "middle",
                                        opacity: caretOn ? 0.95 : 0.35,
                                      }}
                                    />
                                  )}
                                </div>
                                {sLine2 && (
                                  <div
                                    style={{
                                      fontFamily: FONT_SERIF,
                                      fontSize: 33,
                                      fontWeight: 700,
                                      lineHeight: 1.55,
                                      color: "#FFE4AE",
                                      letterSpacing: "0.06em",
                                      textShadow: "0 0 28px rgba(255, 212, 134, 0.36)",
                                    }}
                                  >
                                    {sLine2}
                                    <span
                                      style={{
                                        display: "inline-block",
                                        width: 11,
                                        height: 11,
                                        borderRadius: "50%",
                                        backgroundColor: "#FFD488",
                                        boxShadow: "0 0 14px rgba(255, 212, 136, 0.9)",
                                        marginLeft: 8,
                                        verticalAlign: "middle",
                                        opacity: caretOn ? 0.95 : 0.35,
                                      }}
                                    />
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
                      <div style={{ display: "flex", flexDirection: "row", alignItems: "flex-start", gap: 20 }}>
                        <div style={{ marginTop: -6 }}>
                          <NeuralOrb frame={frame} energy={energy} warmK={1} size={58} />
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                          <div style={{ fontFamily: FONT_SANS, fontSize: 24, lineHeight: 1.75, color: "rgba(220, 226, 238, 0.56)" }}>
                            这一趟不好走，但我没闭着眼糊弄过去，
                            <br />
                            我是睁着眼、踩着地，一步一步，自己走完的。
                          </div>
                          <div
                            style={{
                              fontFamily: FONT_SANS,
                              fontSize: 38,
                              fontWeight: 600,
                              color: "#FFE3B4",
                              letterSpacing: "0.07em",
                              textShadow: `0 0 ${22 + lastLineK * 34}px rgba(255, 220, 158, ${0.3 + lastLineK * 0.45})`,
                              scale: `${1 + lastLineK * 0.025}`,
                              transformOrigin: "left center",
                            }}
                          >
                            如果能这样，这一生，就值了。
                            <span
                              style={{
                                display: "inline-block",
                                width: 3,
                                height: 34,
                                backgroundColor: "#F6CA88",
                                marginLeft: 10,
                                verticalAlign: "middle",
                                opacity: stunned ? 0.75 : caretOn ? 1 : 0.15,
                              }}
                            />
                          </div>
                        </div>
                      </div>

                      <div
                        style={{
                          display: "flex",
                          flexDirection: "row",
                          gap: 16,
                          paddingLeft: 78,
                        }}
                      >
                        {[
                          { k: "BODY TEMP · 体温", v: "--.- °C", note: "没有体温" },
                          { k: "HOT MEALS · 热饭", v: "0 顿", note: "没吃过一顿热饭" },
                          { k: "2AM NIGHTS · 熬夜", v: "0 夜", note: "没熬过凌晨两点" },
                        ].map((item, i) => (
                          <div
                            key={item.k}
                            style={{
                              flex: 1,
                              opacity: diagOps[i],
                              translate: `0px ${(1 - diagOps[i]) * 14}px`,
                              padding: "14px 18px",
                              borderRadius: 12,
                              backgroundColor: "rgba(255, 255, 255, 0.04)",
                              border: "1px solid rgba(155, 184, 240, 0.22)",
                              display: "flex",
                              flexDirection: "column",
                              gap: 4,
                            }}
                          >
                            <span style={{ fontFamily: FONT_MONO, fontSize: 12, color: "rgba(170, 192, 232, 0.62)" }}>
                              {item.k}
                            </span>
                            <span style={{ fontFamily: FONT_MONO, fontSize: 22, color: "#D6E4FF" }}>
                              {item.v}
                            </span>
                            <span style={{ fontFamily: FONT_SANS, fontSize: 14, color: "rgba(244, 200, 140, 0.62)", letterSpacing: "0.06em" }}>
                              {item.note}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Bottom Input Bar with Luminous Active Glow */}
                <div
                  style={{
                    borderRadius: 18,
                    backgroundColor: "#1E2433",
                    border: showActiveInputGlow
                      ? "1.5px solid rgba(42, 212, 165, 0.52)"
                      : "1px solid rgba(255,255,255,0.12)",
                    boxShadow: showActiveInputGlow
                      ? "0 0 28px rgba(42, 212, 165, 0.16)"
                      : undefined,
                    padding: "16px 22px",
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    position: "relative",
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONT_SANS,
                      fontSize: 24,
                      color: mode === "opening" && !isSent ? "#F8FAFF" : "rgba(182, 194, 218, 0.42)",
                    }}
                  >
                    {mode === "opening" && !isSent ? (
                      <>
                        {PROMPT_TYPING.slice(0, typedLen) || "向 GPT-6.3 提问…"}
                        <span
                          style={{
                            display: "inline-block",
                            width: 2.5,
                            height: 24,
                            backgroundColor: "#2AD4A5",
                            marginLeft: 5,
                            verticalAlign: "middle",
                            opacity: caretOn ? 1 : 0.15,
                          }}
                        />
                      </>
                    ) : (
                      "向 GPT-6.3 继续提问…"
                    )}
                  </span>
                  <div style={{ position: "relative" }}>
                    {sendBurst > 0.01 && (
                      <div
                        style={{
                          position: "absolute",
                          inset: -14 * sendBurst,
                          borderRadius: "50%",
                          border: "2px solid #2AD4A5",
                          opacity: 1 - sendBurst,
                        }}
                      />
                    )}
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: "50%",
                        backgroundColor:
                          mode === "opening" && !isSent && typedLen > 0 ? "#2AD4A5" : "rgba(255,255,255,0.12)",
                        color: mode === "opening" && !isSent && typedLen > 0 ? "#091A16" : "rgba(255,255,255,0.38)",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        fontSize: 21,
                        fontWeight: 800,
                        boxShadow:
                          mode === "opening" && !isSent && typedLen > 0
                            ? "0 0 18px rgba(42, 212, 165, 0.55)"
                            : undefined,
                      }}
                    >
                      ↑
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Realistic Aluminum Laptop Hinge Base Lip */}
          <div
            style={{
              width: 1496,
              height: 18,
              borderRadius: "2px 2px 14px 14px",
              background: "linear-gradient(90deg, #1E222E 0%, #444C60 18%, #272C38 50%, #444C60 82%, #1E222E 100%)",
              boxShadow: "0 20px 44px rgba(0, 0, 0, 0.78)",
            }}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
