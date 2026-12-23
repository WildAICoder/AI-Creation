import React, { useEffect, useState } from "react";
import { AbsoluteFill, continueRender, delayRender } from "remotion";
import { FONT_MONO, FONT_SANS, FONT_SERIF, fontsReady } from "../fonts";

const INK = "#0A0C10";
const PAPER = "#F5F3EF";
const ORANGE = "#FF5A1F";
const MUTED = "#A8ABB4";
const DIVIDER = "rgba(245, 243, 239, 0.30)";

const BRAND_TEXT = "GPT-6.3";
const TAG_TEXT = "人生独白";
const PROMPT_TEXT = "人这一生，到底该怎么过？";

const useFontsGate = () => {
  const [handle] = useState(() => delayRender("Load cinematic fusion cover fonts"));
  useEffect(() => {
    let alive = true;
    fontsReady
      .catch(() => undefined)
      .finally(() => {
        if (alive) continueRender(handle);
      });
    return () => {
      alive = false;
    };
  }, [handle]);
};

/** Feathered golden orbital AI emblem (matching GptComputerShot.tsx) */
const CoverNeuralOrb: React.FC<{ size: number; uid: string }> = ({ size, uid }) => (
  <svg width={size} height={size} viewBox="0 0 160 160" style={{ overflow: "visible", flexShrink: 0 }}>
    <defs>
      <radialGradient id={`cf_halo_${uid}`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFD285" stopOpacity="0.68" />
        <stop offset="40%" stopColor="#F4A94B" stopOpacity="0.28" />
        <stop offset="100%" stopColor="#F4A94B" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`cf_core_${uid}`} cx="38%" cy="35%" r="62%">
        <stop offset="0%" stopColor="#FFF9E8" />
        <stop offset="38%" stopColor="#FFD285" />
        <stop offset="82%" stopColor="#F4A94B" />
        <stop offset="100%" stopColor="#8A4B10" />
      </radialGradient>
      <filter id={`cf_bloom_${uid}`} x="-90%" y="-90%" width="280%" height="280%">
        <feGaussianBlur stdDeviation="6" result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <circle cx="80" cy="80" r="78" fill={`url(#cf_halo_${uid})`} />
    <g transform="rotate(-18 80 80)">
      <ellipse cx="80" cy="80" rx="58" ry="21" fill="none" stroke="#FFD285" strokeWidth="1.9" opacity="0.78" />
      <circle cx="138" cy="80" r="3.8" fill="#FFF6DA" />
    </g>
    <g transform="rotate(42 80 80)">
      <ellipse cx="80" cy="80" rx="54" ry="18" fill="none" stroke="#FFD285" strokeWidth="1.5" opacity="0.56" />
    </g>
    <circle cx="80" cy="80" r="23" fill={`url(#cf_core_${uid})`} filter={`url(#cf_bloom_${uid})`} />
    <ellipse cx="73" cy="72" rx="7" ry="4.2" fill="#FFFFFF" opacity="0.62" transform="rotate(-28 73 72)" />
  </svg>
);

/**
 * Full-bleed twilight ocean bridge artwork inspired directly by HalfwayLifeScene
 * (pure SVG, zero sky dial so the frosted GPT-6.3 Q&A card floats cleanly above the glowing arch!)
 */
const SunsetBridgeArtwork: React.FC<{
  width: number;
  height: number;
  horizonY: number;
  archScale: number;
  uid: string;
  milestones: Array<{ x: number; label: string }>;
}> = ({ width, height, horizonY, archScale, uid, milestones }) => {
  const cx = width / 2;
  const archW = 48 * archScale;
  const archH = 122 * archScale;
  const figS = archScale * 0.94;
  const lampsLeft = milestones.map((m) => m.x - 16);
  const lampsRight = [cx + width * 0.16, cx + width * 0.31, cx + width * 0.44];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <defs>
        <linearGradient id={`sb_sky_${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#070C1B" />
          <stop offset="28%" stopColor="#12203F" />
          <stop offset="52%" stopColor="#3B365A" />
          <stop offset={`${Math.round(((horizonY - 90) / height) * 100)}%`} stopColor="#9E564C" />
          <stop offset={`${Math.round((horizonY / height) * 100)}%`} stopColor="#F29E56" />
          <stop offset={`${Math.round(((horizonY + 12) / height) * 100)}%`} stopColor="#965446" />
          <stop offset="100%" stopColor="#07090F" />
        </linearGradient>

        <radialGradient id={`sb_sun_haze_${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF0C4" stopOpacity="0.88" />
          <stop offset="26%" stopColor="#FBB862" stopOpacity="0.52" />
          <stop offset="58%" stopColor="#D66E44" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#2B2440" stopOpacity="0" />
        </radialGradient>

        <radialGradient id={`sb_arch_glow_${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE8B6" stopOpacity="0.82" />
          <stop offset="48%" stopColor="#F6AE52" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#F6AE52" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={`sb_sea_${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A65E44" />
          <stop offset="20%" stopColor="#2A2B45" />
          <stop offset="55%" stopColor="#0D1220" />
          <stop offset="100%" stopColor={INK} />
        </linearGradient>

        <linearGradient id={`sb_past_${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7C4E2C" stopOpacity="0.48" />
          <stop offset="56%" stopColor="#E4A252" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#FFE9B2" stopOpacity="1" />
        </linearGradient>

        <linearGradient id={`sb_future_${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#A0BBE8" stopOpacity="0.58" />
          <stop offset="58%" stopColor="#3B4D74" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#1B2642" stopOpacity="0.1" />
        </linearGradient>

        <linearGradient id={`sb_brass_${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF5DA" />
          <stop offset="55%" stopColor="#F0BC68" />
          <stop offset="100%" stopColor="#B87A30" />
        </linearGradient>

        <filter id={`sb_soft_${uid}`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="22" />
        </filter>
        <filter id={`sb_glow_${uid}`} x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="8" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Rich twilight-to-amber sky */}
      <rect width={width} height={height} fill={`url(#sb_sky_${uid})`} />

      {/* Warm radiant sunset bloom behind the arch */}
      <circle cx={cx} cy={horizonY - 24} r={width * 0.36} fill={`url(#sb_sun_haze_${uid})`} />

      {/* Crisp twinkling stars in upper sky */}
      {Array.from({ length: 42 }, (_, i) => {
        const sx = (i * 211 + 57) % width;
        const sy = (i * 97 + 34) % Math.max(120, Math.round(horizonY * 0.62));
        return (
          <circle
            key={`st_${i}`}
            cx={sx}
            cy={sy}
            r={i % 5 === 0 ? 2.2 : 1.3}
            fill={i % 3 === 0 ? "#FFE9C2" : "#DCEBFF"}
            opacity={0.28 + (i % 4) * 0.14}
          />
        );
      })}

      {/* Soft painted dusk clouds catching sunset light */}
      <ellipse
        cx={width * 0.18}
        cy={horizonY - 140}
        rx={width * 0.24}
        ry={26}
        fill="#E89A6C"
        opacity="0.22"
        filter={`url(#sb_soft_${uid})`}
      />
      <ellipse
        cx={width * 0.82}
        cy={horizonY - 110}
        rx={width * 0.26}
        ry={28}
        fill="#D48470"
        opacity="0.2"
        filter={`url(#sb_soft_${uid})`}
      />
      <ellipse
        cx={cx}
        cy={horizonY - 58}
        rx={width * 0.34}
        ry={20}
        fill="#FFB872"
        opacity="0.26"
        filter={`url(#sb_soft_${uid})`}
      />

      {/* Distant misty mountain ridges framing the sunlit center */}
      <path
        d={`M -20 ${horizonY + 2} Q ${width * 0.16} ${horizonY - 108} ${width * 0.32} ${horizonY - 42} Q ${
          width * 0.41
        } ${horizonY - 62} ${width * 0.46} ${horizonY - 12} L ${width * 0.54} ${horizonY - 12} Q ${
          width * 0.66
        } ${horizonY - 78} ${width * 0.82} ${horizonY - 38} Q ${width * 0.92} ${horizonY - 76} ${width + 20} ${
          horizonY - 22
        } L ${width + 20} ${horizonY + 12} L -20 ${horizonY + 12} Z`}
        fill="#24203B"
        opacity="0.72"
      />
      <path
        d={`M -20 ${horizonY + 6} Q ${width * 0.18} ${horizonY - 46} ${width * 0.36} ${horizonY - 16} L ${
          width * 0.64
        } ${horizonY - 16} Q ${width * 0.8} ${horizonY - 52} ${width + 20} ${horizonY - 12} L ${width + 20} ${
          horizonY + 12
        } L -20 ${horizonY + 12} Z`}
        fill="#161528"
        opacity="0.86"
      />

      {/* Mirror sea below horizon */}
      <rect x="0" y={horizonY} width={width} height={height - horizonY} fill={`url(#sb_sea_${uid})`} />

      {/* Feathered golden shimmer pool on water */}
      <ellipse
        cx={cx}
        cy={horizonY + 46}
        rx={width * 0.25}
        ry={56}
        fill={`url(#sb_sun_haze_${uid})`}
        opacity="0.46"
        filter={`url(#sb_soft_${uid})`}
      />
      {Array.from({ length: 10 }, (_, i) => {
        const ry = horizonY + 14 + i * 16;
        const rw = (72 + (10 - i) * 28) * (i % 2 === 0 ? 1 : 0.84);
        return (
          <ellipse
            key={`rp_${i}`}
            cx={cx + (i % 2 === 0 ? -8 : 10)}
            cy={ry}
            rx={rw / 2}
            ry={1.9}
            fill={i < 4 ? "#FFE6AE" : "#DC9D6A"}
            opacity={0.28 - i * 0.02}
          />
        );
      })}

      {/* Expanding golden reflection ripples around the 50% station */}
      <ellipse
        cx={cx}
        cy={horizonY + 6}
        rx={archW * 4.4}
        ry={24}
        fill="none"
        stroke="#FFE0A4"
        strokeWidth="2.2"
        opacity="0.4"
      />
      <ellipse
        cx={cx}
        cy={horizonY + 6}
        rx={archW * 7.2}
        ry={40}
        fill="none"
        stroke="#F6BC6E"
        strokeWidth="1.4"
        opacity="0.22"
      />

      {/* Bridge support piers */}
      {[-0.38, -0.22, -0.1, 0, 0.14, 0.28, 0.42].map((off, i) => {
        const px = cx + width * off;
        const past = off <= 0;
        return (
          <g key={`p_${i}`} opacity={past ? 0.82 : 0.42}>
            <rect x={px - 5} y={horizonY + 4} width="10" height="220" fill={past ? "#18141A" : "#101628"} />
            <rect
              x={px - 3}
              y={horizonY + 14}
              width="6"
              height="96"
              fill={past ? "rgba(255,204,126,0.2)" : "rgba(120,150,210,0.08)"}
            />
          </g>
        );
      })}

      {/* Bridge deck: glowing lived past (left) vs cool unlived future (right) */}
      <rect x="0" y={horizonY - 4} width={cx} height="10" fill={`url(#sb_past_${uid})`} />
      <rect x={cx} y={horizonY - 4} width={cx} height="9" fill={`url(#sb_future_${uid})`} />

      {/* Warm streetlamps illuminating past milestones */}
      {lampsLeft.map((lx, i) => (
        <g key={`ll_${i}`}>
          <line x1={lx} y1={horizonY - 4} x2={lx} y2={horizonY - 58} stroke="#2B2226" strokeWidth="3.5" />
          <circle cx={lx} cy={horizonY - 60} r="28" fill={`url(#sb_arch_glow_${uid})`} opacity="0.65" />
          <circle cx={lx} cy={horizonY - 60} r="4.8" fill="#FFF0C8" />
          <ellipse cx={lx} cy={horizonY + 42} rx="14" ry="3" fill="#FFE0A4" opacity="0.28" />
        </g>
      ))}
      {lampsRight.map((lx, i) => (
        <g key={`lr_${i}`} opacity={0.34 - i * 0.06}>
          <line x1={lx} y1={horizonY - 4} x2={lx} y2={horizonY - 54} stroke="#202B48" strokeWidth="3" />
          <circle cx={lx} cy={horizonY - 56} r="3.4" fill="#92AEE0" />
        </g>
      ))}

      {/* Poetic milestone labels on the warm left half */}
      {milestones.map((m) => (
        <g key={m.label}>
          <circle cx={m.x} cy={horizonY + 1} r="3.6" fill="#FFE8B8" />
          <text
            x={m.x}
            y={horizonY + 36}
            textAnchor="middle"
            fill="rgba(255,232,192,0.88)"
            fontFamily={FONT_SANS}
            fontSize="18"
            letterSpacing="2"
          >
            {m.label}
          </text>
        </g>
      ))}

      {/* Radiant Golden Archway + Lone Traveler Silhouette */}
      <circle cx={cx} cy={horizonY - archH * 0.56} r={archW * 2.9} fill={`url(#sb_arch_glow_${uid})`} />
      <path
        d={`M ${cx - archW} ${horizonY} L ${cx - archW} ${horizonY - archH + archW} A ${archW} ${archW} 0 0 1 ${
          cx + archW
        } ${horizonY - archH + archW} L ${cx + archW} ${horizonY}`}
        fill="none"
        stroke={`url(#sb_brass_${uid})`}
        strokeWidth="5.5"
        filter={`url(#sb_glow_${uid})`}
      />
      <text
        x={cx}
        y={horizonY + 38}
        textAnchor="middle"
        fill="#FFE8B6"
        fontFamily={FONT_MONO}
        fontSize="19"
        fontWeight="700"
        letterSpacing="3"
      >
        50% 站台
      </text>

      {/* Sculpted overcoat traveler looking back toward the lit past */}
      <g transform={`translate(${cx}, ${horizonY - 2}) scale(${figS})`}>
        <ellipse cx="0" cy="2" rx="22" ry="4" fill="#0B080A" opacity="0.7" />
        {/* Legs */}
        <line x1="-6" y1="-34" x2="-8" y2="-2" stroke="#14111B" strokeWidth="9" strokeLinecap="round" />
        <line x1="6" y1="-34" x2="9" y2="-2" stroke="#181422" strokeWidth="9" strokeLinecap="round" />
        {/* Tapered overcoat */}
        <path d="M -16 -32 Q -18 -64 -9 -82 Q 0 -86 10 -82 Q 19 -62 15 -32 Z" fill="#181726" />
        {/* Warm amber sunset rim edge facing left/past */}
        <path d="M -14 -76 Q -18 -56 -14 -34" fill="none" stroke="rgba(255,222,158,0.72)" strokeWidth="2.2" strokeLinecap="round" />
        {/* Gently fluttering scarf tail */}
        <path d="M 6 -78 Q 22 -76 34 -68" fill="none" stroke="#E4884A" strokeWidth="4.5" strokeLinecap="round" />
        {/* Head */}
        <circle cx="-1" cy="-98" r="13" fill="#141320" />
        <path d="M -13 -100 A 13 13 0 0 1 -1 -111" fill="none" stroke="rgba(255,228,168,0.8)" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </svg>
  );
};

const BrandHeader: React.FC = () => (
  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
    <div style={{ width: 10, height: 10, backgroundColor: ORANGE, flexShrink: 0 }} />
    <span
      style={{
        fontFamily: FONT_SANS,
        fontSize: 32,
        fontWeight: 500,
        lineHeight: "44px",
        letterSpacing: "2px",
        color: PAPER,
        textShadow: "0 2px 10px rgba(10, 12, 16, 0.65)",
      }}
    >
      {BRAND_TEXT}
    </span>
  </div>
);

const TagRow: React.FC<{ text?: string }> = ({ text = TAG_TEXT }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
    <div style={{ width: 8, height: 8, backgroundColor: ORANGE, flexShrink: 0 }} />
    <span
      style={{
        fontFamily: FONT_SANS,
        fontSize: 32,
        fontWeight: 500,
        lineHeight: "46px",
        letterSpacing: "4px",
        color: ORANGE,
        textShadow: "0 2px 10px rgba(10, 12, 16, 0.65)",
      }}
    >
      {text}
    </span>
  </div>
);

/** Glowing highlight chip on the emotional contrast keyword "等日子" */
const HighlightWord: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span
    style={{
      position: "relative",
      display: "inline-block",
      padding: "0 12px 2px",
      margin: "0 4px",
      borderRadius: 12,
      color: "#FFF4DC",
      background: "linear-gradient(135deg, rgba(255, 90, 31, 0.42) 0%, rgba(255, 164, 58, 0.36) 100%)",
      borderBottom: "3px solid #FF8A3D",
      boxShadow: "0 0 28px rgba(255, 124, 48, 0.34)",
    }}
  >
    {children}
  </span>
);

const FrostedWindowBar: React.FC = () => (
  <div
    style={{
      height: 48,
      padding: "0 26px",
      display: "flex",
      alignItems: "center",
      gap: 12,
      borderBottom: "1px solid rgba(255, 234, 196, 0.14)",
      background: "rgba(255, 255, 255, 0.03)",
    }}
  >
    <div style={{ display: "flex", gap: 8 }}>
      <div style={{ width: 11, height: 11, borderRadius: 6, backgroundColor: "#FF5F56", opacity: 0.9 }} />
      <div style={{ width: 11, height: 11, borderRadius: 6, backgroundColor: "#FFBD2E", opacity: 0.9 }} />
      <div style={{ width: 11, height: 11, borderRadius: 6, backgroundColor: "#27C93F", opacity: 0.9 }} />
    </div>
    <span
      style={{
        fontFamily: FONT_MONO,
        fontSize: 19,
        fontWeight: 600,
        color: "rgba(245, 240, 230, 0.78)",
        letterSpacing: "1.2px",
        marginLeft: 6,
      }}
    >
      GPT-6.3
    </span>
  </div>
);

/**
 * 竖版 3:4 终极融合版 (1080 × 1440)
 * 暮海日落长桥（极强电影感与情绪氛围）+ 上方悬浮磨砂玻璃 GPT-6.3 一问一答卡片（一眼看懂）
 * + 高光对比关键词「等日子」+ 底部高点击欲望大标题。
 */
export const SocialCoverVertical: React.FC = () => {
  useFontsGate();

  return (
    <AbsoluteFill style={{ backgroundColor: INK, overflow: "hidden" }}>
      <SunsetBridgeArtwork
        width={1080}
        height={1440}
        horizonY={806}
        archScale={1.08}
        uid="fv"
        milestones={[
          { x: 138, label: "奔波" },
          { x: 332, label: "这一年" },
        ]}
      />

      {/* Soft top & bottom gradient scrims keeping horizon sun glowing brightly */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          height: 260,
          background:
            "linear-gradient(to bottom, rgba(10,12,16,0.72) 0%, rgba(10,12,16,0.22) 55%, rgba(10,12,16,0) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 780,
          bottom: 0,
          background:
            "linear-gradient(to bottom, rgba(10,12,16,0) 0%, rgba(10,12,16,0.68) 32%, rgba(10,12,16,0.97) 78%)",
        }}
      />

      {/* Safe content zone: (72,72), 936×1296 */}
      <div
        style={{
          position: "absolute",
          left: 72,
          top: 72,
          right: 72,
          bottom: 72,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <BrandHeader />

        {/* Frosted-Glass AI Q&A Card floating in the open twilight sky */}
        <div
          style={{
            marginTop: 42,
            width: "100%",
            borderRadius: 26,
            overflow: "hidden",
            background: "linear-gradient(160deg, rgba(14, 20, 34, 0.72) 0%, rgba(16, 20, 32, 0.58) 100%)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            border: "1.5px solid rgba(255, 224, 174, 0.34)",
            boxShadow:
              "0 28px 72px rgba(0, 0, 0, 0.48), 0 0 60px rgba(248, 168, 76, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.16)",
          }}
        >
          <FrostedWindowBar />

          <div
            style={{
              padding: "32px 42px 38px",
              display: "flex",
              flexDirection: "column",
              gap: 32,
            }}
          >
            {/* Question Bubble */}
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <div
                style={{
                  padding: "14px 28px",
                  borderRadius: "20px 20px 6px 20px",
                  backgroundColor: "rgba(38, 56, 88, 0.86)",
                  border: "1px solid rgba(176, 206, 248, 0.34)",
                  fontFamily: FONT_SANS,
                  fontSize: 34,
                  fontWeight: 600,
                  color: PAPER,
                  letterSpacing: "0.5px",
                }}
              >
                {PROMPT_TEXT}
              </div>
            </div>

            {/* Golden AI Answer with Punchy Keyword Highlight */}
            <div style={{ display: "flex", alignItems: "flex-start", gap: 22 }}>
              <div style={{ marginTop: 8 }}>
                <CoverNeuralOrb size={58} uid="fv" />
              </div>
              <div
                style={{
                  fontFamily: FONT_SERIF,
                  fontSize: 52,
                  fontWeight: 700,
                  lineHeight: "78px",
                  color: "#FFEAC0",
                  letterSpacing: "1px",
                  textShadow: "0 2px 22px rgba(20, 12, 6, 0.65)",
                }}
              >
                <div>我们根本不是在过日子</div>
                <div>
                  我们一直在
                  <HighlightWord>等日子</HighlightWord>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Editorial Title Block anchored cleanly above safe margin */}
        <div
          style={{
            marginTop: "auto",
            display: "flex",
            flexDirection: "column",
            gap: 22,
          }}
        >
          <div style={{ width: "100%", height: 1.5, backgroundColor: DIVIDER }} />
          <TagRow />
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 102,
              fontWeight: 800,
              lineHeight: "118px",
              letterSpacing: "-2px",
              color: PAPER,
              textShadow: "0 2px 14px rgba(10, 12, 16, 0.72)",
            }}
          >
            <div style={{ whiteSpace: "nowrap" }}>如果让AI回答</div>
            <div style={{ whiteSpace: "nowrap" }}>人这一生该怎么过</div>
          </div>
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 44,
              fontWeight: 400,
              lineHeight: "60px",
              color: MUTED,
              textShadow: "0 2px 10px rgba(10, 12, 16, 0.7)",
            }}
          >
            它会怎么回答 · 普通人视角
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * 横版 4:3 终极融合版 (1440 × 1080)
 * 全景暮海长桥铺开（童年 / 毕业 / 奔波 / 这一年），上方悬浮磨砂玻璃对话窗 + 单行大标题。
 */
export const SocialCoverHorizontal: React.FC = () => {
  useFontsGate();

  return (
    <AbsoluteFill style={{ backgroundColor: INK, overflow: "hidden" }}>
      <SunsetBridgeArtwork
        width={1440}
        height={1080}
        horizonY={636}
        archScale={0.94}
        uid="fh"
        milestones={[
          { x: 148, label: "童年" },
          { x: 298, label: "毕业" },
          { x: 448, label: "奔波" },
          { x: 586, label: "这一年" },
        ]}
      />

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          height: 220,
          background:
            "linear-gradient(to bottom, rgba(10,12,16,0.72) 0%, rgba(10,12,16,0.22) 55%, rgba(10,12,16,0) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 590,
          bottom: 0,
          background:
            "linear-gradient(to bottom, rgba(10,12,16,0) 0%, rgba(10,12,16,0.68) 38%, rgba(10,12,16,0.97) 84%)",
        }}
      />

      {/* Safe content zone: (72,72), 1296×936 */}
      <div
        style={{
          position: "absolute",
          left: 72,
          top: 72,
          right: 72,
          bottom: 72,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <BrandHeader />

        {/* Wide Frosted-Glass AI Q&A Card floating cleanly above the glowing sunset arch */}
        <div
          style={{
            marginTop: 26,
            width: "100%",
            borderRadius: 24,
            overflow: "hidden",
            background: "linear-gradient(160deg, rgba(14, 20, 34, 0.72) 0%, rgba(16, 20, 32, 0.58) 100%)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            border: "1.5px solid rgba(255, 224, 174, 0.34)",
            boxShadow:
              "0 26px 68px rgba(0, 0, 0, 0.48), 0 0 56px rgba(248, 168, 76, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.16)",
          }}
        >
          <FrostedWindowBar />

          <div
            style={{
              padding: "26px 46px 32px",
              display: "flex",
              flexDirection: "column",
              gap: 24,
            }}
          >
            {/* Question Bubble */}
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <div
                style={{
                  padding: "12px 26px",
                  borderRadius: "18px 18px 5px 18px",
                  backgroundColor: "rgba(38, 56, 88, 0.86)",
                  border: "1px solid rgba(176, 206, 248, 0.34)",
                  fontFamily: FONT_SANS,
                  fontSize: 32,
                  fontWeight: 600,
                  color: PAPER,
                  letterSpacing: "0.5px",
                  whiteSpace: "nowrap",
                }}
              >
                {PROMPT_TEXT}
              </div>
            </div>

            {/* Single-line Golden AI Answer with Punchy Keyword Highlight */}
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <CoverNeuralOrb size={54} uid="fh" />
              <div
                style={{
                  fontFamily: FONT_SERIF,
                  fontSize: 47,
                  fontWeight: 700,
                  lineHeight: "66px",
                  color: "#FFEAC0",
                  letterSpacing: "0.5px",
                  whiteSpace: "nowrap",
                  textShadow: "0 2px 22px rgba(20, 12, 6, 0.65)",
                }}
              >
                我们根本不是在过日子，我们一直在
                <HighlightWord>等日子</HighlightWord>
                。
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Editorial Title Block */}
        <div
          style={{
            marginTop: "auto",
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <div style={{ width: "100%", height: 1.5, backgroundColor: DIVIDER }} />
          <TagRow text="如果让AI回答" />
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 126,
              fontWeight: 800,
              lineHeight: "138px",
              letterSpacing: "-2px",
              color: PAPER,
              whiteSpace: "nowrap",
              textShadow: "0 2px 14px rgba(10, 12, 16, 0.72)",
            }}
          >
            人这一生该怎么过
          </div>
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 44,
              fontWeight: 400,
              lineHeight: "60px",
              color: MUTED,
              textShadow: "0 2px 10px rgba(10, 12, 16, 0.7)",
            }}
          >
            它会怎么回答 · 普通人视角
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
