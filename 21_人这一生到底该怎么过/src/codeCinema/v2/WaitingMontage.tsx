import React from "react";
import { AbsoluteFill, Easing } from "remotion";
import { FloatingDust, SteamPlumes } from "../../cinema/CinemaHelpers";
import { FONT_MONO, FONT_SANS, FONT_SERIF } from "../../fonts";
import { EASE, mix, Sparkle, tw } from "./kit";

/* =====================================================================
 * CUT 04-07 (21.10s -> 27.90s, ls 0.00 -> 6.80s):
 * 四扇一直在等的窗 —— 「等考完试 / 等升了职 / 等攒够钱 / 等忙完这一阵 / 再好好生活」
 *
 * 时间点严格对齐 timeline.ts 字幕气口:
 *   0.00 - 1.45s  (21.10 - 22.55s)  等考完试       深夜台灯书桌 · 刷题卷子 + 红色倒计时翻页
 *   1.45 - 2.65s  (22.55 - 23.75s)  等升了职       写字楼幕墙阶梯 · 职场剪影攀升 + 工牌翻职位
 *   2.65 - 3.75s  (23.75 - 24.85s)  等攒够钱       木桌玻璃存钱罐 · 金币倾泻 + 存款条追着目标跑
 *   3.75 - 5.05s  (24.85 - 26.15s)  等忙完这一阵   深夜 22:47 工位 · 爆满日程表 + 99+ 未读 + 便利贴
 *   5.05 - 6.80s  (26.15 - 27.90s)  再好好生活     拉远定格：四张等字卡片指向暖窗，却盖上「已顺延」
 * ===================================================================== */

const BEAT_TIMES = [
  { key: "exam", label: "等考完试", start: 0.0, end: 1.45 },
  { key: "promo", label: "等升了职", start: 1.45, end: 2.65 },
  { key: "money", label: "等攒够钱", start: 2.65, end: 3.75 },
  { key: "busy", label: "等忙完这一阵", start: 3.75, end: 5.05 },
];

/** Top HUD chapter pill + 4 progress dots (anchors fast montage rhythm cleanly) */
const MontageHud: React.FC<{ activeIdx: number; label: string; isFinale?: boolean }> = ({
  activeIdx,
  label,
  isFinale = false,
}) => {
  return (
    <div
      style={{
        position: "absolute",
        top: 26,
        left: 78,
        right: 78,
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        pointerEvents: "none",
        zIndex: 30,
      }}
    >
      {/* Left compact chapter badge */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 14,
          padding: "10px 22px",
          borderRadius: 999,
          backgroundColor: "rgba(10, 14, 24, 0.72)",
          border: `1.5px solid ${isFinale ? "rgba(248, 198, 126, 0.55)" : "rgba(255, 255, 255, 0.16)"}`,
          boxShadow: "0 12px 30px rgba(0,0,0,0.35)",
        }}
      >
        <div
          style={{
            width: 9,
            height: 9,
            borderRadius: "50%",
            backgroundColor: isFinale ? "#FF8A6B" : "#F8C87A",
            boxShadow: isFinale ? "0 0 12px #FF8A6B" : "0 0 12px #F8C87A",
          }}
        />
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 17,
            letterSpacing: "0.14em",
            color: "rgba(235, 226, 210, 0.72)",
          }}
        >
          {isFinale ? "WAIT LOOP" : `0${activeIdx + 1} / 04`}
        </span>
        <span
          style={{
            width: 1,
            height: 16,
            backgroundColor: "rgba(255,255,255,0.18)",
          }}
        />
        <span
          style={{
            fontFamily: FONT_SANS,
            fontSize: 20,
            fontWeight: 600,
            letterSpacing: "0.08em",
            color: isFinale ? "#FFD8A0" : "#FAF5EA",
          }}
        >
          {label}
        </span>
      </div>

      {/* Right 4-step waiting dots */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 10,
          padding: "12px 20px",
          borderRadius: 999,
          backgroundColor: "rgba(10, 14, 24, 0.62)",
          border: "1px solid rgba(255,255,255,0.12)",
        }}
      >
        {[0, 1, 2, 3].map((i) => {
          const lit = isFinale || i <= activeIdx;
          const current = !isFinale && i === activeIdx;
          return (
            <div
              key={i}
              style={{
                width: current ? 28 : 10,
                height: 10,
                borderRadius: 99,
                backgroundColor: current
                  ? "#F8C87A"
                  : lit
                  ? "rgba(248, 200, 122, 0.52)"
                  : "rgba(255,255,255,0.18)",
                boxShadow: current ? "0 0 12px rgba(248, 200, 122, 0.65)" : undefined,
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

/* =====================================================================
 * BEAT 1 (0.00 - 1.45s): 等考完试 — 深夜台灯书桌、真题试卷、书山与倒计时翻页
 * ===================================================================== */
const ExamBeat: React.FC<{ t: number; frame: number; compact?: boolean }> = ({ t, frame, compact = false }) => {
  const p = Math.min(1, Math.max(0, t / 1.45));
  const days = [30, 18, 9, 3, 1][Math.min(4, Math.floor(p * 4.9))];
  const penDraw = tw(t, 0.12, 0.95, 0, 1, EASE.out);
  const flipPhase = (t * 3.8) % 1;
  const pageFlutter = Math.sin(flipPhase * Math.PI) * 18;
  const bookSway = tw(t, 0, 0.35, 24, 0, EASE.out);

  return (
    <svg
      viewBox={compact ? "0 75 1920 855" : "0 0 1920 1080"}
      preserveAspectRatio={compact ? "xMidYMid slice" : undefined}
      style={{ width: "100%", height: "100%" }}
    >
      <defs>
        <linearGradient id="wm_e_wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0C1322" />
          <stop offset="68%" stopColor="#1A2233" />
          <stop offset="100%" stopColor="#141822" />
        </linearGradient>
        <linearGradient id="wm_e_desk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5B3F2B" />
          <stop offset="18%" stopColor="#462F1F" />
          <stop offset="100%" stopColor="#1C120C" />
        </linearGradient>
        <radialGradient id="wm_e_pool" cx="50%" cy="62%" r="48%">
          <stop offset="0%" stopColor="#FFE1A0" stopOpacity="0.48" />
          <stop offset="48%" stopColor="#D69248" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="wm_e_cone" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#FFF0C4" stopOpacity="0.62" />
          <stop offset="55%" stopColor="#F5BA62" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#F5BA62" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="wm_e_paper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FCF7EC" />
          <stop offset="100%" stopColor="#E6DAC2" />
        </linearGradient>
        <filter id="wm_e_blur" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="20" />
        </filter>
        <filter id="wm_e_shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="18" stdDeviation="16" floodColor="#000000" floodOpacity="0.48" />
        </filter>
      </defs>

      {/* Midnight study room wall */}
      <rect width="1920" height="1080" fill="url(#wm_e_wall)" />

      {/* Left window looking out to midnight blue sky & crescent moon */}
      <g>
        <rect x="88" y="138" width="290" height="390" rx="12" fill="#080E1E" stroke="#2D374D" strokeWidth="10" />
        <line x1="233" y1="138" x2="233" y2="528" stroke="#2D374D" strokeWidth="7" />
        <line x1="88" y1="335" x2="378" y2="335" stroke="#2D374D" strokeWidth="7" />
        {/* Moon & distant lit window dots */}
        <circle cx="164" cy="212" r="24" fill="#FFF0C8" />
        <circle cx="176" cy="204" r="20" fill="#080E1E" />
        {[120, 178, 260, 315].map((bx, i) => (
          <rect key={i} x={bx} y={405 - (i % 2) * 38} width={38} height={118} fill="#111A2E" />
        ))}
        {[[132, 430], [190, 412], [274, 438], [328, 396], [282, 466]].map(([wx, wy], i) => (
          <rect key={i} x={wx} y={wy} width={8} height={10} fill="#F2C87E" opacity={0.45 + (i % 2) * 0.25} />
        ))}
      </g>

      {/* Hanging classic green/brass banker's lamp shade (rendered after cone so light emerges from underside) */}
      <ellipse cx="960" cy="480" rx="680" ry="420" fill="url(#wm_e_pool)" filter="url(#wm_e_blur)" />
      <polygon points="862,150 1058,150 1560,860 360,860" fill="url(#wm_e_cone)" />
      <g>
        <line x1="960" y1="0" x2="960" y2="108" stroke="#4D4234" strokeWidth="5" />
        <rect x="938" y="96" width="44" height="22" rx="6" fill="#C99A52" />
        <path d="M 848 154 C 862 104, 1058 104, 1072 154 Z" fill="#2A5848" stroke="#C99A52" strokeWidth="4" />
        <ellipse cx="960" cy="154" rx="112" ry="15" fill="#FFF2CA" />
      </g>

      {/* Oak study desk surface */}
      <rect x="0" y="640" width="1920" height="440" fill="url(#wm_e_desk)" />
      <line x1="0" y1="640" x2="1920" y2="640" stroke="#8C6545" strokeWidth="4" />
      {/* Subtle warm desk pool */}
      <ellipse cx="960" cy="700" rx="600" ry="120" fill="#FFE0A0" opacity="0.22" filter="url(#wm_e_blur)" />

      {/* LEFT: Tall realistic stack of textbooks & revision binders */}
      <g transform={`translate(185, ${448 + bookSway})`} filter="url(#wm_e_shadow)">
        {[
          { y: 205, w: 300, h: 48, col: "#35536E", spine: "高等数学 · 真题集", tab: "#E86E56" },
          { y: 158, w: 282, h: 46, col: "#7A3B36", spine: "五年模拟 · 冲刺卷", tab: "#F2C46D" },
          { y: 112, w: 268, h: 44, col: "#3C5E49", spine: "英语核心高频词", tab: "#89C2FF" },
          { y: 68, w: 244, h: 42, col: "#8C6335", spine: "错题整理本 (3)", tab: "#FF8B73" },
          { y: 28, w: 224, h: 38, col: "#444C66", spine: "重点复习提纲", tab: "#F8D58A" },
        ].map((b, i) => (
          <g key={i} transform={`translate(${(i % 2 === 0 ? -1 : 1) * 5}, ${b.y})`}>
            <rect x="0" y="0" width={b.w} height={b.h} rx="5" fill={b.col} stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
            {/* Cream page block on right edge */}
            <rect x={b.w - 38} y="4" width="32" height={b.h - 8} rx="2" fill="#EFE4CF" />
            {/* Colored sticky page tab */}
            <rect x={b.w - 10} y="10" width="24" height="14" rx="2" fill={b.tab} />
            <text x="20" y={b.h * 0.65} fill="#F8F2E6" fontFamily={FONT_SANS} fontSize="20" fontWeight="600" letterSpacing="1">
              {b.spine}
            </text>
          </g>
        ))}
      </g>

      {/* CENTER HERO: Printed mock exam paper with bubble grid & red teacher marks */}
      <g transform="translate(595, 290) rotate(-2.5)" filter="url(#wm_e_shadow)">
        <rect x="0" y="0" width="670" height="515" rx="8" fill="url(#wm_e_paper)" />
        {/* Under-sheet stacked edge */}
        <rect x="14" y="14" width="670" height="515" rx="8" fill="#DED1B8" opacity="0.55" style={{ mixBlendMode: "multiply" }} />
        <rect x="0" y="0" width="670" height="515" rx="8" fill="url(#wm_e_paper)" />
        {/* Top red double header bar */}
        <rect x="44" y="34" width="582" height="4" fill="#B94134" />
        <text x="335" y="78" textAnchor="middle" fill="#2B211A" fontFamily={FONT_SERIF} fontSize="34" fontWeight="700" letterSpacing="4">
          全国统一模拟考试卷
        </text>
        <text x="335" y="108" textAnchor="middle" fill="#7D6B5B" fontFamily={FONT_MONO} fontSize="16" letterSpacing="3">
          MOCK EXAM · 姓名: ______ · 考号: 0214-08
        </text>
        <line x1="44" y1="126" x2="626" y2="126" stroke="#CBBCA5" strokeWidth="2" />

        {/* Question lines left column */}
        {[0, 1, 2, 3, 4].map((row) => (
          <g key={row} transform={`translate(52, ${156 + row * 48})`}>
            <text x="0" y="16" fill="#46382E" fontFamily={FONT_MONO} fontSize="18" fontWeight="600">
              {row + 1}.
            </text>
            <rect x="34" y="6" width={235 - (row % 2) * 32} height="9" rx="3" fill="rgba(68,54,44,0.22)" />
            <rect x="34" y="23" width={168 + (row % 3) * 26} height="8" rx="3" fill="rgba(68,54,44,0.14)" />
          </g>
        ))}

        {/* Right column: Realistic A/B/C/D answer bubble sheet */}
        <rect x="372" y="148" width="248" height="248" rx="8" fill="rgba(255,255,255,0.48)" stroke="#CBB9A0" strokeWidth="1.8" />
        <text x="496" y="176" textAnchor="middle" fill="#7D6550" fontFamily={FONT_SANS} fontSize="17" fontWeight="600">
          答题卡涂卡区
        </text>
        {[0, 1, 2, 3, 4, 5].map((r) => {
          const picked = (r * 3 + 1) % 4;
          return (
            <g key={r} transform={`translate(392, ${198 + r * 32})`}>
              <text x="0" y="14" fill="#6E5A49" fontFamily={FONT_MONO} fontSize="14">
                0{r + 1}
              </text>
              {["A", "B", "C", "D"].map((ch, c) => {
                const filled = c === picked && (r < 4 || penDraw > 0.45);
                return (
                  <g key={ch} transform={`translate(${36 + c * 46}, 0)`}>
                    <rect
                      x="0"
                      y="0"
                      width="30"
                      height="16"
                      rx="3"
                      fill={filled ? "#2E2825" : "transparent"}
                      stroke={filled ? "#2E2825" : "#B9A892"}
                      strokeWidth="1.5"
                    />
                    {!filled && (
                      <text x="15" y="12.5" textAnchor="middle" fill="#9E8B74" fontFamily={FONT_MONO} fontSize="11">
                        {ch}
                      </text>
                    )}
                  </g>
                );
              })}
            </g>
          );
        })}

        {/* Animated Red Teacher Circle + Label cleanly centered inside oval */}
        <path
          d="M 454 448 C 446 402, 622 396, 632 444 C 642 492, 466 498, 456 452 Z"
          fill="none"
          stroke="#C83E30"
          strokeWidth="4.5"
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray={100}
          strokeDashoffset={100 - penDraw * 100}
        />
        <text
          x="544"
          y="461"
          textAnchor="middle"
          fill="#C83E30"
          fontFamily={FONT_SERIF}
          fontSize="38"
          fontWeight="700"
          letterSpacing="3"
          opacity={tw(t, 0.35, 0.65, 0, 1)}
          transform="rotate(-5 544 448)"
        >
          等考完
        </text>
        {/* Bottom-left geometry sketch */}
        <polygon points="88,472 178,412 222,472" fill="none" stroke="#5A4B3F" strokeWidth="2.5" opacity="0.65" />
        <line x1="60" y1="472" x2="270" y2="472" stroke="#5A4B3F" strokeWidth="1.8" opacity="0.45" />

        {/* Yellow wooden HB pencil resting cleanly along lower paper */}
        <g transform="translate(242, 452) rotate(-14)">
          <rect x="0" y="0" width="210" height="16" rx="2" fill="#E8A938" stroke="#9B6718" strokeWidth="1.5" />
          <polygon points="210,0 240,8 210,16" fill="#F0D2B0" stroke="#9B6718" strokeWidth="1" />
          <polygon points="230,5.3 240,8 230,10.7" fill="#2A2422" />
          <rect x="-18" y="0" width="18" height="16" rx="2" fill="#D97E7E" />
          <rect x="-6" y="0" width="10" height="16" fill="#B5BDC9" />
        </g>
      </g>

      {/* RIGHT HERO: Iconic Red Tear-Off Countdown Calendar flipping 30 -> 01 */}
      <g transform="translate(1375, 290) rotate(2)" filter="url(#wm_e_shadow)">
        {/* Stand base */}
        <polygon points="10,360 320,360 355,408 -25,408" fill="#2C2019" />
        {/* Calendar body */}
        <rect x="0" y="0" width="330" height="365" rx="16" fill="#FAF4E8" stroke="#D5C6AE" strokeWidth="2" />
        {/* Red top tear strip header */}
        <rect x="0" y="0" width="330" height="92" rx="16" fill="#C83E30" />
        <rect x="0" y="66" width="330" height="26" fill="#C83E30" />
        {/* Binder rings */}
        {[82, 165, 248].map((rx) => (
          <g key={rx}>
            <circle cx={rx} cy="24" r="10" fill="#7D2218" />
            <rect x={rx - 6} y="-14" width="12" height="42" rx="6" fill="#D8DDE8" stroke="#7A8291" strokeWidth="1.5" />
          </g>
        ))}
        <text x="165" y="72" textAnchor="middle" fill="#FFF7EB" fontFamily={FONT_SANS} fontSize="26" fontWeight="700" letterSpacing="4">
          距考试还剩
        </text>
        {/* Big dramatic countdown numeral */}
        <text x="165" y="268" textAnchor="middle" fill="#C83E30" fontFamily={FONT_MONO} fontSize="162" fontWeight="700">
          {String(days).padStart(2, "0")}
        </text>
        <text x="165" y="328" textAnchor="middle" fill="#6E5A48" fontFamily={FONT_SANS} fontSize="28" fontWeight="600" letterSpacing="6">
          天 · 倒计时
        </text>
        {/* Animated fluttering tear-off corner */}
        <path
          d={`M 0 365 L 330 365 L 330 ${365 - pageFlutter * 1.4} Q 165 ${365 + pageFlutter} 0 ${365 - pageFlutter * 0.4} Z`}
          fill="#EDE2CF"
          opacity="0.7"
        />
      </g>

      {/* Steaming dark ceramic mug beside books */}
      <g transform="translate(1690, 718)">
        <ellipse cx="0" cy="70" rx="52" ry="12" fill="rgba(0,0,0,0.45)" />
        <path d="M 38 -8 C 68 -8, 68 38, 38 38" fill="none" stroke="#E0D2BE" strokeWidth="8" strokeLinecap="round" />
        <path d="M -42 -26 L 42 -26 L 34 62 C 32 70, -32 70, -34 62 Z" fill="#32404E" stroke="#53687A" strokeWidth="2.5" />
        <ellipse cx="0" cy="-26" rx="42" ry="9" fill="#6E442A" stroke="#E0D2BE" strokeWidth="2" />
        <SteamPlumes frame={frame} cx={0} cy={-38} spread={18} height={95} color="rgba(255,244,220,0.52)" count={3} />
      </g>

      <FloatingDust frame={frame} count={36} color="#FFE4AA" bounds={{ x0: 420, x1: 1520, y0: 140, y1: 720 }} />
    </svg>
  );
};

/* =====================================================================
 * BEAT 2 (1.45 - 2.65s): 等升了职 — 写字楼玻璃幕墙、金色晋升阶梯、攀升剪影与翻转工牌
 * ===================================================================== */
const PromotionBeat: React.FC<{ t: number; frame: number; compact?: boolean }> = ({ t, frame, compact = false }) => {
  const p = Math.min(1, Math.max(0, t / 1.2));
  const climb = tw(t, 0.0, 1.15, 0, 1, EASE.inOut);
  const titleIdx = Math.min(2, Math.floor(p * 2.95));
  const titles = ["专员", "主管", "经理"];
  const rungs = [
    { x: 240, y: 745, label: "专员", lit: climb >= 0.05 },
    { x: 460, y: 625, label: "主管", lit: climb >= 0.36 },
    { x: 680, y: 505, label: "经理", lit: climb >= 0.68 },
    { x: 900, y: 385, label: "总监", lit: climb >= 0.96 },
  ];
  const personStep = climb * 3;
  const baseIdx = Math.min(2, Math.floor(personStep));
  const stepFrac = personStep - baseIdx;
  const personX = mix(rungs[baseIdx].x + 110, rungs[baseIdx + 1].x + 110, stepFrac);
  const personY = mix(rungs[baseIdx].y - 6, rungs[baseIdx + 1].y - 6, stepFrac) - Math.sin(stepFrac * Math.PI) * 38;
  const bob = 0;
  const floorNum = Math.round(12 + climb * 26);

  return (
    <svg
      viewBox={compact ? "0 75 1920 855" : "0 0 1920 1080"}
      preserveAspectRatio={compact ? "xMidYMid slice" : undefined}
      style={{ width: "100%", height: "100%" }}
    >
      <defs>
        <linearGradient id="wm_p_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#081022" />
          <stop offset="52%" stopColor="#162646" />
          <stop offset="100%" stopColor="#2A2940" />
        </linearGradient>
        <linearGradient id="wm_p_stair" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#2B374E" />
          <stop offset="65%" stopColor="#4F5E78" />
          <stop offset="100%" stopColor="#F5C072" />
        </linearGradient>
        <linearGradient id="wm_p_gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFE5A8" />
          <stop offset="100%" stopColor="#D6923A" />
        </linearGradient>
        <radialGradient id="wm_p_doorGlow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#FFE29E" stopOpacity="0.6" />
          <stop offset="55%" stopColor="#F2A94E" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#F2A94E" stopOpacity="0" />
        </radialGradient>
        <filter id="wm_p_shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="22" stdDeviation="18" floodColor="#000000" floodOpacity="0.55" />
        </filter>
      </defs>

      {/* Twilight skyscraper glass curtain wall backdrop */}
      <rect width="1920" height="1080" fill="url(#wm_p_sky)" />

      {/* Distant city skyline sliding downward as viewer "ascends" */}
      <g transform={`translate(0, ${climb * 120})`}>
        {[40, 165, 310, 480, 650, 840, 1030, 1210, 1390, 1560, 1730].map((bx, i) => {
          const bh = 280 + (i % 4) * 95;
          const by = 820 - bh;
          return (
            <g key={i}>
              <rect x={bx} y={by} width={118} height={bh + 280} fill="#0D1528" opacity="0.72" />
              {Array.from({ length: 8 }, (_, r) => (
                <rect
                  key={r}
                  x={bx + 18 + ((i + r) % 3) * 26}
                  y={by + 28 + r * 34}
                  width={18}
                  height={10}
                  fill="#F5C97E"
                  opacity={0.18 + ((i * r) % 3) * 0.14}
                />
              ))}
            </g>
          );
        })}
      </g>

      {/* Glass curtain wall architectural mullions */}
      {[280, 640, 1000, 1360, 1720].map((gx) => (
        <line key={gx} x1={gx} y1="0" x2={gx} y2="1080" stroke="rgba(165, 196, 245, 0.12)" strokeWidth="4" />
      ))}
      {[270, 540, 810].map((gy) => (
        <line key={gy} x1="0" y1={gy} x2="1920" y2={gy} stroke="rgba(165, 196, 245, 0.08)" strokeWidth="3" />
      ))}

      {/* Subtle golden glow behind top Director glass door */}
      <circle cx="1020" cy="310" r="240" fill="url(#wm_p_doorGlow)" />

      {/* Top Glass Corner Office Door ("总监室 · 下一站") */}
      <g transform="translate(918, 224)" filter="url(#wm_p_shadow)">
        <rect x="0" y="0" width="168" height="162" rx="8" fill="rgba(255, 228, 172, 0.22)" stroke="#F6C87D" strokeWidth="3.5" />
        <line x1="84" y1="0" x2="84" y2="162" stroke="rgba(246,200,125,0.45)" strokeWidth="2.5" />
        <rect x="64" y="84" width="10" height="28" rx="3" fill="#F8D290" />
        <rect x="94" y="84" width="10" height="28" rx="3" fill="#F8D290" />
        <rect x="26" y="-54" width="116" height="32" rx="6" fill="#2A2018" stroke="#F6C87D" strokeWidth="2" />
        <text x="84" y="-32" textAnchor="middle" fill="#FFE0A4" fontFamily={FONT_SANS} fontSize="18" fontWeight="700" letterSpacing="3">
          更高一级
        </text>
      </g>

      {/* Dramatic Ascending Illuminated Career Staircase */}
      <g filter="url(#wm_p_shadow)">
        {rungs.map((r, i) => (
          <g key={i}>
            {/* Vertical pillar beneath step */}
            <rect
              x={r.x}
              y={r.y}
              width="220"
              height={1080 - r.y}
              fill={r.lit ? "#1D2840" : "#121A2B"}
              stroke={r.lit ? "rgba(248, 200, 122, 0.35)" : "rgba(255,255,255,0.08)"}
              strokeWidth="2"
            />
            {/* Glowing golden step tread */}
            <rect
              x={r.x - 4}
              y={r.y - 6}
              width="228"
              height="18"
              rx="4"
              fill={r.lit ? "url(#wm_p_gold)" : "#2D3952"}
            />
            {/* Crisp step title label */}
            <text
              x={r.x + 110}
              y={r.y + 52}
              textAnchor="middle"
              fill={r.lit ? "#FFE2AC" : "rgba(195,212,240,0.45)"}
              fontFamily={FONT_SANS}
              fontSize="30"
              fontWeight="700"
              letterSpacing="5"
            >
              {r.label}
            </text>
            <text
              x={r.x + 110}
              y={r.y + 84}
              textAnchor="middle"
              fill={r.lit ? "rgba(255, 214, 148, 0.65)" : "rgba(170,188,218,0.28)"}
              fontFamily={FONT_MONO}
              fontSize="16"
            >
              LEVEL 0{i + 1}
            </text>
          </g>
        ))}

        {/* Golden sweeping upward trajectory arrow (floating cleanly well above climber) */}
        <path
          d="M 260 518 Q 485 245 872 204"
          fill="none"
          stroke="#FFD488"
          strokeWidth="4.5"
          strokeDasharray="14 10"
          strokeDashoffset={-frame * 2.5}
          opacity="0.62"
        />
        <polygon points="886,202 864,195 868,215" fill="#FFD488" opacity="0.82" />
      </g>

      {/* Stylized climbing office worker silhouette carrying a briefcase */}
      <g transform={`translate(${personX}, ${personY - bob})`}>
        <ellipse cx="0" cy={bob + 2} rx="32" ry="8" fill="rgba(0,0,0,0.45)" />
        {/* Legs mid-stride */}
        <line x1="-8" y1="-58" x2={-22 + Math.sin(t * 15) * 14} y2="0" stroke="#0C111C" strokeWidth="14" strokeLinecap="round" />
        <line x1="8" y1="-58" x2={22 - Math.sin(t * 15) * 14} y2="0" stroke="#151E30" strokeWidth="14" strokeLinecap="round" />
        {/* Tailored suit torso leaning slightly forward */}
        <path d="M -26 -54 L -20 -132 L 22 -134 L 26 -54 Z" fill="#101828" stroke="rgba(255, 214, 148, 0.42)" strokeWidth="2" />
        {/* Red/gold necktie detail */}
        <polygon points="4,-128 12,-128 10,-94 6,-94" fill="#D9724B" />
        {/* Head with golden rim highlight */}
        <circle cx="4" cy="-158" r="22" fill="#131B2D" />
        <path d="M 8 -178 A 20 20 0 0 1 25 -158" fill="none" stroke="#F8C87A" strokeWidth="2.5" strokeLinecap="round" />
        {/* Briefcase in hand */}
        <g transform="translate(28, -68)">
          <rect x="-4" y="-8" width="18" height="10" rx="2" fill="none" stroke="#B88242" strokeWidth="3" />
          <rect x="-18" y="0" width="46" height="32" rx="4" fill="#4A2F1C" stroke="#D9A35E" strokeWidth="2" />
        </g>
      </g>

      {/* RIGHT HERO: Brushed-Metal Hanging Lanyard ID Badge Flipping Titles + Elevator Floor Counter */}
      <g transform="translate(1310, 155)" filter="url(#wm_p_shadow)">
        {/* Woven dark navy lanyard straps */}
        <line x1="120" y1="-160" x2="180" y2="62" stroke="#22365E" strokeWidth="22" />
        <line x1="280" y1="-160" x2="220" y2="62" stroke="#2E4A7D" strokeWidth="22" />
        {/* Metal clip */}
        <rect x="176" y="48" width="48" height="36" rx="6" fill="#C9D2E2" stroke="#6E7A91" strokeWidth="2" />

        {/* Hanging Badge Body gently tilting */}
        <g transform={`translate(200, 82) rotate(${Math.sin(t * 7) * 2.6})`}>
          <rect x="-180" y="0" width="360" height="515" rx="24" fill="#F8F4EC" stroke="#D2C8B8" strokeWidth="3" />
          {/* Top corporate navy band */}
          <rect x="-180" y="0" width="360" height="84" rx="24" fill="#182A4E" />
          <rect x="-180" y="56" width="360" height="28" fill="#182A4E" />
          <text x="0" y="52" textAnchor="middle" fill="#FFE0A4" fontFamily={FONT_MONO} fontSize="22" fontWeight="700" letterSpacing="4">
            CORPORATE PASS
          </text>

          {/* Stylized portrait avatar box with suit collar & tie */}
          <rect x="-64" y="114" width="128" height="128" rx="18" fill="#DCE4F2" stroke="#B8C4DA" strokeWidth="2" />
          <circle cx="0" cy="158" r="23" fill="#46597D" />
          <path d="M -40 226 C -36 190, 36 190, 40 226 Z" fill="#2A3956" />
          <polygon points="-9,192 9,192 0,210" fill="#F8F4EC" />
          <polygon points="-3,198 3,198 5,226 -5,226" fill="#C85C42" />

          {/* Live Upgrading Floor Readout */}
          <g transform="translate(0, 286)">
            <rect x="-92" y="-22" width="184" height="44" rx="22" fill="#FFF1D4" stroke="#E0A64E" strokeWidth="2" />
            <text x="0" y="8" textAnchor="middle" fill="#9E5E1E" fontFamily={FONT_MONO} fontSize="24" fontWeight="700">
              ▲ {floorNum}F ↑
            </text>
          </g>

          {/* Huge Bold Title Badge flipping 专员 -> 主管 -> 经理 */}
          <text x="0" y="388" textAnchor="middle" fill="#192338" fontFamily={FONT_SERIF} fontSize="82" fontWeight="700" letterSpacing="10">
            {titles[titleIdx]}
          </text>
          <text x="0" y="428" textAnchor="middle" fill="#7D889E" fontFamily={FONT_MONO} fontSize="18" letterSpacing="3">
            NEXT: 还要再往上升
          </text>

          {/* Barcode strip at bottom */}
          <g transform="translate(-110, 452)">
            {Array.from({ length: 24 }, (_, i) => (
              <rect
                key={i}
                x={i * 9.5}
                y="0"
                width={i % 3 === 0 ? 5 : 2.5}
                height="32"
                fill="#222938"
                opacity="0.75"
              />
            ))}
          </g>
        </g>
      </g>

      <Sparkle x={1098} y={224} r={18 + Math.sin(frame * 0.2) * 5} opacity={0.85} fill="#FFEAB8" />
    </svg>
  );
};

/* =====================================================================
 * BEAT 3 (2.65 - 3.75s): 等攒够钱 — 木桌透明存钱罐倾泻金币 + 存款进度条追着不断上调的目标跑
 * ===================================================================== */
const SavingsBeat: React.FC<{ t: number; frame: number; compact?: boolean }> = ({ t, frame, compact = false }) => {
  const p = Math.min(1, Math.max(0, t / 1.1));
  const fill = tw(t, 0.0, 1.05, 0.28, 0.72, EASE.out);
  const money = Math.round(mix(186000, 628000, tw(t, 0, 1.05, 0, 1, EASE.out)));
  // The sneaky moving goal post ("等攒够钱... 目标却又涨了一点")
  const goalMove = tw(t, 0.35, 1.05, 0, 1, EASE.inOut);
  const goalLabel = goalMove > 0.65 ? "¥ 2,000,000" : goalMove > 0.28 ? "¥ 1,000,000" : "¥ 500,000";
  const jarLiquidTop = 640 - fill * 280;

  return (
    <svg
      viewBox={compact ? "0 75 1920 855" : "0 0 1920 1080"}
      preserveAspectRatio={compact ? "xMidYMid slice" : undefined}
      style={{ width: "100%", height: "100%" }}
    >
      <defs>
        <radialGradient id="wm_m_bg" cx="42%" cy="46%" r="65%">
          <stop offset="0%" stopColor="#3B291A" />
          <stop offset="60%" stopColor="#1E140E" />
          <stop offset="100%" stopColor="#0D0907" />
        </radialGradient>
        <linearGradient id="wm_m_desk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5D3D24" />
          <stop offset="100%" stopColor="#21140C" />
        </linearGradient>
        <linearGradient id="wm_m_coin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF0B4" />
          <stop offset="50%" stopColor="#F0B548" />
          <stop offset="100%" stopColor="#A66D1A" />
        </linearGradient>
        <linearGradient id="wm_m_glass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(255,255,255,0.28)" />
          <stop offset="22%" stopColor="rgba(255,255,255,0.06)" />
          <stop offset="78%" stopColor="rgba(255,255,255,0.04)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.22)" />
        </linearGradient>
        <clipPath id="wm_m_jarClip">
          <rect x="330" y="330" width="380" height="335" rx="68" />
        </clipPath>
        <filter id="wm_m_shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="24" stdDeviation="20" floodColor="#000000" floodOpacity="0.55" />
        </filter>
      </defs>

      <rect width="1920" height="1080" fill="url(#wm_m_bg)" />
      {/* Warm wooden tabletop */}
      <rect x="0" y="660" width="1920" height="420" fill="url(#wm_m_desk)" />
      <line x1="0" y1="660" x2="1920" y2="660" stroke="#9B6E44" strokeWidth="4" />

      {/* Falling golden coins pouring into the jar */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const cyc = ((t * 2.2 + i * 0.19) % 1);
        const cx = 480 + ((i % 3) - 1) * 34 + Math.sin(i * 2.1) * 14;
        const cy = 115 + cyc * 310;
        const tilt = Math.cos(t * 10 + i) * 0.55 + 0.45;
        return (
          <g key={i} transform={`translate(${cx}, ${cy}) scale(1, ${0.42 + tilt * 0.58})`}>
            <circle cx="0" cy="0" r="24" fill="url(#wm_m_coin)" stroke="#8A5714" strokeWidth="2.5" />
            <rect x="-7" y="-7" width="14" height="14" fill="none" stroke="#8A5714" strokeWidth="2" />
          </g>
        );
      })}

      {/* LEFT HERO: Large tactile transparent glass savings jar filling with golden coins */}
      <g filter="url(#wm_m_shadow)">
        <ellipse cx="520" cy="692" rx="220" ry="30" fill="rgba(0,0,0,0.48)" />
        {/* Jar neck & brass lid collar (open at top) */}
        <rect x="405" y="290" width="230" height="46" rx="12" fill="#2A1F18" stroke="#E0B46E" strokeWidth="3.5" />
        <ellipse cx="520" cy="292" rx="115" ry="18" fill="#18120E" stroke="#F0C882" strokeWidth="3" />

        {/* Glass interior background */}
        <rect x="330" y="330" width="380" height="335" rx="68" fill="rgba(255, 244, 214, 0.08)" />

        {/* Clipped organic pile of gleaming gold coins rising inside jar */}
        <g clipPath="url(#wm_m_jarClip)">
          <rect x="320" y={jarLiquidTop + 14} width="400" height={720 - jarLiquidTop} fill="#3A2511" opacity="0.92" />
          {Array.from({ length: 42 }, (_, i) => {
            const row = Math.floor(i / 6);
            const col = i % 6;
            const jitterX = Math.sin(i * 19.7) * 18;
            const jitterY = Math.cos(i * 11.3) * 8;
            const cx = 368 + col * 58 + (row % 2) * 20 + jitterX;
            const cy = 648 - row * 34 - fill * 36 + jitterY;
            const tilt = Math.sin(i * 7.1) * 11;
            if (cy < jarLiquidTop - 6) return null;
            return (
              <g key={i} transform={`translate(${cx}, ${cy}) rotate(${tilt})`}>
                {/* Coin thickness side rim */}
                <ellipse cx="0" cy="5" rx="33" ry="12" fill="#8A5714" />
                {/* Shiny top gold face */}
                <ellipse cx="0" cy="0" rx="33" ry="12" fill="url(#wm_m_coin)" stroke="#A66B18" strokeWidth="1.5" />
                <ellipse cx="-6" cy="-2" rx="18" ry="5" fill="#FFF6CE" opacity="0.4" />
              </g>
            );
          })}
        </g>

        {/* Glass shell specular reflections & outline */}
        <rect x="330" y="330" width="380" height="335" rx="68" fill="url(#wm_m_glass)" stroke="rgba(255,244,224,0.48)" strokeWidth="4" />
        <path d="M 378 380 C 370 460, 370 540, 384 612" fill="none" stroke="rgba(255,255,255,0.42)" strokeWidth="10" strokeLinecap="round" />
        <path d="M 406 392 C 402 440, 402 490, 408 532" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="5" strokeLinecap="round" />

        {/* Cream stitched label taped to jar front */}
        <rect x="420" y="458" width="200" height="84" rx="10" fill="#FAF2E2" stroke="#C8AE86" strokeWidth="2.5" transform="rotate(-3 520 500)" />
        <text x="520" y="504" textAnchor="middle" fill="#6E441E" fontFamily={FONT_SERIF} fontSize="34" fontWeight="700" letterSpacing="4" transform="rotate(-3 520 500)">
          储蓄罐
        </text>
        <text x="520" y="530" textAnchor="middle" fill="#A07542" fontFamily={FONT_MONO} fontSize="14" letterSpacing="2" transform="rotate(-3 520 500)">
          SAVINGS JAR
        </text>
      </g>

      {/* Stacked neat gold coins in front-left foreground */}
      {[0, 1, 2, 3, 4].map((i) => (
        <ellipse
          key={i}
          cx="265"
          cy={685 - i * 16}
          rx="44"
          ry="13"
          fill="url(#wm_m_coin)"
          stroke="#7A4C10"
          strokeWidth="2"
        />
      ))}

      {/* RIGHT HERO: Realistic Bank Card + Live Savings Gauge + Moving Goal Flag */}
      <g transform="translate(860, 250)" filter="url(#wm_m_shadow)">
        <rect x="0" y="0" width="840" height="440" rx="28" fill="#181512" stroke="rgba(248, 200, 122, 0.34)" strokeWidth="2.5" />
        {/* Sleek top gold card header */}
        <g transform="translate(52, 44)">
          <rect x="0" y="0" width="736" height="42" rx="10" fill="rgba(248, 200, 122, 0.08)" />
          {/* Tiny EMV chip icon */}
          <rect x="16" y="10" width="32" height="22" rx="4" fill="#F0B954" />
          <text x="64" y="28" fill="#F6D7A0" fontFamily={FONT_SANS} fontSize="21" fontWeight="600" letterSpacing="2">
            账户余额 · 距离「攒够钱」
          </text>
          <text x="716" y="28" textAnchor="end" fill="#85E8B4" fontFamily={FONT_MONO} fontSize="19">
            ↑ +¥{Math.round(p * 442000).toLocaleString()}
          </text>
        </g>

        {/* Big crisp tabular savings balance */}
        <text x="54" y="196" fill="#FFF3D6" fontFamily={FONT_MONO} fontSize="92" fontWeight="700" letterSpacing="2">
          ¥ {money.toLocaleString()}
        </text>

        {/* Progress track with MOVING GOAL FLAG */}
        <g transform="translate(54, 248)">
          <rect x="0" y="26" width="732" height="28" rx="14" fill="rgba(255,255,255,0.08)" />
          <rect
            x="0"
            y="26"
            width={Math.max(40, 732 * (0.28 + fill * 0.48))}
            height="28"
            rx="14"
            fill="url(#wm_m_coin)"
          />
          {/* Moving dashed goal flagpole nudging right ("总是差一点") */}
          <g transform={`translate(${410 + goalMove * 225}, -14)`}>
            <line x1="0" y1="0" x2="0" y2="86" stroke="#FF7E66" strokeWidth="4" strokeDasharray="7 5" />
            <rect x="-106" y="-28" width="212" height="38" rx="9" fill="#B94134" />
            <text x="0" y="-3" textAnchor="middle" fill="#FFF6EC" fontFamily={FONT_MONO} fontSize="18" fontWeight="700">
              目标 {goalLabel}
            </text>
          </g>
          <text x="0" y="88" fill="rgba(240, 224, 198, 0.56)" fontFamily={FONT_SANS} fontSize="20">
            等攒到这一笔，目标线却又往后挪了一格
          </text>
        </g>

        {/* Relatable expense chips */}
        <g transform="translate(54, 368)">
          {["首付 / 房贷", "结婚 / 育儿", "父母养老", "安全感"].map((tag, i) => (
            <g key={tag} transform={`translate(${i * 184}, 0)`}>
              <rect x="0" y="0" width="166" height="44" rx="10" fill="rgba(255,255,255,0.05)" stroke="rgba(248,200,122,0.22)" strokeWidth="1.5" />
              <text x="83" y="29" textAnchor="middle" fill="rgba(246, 226, 192, 0.8)" fontFamily={FONT_SANS} fontSize="19">
                {tag}
              </text>
            </g>
          ))}
        </g>
      </g>

      <Sparkle x={520} y={248} r={18 + Math.sin(frame * 0.25) * 6} opacity={0.9} fill="#FFEFA8" />
      <FloatingDust frame={frame} count={32} color="#FFE09C" bounds={{ x0: 220, x1: 860, y0: 140, y1: 680 }} />
    </svg>
  );
};

/* =====================================================================
 * BEAT 4 (3.75 - 5.05s): 等忙完这一阵 — 深夜 22:47 工位：爆满日程表 + 99+ 未读 + 便利贴 + 飞转时钟
 * ===================================================================== */
const BusyBeat: React.FC<{ t: number; frame: number; compact?: boolean }> = ({ t, compact = false }) => {
  const p = Math.min(1, Math.max(0, t / 1.3));
  const unread = Math.min(99, Math.round(12 + p * 87));
  const clockMin = 22 * 60 + 15 + p * 98; // 22:15 -> 23:53
  const minDeg = ((clockMin % 60) / 60) * 360;
  const hrDeg = ((clockMin % 720) / 720) * 360;
  const dispHr = String(Math.floor(clockMin / 60) % 24).padStart(2, "0");
  const dispMin = String(Math.floor(clockMin % 60)).padStart(2, "0");

  const calEvents = [
    { idx: 0, label: "早会", col: "#D95F4C" },
    { idx: 1, label: "评审", col: "#E09A3E" },
    { idx: 2, label: "DDL", col: "#C83E30" },
    { idx: 3, label: "加班", col: "#D95F4C" },
    { idx: 4, label: "联调", col: "#4E78B8" },
    { idx: 5, label: "汇报", col: "#E09A3E" },
    { idx: 6, label: "改版", col: "#D95F4C" },
    { idx: 7, label: "复盘", col: "#4E78B8" },
    { idx: 8, label: "上线", col: "#C83E30" },
    { idx: 9, label: "急!", col: "#C83E30" },
    { idx: 10, label: "会议", col: "#E09A3E" },
    { idx: 11, label: "出差", col: "#4E78B8" },
    { idx: 12, label: "加班", col: "#D95F4C" },
    { idx: 13, label: "通宵", col: "#C83E30" },
    { idx: 14, label: "再改", col: "#E09A3E" },
  ];

  return (
    <svg
      viewBox={compact ? "0 75 1920 855" : "0 0 1920 1080"}
      preserveAspectRatio={compact ? "xMidYMid slice" : undefined}
      style={{ width: "100%", height: "100%" }}
    >
      <defs>
        <linearGradient id="wm_b_bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0C111E" />
          <stop offset="55%" stopColor="#141926" />
          <stop offset="100%" stopColor="#241517" />
        </linearGradient>
        <radialGradient id="wm_b_redGlow" cx="70%" cy="35%" r="48%">
          <stop offset="0%" stopColor="#FF6B52" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#FF6B52" stopOpacity="0" />
        </radialGradient>
        <filter id="wm_b_shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="20" stdDeviation="16" floodColor="#000000" floodOpacity="0.52" />
        </filter>
      </defs>

      <rect width="1920" height="1080" fill="url(#wm_b_bg)" />
      <rect width="1920" height="1080" fill="url(#wm_b_redGlow)" />

      {/* LEFT: Glowing Overtime Laptop with Exploding 99+ Red Badge & Chat Overload */}
      <g transform="translate(115, 290)" filter="url(#wm_b_shadow)">
        <rect x="0" y="0" width="560" height="390" rx="22" fill="#23293A" stroke="rgba(255,255,255,0.16)" strokeWidth="3" />
        <rect x="18" y="18" width="524" height="340" rx="12" fill="#101522" />
        {/* Top app bar */}
        <rect x="18" y="18" width="524" height="46" rx="12" fill="#1A2236" />
        <circle cx="44" cy="41" r="7" fill="#FF5F56" />
        <circle cx="68" cy="41" r="7" fill="#FFBD2E" />
        <circle cx="92" cy="41" r="7" fill="#27C93F" />
        <text x="280" y="47" textAnchor="middle" fill="rgba(218,228,248,0.7)" fontFamily={FONT_MONO} fontSize="16">
          工作消息 · {dispHr}:{dispMin}
        </text>
        {/* Incoming rapid urgent messages */}
        {[
          { at: 0.0, who: "老板", txt: "明早九点把最终版发群里" },
          { at: 0.25, who: "甲方", txt: "这里再微调一下，辛苦今晚赶" },
          { at: 0.5, who: "同事", txt: "紧急评审会拉你了，快进" },
        ].map((m, i) => {
          const op = tw(t, m.at, m.at + 0.18, 0, 1, EASE.out);
          return (
            <g key={i} transform={`translate(38, ${88 + i * 86})`} opacity={op}>
              <rect x="0" y="0" width="484" height="68" rx="12" fill="#1B2438" stroke="rgba(255,120,100,0.28)" strokeWidth="1.5" />
              <rect x="14" y="16" width="58" height="34" rx="7" fill="#C84636" />
              <text x="43" y="39" textAnchor="middle" fill="#FFF" fontFamily={FONT_SANS} fontSize="17" fontWeight="700">
                {m.who}
              </text>
              <text x="88" y="42" fill="#EEF3FC" fontFamily={FONT_SANS} fontSize="22">
                {m.txt}
              </text>
            </g>
          );
        })}
        {/* Laptop base lip */}
        <rect x="-32" y="390" width="624" height="20" rx="10" fill="#2E3648" />
        {/* Huge pulsing red 99+ unread notification badge */}
        <g transform={`translate(548, 8) scale(${0.92 + Math.sin(t * 14) * 0.08})`}>
          <circle cx="0" cy="0" r="46" fill="#D93D30" stroke="#FFF2EE" strokeWidth="4" />
          <text x="0" y="11" textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_MONO} fontSize="34" fontWeight="700">
            {unread >= 99 ? "99+" : unread}
          </text>
        </g>
      </g>

      {/* CENTER HERO: Completely Packed Wall/Desk Calendar Grid (zero empty days!) */}
      <g transform="translate(740, 210)" filter="url(#wm_b_shadow)">
        <rect x="0" y="0" width="760" height="535" rx="20" fill="#FAF4E8" />
        <rect x="0" y="0" width="760" height="84" rx="20" fill="#2B3242" />
        <rect x="0" y="60" width="760" height="24" fill="#2B3242" />
        <text x="42" y="54" fill="#FFF6EA" fontFamily={FONT_SERIF} fontSize="34" fontWeight="700" letterSpacing="4">
          本月日程 · 已排满
        </text>
        <text x="720" y="52" textAnchor="end" fill="#FF8C75" fontFamily={FONT_MONO} fontSize="22" fontWeight="700">
          FREE DAYS: 0
        </text>

        {/* Weekday header */}
        {["一", "二", "三", "四", "五"].map((d, i) => (
          <text key={d} x={94 + i * 144} y="122" textAnchor="middle" fill="#6E6359" fontFamily={FONT_SANS} fontSize="20" fontWeight="600">
            周{d}
          </text>
        ))}

        {/* 5x3 grid filling up rapidly with colorful urgent blocks */}
        {calEvents.map((ev, i) => {
          const col = i % 5;
          const row = Math.floor(i / 5);
          const popAt = i * 0.055;
          const k = tw(t, popAt, popAt + 0.16, 0, 1, EASE.snap);
          return (
            <g key={i} transform={`translate(${26 + col * 144}, ${142 + row * 124})`}>
              <rect x="0" y="0" width="132" height="110" rx="10" fill="#EDE4D4" stroke="#D2C6B0" strokeWidth="1.5" />
              <text x="12" y="24" fill="#8A7B6B" fontFamily={FONT_MONO} fontSize="15">
                {String(i + 10)}
              </text>
              {/* Event stamp popping in */}
              <g transform={`translate(66, 66) scale(${k})`} opacity={k}>
                <rect x="-56" y="-26" width="112" height="52" rx="8" fill={ev.col} />
                <text x="0" y="10" textAnchor="middle" fill="#FFFDF9" fontFamily={FONT_SANS} fontSize="24" fontWeight="700" letterSpacing="2">
                  {ev.label}
                </text>
              </g>
            </g>
          );
        })}
      </g>

      {/* RIGHT: Spinning Late-Night Office Clock (22:15 -> 23:53) + Tilted Post-it Notes */}
      <g transform="translate(1670, 320)" filter="url(#wm_b_shadow)">
        <circle cx="0" cy="0" r="118" fill="#FAF6EE" stroke="#363B4B" strokeWidth="14" />
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i * 30 * Math.PI) / 180;
          return (
            <line
              key={i}
              x1={Math.cos(a) * 84}
              y1={Math.sin(a) * 84}
              x2={Math.cos(a) * 98}
              y2={Math.sin(a) * 98}
              stroke="#2A2F3D"
              strokeWidth={i % 3 === 0 ? 5 : 2.5}
              strokeLinecap="round"
            />
          );
        })}
        <g transform={`rotate(${hrDeg})`}>
          <line x1="0" y1="8" x2="0" y2="-52" stroke="#1E232E" strokeWidth="8" strokeLinecap="round" />
        </g>
        <g transform={`rotate(${minDeg})`}>
          <line x1="0" y1="10" x2="0" y2="-78" stroke="#C83E30" strokeWidth="5" strokeLinecap="round" />
        </g>
        <circle cx="0" cy="0" r="9" fill="#C83E30" />
        <text x="0" y="160" textAnchor="middle" fill="#FFAB96" fontFamily={FONT_MONO} fontSize="24" fontWeight="700">
          {dispHr}:{dispMin}
        </text>
      </g>

      {/* Tilted Yellow & Coral Sticky Notes */}
      <g transform={`translate(1545, 520) rotate(-6) scale(${tw(t, 0.25, 0.45, 0.6, 1, EASE.snap)})`} filter="url(#wm_b_shadow)">
        <rect x="0" y="0" width="248" height="118" rx="4" fill="#FBE178" />
        <rect x="0" y="0" width="248" height="22" fill="#E8C952" />
        <text x="124" y="68" textAnchor="middle" fill="#463512" fontFamily={FONT_SANS} fontSize="25" fontWeight="700">
          再忙完这一阵
        </text>
        <text x="124" y="98" textAnchor="middle" fill="#7D5E22" fontFamily={FONT_SANS} fontSize="18">
          已顺延 14 次
        </text>
      </g>
      <g transform={`translate(1560, 668) rotate(5) scale(${tw(t, 0.48, 0.68, 0.6, 1, EASE.snap)})`} filter="url(#wm_b_shadow)">
        <rect x="0" y="0" width="236" height="92" rx="4" fill="#FFA48E" />
        <text x="118" y="56" textAnchor="middle" fill="#4E1C14" fontFamily={FONT_SANS} fontSize="25" fontWeight="700">
          今晚最后一版！
        </text>
      </g>
    </svg>
  );
};

/* =====================================================================
 * Center Warm Arched Window Payoff Overlay ("好好生活 · 已顺延")
 * Blooms directly over the 2x2 unified grid at ls = 5.05s ("再好好生活")
 * ===================================================================== */
const FinaleWindowCard: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const enter = tw(t, 0, 0.36, 0, 1, Easing.bezier(0.22, 1, 0.36, 1));
  const stampOp = tw(t, 0.44, 0.56, 0, 1, EASE.out);
  const stampScale = tw(t, 0.44, 0.68, 1.72, 1, EASE.snap);
  const drift = tw(t, 0.58, 1.65, 0, 22, EASE.inOut);

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        paddingBottom: 68,
        pointerEvents: "none",
        zIndex: 25,
      }}
    >
      {/* Subtle warm radial bloom connecting all 4 excuses to the center window */}
      <div
        style={{
          position: "absolute",
          width: 780,
          height: 620,
          borderRadius: "50%",
          background: "radial-gradient(ellipse, rgba(255, 200, 120, 0.36) 0%, rgba(255, 168, 86, 0.08) 46%, transparent 72%)",
          opacity: enter,
        }}
      />

      <div
        style={{
          position: "relative",
          width: 446,
          height: 468,
          borderRadius: 30,
          padding: 12,
          background: "linear-gradient(145deg, #FFE4A8 0%, #C9823C 55%, #5C3A20 100%)",
          boxShadow: "0 36px 100px rgba(0, 0, 0, 0.72), 0 0 85px rgba(255, 190, 102, 0.34)",
          opacity: enter,
          scale: `${0.84 + enter * 0.16}`,
          translate: `0px ${(1 - enter) * 28 - drift * 0.25}px`,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: 21,
            overflow: "hidden",
            background: "linear-gradient(180deg, #FDEBC4 0%, #F4BC78 58%, #B56E42 100%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "32px 24px 30px 24px",
            position: "relative",
          }}
        >
          {/* Cozy sunlit arched window looking out at sunset hills & steaming bowl on sill */}
          <svg width="286" height="222" viewBox="0 0 268 210">
            <defs>
              <linearGradient id="wm_fin_sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E69E76" />
                <stop offset="58%" stopColor="#FCD492" />
                <stop offset="100%" stopColor="#FFF1CA" />
              </linearGradient>
              <clipPath id="wm_fin_arch">
                <path d="M 38 148 L 38 78 A 96 68 0 0 1 230 78 L 230 148 Z" />
              </clipPath>
            </defs>
            <g clipPath="url(#wm_fin_arch)">
              <rect x="38" y="10" width="192" height="142" fill="url(#wm_fin_sky)" />
              <circle cx="134" cy="116" r="30" fill="#FFFBE8" opacity="0.92" />
              <path d="M 30 124 Q 90 100 146 118 T 240 112 L 240 154 L 30 154 Z" fill="#C47D4E" opacity="0.58" />
              <path d="M 30 136 Q 110 120 184 134 T 240 130 L 240 154 L 30 154 Z" fill="#8C512D" opacity="0.72" />
              <line x1="134" y1="10" x2="134" y2="148" stroke="rgba(110, 66, 34, 0.3)" strokeWidth="4" />
              <line x1="38" y1="96" x2="230" y2="96" stroke="rgba(110, 66, 34, 0.25)" strokeWidth="3.5" />
            </g>
            <path d="M 38 148 L 38 78 A 96 68 0 0 1 230 78 L 230 148 Z" fill="none" stroke="#8C542C" strokeWidth="6" />
            <rect x="20" y="146" width="228" height="18" rx="6" fill="#7D4926" />
            <g transform="translate(134, 152)">
              <ellipse cx="0" cy="40" rx="52" ry="9" fill="rgba(78,42,16,0.3)" />
              <path d="M -38 8 Q 0 -14 38 8 Z" fill="#FFFDF8" />
              <path d="M -46 6 C -46 34, -26 42, 0 42 C 26 42, 46 34, 46 6 Z" fill="#CE6B38" stroke="#6E351A" strokeWidth="2.5" />
              <line x1="-58" y1="12" x2="22" y2="-10" stroke="#5C361C" strokeWidth="4" strokeLinecap="round" />
              <SteamPlumes frame={frame} cx={0} cy={-6} spread={20} height={46} color="rgba(255, 250, 234, 0.78)" count={3} />
            </g>
          </svg>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <span style={{ fontFamily: FONT_SERIF, fontSize: 52, fontWeight: 700, color: "#3A2212", letterSpacing: "0.08em" }}>
              好好生活
            </span>
            <span style={{ fontFamily: FONT_SANS, fontSize: 21, fontWeight: 600, color: "rgba(74, 42, 18, 0.74)" }}>
              热饭 · 晚风 · 不赶时间
            </span>
          </div>

          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: "rgba(22, 18, 20, 0.16)",
              opacity: stampOp,
              pointerEvents: "none",
            }}
          />
        </div>

        {/* Authentic Semi-Translucent Red Ink Rubber Stamp: 已顺延 · 以后再说 */}
        {stampOp > 0.01 && (
          <div
            style={{
              position: "absolute",
              top: "42%",
              left: "50%",
              transform: `translate(-50%, -50%) rotate(-8deg) scale(${stampScale})`,
              opacity: stampOp * 0.96,
              padding: "9px 22px",
              borderRadius: 11,
              border: "4px solid #C83428",
              backgroundColor: "rgba(255, 246, 234, 0.78)",
              boxShadow: "0 14px 36px rgba(0,0,0,0.34)",
              whiteSpace: "nowrap",
            }}
          >
            <div
              style={{
                border: "1.5px dashed rgba(200, 52, 40, 0.55)",
                borderRadius: 6,
                padding: "3px 10px",
              }}
            >
              <span
                style={{
                  fontFamily: FONT_SERIF,
                  fontSize: 32,
                  fontWeight: 700,
                  color: "#B92C20",
                  letterSpacing: "0.09em",
                }}
              >
                已顺延 · 以后再说
              </span>
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/* =====================================================================
 * Unified Single-Page 2x2 Progressive Waiting Board (上排两个 + 下排两个)
 * Zero jarring full-screen jumps — each excuse smoothly reveals & stays visible,
 * then "好好生活" blooms over the center intersection and gets stamped "已顺延".
 * ===================================================================== */
export const WaitingMontageScene: React.FC<{ ls: number; frame: number }> = ({ ls, frame }) => {
  // Determine active chapter for HUD
  let activeIdx = 0;
  let hudLabel = BEAT_TIMES[0].label;
  let isFinale = false;
  if (ls >= 5.05) {
    activeIdx = 3;
    hudLabel = "再好好生活？";
    isFinale = true;
  } else if (ls >= 3.75) {
    activeIdx = 3;
    hudLabel = BEAT_TIMES[3].label;
  } else if (ls >= 2.65) {
    activeIdx = 2;
    hudLabel = BEAT_TIMES[2].label;
  } else if (ls >= 1.45) {
    activeIdx = 1;
    hudLabel = BEAT_TIMES[1].label;
  }

  const finaleDim = tw(ls, 5.0, 5.45, 0, 1, EASE.out);
  const gridScale = 1 - finaleDim * 0.035;

  const panels: Array<{
    idx: number;
    key: string;
    label: string;
    sub: string;
    start: number;
    accent: string;
    render: (t: number) => React.ReactNode;
  }> = [
    {
      idx: 0,
      key: "exam",
      label: "等考完试",
      sub: "倒计时 30 → 01",
      start: 0.0,
      accent: "#E86E56",
      render: (t) => <ExamBeat t={t} frame={frame} compact />,
    },
    {
      idx: 1,
      key: "promo",
      label: "等升了职",
      sub: "专员 → 主管 → 经理",
      start: 1.45,
      accent: "#72A8F4",
      render: (t) => <PromotionBeat t={t} frame={frame} compact />,
    },
    {
      idx: 2,
      key: "money",
      label: "等攒够钱",
      sub: "目标又往后挪了一格",
      start: 2.65,
      accent: "#F4C268",
      render: (t) => <SavingsBeat t={t} frame={frame} compact />,
    },
    {
      idx: 3,
      key: "busy",
      label: "等忙完这一阵",
      sub: "日程已排满 · 99+ 未读",
      start: 3.75,
      accent: "#FF7F68",
      render: (t) => <BusyBeat t={t} frame={frame} compact />,
    },
  ];

  const renderPanel = (p: (typeof panels)[number]) => {
    // Card 0 starts smoothly visible right from ls=0 so Frame 1 feels calm and immediate
    const rawIn = p.idx === 0 ? tw(ls, 0.0, 0.34, 0.25, 1, Easing.bezier(0.22, 1, 0.36, 1)) : tw(ls, p.start - 0.06, p.start + 0.38, 0, 1, Easing.bezier(0.22, 1, 0.36, 1));
    const shown = ls >= p.start - 0.06;
    const isActive = !isFinale && activeIdx === p.idx;
    const localT = Math.max(0, ls - p.start);
    // Keep previously revealed panels crisp & readable, gently dimming focus to the newest one
    const panelBrightness = isFinale ? 0.42 : isActive ? 1.0 : 0.86;

    return (
      <div
        key={p.key}
        style={{
          width: 868,
          height: 406,
          borderRadius: 24,
          position: "relative",
          overflow: "hidden",
          backgroundColor: "#0D121D",
          border: shown
            ? `2px solid ${isActive ? `${p.accent}CC` : "rgba(255,255,255,0.14)"}`
            : "1.5px dashed rgba(175, 195, 232, 0.16)",
          boxShadow:
            shown && isActive
              ? `0 22px 58px rgba(0,0,0,0.58), 0 0 38px ${p.accent}33`
              : shown
              ? "0 18px 46px rgba(0,0,0,0.48)"
              : "none",
        }}
      >
        {/* Subtle blueprint placeholder visible before this quadrant appears */}
        {!shown && (
          <AbsoluteFill
            style={{
              justifyContent: "center",
              alignItems: "center",
              gap: 10,
              background:
                "linear-gradient(145deg, rgba(255,255,255,0.025) 0%, rgba(10,14,24,0.35) 100%)",
            }}
          >
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 40,
                fontWeight: 700,
                color: "rgba(182, 198, 228, 0.14)",
                letterSpacing: "0.14em",
              }}
            >
              0{p.idx + 1}
            </span>
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 18,
                color: "rgba(182, 198, 228, 0.22)",
                letterSpacing: "0.24em",
              }}
            >
              下一件事 · 待出现
            </span>
          </AbsoluteFill>
        )}

        {/* Progressively revealed full illustrated scene */}
        {shown && (
          <div
            style={{
              width: "100%",
              height: "100%",
              opacity: rawIn,
              scale: `${0.94 + rawIn * 0.06}`,
              translate: `0px ${(1 - rawIn) * 18}px`,
              filter: `brightness(${panelBrightness})`,
              position: "relative",
            }}
          >
            {p.render(localT)}

            {/* Soft top vignette strip so panel title tag reads razor-sharp */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: 82,
                background:
                  "linear-gradient(180deg, rgba(6, 9, 16, 0.72) 0%, rgba(6, 9, 16, 0) 100%)",
                pointerEvents: "none",
              }}
            />

            {/* Crisp compact corner label pill anchored cleanly inside each quadrant */}
            <div
              style={{
                position: "absolute",
                top: 14,
                left: 16,
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 8,
                padding: "5px 14px",
                borderRadius: 999,
                backgroundColor: "rgba(9, 13, 22, 0.8)",
                border: `1.5px solid ${isActive ? `${p.accent}B0` : "rgba(255,255,255,0.16)"}`,
                boxShadow: "0 8px 20px rgba(0,0,0,0.38)",
              }}
            >
              <div
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  backgroundColor: p.accent,
                  boxShadow: isActive ? `0 0 10px ${p.accent}` : undefined,
                }}
              />
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 13,
                  color: "rgba(225, 218, 204, 0.65)",
                }}
              >
                0{p.idx + 1}
              </span>
              <span
                style={{
                  fontFamily: FONT_SERIF,
                  fontSize: 19,
                  fontWeight: 700,
                  color: "#FAF5EC",
                  letterSpacing: "0.06em",
                }}
              >
                {p.label}
              </span>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse at 50% 42%, #141C2E 0%, #090D16 64%, #05070C 100%)",
        overflow: "hidden",
      }}
    >
      {/* Subtle architectural grid lines framing the unified waiting page */}
      <svg
        viewBox="0 0 1920 1080"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          opacity: 0.32,
        }}
      >
        <line x1="960" y1="88" x2="960" y2="918" stroke="rgba(248, 204, 132, 0.25)" strokeWidth="1.5" strokeDasharray="6 10" />
        <line x1="78" y1="504" x2="1842" y2="504" stroke="rgba(248, 204, 132, 0.25)" strokeWidth="1.5" strokeDasharray="6 10" />
      </svg>

      {/* Clean Unified 2x2 Page: 上排两个 + 下排两个 */}
      <div
        style={{
          position: "absolute",
          top: 86,
          left: 78,
          right: 78,
          display: "flex",
          flexDirection: "column",
          gap: 24,
          scale: `${gridScale}`,
          transformOrigin: "center center",
        }}
      >
        {/* Top Row: 等考完试 | 等升了职 */}
        <div style={{ display: "flex", flexDirection: "row", gap: 28 }}>
          {renderPanel(panels[0])}
          {renderPanel(panels[1])}
        </div>
        {/* Bottom Row: 等攒够钱 | 等忙完这一阵 */}
        <div style={{ display: "flex", flexDirection: "row", gap: 28 }}>
          {renderPanel(panels[2])}
          {renderPanel(panels[3])}
        </div>
      </div>

      {/* Center Warm Window Payoff blooming right at ls = 5.05s ("再好好生活") */}
      {ls >= 5.0 && <FinaleWindowCard t={Math.max(0, ls - 5.02)} frame={frame} />}

      {/* Compact top chapter pill & 4-step waiting dots */}
      <MontageHud activeIdx={activeIdx} label={hudLabel} isFinale={isFinale} />
    </AbsoluteFill>
  );
};
