import React from "react";
import { AbsoluteFill, Easing } from "remotion";
import { FloatingDust, SteamPlumes } from "../../cinema/CinemaHelpers";
import { FONT_MONO, FONT_SANS, FONT_SERIF } from "../../fonts";
import { EASE, mix, rnd, Sparkle, tw } from "./kit";

/* =====================================================================
 * CUT 18 (93.1s - 99.6s): 暗房灯台与三格诗意胶片 —— "从来不是人生的废片"
 * 告别简笔画摔倒与大头哭脸！用三格富有电影感的 35mm 记忆胶片:
 *   01 摔过的跤 — 雨夜街灯下湿润石板路、散落的书页与重新撑膝站起的剪影
 *   02 走错的路 — 暮林岔路口路牌、提灯蜿蜒小径与亮着暖光的回望脚印
 *   03 流过的眼泪 — 映着城市琥珀虚化光斑的雨窗、滑落水痕与窗台热茶
 * 3.95s 盖下「废片」红章，4.55s 碎成金屑，暖金「珍藏 · KEEP」印章点亮整张灯台！
 * ===================================================================== */

/** Frame 01: Rain-wet evening streetlamp alley — umbrella, scattered paper, figure rising back up */
const PoeticStumbleFrame: React.FC = () => (
  <svg width="368" height="292" viewBox="0 0 368 292">
    <defs>
      <linearGradient id="ns_f1_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#12182A" />
        <stop offset="68%" stopColor="#2A2436" />
        <stop offset="100%" stopColor="#3B2B2C" />
      </linearGradient>
      <radialGradient id="ns_f1_lamp" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFE6A8" stopOpacity="0.65" />
        <stop offset="45%" stopColor="#F0A854" stopOpacity="0.18" />
        <stop offset="100%" stopColor="#F0A854" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="ns_f1_cone" x1="0.5" y1="0" x2="0.5" y2="1">
        <stop offset="0%" stopColor="#FFE8B6" stopOpacity="0.32" />
        <stop offset="100%" stopColor="#F0A854" stopOpacity="0" />
      </linearGradient>
    </defs>
    <rect width="368" height="292" fill="url(#ns_f1_sky)" />
    {/* Distant building silhouettes */}
    <rect x="0" y="92" width="76" height="128" fill="#111524" />
    <rect x="292" y="76" width="80" height="144" fill="#121626" />
    <rect x="316" y="106" width="12" height="16" fill="#EBB466" opacity="0.45" />
    <rect x="338" y="136" width="10" height="14" fill="#EBB466" opacity="0.3" />
    {/* Wet cobblestone alley ground */}
    <rect x="0" y="210" width="368" height="82" fill="#191620" />
    <ellipse cx="132" cy="244" rx="108" ry="26" fill="url(#ns_f1_lamp)" opacity="0.45" />
    {/* Overhead classic streetlamp & warm rain cone */}
    <line x1="92" y1="42" x2="92" y2="226" stroke="#24202C" strokeWidth="6" />
    <path d="M 92 48 Q 112 36 134 46" fill="none" stroke="#24202C" strokeWidth="5" />
    <polygon points="122,48 146,48 214,242 54,242" fill="url(#ns_f1_cone)" />
    <circle cx="134" cy="48" r="32" fill="url(#ns_f1_lamp)" />
    <circle cx="134" cy="50" r="5" fill="#FFF4CE" />
    {/* Soft fine rain lines catching the golden beam */}
    {Array.from({ length: 14 }, (_, i) => (
      <line
        key={i}
        x1={42 + i * 24}
        y1={24 + (i % 3) * 32}
        x2={32 + i * 24}
        y2={74 + (i % 3) * 32}
        stroke="#FFE8BE"
        strokeWidth="1"
        opacity="0.18"
      />
    ))}
    {/* Dropped folded umbrella with curved handle & damp notebook pages on ground */}
    <path d="M 52 246 L 104 234 L 94 252 Z" fill="#2A344B" stroke="#7A8CA8" strokeWidth="1.2" />
    <path d="M 100 242 L 114 238 Q 120 237 118 244" fill="none" stroke="#B68B56" strokeWidth="2.4" strokeLinecap="round" />
    <rect x="242" y="236" width="28" height="16" rx="2" fill="#EFE4CC" opacity="0.82" transform="rotate(-14 256 244)" />
    <rect x="272" y="246" width="24" height="14" rx="2" fill="#E6D8BA" opacity="0.72" transform="rotate(11 284 253)" />
    {/* Dignified human silhouette kneeling on one knee, rising back up into the warm light */}
    <g transform="translate(184, 238)">
      <ellipse cx="0" cy="4" rx="34" ry="7" fill="#0B090E" opacity="0.65" />
      {/* Bent legs — one knee down, one foot planted pushing upward */}
      <path d="M -14 -26 L -28 -2 L -8 -2" fill="none" stroke="#181A28" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 4 -26 L 18 -20 L 22 -2" fill="none" stroke="#1E2132" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      {/* Coat torso rising forward */}
      <path d="M -16 -24 Q -14 -58 6 -66 L 20 -58 Q 22 -36 10 -22 Z" fill="#262535" />
      {/* Hand bracing knee/ground */}
      <path d="M 10 -50 Q 24 -30 22 -4" fill="none" stroke="#2D2B3D" strokeWidth="7" strokeLinecap="round" />
      {/* Head gently looking up toward the golden streetlamp */}
      <ellipse cx="14" cy="-76" rx="11" ry="12" fill="#1C1B28" />
      {/* Warm rim highlight along forehead, shoulder & coat edge facing lamp */}
      <path d="M 4 -78 A 11 11 0 0 1 16 -88" fill="none" stroke="#FFD68E" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M -13 -32 Q -10 -56 6 -64" fill="none" stroke="#F6C274" strokeWidth="2" strokeLinecap="round" />
    </g>
  </svg>
);

/** Frame 02: Misty forest crossroads at dusk — detour glowing softly with warm footsteps */
const PoeticDetourFrame: React.FC = () => (
  <svg width="368" height="292" viewBox="0 0 368 292">
    <defs>
      <linearGradient id="ns_f2_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0E202A" />
        <stop offset="56%" stopColor="#1D3E42" />
        <stop offset="86%" stopColor="#6D5A48" />
        <stop offset="100%" stopColor="#1B2A28" />
      </linearGradient>
      <radialGradient id="ns_f2_moon" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFF0C4" stopOpacity="0.65" />
        <stop offset="52%" stopColor="#E6B268" stopOpacity="0.16" />
        <stop offset="100%" stopColor="#E6B268" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="368" height="292" fill="url(#ns_f2_sky)" />
    {/* Soft amber dusk moon behind layered ridges */}
    <circle cx="282" cy="74" r="56" fill="url(#ns_f2_moon)" />
    <circle cx="282" cy="74" r="18" fill="#FFF3D2" opacity="0.92" />
    {/* Distant pine mountain silhouettes */}
    <path d="M 0 184 Q 90 120 184 162 T 368 148 L 368 292 L 0 292 Z" fill="#132B2A" />
    <path d="M 0 202 Q 110 158 228 192 T 368 176 L 368 292 L 0 292 Z" fill="#0D2020" />
    {/* Subtle pine trees framing left and right */}
    {[24, 54, 314, 344].map((tx, i) => (
      <polygon key={i} points={`${tx},${138 + (i % 2) * 16} ${tx - 16},206 ${tx + 16},206`} fill="#0A1818" opacity="0.9" />
    ))}
    {/* Winding glowing detour path curving gracefully into scenic valley */}
    <path
      d="M 148 292 C 136 254, 232 238, 224 206 C 216 178, 128 182, 118 158 C 110 140, 148 134, 174 128"
      fill="none"
      stroke="#5C746E"
      strokeWidth="28"
      strokeLinecap="round"
      opacity="0.65"
    />
    <path
      d="M 148 292 C 136 254, 232 238, 224 206 C 216 178, 128 182, 118 158"
      fill="none"
      stroke="#FFDCA0"
      strokeWidth="2.5"
      strokeDasharray="6 10"
      opacity="0.72"
    />
    {/* Straighter grey main path fading faintly */}
    <path d="M 164 292 L 204 146" fill="none" stroke="rgba(180,200,200,0.22)" strokeWidth="14" strokeLinecap="round" />
    {/* Classic wooden crossroads signpost */}
    <line x1="212" y1="138" x2="212" y2="236" stroke="#6E4E32" strokeWidth="7" strokeLinecap="round" />
    <polygon points="212,150 162,150 150,162 162,174 212,174" fill="#D4AA72" />
    <polygon points="212,176 260,176 272,188 260,200 212,200" fill="#A67F4E" />
    {/* Quiet warm lantern hanging from left signpost arm */}
    <circle cx="164" cy="186" r="24" fill="url(#ns_f2_moon)" opacity="0.6" />
    <rect x="160" y="180" width="8" height="12" rx="2" fill="#FFE6B0" />
    {/* Tiny traveller silhouette gazing onward along detour */}
    <g transform="translate(198, 240)">
      <path d="M -8 0 Q -9 -22 0 -25 Q 9 -22 8 0 Z" fill="#182226" />
      <circle cx="0" cy="-32" r="6" fill="#182226" />
      <path d="M -4 -36 A 6 6 0 0 1 6 -33" fill="none" stroke="#FFE0A4" strokeWidth="1.5" />
    </g>
  </svg>
);

/** Frame 03: Rain-streaked glass window overlooking bokeh city lights & warm teacup (zero cartoon crying head!) */
const PoeticTearsFrame: React.FC<{ frame: number }> = ({ frame }) => (
  <svg width="368" height="292" viewBox="0 0 368 292">
    <defs>
      <linearGradient id="ns_f3_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#091326" />
        <stop offset="65%" stopColor="#162744" />
        <stop offset="100%" stopColor="#282334" />
      </linearGradient>
      <radialGradient id="ns_f3_bk_a" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFE2A4" stopOpacity="0.6" />
        <stop offset="100%" stopColor="#F0A84C" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="ns_f3_bk_b" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#9EDBFF" stopOpacity="0.52" />
        <stop offset="100%" stopColor="#5AA6E8" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="368" height="292" fill="url(#ns_f3_sky)" />
    {/* Soft out-of-focus city bokeh orbs seen through rain-streaked glass */}
    <circle cx="72" cy="142" r="44" fill="url(#ns_f3_bk_a)" />
    <circle cx="152" cy="176" r="56" fill="url(#ns_f3_bk_b)" />
    <circle cx="242" cy="128" r="38" fill="url(#ns_f3_bk_a)" />
    <circle cx="298" cy="182" r="48" fill="url(#ns_f3_bk_b)" />
    <circle cx="118" cy="196" r="24" fill="url(#ns_f3_bk_a)" />
    <circle cx="212" cy="192" r="28" fill="url(#ns_f3_bk_a)" />
    {/* Delicate vertical windowpane frame */}
    <line x1="184" y1="0" x2="184" y2="232" stroke="rgba(16,22,36,0.65)" strokeWidth="8" />
    {/* Animated glistening teardrop trails sliding gently down the glass */}
    {[
      { x: 54, s: 1.0, off: 0 },
      { x: 96, s: 0.72, off: 84 },
      { x: 138, s: 0.85, off: 38 },
      { x: 214, s: 0.9, off: 112 },
      { x: 262, s: 0.76, off: 64 },
      { x: 312, s: 1.05, off: 20 },
    ].map((d, i) => {
      const y = ((frame * d.s * 1.15 + d.off * 2) % 210) + 12;
      return (
        <g key={i}>
          <line x1={d.x} y1={Math.max(0, y - 52)} x2={d.x} y2={y} stroke="rgba(216,236,255,0.22)" strokeWidth="1.6" strokeLinecap="round" />
          <ellipse cx={d.x} cy={y} rx="3.2" ry="5.2" fill="#E4F2FF" opacity="0.82" />
          <circle cx={d.x - 1} cy={y - 1.5} r="1.1" fill="#FFFFFF" opacity="0.9" />
        </g>
      );
    })}
    {/* Quiet dark wooden windowsill & steaming warm teacup */}
    <rect x="0" y="232" width="368" height="60" fill="#181214" />
    <line x1="0" y1="232" x2="368" y2="232" stroke="rgba(255,216,158,0.28)" strokeWidth="2" />
    <g transform="translate(274, 224)">
      <path d="M 14 -6 C 28 -6, 28 12, 14 12" fill="none" stroke="#DCC8AF" strokeWidth="3.5" strokeLinecap="round" />
      <rect x="-16" y="-14" width="32" height="30" rx="5" fill="#C9B298" />
      <ellipse cx="0" cy="-14" rx="16" ry="3.5" fill="#5A3620" />
      <SteamPlumes frame={frame} cx={0} cy={-22} spread={12} height={36} color="rgba(255,238,208,0.45)" count={2} />
    </g>
  </svg>
);

export const NotScrapFilmScene: React.FC<{ ls: number; frame: number }> = ({ ls, frame }) => {
  // Audio cues relative to 93.1s:
  // 0.25s "那些摔过的跤" | 1.62s "走错的路" | 2.65s "流过的眼泪" | 3.88s "从来不是人生的废片"
  const cues = [0.18, 1.56, 2.58];
  const ends = [1.46, 2.48, 3.76];
  const warmK = tw(ls, 3.82, 4.65, 0, 1, EASE.inOut);

  // Brief crimson "废片" stamp slams at 3.92s, shatters into golden embers at 4.55s
  const stampIn = tw(ls, 3.92, 4.1, 0, 1, Easing.bezier(0.4, 0, 0.9, 0.4));
  const stampOut = tw(ls, 4.56, 4.94, 0, 1, EASE.in);
  const stampVis = ls >= 3.92 && stampOut < 1;

  // Golden "珍藏 · KEEP" seal lands cleanly at 4.72s
  const keepIn = tw(ls, 4.72, 4.98, 0, 1, EASE.snap);
  const keepVis = ls >= 4.72;

  const frames = [
    { id: "01", title: "摔过的跤", sub: "跌倒后又站起来" },
    { id: "02", title: "走错的路", sub: "绕远也见过风景" },
    { id: "03", title: "流过的眼泪", sub: "湿过眼才更清醒" },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#0A090E", overflow: "hidden" }}>
      <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
        <defs>
          <radialGradient id="ns_table_glow" cx="50%" cy="46%" r="58%">
            <stop offset="0%" stopColor={warmK > 0.25 ? "#3A281A" : "#222430"} />
            <stop offset="56%" stopColor="#121118" />
            <stop offset="100%" stopColor="#06060A" />
          </radialGradient>
          {/* Seamless feathered golden backlight (ZERO hard brown circle edge!) */}
          <radialGradient id="ns_gold_bloom" cx="50%" cy="48%" r="52%">
            <stop offset="0%" stopColor="#FFD892" stopOpacity={0.28 * warmK} />
            <stop offset="52%" stopColor="#E49642" stopOpacity={0.1 * warmK} />
            <stop offset="100%" stopColor="#E49642" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ns_sub_fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#06050A" stopOpacity="0" />
            <stop offset="100%" stopColor="#06050A" stopOpacity="0.92" />
          </linearGradient>
          <filter id="ns_gold_glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="10" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="ns_shadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="26" stdDeviation="22" floodColor="#000000" floodOpacity="0.62" />
          </filter>
        </defs>

        <rect width="1920" height="1080" fill="url(#ns_table_glow)" />
        <rect width="1920" height="1080" fill="url(#ns_gold_bloom)" />

        {/* Subtle Darkroom Light-Table Frame Header */}
        <text
          x="196"
          y="112"
          fill="rgba(220,204,178,0.46)"
          fontFamily={FONT_MONO}
          fontSize="16"
          letterSpacing="4"
        >
          {keepVis ? "ARCHIVE · 珍藏胶片 · 全部保留" : "LIGHT TABLE · 35MM CONTACT SHEET"}
        </text>
        <text
          x="1724"
          y="112"
          textAnchor="end"
          fill={keepVis ? "rgba(255,214,142,0.82)" : "rgba(200,192,178,0.42)"}
          fontFamily={FONT_MONO}
          fontSize="16"
          letterSpacing="3"
        >
          {keepVis ? "STATUS: KEEP ALL ★" : "REEL NO. 018"}
        </text>

        {/* Main Illuminated 35mm Film Strip on Darkroom Glass */}
        <g transform="translate(960, 494) rotate(-1.2)" filter="url(#ns_shadow)">
          <rect
            x="-760"
            y="-284"
            width="1520"
            height="568"
            rx="22"
            fill="#14131B"
            stroke={keepVis ? "rgba(248, 206, 134, 0.42)" : "rgba(255,255,255,0.12)"}
            strokeWidth="2.5"
          />
          {/* Authentic top & bottom film sprocket holes */}
          {Array.from({ length: 24 }, (_, i) => (
            <React.Fragment key={i}>
              <rect x={-728 + i * 62} y="-266" width="34" height="18" rx="4" fill="#07070B" stroke="rgba(255,222,162,0.16)" strokeWidth="1" />
              <rect x={-728 + i * 62} y="248" width="34" height="18" rx="4" fill="#07070B" stroke="rgba(255,222,162,0.16)" strokeWidth="1" />
            </React.Fragment>
          ))}

          {/* Three Poetic Illuminated Contact Frames */}
          {[-476, 0, 476].map((cx, i) => {
            const active =
              tw(ls, cues[i], cues[i] + 0.24, 0, 1, EASE.out) * (1 - tw(ls, ends[i], ends[i] + 0.24, 0, 1)) +
              (ls >= 3.82 ? warmK : 0);
            const f = Math.min(1, active);
            const op = 0.42 + f * 0.58;
            const sc = 0.97 + f * 0.035;

            return (
              <g key={i} transform={`translate(${cx}, 0) scale(${sc})`} opacity={op}>
                <rect
                  x="-206"
                  y="-220"
                  width="412"
                  height="440"
                  rx="14"
                  fill="#0E0D14"
                  stroke={keepVis ? "rgba(255,214,136,0.88)" : `rgba(248,200,126,${0.18 + f * 0.58})`}
                  strokeWidth={keepVis ? 3.5 : 2}
                />
                {/* Crisp embedded poetic mini illustration */}
                <g transform="translate(-184, -198)">
                  {i === 0 && <PoeticStumbleFrame />}
                  {i === 1 && <PoeticDetourFrame />}
                  {i === 2 && <PoeticTearsFrame frame={frame} />}
                  {/* Soft warm gold film wash on reveal */}
                  <rect width="368" height="292" fill="#F6B25E" opacity={warmK * 0.14} pointerEvents="none" />
                </g>
                {/* Centered eyebrow + crisp label + poetic subtitle (zero crowding!) */}
                <text x="0" y="114" textAnchor="middle" fill="rgba(218,206,184,0.48)" fontFamily={FONT_MONO} fontSize="12.5" letterSpacing="3">
                  FRAME {frames[i].id}
                </text>
                <text
                  x="0"
                  y="152"
                  textAnchor="middle"
                  fill={f > 0.4 || keepVis ? "#FFE0A4" : "#E6DEC8"}
                  fontFamily={FONT_SERIF}
                  fontSize="32"
                  fontWeight={700}
                  letterSpacing="5"
                >
                  {frames[i].title}
                </text>
                <text
                  x="0"
                  y="188"
                  textAnchor="middle"
                  fill={keepVis ? "rgba(255,222,168,0.82)" : "rgba(202,208,224,0.56)"}
                  fontFamily={FONT_SANS}
                  fontSize="16"
                  letterSpacing="2"
                >
                  {frames[i].sub}
                </text>
                {/* Subtle golden KEEP corner badge */}
                {keepVis && (
                  <g transform="translate(136, -200)">
                    <rect x="-32" y="-12" width="72" height="26" rx="6" fill="rgba(36,24,10,0.85)" stroke="#FFD58E" strokeWidth="1.5" />
                    <text x="4" y="6" textAnchor="middle" fill="#FFE6B4" fontFamily={FONT_MONO} fontSize="13" fontWeight="700" letterSpacing="2">
                      KEEP
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Brief Crimson "废片" Stamp -> Shatters Away */}
          {stampVis && (
            <g
              transform={`translate(${-24 + stampOut * 480}, ${-12 - stampOut * 170}) rotate(${-9 - stampOut * 24}) scale(${
                mix(2.15, 1, stampIn) * (1 - stampOut * 0.25)
              })`}
              opacity={stampIn}
            >
              <rect x="-176" y="-74" width="352" height="148" rx="16" fill="rgba(28, 10, 12, 0.88)" stroke="#E85A48" strokeWidth="8" />
              <text x="0" y="30" textAnchor="middle" fill="#F2624E" fontFamily={FONT_SERIF} fontSize="86" fontWeight={900} letterSpacing="18">
                废片
              </text>
            </g>
          )}

          {/* Radiant Golden "珍藏 · KEEP" Seal */}
          {keepVis && (
            <g transform={`translate(0, 10) rotate(-6) scale(${keepIn})`} opacity={Math.min(1, keepIn * 1.4)}>
              <rect
                x="-228"
                y="-70"
                width="456"
                height="140"
                rx="16"
                fill="rgba(28, 18, 8, 0.88)"
                stroke="#FFD58E"
                strokeWidth="6"
                filter="url(#ns_gold_glow)"
              />
              <rect x="-214" y="-56" width="428" height="112" rx="10" fill="none" stroke="rgba(255,213,142,0.42)" strokeWidth="2" strokeDasharray="8 6" />
              <text x="-38" y="26" textAnchor="middle" fill="#FFE6B6" fontFamily={FONT_SERIF} fontSize="74" fontWeight={900} letterSpacing="12">
                珍藏
              </text>
              <text x="126" y="18" textAnchor="middle" fill="#FFD892" fontFamily={FONT_MONO} fontSize="29" fontWeight="700" letterSpacing="4">
                KEEP
              </text>
            </g>
          )}
        </g>

        {/* Golden sparks bursting when "废片" shatters */}
        {stampOut > 0.04 &&
          Array.from({ length: 20 }, (_, i) => {
            const ang = (i / 20) * Math.PI * 2;
            const dist = 60 + stampOut * 310 * (0.55 + rnd(i, 61) * 0.7);
            return (
              <circle
                key={i}
                cx={950 + Math.cos(ang) * dist}
                cy={490 + Math.sin(ang) * dist}
                r={(5 - stampOut * 3) * rnd(i, 62) + 2}
                fill={i % 2 === 0 ? "#FFE2A6" : "#F6B25E"}
                opacity={(1 - stampOut) * 0.88}
              />
            );
          })}

        <FloatingDust frame={frame} count={32} color="#FFE4AC" bounds={{ x0: 140, x1: 1780, y0: 90, y1: 860 }} />
        <rect x="0" y="845" width="1920" height="235" fill="url(#ns_sub_fade)" />
      </svg>
    </AbsoluteFill>
  );
};

/* =====================================================================
 * CUT 19 (99.6s - 104.8s): 匠人金缮茶盏 —— "都会长成你骨头里的底气"
 * 告别浮空黑盆！真实胡桃木托台、底足扎实落地、柔化障子窗晨光光束、
 * 旁置金粉小碟与漆笔；有机枝蔓状 24K 金缮裂纹顺着光束温润绽放！
 * ===================================================================== */
export const KintsugiBackboneScene: React.FC<{ ls: number; frame: number }> = ({ ls, frame }) => {
  // Audio cues relative to 99.6s:
  // 0.0s "它们最后" | 1.15s "都会长成你骨头里的底气"
  const grow = tw(ls, 0.55, 3.25, 0, 1, Easing.bezier(0.26, 0.82, 0.36, 1));
  const halo = tw(ls, 0.8, 3.5, 0, 1, EASE.inOut);
  const endSpark = tw(ls, 2.95, 3.7, 0, 1, EASE.out);
  const noteOp = tw(ls, 1.95, 2.65, 0, 1, EASE.out);

  // Organic curved-and-branching kintsugi seam paths anchored strictly on the exterior ceramic front wall
  const veins = [
    { d: "M 872 484 Q 892 522 904 556 Q 876 594 860 636 Q 908 668 936 726", w: 6.5 },
    { d: "M 904 556 Q 964 568 1022 576 Q 1074 548 1120 526 Q 1168 498 1208 469", w: 5.5 },
    { d: "M 1022 576 Q 1052 622 1072 654 Q 1054 690 1040 726", w: 4.5 },
    { d: "M 860 636 Q 802 626 754 600 Q 716 576 682 538", w: 4.2 },
    { d: "M 936 726 Q 906 706 880 714", w: 3.2 },
    { d: "M 1120 526 Q 1144 550 1168 568", w: 3.2 },
    { d: "M 754 600 Q 748 562 726 532", w: 2.8 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#090A10", overflow: "hidden" }}>
      <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
        <defs>
          <radialGradient id="kb_wall" cx="50%" cy="44%" r="64%">
            <stop offset="0%" stopColor="#262432" />
            <stop offset="62%" stopColor="#12131C" />
            <stop offset="100%" stopColor="#07080D" />
          </radialGradient>
          <radialGradient id="kb_gold_aura" cx="50%" cy="54%" r="48%">
            <stop offset="0%" stopColor="#FFE09C" stopOpacity={0.44 * halo} />
            <stop offset="48%" stopColor="#E69E42" stopOpacity={0.14 * halo} />
            <stop offset="100%" stopColor="#E69E42" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="kb_sunbeam" x1="1" y1="0" x2="0.2" y2="1">
            <stop offset="0%" stopColor="#FFF0C8" stopOpacity={0.22 + halo * 0.1} />
            <stop offset="60%" stopColor="#F5BD6E" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#F5BD6E" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="kb_table" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3B291E" />
            <stop offset="16%" stopColor="#261A13" />
            <stop offset="100%" stopColor="#0F0A08" />
          </linearGradient>
          {/* Rich ceramic tenmoku glaze gradient */}
          <radialGradient id="kb_bowl_glaze" cx="36%" cy="32%" r="72%">
            <stop offset="0%" stopColor="#3A4766" />
            <stop offset="38%" stopColor="#1C2438" />
            <stop offset="76%" stopColor="#101524" />
            <stop offset="100%" stopColor="#070A12" />
          </radialGradient>
          <linearGradient id="kb_bowl_inner" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0A0D16" />
            <stop offset="65%" stopColor="#1A1F30" />
            <stop offset="100%" stopColor="#2B2732" />
          </linearGradient>
          <linearGradient id="kb_gold_vein" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF6DA" />
            <stop offset="48%" stopColor="#F8C86A" />
            <stop offset="100%" stopColor="#C47E22" />
          </linearGradient>
          <filter id="kb_gold_glow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="8" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="kb_soft" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="24" />
          </filter>
          <clipPath id="kb_outer_wall">
            <path d="M 604 426 A 356 60 0 0 0 1316 426 C 1312 618, 1202 728, 1086 736 Q 960 748 834 736 C 718 728, 608 618, 604 426 Z" />
          </clipPath>
          <linearGradient id="kb_sub_fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#070504" stopOpacity="0" />
            <stop offset="100%" stopColor="#070504" stopOpacity="0.92" />
          </linearGradient>
        </defs>

        <rect width="1920" height="1080" fill="url(#kb_wall)" />
        {/* Faint blurred artisan shoji screen grid in upper-right background */}
        <g opacity="0.11">
          <rect x="1340" y="60" width="460" height="580" rx="8" fill="#EBD8BE" />
          <line x1="1493" y1="60" x2="1493" y2="640" stroke="#18120F" strokeWidth="10" />
          <line x1="1646" y1="60" x2="1646" y2="640" stroke="#18120F" strokeWidth="10" />
          {[190, 320, 450, 560].map((sy) => (
            <line key={sy} x1="1340" y1={sy} x2="1800" y2={sy} stroke="#18120F" strokeWidth="8" />
          ))}
        </g>

        {/* Soft feathered golden sunbeam streaming diagonally through shoji window */}
        <polygon points="1300,-40 1980,-40 1280,1120 490,1120" fill="url(#kb_sunbeam)" filter="url(#kb_soft)" />
        <rect width="1920" height="1080" fill="url(#kb_gold_aura)" />

        {/* Solid Walnut Artisan Tabletop */}
        <rect x="0" y="726" width="1920" height="354" fill="url(#kb_table)" />
        <line x1="0" y1="726" x2="1920" y2="726" stroke="rgba(246,196,126,0.22)" strokeWidth="2.5" />
        {/* Soft golden table bounce pool directly beneath the bowl */}
        <ellipse cx="960" cy="762" rx="440" ry="48" fill="#FFE0A0" opacity={0.14 * halo} filter="url(#kb_soft)" />

        {/* Grounded Side Props: Small Gold-Dust Saucer & Lacquer Brush (x=1420) */}
        <g transform="translate(1412, 742)">
          <ellipse cx="0" cy="14" rx="76" ry="12" fill="rgba(0,0,0,0.52)" />
          <path d="M -64 -4 C -58 14, 58 14, 64 -4 Z" fill="#2A2422" stroke="rgba(245,204,136,0.34)" strokeWidth="1.5" />
          <ellipse cx="0" cy="-4" rx="64" ry="11" fill="#181414" />
          {/* Mound of shimmering 24K gold powder */}
          <ellipse cx="0" cy="-5" rx="34" ry="7" fill="url(#kb_gold_vein)" opacity="0.92" />
          {/* Slender lacquer brush resting neatly beside dish */}
          <g transform="translate(-88, 12) rotate(-8)">
            <rect x="0" y="-4" width="180" height="8" rx="4" fill="#3D2618" stroke="#6E4A2E" strokeWidth="1" />
            <rect x="172" y="-5" width="16" height="10" rx="2" fill="#C9A25C" />
            <polygon points="188,-4 218,0 188,4" fill="#F8D280" />
          </g>
        </g>

        {/* === HERO SCULPTED KINTSUGI CERAMIC TEA BOWL (Grounded solidly on foot ring!) === */}
        <g>
          {/* Tight contact shadow + wide ambient table shadow */}
          <ellipse cx="960" cy="756" rx="292" ry="30" fill="#050403" opacity="0.72" />
          <ellipse cx="960" cy="752" rx="146" ry="14" fill="#000000" opacity="0.92" />

          {/* Real carved terracotta/unglazed ceramic foot ring (底足) grounding the bowl flush on wood! */}
          <path
            d="M 832 724 L 842 752 Q 960 766 1078 752 L 1088 724 Z"
            fill="#3B2B22"
            stroke="#5C4434"
            strokeWidth="2"
          />

          {/* Curved thick-walled ceramic bowl body */}
          <path
            d="M 604 426 C 608 618, 718 728, 834 736 Q 960 748 1086 736 C 1202 728, 1312 618, 1316 426 Z"
            fill="url(#kb_bowl_glaze)"
            stroke="rgba(245,204,136,0.34)"
            strokeWidth="2.5"
          />
          {/* Subtle specular glaze reflection curve left side catching morning sun */}
          <path
            d="M 656 492 C 668 588, 728 666, 804 700"
            fill="none"
            stroke="rgba(205, 224, 255, 0.16)"
            strokeWidth="16"
            strokeLinecap="round"
          />

          {/* Hollow sculpted glazed bowl interior cavity */}
          <ellipse cx="960" cy="426" rx="356" ry="60" fill="url(#kb_bowl_inner)" stroke={`rgba(248, 206, 136, ${0.46 + halo * 0.48})`} strokeWidth="4" />
          {/* Thin gold kintsugi lacquer line lining the rim */}
          <ellipse cx="960" cy="426" rx="356" ry="60" fill="none" stroke="url(#kb_gold_vein)" strokeWidth="2.4" opacity={0.35 + halo * 0.55} />
          <ellipse cx="960" cy="436" rx="288" ry="34" fill="none" stroke="rgba(255,220,160,0.16)" strokeWidth="1.8" />

          {/* Faint pre-repair dark fracture hairline & 24K molten veins clipped strictly to exterior glazed wall */}
          <g clipPath="url(#kb_outer_wall)">
            {veins.map((v, i) => (
              <path
                key={`cr_${i}`}
                d={v.d}
                fill="none"
                stroke="rgba(0,0,0,0.58)"
                strokeWidth={v.w + 1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={1 - grow * 0.55}
              />
            ))}

            {/* Growing radiant 24K liquid-gold kintsugi veins */}
            <g filter="url(#kb_gold_glow)">
              {veins.map((v, i) => {
                const k = Math.max(0, Math.min(1, grow * 1.48 - i * 0.12));
                if (k <= 0.002) return null;
                return (
                  <path
                    key={`gv_${i}`}
                    d={v.d}
                    pathLength={100}
                    strokeDasharray={100}
                    strokeDashoffset={100 - k * 100}
                    fill="none"
                    stroke="url(#kb_gold_vein)"
                    strokeWidth={v.w + halo * 1.6}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                );
              })}
            </g>
          </g>

          {/* Subtle rising golden warmth motes lifting off the healed cracks */}
          {halo > 0.25 &&
            Array.from({ length: 12 }, (_, i) => {
              const mx = 740 + i * 42;
              const my = 560 - ((frame * 0.9 + i * 38) % 210);
              return (
                <circle
                  key={`gm_${i}`}
                  cx={mx + Math.sin(frame * 0.04 + i) * 14}
                  cy={my}
                  r={1.8 + (i % 3) * 1.1}
                  fill="#FFE6AE"
                  opacity={halo * 0.52 * (1 - ((560 - my) / 210))}
                />
              );
            })}
        </g>

        {/* Quiet poetic artisan caption cleanly seated on wood beneath pedestal (zero subtitle collision!) */}
        <g opacity={noteOp}>
          <text
            x="960"
            y="822"
            textAnchor="middle"
            fill="rgba(255, 224, 166, 0.84)"
            fontFamily={FONT_SERIF}
            fontSize="26"
            letterSpacing="8"
          >
            金缮 · 裂痕处长出金色底气
          </text>
          <text
            x="960"
            y="852"
            textAnchor="middle"
            fill="rgba(206, 186, 152, 0.52)"
            fontFamily={FONT_MONO}
            fontSize="14"
            letterSpacing="5"
          >
            KINTSUGI · STRENGTH IN EVERY SCAR
          </text>
        </g>

        {/* Refined corner gleam sparkles hitting repaired gold rim */}
        <Sparkle x={1208} y={469} r={19 * endSpark} opacity={endSpark} fill="#FFF2CE" />
        <Sparkle x={682} y={538} r={14 * endSpark} opacity={endSpark * 0.88} fill="#FFE6AE" />
        <Sparkle x={960} y={248} r={12 * endSpark} opacity={endSpark * 0.72} fill="#FFE4AC" />

        <FloatingDust frame={frame} count={36} color="#FFE4AA" bounds={{ x0: 420, x1: 1620, y0: 90, y1: 720 }} />
        <rect x="0" y="868" width="1920" height="212" fill="url(#kb_sub_fade)" />
      </svg>
    </AbsoluteFill>
  );
};
