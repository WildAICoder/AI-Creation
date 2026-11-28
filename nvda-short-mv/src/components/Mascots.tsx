import React from 'react';

export type BearMood = 'smug' | 'panic' | 'crying' | 'frozen' | 'rekt';
export type JensenOutfit = 'leather' | 'adminJacket';
export type SweetCSMood = 'wink' | 'giggle' | 'innocent';

/**
 * Protagonist 1: Retail Short-Seller ("破防空头散户熊 / 韭菜空军")
 */
export const BearShortMascot: React.FC<{
  mood?: BearMood;
  size?: number;
}> = ({ mood = 'smug', size = 120 }) => {
  const isFrozen = mood === 'frozen';
  const faceFill = isFrozen ? '#DBEAFE' : '#FEF3C7';
  const earFill = isFrozen ? '#1E3A8A' : '#27272A';
  const hoodStroke = isFrozen ? '#38BDF8' : '#52525B';

  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none">
      {/* Cute green leek sprout on top */}
      <path
        d="M60 22 C58 10 47 7 43 13 C48 16 55 18 59 23"
        fill="#22C55E"
        stroke="#15803D"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M60 22 C63 9 74 7 78 13 C72 16 65 18 61 23"
        fill="#4ADE80"
        stroke="#15803D"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Bear ears */}
      <circle cx="31" cy="36" r="14" fill={earFill} stroke={hoodStroke} strokeWidth="3" />
      <circle cx="31" cy="36" r="6" fill="#EF4444" opacity="0.65" />
      <circle cx="89" cy="36" r="14" fill={earFill} stroke={hoodStroke} strokeWidth="3" />
      <circle cx="89" cy="36" r="6" fill="#EF4444" opacity="0.65" />

      {/* Outer dark bear hood */}
      <rect
        x="20"
        y="24"
        width="80"
        height="78"
        rx="38"
        fill={earFill}
        stroke={hoodStroke}
        strokeWidth="3.5"
      />

      {/* Inner face */}
      <rect x="29" y="37" width="62" height="54" rx="27" fill={faceFill} />

      {/* Headband tag */}
      <rect x="35" y="29" width="50" height="12" rx="6" fill="#EF4444" />
      <text
        x="60"
        y="38"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="8.5"
        fontWeight="900"
        fontFamily="CascadiaCode, sans-serif"
      >
        SHORT
      </text>

      {/* Eyes by mood */}
      {mood === 'smug' && (
        <>
          {/* Cool dark sunglasses */}
          <rect x="35" y="51" width="21" height="13" rx="4" fill="#0F172A" />
          <rect x="64" y="51" width="21" height="13" rx="4" fill="#0F172A" />
          <line x1="56" y1="56" x2="64" y2="56" stroke="#0F172A" strokeWidth="3" />
          <line x1="39" y1="55" x2="45" y2="55" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
          <line x1="68" y1="55" x2="74" y2="55" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
          {/* Cocky smirk */}
          <path d="M51 74 Q61 81 71 71" stroke="#18181B" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </>
      )}

      {mood === 'panic' && (
        <>
          <circle cx="46" cy="57" r="7.5" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.5" />
          <circle cx="46" cy="57" r="2.6" fill="#18181B" />
          <circle cx="74" cy="57" r="7.5" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.5" />
          <circle cx="74" cy="57" r="2.6" fill="#18181B" />
          {/* Sweat drop */}
          <path d="M84 43 C87 48 87 52 84 52 C81 52 81 48 84 43Z" fill="#38BDF8" />
          {/* Shouting open mouth */}
          <ellipse cx="60" cy="76" rx="11" ry="8" fill="#991B1B" stroke="#18181B" strokeWidth="2.5" />
          <path d="M53 80 Q60 75 67 80" fill="#FCA5A5" />
        </>
      )}

      {mood === 'crying' && (
        <>
          {/* Waterfall tears */}
          <rect x="41" y="61" width="9" height="27" rx="4" fill="#38BDF8" opacity="0.85" />
          <rect x="70" y="61" width="9" height="27" rx="4" fill="#38BDF8" opacity="0.85" />
          {/* Tightly squeezed crying eyes > < */}
          <path d="M40 53 L50 58 L40 62" stroke="#18181B" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M80 53 L70 58 L80 62" stroke="#18181B" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          {/* Wailing mouth */}
          <path d="M48 79 Q60 67 72 79 Z" fill="#991B1B" stroke="#18181B" strokeWidth="2.5" />
        </>
      )}

      {mood === 'frozen' && (
        <>
          {/* Shivering eyes */}
          <circle cx="46" cy="58" r="5" fill="#1E3A8A" />
          <circle cx="74" cy="58" r="5" fill="#1E3A8A" />
          <circle cx="44" cy="56" r="1.8" fill="#FFFFFF" />
          <circle cx="72" cy="56" r="1.8" fill="#FFFFFF" />
          {/* Blue shivering cheeks */}
          <ellipse cx="38" cy="67" rx="6" ry="3.5" fill="#60A5FA" opacity="0.7" />
          <ellipse cx="82" cy="67" rx="6" ry="3.5" fill="#60A5FA" opacity="0.7" />
          {/* Wavy chattering mouth */}
          <path
            d="M47 76 L52 73 L57 76 L62 73 L67 76 L72 73"
            stroke="#1E3A8A"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}

      {mood === 'rekt' && (
        <>
          {/* X_X dizzy eyes */}
          <path d="M40 52 L51 63 M51 52 L40 63" stroke="#DC2626" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M69 52 L80 63 M80 52 L69 63" stroke="#DC2626" strokeWidth="3.5" strokeLinecap="round" />
          {/* Dizzy tongue mouth */}
          <path d="M50 75 Q60 72 70 75" stroke="#18181B" strokeWidth="3" strokeLinecap="round" />
          <path d="M56 75 Q60 85 65 75" fill="#F43F5E" stroke="#18181B" strokeWidth="2" />
        </>
      )}
    </svg>
  );
};

/**
 * Protagonist 2: Jensen Huang — Leather Jacket vs. Executive Admin Jacket ("皮衣 vs 行政夹克")
 */
export const JensenJacketMascot: React.FC<{
  outfit?: JensenOutfit;
  size?: number;
}> = ({ outfit = 'adminJacket', size = 128 }) => {
  const isLeather = outfit === 'leather';

  return (
    <svg width={size} height={size} viewBox="0 0 128 128" fill="none">
      {/* Subtle aura halo */}
      <circle
        cx="64"
        cy="64"
        r="58"
        fill={isLeather ? 'rgba(118,185,0,0.12)' : 'rgba(16,185,129,0.14)'}
        stroke={isLeather ? '#76B900' : '#10B981'}
        strokeWidth="2.5"
      />

      {/* Torso / Jacket */}
      {isLeather ? (
        <g>
          {/* Iconic Black Moto Leather Jacket */}
          <path
            d="M22 116 C24 91 38 83 64 83 C90 83 104 91 106 116 Z"
            fill="#111318"
            stroke="#334155"
            strokeWidth="2.5"
          />
          {/* Biker collar lapels */}
          <path d="M47 84 L57 101 L42 98 Z" fill="#1F2430" stroke="#76B900" strokeWidth="1.5" />
          <path d="M81 84 L71 101 L86 98 Z" fill="#1F2430" stroke="#76B900" strokeWidth="1.5" />
          {/* Silver vertical zipper & gleam */}
          <line x1="64" y1="88" x2="64" y2="116" stroke="#E2E8F0" strokeWidth="2.5" strokeDasharray="3 2" />
          <path d="M35 96 L43 108" stroke="rgba(255,255,255,0.22)" strokeWidth="3" strokeLinecap="round" />
          {/* Black T-shirt neck */}
          <path d="M54 83 Q64 93 74 83" fill="#090A0D" />
        </g>
      ) : (
        <g>
          {/* Iconic Navy/Charcoal Executive "行政夹克" (Harrington Jacket) */}
          <path
            d="M22 116 C24 90 38 83 64 83 C90 83 104 90 106 116 Z"
            fill="#1E293B"
            stroke="#64748B"
            strokeWidth="2.5"
          />
          {/* Crisp white dress shirt underneath */}
          <path d="M54 83 L64 103 L74 83 Z" fill="#FFFFFF" />
          {/* Standing administrative jacket collar */}
          <path d="M44 84 L54 96 L48 80 Z" fill="#334155" stroke="#94A3B8" strokeWidth="1.5" />
          <path d="M84 84 L74 96 L80 80 Z" fill="#334155" stroke="#94A3B8" strokeWidth="1.5" />
          {/* Clean hidden-placket center seam */}
          <line x1="64" y1="101" x2="64" y2="116" stroke="#475569" strokeWidth="2.5" />
          {/* Gold executive lapel badge */}
          <circle cx="84" cy="99" r="4" fill="#FACC15" stroke="#854D0E" strokeWidth="1.2" />
        </g>
      )}

      {/* Neck */}
      <rect x="56" y="72" width="16" height="14" rx="5" fill="#F3C69F" />

      {/* Head */}
      <rect x="38" y="28" width="52" height="52" rx="24" fill="#FAD2AE" />

      {/* Signature sleek silver-white hair */}
      <path
        d="M36 47 C36 25 49 18 66 19 C84 20 93 30 92 48 C87 38 78 34 65 34 C51 34 42 38 36 47 Z"
        fill="#E2E8F0"
        stroke="#CBD5E1"
        strokeWidth="2"
      />
      {/* Hair silver highlights */}
      <path d="M48 26 Q62 22 77 27" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />

      {/* Signature rectangular glasses */}
      <rect
        x="42"
        y="46"
        width="19"
        height="13"
        rx="4"
        fill="rgba(255,255,255,0.22)"
        stroke="#0F172A"
        strokeWidth="2.8"
      />
      <rect
        x="67"
        y="46"
        width="19"
        height="13"
        rx="4"
        fill="rgba(255,255,255,0.22)"
        stroke="#0F172A"
        strokeWidth="2.8"
      />
      <line x1="61" y1="52" x2="67" y2="52" stroke="#0F172A" strokeWidth="2.8" />

      {/* Eyes behind glasses */}
      <circle cx="51.5" cy="52.5" r="2.7" fill="#0F172A" />
      <circle cx="76.5" cy="52.5" r="2.7" fill="#0F172A" />

      {/* Confident grin */}
      <path
        d="M54 67 Q64 74 74 66"
        stroke="#7C2D12"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
};

/**
 * Protagonist 3: Sweet-Sassy Broker Customer Service ("笑脸毒舌客服甜妹")
 */
export const SweetCSMascot: React.FC<{
  mood?: SweetCSMood;
  size?: number;
}> = ({ mood = 'wink', size = 120 }) => {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none">
      {/* Hair back */}
      <circle cx="60" cy="58" r="40" fill="#4C1D3D" />
      {/* Cute hair buns */}
      <circle cx="28" cy="34" r="13" fill="#4C1D3D" />
      <circle cx="92" cy="34" r="13" fill="#4C1D3D" />
      <circle cx="28" cy="34" r="5" fill="#F472B6" />
      <circle cx="92" cy="34" r="5" fill="#F472B6" />

      {/* Headset band */}
      <path
        d="M22 58 C22 25 98 25 98 58"
        stroke="#E85D4A"
        strokeWidth="4.5"
        strokeLinecap="round"
        fill="none"
      />
      <rect x="16" y="51" width="10" height="18" rx="5" fill="#E85D4A" />
      <rect x="94" y="51" width="10" height="18" rx="5" fill="#E85D4A" />

      {/* Face */}
      <rect x="30" y="34" width="60" height="58" rx="28" fill="#FFE4D6" />

      {/* Bangs */}
      <path
        d="M30 52 C34 32 50 28 60 32 C70 28 86 32 90 52 C81 42 71 42 60 45 C49 42 39 42 30 52 Z"
        fill="#4C1D3D"
      />

      {/* Rosy cheeks */}
      <ellipse cx="41" cy="68" rx="7" ry="4" fill="#FB7185" opacity="0.45" />
      <ellipse cx="79" cy="68" rx="7" ry="4" fill="#FB7185" opacity="0.45" />

      {/* Eyes */}
      {mood === 'wink' && (
        <>
          <circle cx="46" cy="59" r="4.5" fill="#1E1B4B" />
          <circle cx="44.5" cy="57.5" r="1.6" fill="#FFFFFF" />
          <path d="M68 60 Q74 54 80 60" stroke="#1E1B4B" strokeWidth="3.2" strokeLinecap="round" fill="none" />
        </>
      )}
      {mood === 'giggle' && (
        <>
          <path d="M40 60 Q46 53 52 60" stroke="#1E1B4B" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          <path d="M68 60 Q74 53 80 60" stroke="#1E1B4B" strokeWidth="3.2" strokeLinecap="round" fill="none" />
        </>
      )}
      {mood === 'innocent' && (
        <>
          <circle cx="46" cy="59" r="4.8" fill="#1E1B4B" />
          <circle cx="44.3" cy="57.2" r="1.8" fill="#FFFFFF" />
          <circle cx="74" cy="59" r="4.8" fill="#1E1B4B" />
          <circle cx="72.3" cy="57.2" r="1.8" fill="#FFFFFF" />
        </>
      )}

      {/* Sweet cheeky smile */}
      <path d="M52 72 Q60 80 68 72" stroke="#BE123C" strokeWidth="3" strokeLinecap="round" fill="none" />

      {/* Headset mic boom */}
      <path d="M96 66 Q88 82 69 78" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <circle cx="68" cy="78" r="3.2" fill="#E85D4A" />
    </svg>
  );
};
