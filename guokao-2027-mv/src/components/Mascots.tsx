import React from 'react';
import { PALETTE, FONT_SERIF } from '../theme';

export type CandidateMood = 'sweat' | 'dizzy' | 'panic' | 'hyped' | 'victory';

export const ExamCandidateMascot: React.FC<{
  mood?: CandidateMood;
  size?: number;
}> = ({ mood = 'sweat', size = 120 }) => {
  return (
    <svg width={size} height={size} viewBox="0 0 140 140" fill="none">
      {/* Subtle golden halo behind */}
      <circle cx="70" cy="74" r="56" fill={mood === 'hyped' || mood === 'victory' ? '#FFD65A' : '#FFEDD5'} opacity="0.22" />

      {/* Face base */}
      <circle cx="70" cy="76" r="46" fill="#FFE8CC" stroke="#3A1512" strokeWidth="4" />

      {/* Hair tufts */}
      <path
        d="M27 64 C28 34, 52 22, 74 24 C96 25, 113 40, 114 64 C104 52, 92 48, 70 48 C48 48, 36 52, 27 64 Z"
        fill="#2B1413"
      />

      {/* Festive Red "必胜" Headband */}
      <path
        d="M26 57 Q70 44 114 57 L112 69 Q70 57 28 69 Z"
        fill={PALETTE.chinaRed}
        stroke="#8B1111"
        strokeWidth="2.5"
      />
      {/* Headband ribbons fluttering right */}
      <path d="M111 60 L132 52 L127 62 L134 71 L110 66 Z" fill={PALETTE.chinaRed} stroke="#8B1111" strokeWidth="2" />
      {/* Gold emblem on headband */}
      <circle cx="70" cy="57" r="10" fill={PALETTE.brightGold} stroke="#8B1111" strokeWidth="2" />
      <text
        x="70"
        y="61"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill="#8B1111"
        fontFamily={FONT_SERIF}
      >
        胜
      </text>

      {/* Cheeks */}
      <ellipse cx="44" cy="88" rx="7" ry="4.5" fill="#FF7B7B" opacity="0.55" />
      <ellipse cx="96" cy="88" rx="7" ry="4.5" fill="#FF7B7B" opacity="0.55" />

      {/* Eyes & Mouth by mood */}
      {mood === 'sweat' && (
        <>
          <circle cx="53" cy="78" r="5" fill="#2B1413" />
          <circle cx="87" cy="78" r="5" fill="#2B1413" />
          <path d="M44 69 L60 73" stroke="#2B1413" strokeWidth="3" strokeLinecap="round" />
          <path d="M96 69 L80 73" stroke="#2B1413" strokeWidth="3" strokeLinecap="round" />
          <path d="M58 97 Q70 91 82 97" stroke="#2B1413" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          {/* Sweat drops */}
          <path d="M107 72 C107 72 115 82 115 87 A8 8 0 1 1 99 87 C99 82 107 72 107 72 Z" fill="#60A5FA" stroke="#1E3A8A" strokeWidth="2" />
        </>
      )}

      {mood === 'dizzy' && (
        <>
          <path d="M46 78 C46 73 55 73 55 78 C55 83 47 83 47 79" stroke="#2B1413" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M84 78 C84 73 93 73 93 78 C93 83 85 83 85 79" stroke="#2B1413" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M57 98 Q63 92 70 98 Q77 104 83 98" stroke="#2B1413" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <circle cx="108" cy="40" r="6" fill={PALETTE.brightGold} />
          <text x="108" y="44" textAnchor="middle" fontSize="11" fontWeight="900" fill="#8B1111">?</text>
        </>
      )}

      {mood === 'panic' && (
        <>
          <circle cx="53" cy="78" r="8" fill="#FFFFFF" stroke="#2B1413" strokeWidth="3" />
          <circle cx="53" cy="78" r="3" fill="#2B1413" />
          <circle cx="87" cy="78" r="8" fill="#FFFFFF" stroke="#2B1413" strokeWidth="3" />
          <circle cx="87" cy="78" r="3" fill="#2B1413" />
          <ellipse cx="70" cy="100" rx="11" ry="12" fill="#991B1B" stroke="#2B1413" strokeWidth="3" />
          <path d="M62 94 L78 94" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
        </>
      )}

      {mood === 'hyped' && (
        <>
          {/* Golden Cool Shades */}
          <rect x="38" y="70" width="28" height="17" rx="5" fill="#1F0B0A" stroke={PALETTE.brightGold} strokeWidth="2.5" />
          <rect x="74" y="70" width="28" height="17" rx="5" fill="#1F0B0A" stroke={PALETTE.brightGold} strokeWidth="2.5" />
          <line x1="66" y1="78" x2="74" y2="78" stroke={PALETTE.brightGold} strokeWidth="3" />
          <line x1="43" y1="74" x2="50" y2="83" stroke={PALETTE.brightGold} strokeWidth="2" opacity="0.8" />
          <line x1="79" y1="74" x2="86" y2="83" stroke={PALETTE.brightGold} strokeWidth="2" opacity="0.8" />
          {/* Big confident grin */}
          <path d="M54 96 Q70 112 86 96 Z" fill="#FFFFFF" stroke="#2B1413" strokeWidth="3" />
        </>
      )}

      {mood === 'victory' && (
        <>
          <path d="M45 79 Q53 70 61 79" stroke="#2B1413" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M79 79 Q87 70 95 79" stroke="#2B1413" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M53 93 Q70 112 87 93 Z" fill="#D92626" stroke="#2B1413" strokeWidth="3" />
          <path d="M58 95 L82 95" stroke="#FFFFFF" strokeWidth="3" />
        </>
      )}
    </svg>
  );
};

export type KoiMood = 'bless' | 'wink' | 'crown';

export const KoiGoddessMascot: React.FC<{
  mood?: KoiMood;
  size?: number;
}> = ({ mood = 'bless', size = 128 }) => {
  return (
    <svg width={size} height={size} viewBox="0 0 150 150" fill="none">
      <defs>
        <linearGradient id="koiBodyGrad" x1="20" y1="20" x2="130" y2="130" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF512F" />
          <stop offset="55%" stopColor="#E62E2D" />
          <stop offset="100%" stopColor="#F5B82E" />
        </linearGradient>
        <linearGradient id="koiGoldFin" x1="0" y1="0" x2="150" y2="150" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF0A8" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>

      {/* Halo ring */}
      <circle cx="75" cy="76" r="64" stroke="url(#koiGoldFin)" strokeWidth="3" strokeDasharray="8 6" opacity="0.85" />
      <circle cx="75" cy="76" r="56" fill="#FFF8E7" opacity="0.14" />

      {/* Golden flowing tail */}
      <path
        d="M108 80 C128 60, 140 66, 134 84 C142 96, 126 112, 106 94 Z"
        fill="url(#koiGoldFin)"
        stroke="#A12419"
        strokeWidth="3"
      />
      {/* Top fin */}
      <path
        d="M52 38 C68 20, 96 24, 102 46 C86 42, 68 42, 52 38 Z"
        fill="url(#koiGoldFin)"
        stroke="#A12419"
        strokeWidth="2.5"
      />

      {/* Round festive Koi body */}
      <ellipse cx="68" cy="80" rx="46" ry="38" fill="url(#koiBodyGrad)" stroke="#7A1111" strokeWidth="3.5" />

      {/* White auspicious forehead patch */}
      <ellipse cx="52" cy="70" rx="22" ry="18" fill="#FFFDF7" opacity="0.92" />
      {/* Red cinnabar luck dot on forehead */}
      <circle cx="52" cy="60" r="6.5" fill="#D92626" />

      {/* Side fin */}
      <path d="M68 94 C78 112, 95 112, 92 94 Z" fill="url(#koiGoldFin)" stroke="#A12419" strokeWidth="2.5" />

      {/* Scales detail */}
      <path d="M80 68 Q87 74 80 80" stroke="#FFE484" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M90 73 Q97 79 90 85" stroke="#FFE484" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M80 82 Q87 88 80 94" stroke="#FFE484" strokeWidth="2.5" strokeLinecap="round" fill="none" />

      {/* Cute Face */}
      {mood === 'wink' ? (
        <>
          <circle cx="40" cy="74" r="4.5" fill="#2A1110" />
          <circle cx="41.5" cy="72.5" r="1.5" fill="#FFFFFF" />
          <path d="M55 74 Q60 69 65 74" stroke="#2A1110" strokeWidth="3.2" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <circle cx="40" cy="74" r="4.8" fill="#2A1110" />
          <circle cx="41.5" cy="72.5" r="1.7" fill="#FFFFFF" />
          <circle cx="61" cy="74" r="4.8" fill="#2A1110" />
          <circle cx="62.5" cy="72.5" r="1.7" fill="#FFFFFF" />
        </>
      )}

      {/* Rosy cheeks & happy mouth */}
      <ellipse cx="33" cy="82" rx="5" ry="3" fill="#FF8FA3" opacity="0.85" />
      <ellipse cx="67" cy="82" rx="5" ry="3" fill="#FF8FA3" opacity="0.85" />
      <path d="M45 83 Q50.5 89 56 83" stroke="#7A1111" strokeWidth="3" strokeLinecap="round" fill="none" />

      {/* Optional Champion Crown */}
      {mood === 'crown' && (
        <g transform="translate(36, 16) rotate(-10)">
          <path
            d="M4 26 L0 6 L14 16 L24 2 L34 16 L48 6 L44 26 Z"
            fill={PALETTE.brightGold}
            stroke="#92400E"
            strokeWidth="2.5"
          />
          <circle cx="24" cy="17" r="4" fill="#D92626" />
        </g>
      )}

      {/* Gold Sparkles */}
      <path d="M122 30 L125 38 L133 41 L125 44 L122 52 L119 44 L111 41 L119 38 Z" fill={PALETTE.brightGold} />
      <path d="M20 34 L22 39 L27 41 L22 43 L20 48 L18 43 L13 41 L18 39 Z" fill={PALETTE.brightGold} />
    </svg>
  );
};

export const OfficialExamSeal: React.FC<{
  textTop?: string;
  textBottom?: string;
  size?: number;
}> = ({ textTop = '金榜', textBottom = '题名', size = 86 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: 16,
      border: `4px solid ${PALETTE.chinaRed}`,
      background: 'rgba(217, 38, 38, 0.12)',
      boxShadow: `0 0 24px rgba(217, 38, 38, 0.35), inset 0 0 0 2px rgba(255, 214, 90, 0.45)`,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      lineHeight: 1.05,
      color: PALETTE.chinaRed,
      fontFamily: FONT_SERIF,
      fontWeight: 900,
      fontSize: size * 0.32,
      letterSpacing: '0.08em',
    }}
  >
    <span>{textTop}</span>
    <span>{textBottom}</span>
  </div>
);
