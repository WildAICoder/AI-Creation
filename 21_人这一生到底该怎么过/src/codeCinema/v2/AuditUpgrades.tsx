import React from "react";
import { AbsoluteFill } from "remotion";
import { FloatingDust, SteamPlumes } from "../../cinema/CinemaHelpers";
import { FONT_MONO, FONT_SANS, FONT_SERIF } from "../../fonts";
import { EASE, rnd, Sparkle, tw } from "./kit";

/* =====================================================================
 * CUT 16 (81.3s - 86.7s): 温柔回望十七岁 —— "别总拿现在的眼光，审判当年手足无措的自己"
 * 告别怪兽与大木槌！左挂木框老照片（暮雨校门口攥着卷子的十七岁背影剪影），
 * 右侧一把悬浮黄铜放大镜/审视框打下冷光，3.85s 起冷光化暖、审视框消散，
 * 照片下浮现手写温度注解「那时候的你，已经尽力了」。
 * ===================================================================== */
export const GentleSelfJudgeScene: React.FC<{ ls: number; frame: number }> = ({ ls, frame }) => {
  // Audio cues relative to 81.3s:
  // 0.18s "别总拿现在的眼光" | 1.98s "去审判当年那个手足无措的自己"
  const frameIn = tw(ls, 0.05, 0.55, 0, 1, EASE.out);
  const harshK = tw(ls, 0.5, 2.0, 0, 1, EASE.inOut);
  const warmK = tw(ls, 3.6, 4.75, 0, 1, EASE.inOut);
  const lensDrift = Math.sin(ls * 1.15) * 14 * (1 - warmK);
  const lensOut = tw(ls, 3.45, 3.92, 0, 1, EASE.inOut);
  const graceOp = tw(ls, 3.95, 4.5, 0, 1, EASE.out);

  return (
    <AbsoluteFill style={{ backgroundColor: "#090C14", overflow: "hidden" }}>
      <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
        <defs>
          <linearGradient id="au_j_wall" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={warmK > 0.3 ? "#221816" : "#101624"} />
            <stop offset="100%" stopColor="#07090F" />
          </linearGradient>
          <radialGradient id="au_j_warm" cx="42%" cy="48%" r="54%">
            <stop offset="0%" stopColor="#FFE0A6" stopOpacity={0.32 * warmK} />
            <stop offset="56%" stopColor="#D98B44" stopOpacity={0.1 * warmK} />
            <stop offset="100%" stopColor="#D98B44" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="au_j_cold_beam" x1="1" y1="0" x2="0.2" y2="1">
            <stop offset="0%" stopColor="#B8D4FF" stopOpacity={0.28 * harshK * (1 - warmK)} />
            <stop offset="100%" stopColor="#B8D4FF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="au_j_photo_sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1A2236" />
            <stop offset="68%" stopColor="#3E3642" />
            <stop offset="100%" stopColor="#6D4B3B" />
          </linearGradient>
          <radialGradient id="au_j_lamp" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFE8B6" stopOpacity="0.68" />
            <stop offset="52%" stopColor="#F0A854" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#F0A854" stopOpacity="0" />
          </radialGradient>
          <clipPath id="au_j_pic">
            <rect x="-284" y="-298" width="568" height="492" rx="6" />
          </clipPath>
          <filter id="au_j_soft" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="24" />
          </filter>
          <filter id="au_j_shadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="28" stdDeviation="24" floodColor="#000000" floodOpacity="0.62" />
          </filter>
        </defs>

        <rect width="1920" height="1080" fill="url(#au_j_wall)" />
        <rect width="1920" height="1080" fill="url(#au_j_warm)" />

        {/* Subtle gallery spotlight beam casting cool scrutiny before softening */}
        <polygon
          points="1580,-40 1820,-40 960,920 260,840"
          fill="url(#au_j_cold_beam)"
          filter="url(#au_j_soft)"
        />

        {/* Subtle hanging gallery wire behind photo */}
        <line x1="650" y1="0" x2="650" y2="176" stroke="rgba(220,210,192,0.18)" strokeWidth="2" />
        <circle cx="650" cy="176" r="6" fill="#C9A25C" opacity="0.65" />

        {/* === LEFT HERO: Framed Sepia Photograph — "那年 · 十七岁" === */}
        <g transform={`translate(650, 492) rotate(${-2 + warmK * 1.4})`} opacity={frameIn} filter="url(#au_j_shadow)">
          {/* Matte warm gallery frame */}
          <rect x="-320" y="-332" width="640" height="646" rx="14" fill="#F4ECDE" stroke="#D2C2A8" strokeWidth="3" />
          <g clipPath="url(#au_j_pic)">
            <rect x="-284" y="-298" width="568" height="492" fill="url(#au_j_photo_sky)" />
            {/* Soft nostalgic golden warmth wash as judgment melts */}
            <rect x="-284" y="-298" width="568" height="492" fill="#FFB866" opacity={warmK * 0.24} />
            {/* Distant school building silhouette & lit classroom window */}
            <rect x="-284" y="-44" width="230" height="238" fill="#1C1A26" opacity="0.72" />
            <rect x="86" y="-82" width="200" height="276" fill="#1E1C28" opacity="0.78" />
            <rect x="122" y="-30" width="56" height="44" fill="#F8CA7C" opacity={0.34 + warmK * 0.26} />
            <rect x="198" y="-30" width="56" height="44" fill="#F8CA7C" opacity={0.22 + warmK * 0.2} />
            {/* Evening streetlamp illuminating 17-year-old silhouette */}
            <line x1="-126" y1="-210" x2="-126" y2="196" stroke="#181620" strokeWidth="9" />
            <path d="M -126 -202 Q -88 -220 -52 -198" fill="none" stroke="#181620" strokeWidth="7" />
            <circle cx="-52" cy="-196" r="142" fill="url(#au_j_lamp)" opacity={0.62 + warmK * 0.34} />
            <circle cx="-52" cy="-194" r="9" fill="#FFF3D2" />
            {/* Wet courtyard ground */}
            <rect x="-284" y="136" width="568" height="60" fill="#16141C" />
            <ellipse cx="-24" cy="158" rx="140" ry="14" fill="url(#au_j_lamp)" opacity="0.4" />
            {/* Gentle drizzle */}
            {Array.from({ length: 18 }, (_, i) => (
              <line
                key={i}
                x1={-250 + i * 32}
                y1={-260 + ((frame * 3 + i * 48) % 380)}
                x2={-262 + i * 32}
                y2={-222 + ((frame * 3 + i * 48) % 380)}
                stroke="rgba(220,232,255,0.22)"
                strokeWidth="1.5"
              />
            ))}
            {/* Dignified 17-year-old student silhouette holding crumpled paper stack (zero goofy sweat cartoon!) */}
            <g transform="translate(-8, 152)">
              <ellipse cx="0" cy="4" rx="46" ry="8" fill="#0B090F" opacity="0.65" />
              {/* Backpack silhouette */}
              <path d="M -38 -154 Q -52 -148 -50 -116 L -44 -78 L -20 -82 L -20 -154 Z" fill="#2A2024" />
              {/* Legs */}
              <line x1="-10" y1="-64" x2="-14" y2="0" stroke="#151520" strokeWidth="18" strokeLinecap="round" />
              <line x1="12" y1="-64" x2="18" y2="0" stroke="#1B1B28" strokeWidth="18" strokeLinecap="round" />
              {/* School jacket torso */}
              <path d="M -28 -158 Q -32 -114 -24 -62 L 28 -62 Q 34 -114 26 -158 Q 0 -170 -28 -158 Z" fill="#2B3246" />
              {/* White sheet of paper held quietly against chest */}
              <rect x="-18" y="-128" width="42" height="52" rx="3" fill="#F8F0DF" transform="rotate(-7)" opacity="0.88" />
              {/* Connected neck & slightly bowed head looking thoughtfully forward */}
              <path d="M -8 -166 Q -22 -180 -16 -202 Q -8 -224 14 -218 Q 30 -212 26 -190 Q 22 -174 10 -164 Z" fill="#181822" />
              <path d="M 10 -218 Q 28 -210 26 -188" fill="none" stroke={`rgba(255, 224, 166, ${0.42 + warmK * 0.45})`} strokeWidth="2.8" strokeLinecap="round" />
              <path d="M -26 -156 Q -28 -118 -22 -70" fill="none" stroke={`rgba(255, 214, 152, ${0.32 + warmK * 0.35})`} strokeWidth="2.4" strokeLinecap="round" />
            </g>
          </g>

          {/* Clean Polaroid Gallery Caption */}
          <text x="0" y="256" textAnchor="middle" fill="#4E382A" fontFamily={FONT_SERIF} fontSize="34" fontWeight={700} letterSpacing="8">
            那年 · 十七岁
          </text>
          <text
            x="0"
            y="290"
            textAnchor="middle"
            fill={warmK > 0.3 ? "#A66A36" : "#8A7666"}
            fontFamily={FONT_SANS}
            fontSize="17"
            letterSpacing="3"
          >
            {warmK > 0.3 ? "你已经尽力在往前走了" : "手里只有一点见识 · 难免手足无措"}
          </text>
        </g>

        {/* === RIGHT: Sleek Brass Magnifying Scrutiny Frame / Judge Verdict Notes -> Dissolve into Forgiveness === */}
        {lensOut < 0.995 && (
          <g transform={`translate(${1360 + lensDrift}, 468)`} opacity={1 - lensOut}>
            {/* Outer delicate crosshair reticle */}
            <circle cx="0" cy="0" r="142" fill="rgba(165,200,255,0.05)" stroke="rgba(168,202,255,0.48)" strokeWidth="2.5" strokeDasharray="10 8" />
            <circle cx="0" cy="0" r="108" fill="none" stroke="rgba(168,202,255,0.25)" strokeWidth="1.5" />
            {/* Precision reticle crosshairs */}
            <line x1="-168" y1="0" x2="-122" y2="0" stroke="rgba(168,202,255,0.5)" strokeWidth="2" />
            <line x1="122" y1="0" x2="168" y2="0" stroke="rgba(168,202,255,0.5)" strokeWidth="2" />
            <line x1="0" y1="-168" x2="0" y2="-122" stroke="rgba(168,202,255,0.5)" strokeWidth="2" />
            <line x1="0" y1="122" x2="0" y2="168" stroke="rgba(168,202,255,0.5)" strokeWidth="2" />
            <text x="0" y="-12" textAnchor="middle" fill="rgba(198,218,255,0.88)" fontFamily={FONT_MONO} fontSize="15" letterSpacing="4">
              NOW · 现在的眼光
            </text>
            <text x="0" y="22" textAnchor="middle" fill="#FF9280" fontFamily={FONT_SERIF} fontSize="28" fontWeight={700} letterSpacing="4">
              “怎么这么笨”
            </text>
            {/* Warm strikeout wiping the harsh judgment away as warmth rises */}
            <line
              x1="-92"
              y1="14"
              x2={-92 + 184 * warmK}
              y2="14"
              stroke="#FFE0A4"
              strokeWidth="3.5"
              strokeLinecap="round"
              opacity={warmK}
            />
          </g>
        )}

        {/* Warm Grace Note replacing harsh judgment at right side */}
        <g transform="translate(1360, 480)" opacity={graceOp}>
          <text x="0" y="-22" textAnchor="middle" fill="rgba(255,220,158,0.68)" fontFamily={FONT_MONO} fontSize="15" letterSpacing="4">
            GENTLY · 和解
          </text>
          <text x="0" y="24" textAnchor="middle" fill="#FFE6B4" fontFamily={FONT_SERIF} fontSize="40" fontWeight={700} letterSpacing="6">
            别苛责当年的他
          </text>
          <line x1="-116" y1="44" x2="116" y2="44" stroke="rgba(255,220,158,0.3)" strokeWidth="1.5" />
          <text x="0" y="78" textAnchor="middle" fill="rgba(246,224,186,0.78)" fontFamily={FONT_SANS} fontSize="20" letterSpacing="2">
            那时候的他 · 已经用尽全力了
          </text>
          <Sparkle x={-188} y={-28} r={14 * graceOp} opacity={graceOp} fill="#FFE9BE" />
          <Sparkle x={188} y={24} r={10 * graceOp} opacity={graceOp * 0.85} fill="#FFF2D6" />
        </g>

        <FloatingDust frame={frame} count={28} color={warmK > 0.3 ? "#FFE4AE" : "#B8D4FF"} />
      </svg>
    </AbsoluteFill>
  );
};

/* =====================================================================
 * CUT 25 (135.4s - 149.0s): 不需要被全世界理解，雨夜小馆有两三个人陪你吃饭
 * 告别诡异笑脸布偶人！改用高级电影剪影构图：
 *   第一拍 (0 - 3.4s)：冷色无眼人海剪影中的一盏独行暖灯 + 纷乱议论气泡
 *   第二拍 (3.4 - 13.6s)：雨夜小馆 3/4 暖光圆桌，自然背面/侧面剪影好友围坐热锅，
 *   窗外细雨与虚化街灯、收起的湿伞、「先吃饭，别的明天再说」暖白便签气泡。
 * ===================================================================== */
export const WarmTableFriendsScene: React.FC<{ ls: number; frame: number }> = ({ ls, frame }) => {
  const aOp = 1 - tw(ls, 3.0, 3.55, 0, 1, EASE.inOut);
  const bOp = tw(ls, 3.25, 3.85, 0, 1, EASE.inOut);
  const warmK = tw(ls, 9.5, 11.2, 0, 1, EASE.out);
  const bubbleK = tw(ls, 6.1, 6.6, 0, 1, EASE.snap) * (1 - tw(ls, 9.4, 9.95, 0, 1));
  const f1K = tw(ls, 3.7, 4.35, 0, 1, EASE.out);
  const f2K = tw(ls, 4.35, 4.95, 0, 1, EASE.out);
  const f3K = tw(ls, 4.95, 5.55, 0, 1, EASE.out);

  const voices = [
    { t: "你该稳定了", x: 540, y: 196, at: 0.4 },
    { t: "别人都买房了", x: 1360, y: 176, at: 0.6 },
    { t: "怎么还不结婚", x: 1500, y: 372, at: 0.8 },
    { t: "这有什么用", x: 400, y: 392, at: 1.0 },
    { t: "太天真了", x: 380, y: 616, at: 1.2 },
    { t: "看看人家孩子", x: 1490, y: 612, at: 1.4 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#090B12", overflow: "hidden" }}>
      <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
        <defs>
          <linearGradient id="au_t_cold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#091122" />
            <stop offset="100%" stopColor="#06080F" />
          </linearGradient>
          <radialGradient id="au_t_warm_bg" cx="46%" cy="54%" r="64%">
            <stop offset="0%" stopColor="#4C2E1B" />
            <stop offset="56%" stopColor="#1E130E" />
            <stop offset="100%" stopColor="#0B0807" />
          </radialGradient>
          <radialGradient id="au_t_bulb" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFE6B0" stopOpacity="0.56" />
            <stop offset="52%" stopColor="#F0A854" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#F0A854" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="au_t_cone" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FFE4AC" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#FFE4AC" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="au_t_win" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0B162C" />
            <stop offset="100%" stopColor="#1D2F52" />
          </linearGradient>
          <clipPath id="au_t_wclip">
            <rect x="1196" y="136" width="492" height="398" rx="10" />
          </clipPath>
          <linearGradient id="au_t_sub" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#070504" stopOpacity="0" />
            <stop offset="100%" stopColor="#070504" stopOpacity="0.92" />
          </linearGradient>
          <filter id="au_t_soft" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="18" />
          </filter>
        </defs>

        {/* === BEAT A: Cold faceless crowd vs one quiet glowing self === */}
        {aOp > 0.005 && (
          <g opacity={aOp}>
            <rect width="1920" height="1080" fill="url(#au_t_cold)" />
            {[0, 1].map((row) =>
              Array.from({ length: 9 }, (_, i) => {
                const x = 148 + i * 204 + (row ? 92 : 0);
                const y = row ? 640 : 495;
                const sc = row ? 1.05 : 0.86;
                return (
                  <g key={`${row}-${i}`} transform={`translate(${x}, ${y}) scale(${sc})`} opacity={row ? 0.88 : 0.52}>
                    <path d="M -72 190 Q -74 72 0 42 Q 74 72 72 190 Z" fill={row ? "#111A2C" : "#0D1524"} />
                    <ellipse cx="0" cy="-12" rx="38" ry="44" fill={row ? "#152036" : "#10192B"} />
                  </g>
                );
              })
            )}
            <rect y="300" width="1920" height="780" fill="#060912" opacity="0.45" />
            {/* Warm golden personal space halo */}
            <circle cx="960" cy="596" r="245" fill="url(#au_t_bulb)" opacity="0.88" />
            <circle cx="960" cy="596" r="270" fill="none" stroke="rgba(255,216,152,0.28)" strokeWidth="2" strokeDasharray="5 12" />
            {/* Dignified back/three-quarter human silhouette holding warm lantern */}
            <g transform="translate(960, 826)">
              <ellipse cx="0" cy="6" rx="76" ry="12" fill="#05070C" opacity="0.65" />
              <path d="M -52 -6 Q -58 -150 -36 -216 Q 0 -238 36 -216 Q 58 -150 52 -6 Z" fill="#1C263B" />
              <path d="M -14 -226 Q -34 -248 -28 -280 Q -20 -312 8 -310 Q 32 -308 32 -276 Q 32 -246 14 -226 Z" fill="#182134" />
              <path d="M 10 -308 Q 34 -296 32 -270" fill="none" stroke="rgba(255,222,162,0.68)" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M 38 -204 Q 54 -146 48 -18" fill="none" stroke="rgba(255,218,154,0.52)" strokeWidth="3" strokeLinecap="round" />
              {/* Warm hearth glow right near chest */}
              <circle cx="0" cy="-148" r="14" fill="#FFE0A4" />
              <circle cx="0" cy="-148" r="46" fill="url(#au_t_bulb)" />
            </g>
            {/* Floating judgment bubbles */}
            {voices.map((v, i) => {
              const inn = tw(ls, v.at, v.at + 0.28, 0, 1, EASE.snap);
              if (inn <= 0.01) return null;
              const w = v.t.length * 28 + 48;
              return (
                <g key={i} transform={`translate(${v.x}, ${v.y + Math.sin(frame * 0.04 + i) * 5}) scale(${0.84 + inn * 0.16})`} opacity={inn * 0.88}>
                  <rect x={-w / 2} y="-28" width={w} height="56" rx="18" fill="rgba(18, 28, 46, 0.9)" stroke="rgba(155,184,235,0.34)" strokeWidth="1.5" />
                  <text y="9" textAnchor="middle" fill="#C9D7F0" fontFamily={FONT_SANS} fontSize="26">
                    {v.t}
                  </text>
                </g>
              );
            })}
          </g>
        )}

        {/* === BEAT B: Rainy Night Cozy Eatery — 3 Friends Sitting Around Steaming Hotpot (ZERO goofy dot eyes!) === */}
        {bOp > 0.005 && (
          <g opacity={bOp}>
            <rect width="1920" height="1080" fill="url(#au_t_warm_bg)" />

            {/* Rainy Evening Window overlooking soft city bokeh */}
            <g clipPath="url(#au_t_wclip)">
              <rect x="1196" y="136" width="492" height="398" fill="url(#au_t_win)" />
              {Array.from({ length: 12 }, (_, i) => (
                <rect key={i} x={1210 + i * 40} y={400 - rnd(i, 71) * 140} width="32" height={160 + rnd(i, 72) * 100} fill="#0A1224" opacity="0.88" />
              ))}
              {Array.from({ length: 14 }, (_, i) => (
                <circle key={i} cx={1218 + rnd(i, 73) * 440} cy={380 + rnd(i, 74) * 120} r={8 + rnd(i, 75) * 12} fill={i % 2 ? "rgba(255,212,140,0.28)" : "rgba(130,180,255,0.24)"} />
              ))}
              {Array.from({ length: 18 }, (_, i) => {
                const rx = 1208 + rnd(i, 76) * 468;
                const ry = 140 + ((rnd(i, 77) * 380 + frame * 3.5) % 390);
                return <line key={i} x1={rx} y1={ry} x2={rx - 7} y2={ry + 24} stroke="rgba(200,224,255,0.28)" strokeWidth="1.6" strokeLinecap="round" />;
              })}
            </g>
            <rect x="1196" y="136" width="492" height="398" rx="10" fill="none" stroke="#2D1D14" strokeWidth="14" />
            <line x1="1442" y1="136" x2="1442" y2="534" stroke="#2D1D14" strokeWidth="9" />
            <line x1="1196" y1="335" x2="1688" y2="335" stroke="#2D1D14" strokeWidth="9" />

            {/* Overhead Warm Edison Pendant Lamp & Volumetric Cone */}
            <line x1="808" y1="0" x2="808" y2="152" stroke="#281810" strokeWidth="4" />
            <polygon points="732,210 884,210 1200,820 416,820" fill="url(#au_t_cone)" filter="url(#au_t_soft)" />
            <path d="M 738 210 L 878 210 L 896 156 L 720 156 Z" fill="#C4823E" stroke="#6E4220" strokeWidth="3" />
            <ellipse cx="808" cy="210" rx="70" ry="12" fill="#FFF0C8" />
            <circle cx="808" cy="540" r="390" fill="url(#au_t_bulb)" opacity={0.55 + warmK * 0.42} />

            {/* Warm wooden wainscoting wall trim & dark floor */}
            <line x1="0" y1="680" x2="1920" y2="680" stroke="rgba(255,204,136,0.08)" strokeWidth="3" />
            <rect y="892" width="1920" height="188" fill="#0B0706" />

            {/* Friend 2 (Far Side Facing Table — natural soft rim-lit silhouette, ZERO goofy eyes!) */}
            <g opacity={f2K} transform={`translate(808, 706)`}>
              <path d="M -56 20 Q -54 -48 -18 -56 L -10 -62 Q -22 -74 -22 -96 Q -22 -124 0 -124 Q 22 -124 22 -96 Q 22 -74 10 -62 L 18 -56 Q 54 -48 56 20 Z" fill="#232B26" />
              <path d="M -22 -98 Q -22 -128 0 -128 Q 22 -128 22 -98 Q 10 -114 -10 -114 Z" fill="#18120F" />
              <path d="M -20 -106 A 22 22 0 0 1 20 -106" fill="none" stroke="rgba(255,222,158,0.52)" strokeWidth="2.4" strokeLinecap="round" />
            </g>

            {/* Iconic Round Walnut Table */}
            <rect x="610" y="794" width="24" height="122" rx="6" fill="#24150E" />
            <rect x="982" y="794" width="24" height="122" rx="6" fill="#24150E" />
            <ellipse cx="808" cy="806" rx="316" ry="48" fill="#321F13" />
            <ellipse cx="808" cy="774" rx="316" ry="48" fill="#684126" stroke="#BA824B" strokeWidth="4" />
            <ellipse cx="808" cy="774" rx="268" ry="36" fill="none" stroke="rgba(255,220,156,0.16)" strokeWidth="2" />

            {/* Steaming Center Copper Hotpot & 4 Porcelain Bowls */}
            <ellipse cx="808" cy="754" rx="96" ry="26" fill="#2A1810" stroke="#D8984C" strokeWidth="3.5" />
            <ellipse cx="808" cy="750" rx="80" ry="20" fill="#DE883E" />
            <ellipse cx="808" cy="747" rx="58" ry="13" fill="#F6BC6E" opacity="0.82" />
            <SteamPlumes frame={frame} cx={808} cy={726} spread={68} height={240} color="rgba(255,246,226,0.52)" count={6} />

            {[
              { x: 636, y: 762 },
              { x: 980, y: 762 },
              { x: 726, y: 794 },
              { x: 896, y: 794 },
            ].map((b, i) => (
              <g key={i} transform={`translate(${b.x}, ${b.y})`}>
                <path d="M -28 0 L 28 0 C 26 18, 15 24, 0 24 C -15 24, -26 18, -28 0 Z" fill="#F4EAD6" stroke="#A67A4C" strokeWidth="2.5" />
                <ellipse cx="0" cy="0" rx="28" ry="7" fill="#FFF8EC" />
                <SteamPlumes frame={frame + i * 11} cx={0} cy={-8} spread={12} height={60} color="rgba(255,244,222,0.4)" count={2} />
              </g>
            ))}

            {/* YOU (Left Foreground Side Profile Silhouette — slightly hunched, soaked shoulder sheen, warming up!) */}
            <g transform="translate(572, 916)">
              <ellipse cx="0" cy="2" rx="90" ry="14" fill="#060403" opacity="0.65" />
              <path d="M -52 -6 Q -58 -132 -28 -182 Q 16 -196 42 -156 Q 58 -100 50 -6 Z" fill="#1C263B" />
              <path d="M 38 -152 L 106 -136" stroke="#1C263B" strokeWidth="22" strokeLinecap="round" />
              {/* Natural side profile tilted gently toward warm bowl */}
              <path d="M -20 -186 Q -34 -208 -22 -236 Q -6 -262 24 -250 Q 42 -240 36 -212 Q 30 -192 14 -180 Z" fill="#151B2A" />
              <path d="M 14 -252 Q 42 -238 36 -208" fill="none" stroke={`rgba(255, 224, 166, ${0.42 + warmK * 0.42})`} strokeWidth="2.8" strokeLinecap="round" />
              {/* Subtle warm shoulder glow replacing wet chill */}
              <path d="M -26 -180 Q 12 -192 38 -156" fill="none" stroke={`rgba(255, 214, 152, ${0.25 + warmK * 0.48})`} strokeWidth="2.6" strokeLinecap="round" />
            </g>

            {/* Friend 1 (Right Side Profile Leaning In with Folded Umbrella Resting Beside Chair) */}
            <g opacity={f1K} transform={`translate(${1046 + (1 - f1K) * 90}, 916)`}>
              <ellipse cx="0" cy="2" rx="90" ry="14" fill="#060403" opacity="0.65" />
              {/* Folded wet umbrella resting naturally against chair */}
              <line x1="94" y1="-156" x2="66" y2="-2" stroke="#3E506E" strokeWidth="8" strokeLinecap="round" />
              <path d="M 94 -156 q 14 -10 20 6" fill="none" stroke="#B68A54" strokeWidth="6" strokeLinecap="round" />
              <path d="M 54 -6 Q 58 -132 28 -182 Q -16 -196 -42 -156 Q -58 -100 -50 -6 Z" fill="#2E2720" />
              <path d="M -38 -152 L -104 -136" stroke="#2E2720" strokeWidth="22" strokeLinecap="round" />
              {/* Natural sculpted head facing left toward friend */}
              <path d="M 18 -186 Q 34 -208 22 -236 Q 6 -262 -24 -250 Q -42 -240 -36 -212 Q -30 -192 -14 -180 Z" fill="#211B16" />
              <path d="M -14 -252 Q -42 -238 -36 -208" fill="none" stroke="rgba(255,222,162,0.58)" strokeWidth="2.8" strokeLinecap="round" />
            </g>

            {/* Friend 3 (Far Left Warm Friend Gently Resting Hand on Your Shoulder) */}
            <g opacity={f3K} transform={`translate(${430 - (1 - f3K) * 70}, 920)`}>
              <ellipse cx="0" cy="2" rx="82" ry="12" fill="#060403" opacity="0.58" />
              <path d="M -52 -6 Q -56 -128 -26 -178 Q 14 -192 40 -150 Q 52 -96 44 -6 Z" fill="#3B291E" />
              {/* Reaching arm softly patting your shoulder */}
              <path d="M 30 -148 Q 74 -176 116 -166" fill="none" stroke="#3B291E" strokeWidth="20" strokeLinecap="round" />
              <path d="M -18 -180 Q -32 -204 -20 -230 Q -4 -256 24 -244 Q 40 -232 34 -206 Q 28 -186 12 -176 Z" fill="#281C15" />
              <path d="M 14 -244 Q 38 -230 34 -204" fill="none" stroke="rgba(255,216,152,0.5)" strokeWidth="2.5" strokeLinecap="round" />
            </g>

            {/* Heartwarming Speech Bubble */}
            {bubbleK > 0.01 && (
              <g transform={`translate(768, 492) scale(${0.86 + bubbleK * 0.14})`} opacity={bubbleK}>
                <rect x="-218" y="-42" width="436" height="84" rx="28" fill="rgba(255, 242, 218, 0.96)" />
                <path d="M -86 40 L -108 70 L -54 40 Z" fill="rgba(255, 242, 218, 0.96)" />
                <text y="12" textAnchor="middle" fill="#462814" fontFamily={FONT_SERIF} fontSize="31" fontWeight={700} letterSpacing="2">
                  先吃饭，别的明天再说
                </text>
              </g>
            )}

            {/* Golden Blessing Halo & Soft Floating Motes */}
            <circle cx="808" cy="700" r={390 + warmK * 90} fill="url(#au_t_bulb)" opacity={warmK * 0.65} />
            <Sparkle x={1060} y={560} r={16 * warmK} opacity={warmK} fill="#FFE9BC" />
            <Sparkle x={540} y={530} r={12 * warmK} opacity={warmK} fill="#FFE9BC" />
            <rect x="0" y="870" width="1920" height="210" fill="url(#au_t_sub)" />
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};

/* =====================================================================
 * CUT 35 (206.0s - 215.3s): 晒太阳的下午 —— 扎实木摇椅、白发老人侧颜剪影与睡猫
 * 告别悬空拼凑摇椅与窗上死板绿圆球！
 * 真实木地板、柔化窗外秋叶光影、编织地毯上的睡猫、结构完整的弯木摇椅与安详侧影。
 * ===================================================================== */
export const SunlitElderScene: React.FC<{ ls: number; frame: number }> = ({ ls, frame }) => {
  const elderK = tw(ls, 0.08, 1.0, 0, 1, EASE.out);
  const rock = Math.sin(frame * 0.042) * 1.1;
  const catBreath = 1 + Math.sin(frame * 0.055) * 0.025;
  const haloK = tw(ls, 5.5, 8.2, 0, 1, EASE.out);

  return (
    <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="au_e_glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF9E6" />
          <stop offset="62%" stopColor="#FCD89A" />
          <stop offset="100%" stopColor="#F0B86E" />
        </linearGradient>
        <linearGradient id="au_e_floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5C3A20" />
          <stop offset="100%" stopColor="#2B180C" />
        </linearGradient>
        <radialGradient id="au_e_glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE6AE" stopOpacity="0.6" />
          <stop offset="52%" stopColor="#F4B260" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#F4B260" stopOpacity="0" />
        </radialGradient>
        <clipPath id="au_e_wclip">
          <rect x="92" y="96" width="468" height="694" rx="6" />
        </clipPath>
        <filter id="au_e_foliage" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="22" />
        </filter>
        <linearGradient id="au_e_sub" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1D1008" stopOpacity="0" />
          <stop offset="100%" stopColor="#120A05" stopOpacity="0.88" />
        </linearGradient>
      </defs>

      {/* Warm sunlit hardwood veranda floor */}
      <rect x="0" y="848" width="1920" height="232" fill="url(#au_e_floor)" />
      <line x1="0" y1="848" x2="1920" y2="848" stroke="rgba(255,220,158,0.2)" strokeWidth="2.5" />
      {/* Sunlit windowpane light patches slanting across floor planks */}
      <polygon points="550,848 1180,848 1340,1040 420,1040" fill="rgba(255,226,158,0.16)" filter="url(#au_e_foliage)" />

      {/* Left Sunlit Window with Soft Feathered Autumn Leaves Outside */}
      <g clipPath="url(#au_e_wclip)">
        <rect x="92" y="96" width="468" height="694" fill="url(#au_e_glass)" />
        {/* Soft blurred sunlit foliage silhouettes (ZERO hard olive circles!) */}
        <g filter="url(#au_e_foliage)" opacity="0.62">
          <ellipse cx="140" cy="210" rx="160" ry="110" fill="#CE9A3E" />
          <ellipse cx="440" cy="180" rx="170" ry="100" fill="#B59B46" />
          <ellipse cx="260" cy="420" rx="150" ry="90" fill="#DCAA4E" />
          <ellipse cx="480" cy="540" rx="130" ry="86" fill="#A68C40" />
        </g>
        {/* Distant gentle sunlit hills at window bottom */}
        <path d="M 92 680 Q 260 618 430 658 T 560 638 L 560 792 L 92 792 Z" fill="rgba(168,112,56,0.34)" />
      </g>
      <rect x="92" y="96" width="468" height="694" rx="6" fill="none" stroke="#3E2616" strokeWidth="18" />
      <line x1="326" y1="96" x2="326" y2="790" stroke="#3E2616" strokeWidth="11" />
      <line x1="92" y1="436" x2="560" y2="436" stroke="#3E2616" strokeWidth="11" />
      <rect x="64" y="786" width="524" height="22" rx="6" fill="#3A2214" />
      {/* Soft sheer curtain billowing gently at right edge of window */}
      <path
        d={`M 550 96 L 606 96 Q ${582 + Math.sin(frame * 0.03) * 14} 440 ${620 + Math.sin(frame * 0.03) * 20} 832 L 548 832 Z`}
        fill="rgba(255,244,218,0.28)"
      />
      <circle cx="326" cy="440" r="460" fill="url(#au_e_glow)" opacity="0.48" />

      {/* Textured Oval Woven Rug Grounding Chair & Cat */}
      <ellipse cx="1090" cy="912" rx="450" ry="44" fill="#6E442A" opacity="0.58" stroke="rgba(255,222,164,0.22)" strokeWidth="3" />
      <ellipse cx="1090" cy="912" rx="396" ry="34" fill="none" stroke="rgba(255,222,164,0.16)" strokeWidth="2" strokeDasharray="12 10" />

      {/* Small Round Side Table with Steaming Porcelain Teacup & Reading Glasses */}
      <g transform="translate(768, 704)">
        <ellipse cx="0" cy="186" rx="62" ry="12" fill="rgba(24,12,6,0.42)" />
        <rect x="-8" y="8" width="16" height="176" fill="#462814" />
        <ellipse cx="0" cy="184" rx="52" ry="10" fill="#3E2212" />
        <ellipse cx="0" cy="0" rx="82" ry="18" fill="#643E24" stroke="#B6804A" strokeWidth="3" />
        {/* Teacup & saucer */}
        <ellipse cx="-14" cy="-4" rx="38" ry="9" fill="#F2E6D2" />
        <path d="M -38 -28 L 10 -28 C 10 -8, 0 0, -14 0 C -28 0, -38 -8, -38 -28 Z" fill="#FCF6EA" stroke="#B6804A" strokeWidth="2.5" />
        <ellipse cx="-14" cy="-28" rx="24" ry="6" fill="#C97E36" />
        <SteamPlumes frame={frame} cx={-14} cy={-38} spread={12} height={105} color="rgba(255,250,232,0.68)" count={3} />
        {/* Tiny folded reading glasses resting beside cup */}
        <g transform="translate(34, -2)" opacity="0.72">
          <circle cx="-10" cy="0" r="8" fill="none" stroke="#3A2618" strokeWidth="2" />
          <circle cx="10" cy="0" r="8" fill="none" stroke="#3A2618" strokeWidth="2" />
          <line x1="-2" y1="0" x2="2" y2="0" stroke="#3A2618" strokeWidth="2" />
        </g>
      </g>

      {/* Sleeping Curled Cat on the Woven Rug */}
      <g transform="translate(918, 910)">
        <ellipse cx="0" cy="6" rx="68" ry="10" fill="rgba(26,12,6,0.42)" />
        <g transform={`scale(1, ${catBreath})`}>
          <ellipse cx="0" cy="-24" rx="58" ry="28" fill="#3E2A1E" />
          <circle cx="-46" cy="-34" r="21" fill="#3E2A1E" />
          <path d="M -64 -48 L -58 -68 L -44 -52 Z" fill="#3E2A1E" />
          <path d="M -38 -52 L -28 -68 L -22 -48 Z" fill="#3E2A1E" />
          <path d="M -54 -34 q 6 4 11 0" fill="none" stroke="rgba(255,214,150,0.62)" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 52 -16 C 82 -8, 86 -34, 68 -40" fill="none" stroke="#3E2A1E" strokeWidth="10" strokeLinecap="round" />
        </g>
      </g>

      {/* === PROPERLY GROUNDED WOODEN ROCKING CHAIR + PEACEFUL SILVER-HAIRED ELDER === */}
      <g opacity={elderK} transform={`translate(1248, 898)`}>
        <ellipse cx="0" cy="14" rx="224" ry="22" fill="rgba(28,14,6,0.45)" />
        <g transform={`rotate(${rock} 0 8)`}>
          {/* Smooth curved rocker runner grounded flush on rug */}
          <path d="M -178 -6 Q 0 38 184 -8" fill="none" stroke="#3A2212" strokeWidth="16" strokeLinecap="round" />
          {/* Sturdy angled wooden legs joined solidly INTO the rocker rail */}
          <line x1="-102" y1="-210" x2="-128" y2="2" stroke="#3A2212" strokeWidth="16" strokeLinecap="round" />
          <line x1="96" y1="-210" x2="122" y2="2" stroke="#3A2212" strokeWidth="16" strokeLinecap="round" />
          {/* Horizontal stretcher bar */}
          <line x1="-116" y1="-88" x2="112" y2="-88" stroke="#462A16" strokeWidth="10" />
          {/* Tall slightly reclined spindle chair backrest */}
          <path d="M 96 -210 L 146 -508" stroke="#3A2212" strokeWidth="18" strokeLinecap="round" />
          <path d="M 134 -504 L 100 -494" stroke="#4A2C18" strokeWidth="20" strokeLinecap="round" />
          {/* Plush warm seat cushion */}
          <rect x="-126" y="-232" width="240" height="34" rx="14" fill="#9E5B34" stroke="#5A331C" strokeWidth="2" />

          {/* === ELDER SILHOUETTE (Peaceful Reclining Side Profile — natural neck, bun, draped blanket!) === */}
          <g>
            {/* Knees & legs tucked softly under knitted terracotta blanket curving smoothly to rug */}
            <path
              d="M -108 -220 C -152 -218 -174 -192 -176 -144 C -178 -102 -178 -62 -172 -24 L -126 -24 C -126 -68 -122 -114 -116 -148 C -112 -162 -98 -168 -74 -170 L 58 -176 L 66 -224 Z"
              fill="#B26E44"
            />
            {/* Soft draped knee fold highlight & subtle woven blanket stitch */}
            <path d="M -166 -156 C -160 -192 -136 -208 -96 -208 L 40 -202" fill="none" stroke="rgba(255,232,188,0.28)" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M -146 -178 Q -74 -188 46 -184" fill="none" stroke="rgba(255,228,176,0.26)" strokeWidth="3" strokeDasharray="10 9" />
            <path d="M -166 -40 L -126 -40" stroke="rgba(255,226,178,0.34)" strokeWidth="3" strokeDasharray="6 6" />
            {/* Cozy resting shoes planted solidly on the woven rug */}
            <ellipse cx="-164" cy="-16" rx="30" ry="12" fill="#3B2418" />
            <ellipse cx="-154" cy="-20" rx="22" ry="7" fill="rgba(255,214,154,0.12)" />
            {/* Reclined warm sweater torso leaning gently against backrest */}
            <path d="M -68 -216 Q -76 -344 -6 -414 Q 54 -420 88 -360 L 102 -222 Z" fill="#6E4C34" />
            {/* Soft connected neck bridge anchoring head cleanly onto sweater collar */}
            <path d="M 10 -402 L 18 -438 L 50 -430 L 44 -392 Z" fill="#E2BC98" />
            {/* Gently draped knitted shawl with curved edges */}
            <path d="M -46 -362 C 0 -392 48 -390 86 -352 C 84 -332 76 -318 68 -310 C 16 -330 -24 -326 -56 -316 C -60 -332 -56 -348 -46 -362 Z" fill="#D4A672" opacity="0.9" />
            <path d="M -46 -324 C -8 -334 32 -334 64 -318" fill="none" stroke="rgba(96,56,30,0.22)" strokeWidth="2.5" strokeDasharray="5 6" />
            {/* Soft resting forearm & clasped hands */}
            <path d="M 10 -344 Q -24 -276 -76 -238" fill="none" stroke="#62432E" strokeWidth="22" strokeLinecap="round" />
            <ellipse cx="-82" cy="-232" rx="22" ry="12" fill="#E8C2A0" />
            {/* Curved wooden chair armrest cleanly mounted over legs */}
            <path d="M -136 -288 L 92 -288" stroke="#4D2E1A" strokeWidth="18" strokeLinecap="round" />
            <line x1="-102" y1="-284" x2="-102" y2="-212" stroke="#3E2414" strokeWidth="13" />
            <line x1="78" y1="-284" x2="88" y2="-212" stroke="#3E2414" strokeWidth="13" />

            {/* Peaceful silver-haired head resting back in warm sunlight */}
            <g transform="translate(36, -456) rotate(8)">
              {/* Classic high-back chignon bun nestled cleanly against crown/back of head */}
              <circle cx="44" cy="-16" r="17" fill="#E5DAC9" />
              <path d="M 38 -28 Q 48 -18 42 -4" fill="none" stroke="rgba(168,150,130,0.35)" strokeWidth="2" />
              <circle cx="0" cy="0" r="43" fill="#EAC6A4" />
              {/* Soft silver hair swept smoothly back into the bun */}
              <path d="M -43 -6 C -42 -48 10 -52 43 -22 C 47 -10 42 4 36 12 C 30 -6 20 -22 -4 -24 C -24 -25 -34 -18 -43 -6 Z" fill="#EFE7DA" />
              <path d="M -28 -26 Q 6 -44 36 -24" fill="none" stroke="rgba(255,252,244,0.65)" strokeWidth="2.4" strokeLinecap="round" />
              {/* Calm serene closed eye & gentle peaceful smile */}
              <path d="M -30 -2 q 9 6 18 0" fill="none" stroke="#5A3E2C" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M -30 20 q 11 8 22 -1" fill="none" stroke="#7E523A" strokeWidth="3" strokeLinecap="round" />
            </g>
          </g>
        </g>
      </g>

      {/* Soft rising golden warmth dust motes */}
      <circle cx="1180" cy="500" r="420" fill="url(#au_e_glow)" opacity={haloK * 0.55} />
      <Sparkle x={1080} y={320} r={14 * haloK} opacity={haloK} fill="#FFF4DC" />
      <Sparkle x={1380} y={400} r={10 * haloK} opacity={haloK * 0.8} fill="#FFF4DC" />
      <FloatingDust frame={frame} count={32} color="#FFF0C4" />
      <rect x="0" y="880" width="1920" height="200" fill="url(#au_e_sub)" />
    </svg>
  );
};

/* =====================================================================
 * CUT 36 (215.3s - 225.7s): 五张拍立得 —— 高级电影插画风（零诡异笑脸！）
 * 甜(暮色摩天轮) / 苦(深夜黑咖啡台灯) / 怕过哭过(雨夜路灯撑伞) /
 * 大笑过(两个剪影挥仙女棒烟火!) / 认真爱过(夕阳海边牵手剪影!)
 * ===================================================================== */
const PldSweet: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="au_ps_bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FCD09C" />
        <stop offset="68%" stopColor="#F6A27E" />
        <stop offset="100%" stopColor="#9C5852" />
      </linearGradient>
    </defs>
    <rect width="264" height="220" fill="url(#au_ps_bg)" />
    <circle cx="188" cy="76" r="34" fill="#FFF4D2" opacity="0.92" />
    {/* Graceful golden-hour Ferris wheel silhouette */}
    <g transform="translate(106, 124)" stroke="#6E3B3E" fill="none">
      <circle cx="0" cy="0" r="64" strokeWidth="4" />
      <circle cx="0" cy="0" r="46" strokeWidth="1.5" opacity="0.6" />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4;
        return (
          <g key={i}>
            <line x1="0" y1="0" x2={Math.cos(a) * 64} y2={Math.sin(a) * 64} strokeWidth="1.6" />
            <circle cx={Math.cos(a) * 64} cy={Math.sin(a) * 64} r="5.5" fill="#FFE6B4" stroke="#6E3B3E" strokeWidth="1.5" />
          </g>
        );
      })}
      <line x1="-38" y1="96" x2="0" y2="0" strokeWidth="5" />
      <line x1="38" y1="96" x2="0" y2="0" strokeWidth="5" />
    </g>
    <rect y="188" width="264" height="32" fill="#4E2A30" opacity="0.88" />
  </g>
);

const PldBitter: React.FC<{ frame: number }> = ({ frame }) => (
  <g>
    <defs>
      <linearGradient id="au_pb_bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#16223C" />
        <stop offset="100%" stopColor="#0A0F1D" />
      </linearGradient>
      <radialGradient id="au_pb_pool" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFE2A0" stopOpacity="0.48" />
        <stop offset="100%" stopColor="#FFE2A0" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="264" height="220" fill="url(#au_pb_bg)" />
    <path d="M 206 28 A 18 18 0 1 0 214 56 A 14 14 0 1 1 206 28 Z" fill="#F2EAD8" />
    <rect x="0" y="168" width="264" height="52" fill="#181A26" />
    <polygon points="88,68 134,68 196,172 34,172" fill="url(#au_pb_pool)" opacity="0.62" />
    <line x1="48" y1="168" x2="48" y2="62" stroke="#8C7458" strokeWidth="5" />
    <line x1="48" y1="62" x2="108" y2="50" stroke="#8C7458" strokeWidth="5" />
    <path d="M 88 50 L 128 50 L 138 72 L 78 72 Z" fill="#DDA864" />
    <g transform="translate(148, 134)">
      <path d="M -30 0 L 30 0 C 28 28, 18 36, 0 36 C -18 36, -28 28, -30 0 Z" fill="#EAE0CE" />
      <ellipse cx="0" cy="0" rx="30" ry="7" fill="#3B2418" />
      <path d="M 30 6 C 46 6, 46 26, 28 26" fill="none" stroke="#EAE0CE" strokeWidth="5" />
      <SteamPlumes frame={frame} cx={0} cy={-8} spread={14} height={46} color="rgba(255,244,222,0.52)" count={2} />
    </g>
    <text x="132" y="200" textAnchor="middle" fill="rgba(206,220,248,0.5)" fontFamily={FONT_MONO} fontSize="13" letterSpacing="3">
      02:14 · 再撑一下
    </text>
  </g>
);

const PldCry: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="au_pc_bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1B2842" />
        <stop offset="100%" stopColor="#0E1526" />
      </linearGradient>
      <radialGradient id="au_pc_lamp" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFE6B0" stopOpacity="0.65" />
        <stop offset="100%" stopColor="#F0A854" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="264" height="220" fill="url(#au_pc_bg)" />
    {/* Warm rainy streetlamp */}
    <line x1="68" y1="36" x2="68" y2="196" stroke="#222C42" strokeWidth="5" />
    <circle cx="68" cy="40" r="62" fill="url(#au_pc_lamp)" />
    <circle cx="68" cy="40" r="6" fill="#FFF4D2" />
    {Array.from({ length: 16 }, (_, i) => (
      <line key={i} x1={12 + i * 16} y1={(i * 31) % 160} x2={4 + i * 16} y2={((i * 31) % 160) + 28} stroke="rgba(182,212,255,0.28)" strokeWidth="1.6" />
    ))}
    <rect y="180" width="264" height="40" fill="#121828" />
    <ellipse cx="68" cy="196" rx="48" ry="8" fill="url(#au_pc_lamp)" opacity="0.45" />
    {/* Lone dignified silhouette under umbrella */}
    <g transform="translate(158, 182)">
      <path d="M -46 -68 A 46 38 0 0 1 46 -68 Z" fill="#C45C4C" />
      <line x1="0" y1="-68" x2="0" y2="-26" stroke="#E2B87A" strokeWidth="3" />
      <path d="M -16 -6 Q -18 -38 0 -44 Q 18 -38 16 -6 Z" fill="#1B263C" />
      <circle cx="0" cy="-54" r="10" fill="#151D2E" />
    </g>
  </g>
);

/** Replaces the creepy disembodied laughing emoji with TWO FRIENDS holding golden sparklers! */
const PldLaugh: React.FC<{ frame: number }> = ({ frame }) => (
  <g>
    <defs>
      <linearGradient id="au_pl_bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1B223B" />
        <stop offset="68%" stopColor="#463244" />
        <stop offset="100%" stopColor="#7C4E3C" />
      </linearGradient>
      <radialGradient id="au_pl_sp" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFF8DC" stopOpacity="0.95" />
        <stop offset="40%" stopColor="#FFC86A" stopOpacity="0.4" />
        <stop offset="100%" stopColor="#FFC86A" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="264" height="220" fill="url(#au_pl_bg)" />
    {/* Two joyful friends silhouettes leaning in together holding glowing sparklers */}
    <rect y="180" width="264" height="40" fill="#22171D" />
    <g transform="translate(86, 186)">
      <path d="M -24 0 Q -26 -54 0 -64 Q 24 -54 22 0 Z" fill="#2A1D26" />
      <circle cx="-2" cy="-80" r="16" fill="#22171F" />
      <line x1="14" y1="-48" x2="40" y2="-88" stroke="#2A1D26" strokeWidth="8" strokeLinecap="round" />
      <line x1="40" y1="-88" x2="48" y2="-112" stroke="#D8C2A0" strokeWidth="2.5" />
    </g>
    <g transform="translate(178, 186)">
      <path d="M -22 0 Q -24 -56 0 -66 Q 26 -56 24 0 Z" fill="#2E2028" />
      <circle cx="2" cy="-82" r="16" fill="#241820" />
      <line x1="-14" y1="-50" x2="-38" y2="-88" stroke="#2E2028" strokeWidth="8" strokeLinecap="round" />
      <line x1="-38" y1="-88" x2="-42" y2="-112" stroke="#D8C2A0" strokeWidth="2.5" />
    </g>
    {/* Radiant golden sparkler burst between them */}
    <circle cx="134" cy="70" r="56" fill="url(#au_pl_sp)" />
    {Array.from({ length: 12 }, (_, i) => {
      const ang = (i / 12) * Math.PI * 2 + frame * 0.04;
      const len = 18 + (i % 3) * 10;
      return (
        <line
          key={i}
          x1="134"
          y1="70"
          x2={134 + Math.cos(ang) * len}
          y2={70 + Math.sin(ang) * len}
          stroke="#FFF2C6"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      );
    })}
    <circle cx="134" cy="70" r="5" fill="#FFFFFF" />
    <Sparkle x={62} y={48} r={8} fill="#FFE6AE" />
    <Sparkle x={208} y={54} r={10} fill="#FFE6AE" />
  </g>
);

const PldLove: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="au_pv_bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F2BCA2" />
        <stop offset="62%" stopColor="#E6887A" />
        <stop offset="100%" stopColor="#5C303C" />
      </linearGradient>
    </defs>
    <rect width="264" height="220" fill="url(#au_pv_bg)" />
    {/* Low golden sun over calm reflective sunset sea */}
    <circle cx="132" cy="128" r="36" fill="#FFF3CE" opacity="0.92" />
    <rect y="148" width="264" height="72" fill="#6E3A44" opacity="0.78" />
    <ellipse cx="132" cy="166" rx="52" ry="6" fill="#FFE6B0" opacity="0.48" />
    {/* Couple silhouette standing together holding hands by water */}
    <g fill="#2E1A22">
      <path d="M 88 220 Q 86 164 108 156 Q 126 164 126 220 Z" />
      <circle cx="107" cy="140" r="14" />
      <path d="M 138 220 Q 138 158 158 150 Q 178 158 178 220 Z" />
      <circle cx="157" cy="134" r="15" />
      <line x1="120" y1="184" x2="144" y2="184" stroke="#2E1A22" strokeWidth="6" strokeLinecap="round" />
    </g>
    <Sparkle x={64} y={56} r={9} fill="#FFF4E0" />
    <Sparkle x={206} y={68} r={7} fill="#FFF4E0" />
  </g>
);

export const PoeticPolaroidsScene: React.FC<{ ls: number; frame: number }> = ({ ls, frame }) => {
  const cards = [
    { at: 0.35, rot: -5, label: "甜 · 尝过了", node: <PldSweet /> },
    { at: 2.88, rot: 3, label: "苦 · 扛下来了", node: <PldBitter frame={frame} /> },
    { at: 5.35, rot: -3, label: "怕过 · 哭过", node: <PldCry /> },
    { at: 7.3, rot: 4, label: "大笑过", node: <PldLaugh frame={frame} /> },
    { at: 8.85, rot: -2, label: "认真爱过", node: <PldLove /> },
  ];

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(155deg, #FBF0DC 0%, #E7C28D 100%)",
        justifyContent: "center",
        alignItems: "center",
        paddingBottom: 72,
      }}
    >
      <div style={{ display: "flex", flexDirection: "row", gap: 30, alignItems: "center" }}>
        {cards.map((c, i) => {
          const k = tw(ls, c.at, c.at + 0.5, 0, 1, EASE.snap);
          const op = Math.min(1, k * 1.6);
          return (
            <div
              key={i}
              style={{
                width: 300,
                height: 388,
                borderRadius: 12,
                backgroundColor: "#FFFDF9",
                padding: "18px 18px 0 18px",
                boxShadow: "0 28px 65px rgba(88, 52, 22, 0.24)",
                opacity: op,
                translate: `0px ${(1 - k) * 52 + Math.sin(frame * 0.03 + i) * 3}px`,
                scale: `${0.72 + k * 0.28}`,
                rotate: `${c.rot * (1.5 - k * 0.5)}deg`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <div style={{ width: 264, height: 220, borderRadius: 4, overflow: "hidden", backgroundColor: "#20181C" }}>
                <svg width="264" height="220" viewBox="0 0 264 220">
                  {c.node}
                </svg>
              </div>
              <span style={{ fontFamily: FONT_SERIF, fontSize: 27, fontWeight: 700, color: "#4A3626", marginTop: 22, letterSpacing: "0.08em" }}>
                {c.label}
              </span>
            </div>
          );
        })}
      </div>
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <FloatingDust frame={frame} count={30} color="#FFF8D6" />
      </svg>
    </AbsoluteFill>
  );
};
