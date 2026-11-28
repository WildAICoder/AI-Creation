import React from "react";

export type ClaudeMood = "normal" | "smug" | "angry" | "banned" | "wink" | "cash";
export type DevMood = "panic" | "spy" | "rage" | "cry" | "joy";

/**
 * Authentic Anthropic Claude-style 12-ray terracotta starburst logo (#D97757)
 * Optional rounded app-icon tile & expressive comedic mood overlays
 */
export const ClaudeMascot: React.FC<{
  size?: number;
  mood?: ClaudeMood;
  framed?: boolean;
  style?: React.CSSProperties;
}> = ({ size = 120, mood = "normal", framed = true, style }) => {
  // 12 signature organic-tapered starburst rays mimicking official Claude spark geometry
  const rays = [
    { angle: 0, len: 39, w: 6.2 },
    { angle: 28, len: 34, w: 5.4 },
    { angle: 58, len: 38, w: 5.8 },
    { angle: 90, len: 37, w: 6.0 },
    { angle: 121, len: 35, w: 5.5 },
    { angle: 150, len: 39, w: 6.1 },
    { angle: 180, len: 38, w: 5.9 },
    { angle: 210, len: 35, w: 5.4 },
    { angle: 241, len: 39, w: 6.0 },
    { angle: 270, len: 36, w: 5.8 },
    { angle: 300, len: 35, w: 5.5 },
    { angle: 330, len: 38, w: 6.0 },
  ];

  const isBanned = mood === "banned";
  const isAngry = mood === "angry";
  const tileBg = isBanned ? "#261B1A" : isAngry ? "#2B1412" : "#F4ECE1";
  const rayColor = isBanned ? "#8C5A4C" : isAngry ? "#EF4444" : "#D97757";
  const borderCol = isAngry
    ? "#EF4444"
    : isBanned
      ? "rgba(239,68,68,0.65)"
      : "rgba(217,119,87,0.45)";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      style={{ display: "block", overflow: "visible", ...style }}
    >
      {framed && (
        <rect
          x="6"
          y="6"
          width="108"
          height="108"
          rx="26"
          fill={tileBg}
          stroke={borderCol}
          strokeWidth="3"
        />
      )}

      {/* Official-style Claude 12-ray starburst emblem */}
      <g transform="translate(60, 60)">
        {rays.map((r, i) => (
          <path
            key={i}
            d={`M ${-r.w * 0.42} -6 L ${-r.w * 0.52} ${-r.len + 4} Q 0 ${-r.len - 2} ${r.w * 0.52} ${-r.len + 4} L ${r.w * 0.42} -6 Z`}
            fill={rayColor}
            transform={`rotate(${r.angle})`}
          />
        ))}
        <circle cx="0" cy="0" r="10.5" fill={rayColor} />
      </g>

      {/* Mood overlays without distorting logo recognizability */}
      {isAngry && (
        <g>
          <circle cx="96" cy="24" r="16" fill="#EF4444" stroke="#FFF" strokeWidth="2.5" />
          <text x="96" y="30" textAnchor="middle" fill="#FFF" fontSize="19" fontWeight="900">
            !
          </text>
        </g>
      )}

      {isBanned && (
        <g>
          <circle cx="60" cy="60" r="46" stroke="#EF4444" strokeWidth="8" fill="none" />
          <line x1="28" y1="92" x2="92" y2="28" stroke="#EF4444" strokeWidth="8" strokeLinecap="round" />
        </g>
      )}

      {mood === "wink" && (
        <g>
          <circle cx="96" cy="24" r="17" fill="#FB7185" stroke="#FFF" strokeWidth="2.5" />
          <path d="M88 24 Q92 19 96 24" stroke="#FFF" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="102" cy="22" r="2.2" fill="#FFF" />
          <path d="M90 29 Q96 34 102 29" stroke="#FFF" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      )}

      {mood === "cash" && (
        <g>
          {/* Golden deal-with-it $ shades over the center of the starburst */}
          <rect x="24" y="47" width="32" height="20" rx="5" fill="#111827" stroke="#FBBF24" strokeWidth="2.8" />
          <rect x="64" y="47" width="32" height="20" rx="5" fill="#111827" stroke="#FBBF24" strokeWidth="2.8" />
          <line x1="56" y1="56" x2="64" y2="56" stroke="#FBBF24" strokeWidth="3" />
          <text x="40" y="62" textAnchor="middle" fill="#FBBF24" fontSize="15" fontWeight="900">
            $
          </text>
          <text x="80" y="62" textAnchor="middle" fill="#FBBF24" fontSize="15" fontWeight="900">
            $
          </text>
        </g>
      )}
    </svg>
  );
};

/**
 * Authentic Google Gemini-style sleek concave 4-point sparkle logo
 * Official Google Blue -> Indigo -> Violet -> Rose gradient + optional squircle frame & 4-color Google ring
 */
export const GeminiStar: React.FC<{
  size?: number;
  glow?: boolean;
  framed?: boolean;
  style?: React.CSSProperties;
}> = ({ size = 120, glow = true, framed = false, style }) => {
  const gradId = React.useId();
  const shineId = React.useId();
  const filterId = React.useId();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      style={{ display: "block", overflow: "visible", ...style }}
    >
      <defs>
        {/* Official Google Gemini sweep gradient */}
        <linearGradient id={gradId} x1="14" y1="14" x2="106" y2="106" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1C7ED6" />
          <stop offset="28%" stopColor="#4285F4" />
          <stop offset="62%" stopColor="#9B72CB" />
          <stop offset="100%" stopColor="#D96570" />
        </linearGradient>
        <radialGradient id={shineId} cx="42%" cy="38%" r="55%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.68)" />
          <stop offset="55%" stopColor="rgba(255,255,255,0.08)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </radialGradient>
        {glow && (
          <filter id={filterId} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        )}
      </defs>

      {framed && (
        <rect
          x="6"
          y="6"
          width="108"
          height="108"
          rx="26"
          fill="#FFFFFF"
          stroke="rgba(66, 133, 244, 0.35)"
          strokeWidth="3"
        />
      )}

      {/* Official Google Gemini exact concave 4-point sparkle silhouette */}
      <path
        d="M60 8 C61.5 39 81 58.5 112 60 C81 61.5 61.5 81 60 112 C58.5 81 39 61.5 8 60 C39 58.5 58.5 39 60 8 Z"
        fill={`url(#${gradId})`}
        filter={glow ? `url(#${filterId})` : undefined}
      />
      <path
        d="M60 18 C61 42 78 59 102 60 C78 61 61 78 60 102 C59 78 42 61 18 60 C42 59 59 42 60 18 Z"
        fill={`url(#${shineId})`}
      />

      {/* Official companion mini-sparkle */}
      <path
        d="M95 16 C95.5 22 99 25.5 105 26 C99 26.5 95.5 30 95 36 C94.5 30 91 26.5 85 26 C91 25.5 94.5 22 95 16 Z"
        fill="#4285F4"
      />
    </svg>
  );
};

/**
 * Clean minimal developer protagonist avatar for storytelling cards
 */
export const DevMascot: React.FC<{
  size?: number;
  mood?: DevMood;
  style?: React.CSSProperties;
}> = ({ size = 104, mood = "panic", style }) => {
  const faceFill = mood === "rage" ? "#FCA5A5" : "#FDE68A";
  const ringColor =
    mood === "joy"
      ? "#4285F4"
      : mood === "rage" || mood === "cry"
        ? "#EF4444"
        : "#F59E0B";

  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" style={{ display: "block", ...style }}>
      <circle cx="60" cy="60" r="50" fill="#181B26" stroke={ringColor} strokeWidth="3.5" />
      <circle cx="60" cy="64" r="36" fill={faceFill} />
      <path d="M24 58 C24 34 40 24 60 24 C80 24 96 34 96 58 C84 46 72 44 60 44 C48 44 36 46 24 58 Z" fill="#1E293B" />

      {mood === "panic" && (
        <>
          <circle cx="46" cy="62" r="5" fill="#111827" />
          <circle cx="74" cy="62" r="5" fill="#111827" />
          <ellipse cx="60" cy="80" rx="10" ry="7" fill="#111827" />
          <path d="M90 42 C96 52 96 58 90 58 C84 58 84 52 90 42 Z" fill="#38BDF8" />
        </>
      )}
      {mood === "spy" && (
        <>
          <rect x="31" y="54" width="25" height="14" rx="4" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
          <rect x="64" y="54" width="25" height="14" rx="4" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
          <line x1="56" y1="60" x2="64" y2="60" stroke="#38BDF8" strokeWidth="2" />
          <path d="M49 80 Q60 76 71 80" stroke="#111827" strokeWidth="3.5" strokeLinecap="round" />
        </>
      )}
      {mood === "rage" && (
        <>
          <path d="M36 53 L53 60" stroke="#7F1D1D" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M84 53 L67 60" stroke="#7F1D1D" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="46" cy="64" r="4.5" fill="#7F1D1D" />
          <circle cx="74" cy="64" r="4.5" fill="#7F1D1D" />
          <path d="M44 83 Q60 71 76 83" stroke="#7F1D1D" strokeWidth="4.5" strokeLinecap="round" />
        </>
      )}
      {mood === "cry" && (
        <>
          <rect x="40" y="64" width="9" height="22" rx="4" fill="#38BDF8" opacity="0.85" />
          <rect x="71" y="64" width="9" height="22" rx="4" fill="#38BDF8" opacity="0.85" />
          <path d="M38 60 Q45 55 52 60" stroke="#111827" strokeWidth="4" strokeLinecap="round" />
          <path d="M68 60 Q75 55 82 60" stroke="#111827" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="60" cy="83" rx="9" ry="6" fill="#111827" />
        </>
      )}
      {mood === "joy" && (
        <>
          <path d="M38 62 Q46 53 54 62" stroke="#111827" strokeWidth="4" strokeLinecap="round" />
          <path d="M66 62 Q74 53 82 62" stroke="#111827" strokeWidth="4" strokeLinecap="round" />
          <path d="M44 74 Q60 88 76 74" stroke="#111827" strokeWidth="4.5" strokeLinecap="round" fill="#FFF" />
          <circle cx="35" cy="70" r="5" fill="#FB7185" opacity="0.65" />
          <circle cx="85" cy="70" r="5" fill="#FB7185" opacity="0.65" />
        </>
      )}
    </svg>
  );
};
