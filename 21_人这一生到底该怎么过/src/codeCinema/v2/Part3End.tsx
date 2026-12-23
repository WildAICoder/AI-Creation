import React from "react";
import { AbsoluteFill } from "remotion";
import { FloatingDust, SteamPlumes } from "../../cinema/CinemaHelpers";
import { FONT_MONO, FONT_SANS, FONT_SERIF } from "../../fonts";
import { ProceduralSunsetSky } from "../ProceduralCanvas";
import { EASE, keys, mix, rnd, Sparkle, SvgChip, tw } from "./kit";

/* =====================================================================
 * CUT 34 (195.6s - 206.0s): 衡量这一生值不值得的天平
 * "到了最后 / 衡量这一生值不值得的 / 从来不是账户上剩了多少零 /
 *  也不是别人嘴里怎么评价你"
 * 0-4.5s 空天平轻晃，"这一生"放进左盘；
 * 4.6s 金币与"¥1,268,000"压进右盘 → 右盘沉下去，随后一串"0"飘散，余额归零；
 * 7.55s 别人的评价("有出息""混得一般"…)砸进右盘 → 右盘又沉又抖，随即一个个破成烟；
 * 9.3s 后右盘轻了，天平向左缓缓落定，左盘那一点暖光亮起来——值。
 * ===================================================================== */
export const ScaleScene: React.FC<{ ls: number; frame: number }> = ({ ls, frame }) => {
  const angle = keys(ls, [
    [0, 0],
    [2.2, 0],
    [3.6, 0],
    [4.6, 0],
    [5.65, 15],
    [6.75, 15],
    [7.4, 4.5],
    [7.55, 4.5],
    [8.5, 16],
    [8.72, 16],
    [9.3, 13],
    [9.68, -9],
    [10.6, -9],
  ]);
  const jitter = ls > 7.58 && ls < 8.74 ? Math.sin(ls * 36) * 0.7 : 0;
  const th = ((angle + jitter) * Math.PI) / 180;
  const PX = 960;
  const PY = 340;
  const L = 310;
  const lx = PX - L * Math.cos(th);
  const ly = PY - L * Math.sin(th);
  const rx = PX + L * Math.cos(th);
  const ry = PY + L * Math.sin(th);
  const lPanY = ly + 200;
  const rPanY = ry + 200;

  const titleK = tw(ls, 0.85, 1.4, 0, 1);
  const heartK = tw(ls, 2.25, 2.7, 0, 1, EASE.snap);
  const extreme = tw(ls, 9.4, 10.2, 0, 1, EASE.out);

  // 金币
  const coins = Array.from({ length: 18 }, (_, i) => {
    const t0 = 4.6 + i * 0.05;
    if (ls < t0) return null;
    const p = Math.min(1, (ls - t0) / 0.42);
    const row = Math.floor(i / 5);
    const col = i % 5;
    const tx = rx + (col - 2) * 34 + (row % 2 ? 16 : 0);
    const ty = rPanY + 42 - row * 20;
    const sx = 1500 + rnd(i, 51) * 170;
    const sy = -40 - rnd(i, 52) * 80;
    const x = mix(sx, tx, p);
    const y = mix(sy, ty, p * p);
    const fade = 1 - tw(ls, 7.34, 7.58, 0, 1);
    return (
      <g key={i} opacity={Math.min(1, p * 8) * fade} transform={`translate(${x} ${y})`}>
        <ellipse rx="21" ry="19" fill="#F2C463" stroke="#A8752A" strokeWidth="3" />
        <ellipse rx="14" ry="12.5" fill="none" stroke="rgba(120,74,20,0.4)" strokeWidth="2" />
        <text y="7" textAnchor="middle" fill="#6E4414" fontFamily={FONT_SERIF} fontSize="21" fontWeight={800}>
          {i % 2 === 0 ? "¥" : "0"}
        </text>
      </g>
    );
  });

  // 飘散的"0"
  const zeros = Array.from({ length: 11 }, (_, j) => {
    const t0 = 6.52 + j * 0.06;
    const zt = (ls - t0) / 0.9;
    if (zt <= 0 || zt >= 1) return null;
    const zx = rx + (rnd(j, 53) - 0.5) * 160 + Math.sin(zt * 5 + j) * 16;
    const zy = rPanY + 40 - zt * 230;
    return (
      <text
        key={j}
        x={zx}
        y={zy}
        textAnchor="middle"
        fill="#FFE2AE"
        fontFamily={FONT_MONO}
        fontSize={30 + (j % 3) * 8}
        fontWeight={700}
        opacity={Math.sin(zt * Math.PI) * 0.9}
      >
        0
      </text>
    );
  });

  const numK = tw(ls, 4.62, 4.95, 0, 1) * (1 - tw(ls, 7.12, 7.5, 0, 1));
  const balVal = Math.round(tw(ls, 4.62, 6.35, 0, 1, EASE.out) * 1268000);

  // 别人的评价气泡
  const bubbles = [
    { t: "有出息", dx: -56, dy: 10, t0: 7.6, tp: 8.62 },
    { t: "混得一般", dx: 52, dy: 10, t0: 7.76, tp: 8.68 },
    { t: "别人家孩子", dx: 0, dy: -26, t0: 7.92, tp: 8.74 },
    { t: "也就那样", dx: -52, dy: 40, t0: 8.08, tp: 8.8 },
    { t: "白活了", dx: 48, dy: 40, t0: 8.24, tp: 8.86 },
  ];

  const labelLeftK = tw(ls, 2.25, 2.7, 0, 1);
  const labelMoneyK = tw(ls, 4.6, 4.95, 0, 1) * (1 - tw(ls, 7.25, 7.6, 0, 1));
  const labelJudgK = tw(ls, 7.55, 7.85, 0, 1) * (1 - tw(ls, 9.2, 9.55, 0, 1));

  return (
    <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
      <defs>
        <radialGradient id="v2_c34_bg" cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor="#151D30" />
          <stop offset="70%" stopColor="#0A0E18" />
          <stop offset="100%" stopColor="#06080E" />
        </radialGradient>
        <radialGradient id="v2_c34_heart" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFD9A6" stopOpacity="0.65" />
          <stop offset="60%" stopColor="#F4A85C" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#F4A85C" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="v2_c34_metal" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8A7048" />
          <stop offset="50%" stopColor="#F2D9A4" />
          <stop offset="100%" stopColor="#7A6038" />
        </linearGradient>
        <linearGradient id="v2_c34_pan" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C99C60" />
          <stop offset="100%" stopColor="#6E4E2A" />
        </linearGradient>
      </defs>
      <rect width="1920" height="1080" fill="url(#v2_c34_bg)" />
      {/* Grounded dark walnut study desk supporting the brass balance scale */}
      <rect x="0" y="924" width="1920" height="156" fill="#18120F" />
      <line x1="0" y1="924" x2="1920" y2="924" stroke="rgba(232,188,124,0.18)" strokeWidth="2" />
      <ellipse cx="960" cy="930" rx="620" ry="38" fill="rgba(0,0,0,0.52)" />
      {/* 暖光收尾 */}
      <circle cx={lx} cy={lPanY - 20} r={300 + extreme * 120} fill="url(#v2_c34_heart)" opacity={extreme * 0.75} />
      <rect width="1920" height="1080" fill="#FFB466" opacity={extreme * 0.07} />

      {/* 标题 */}
      <text x="960" y="100" textAnchor="middle" fill="rgba(206,218,242,0.62)" fontFamily={FONT_SERIF} fontSize="30" letterSpacing="10" opacity={titleK}>
        衡量 · 这一生值不值得
      </text>

      {/* 底座与立柱 */}
      <path d="M 860 930 L 890 872 L 1030 872 L 1060 930 Z" fill="#3A2E22" />
      <rect x="948" y="344" width="24" height="532" rx="10" fill="url(#v2_c34_metal)" />
      <rect x="930" y="840" width="60" height="34" rx="10" fill="#4A3A2A" />
      <circle cx="960" cy="340" r="34" fill="#2A2218" stroke="#C9A86A" strokeWidth="5" />
      <circle cx="960" cy="340" r="10" fill="#F2D9A4" />
      <polygon points="960,292 984,340 936,340" fill="#C9A86A" />

      {/* 横梁 */}
      <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="#8A6E44" strokeWidth="18" strokeLinecap="round" />
      <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="#E7C78E" strokeWidth="6" strokeLinecap="round" />

      {/* 左盘：这一生 */}
      <g>
        <line x1={lx} y1={ly} x2={lx - 88} y2={lPanY - 48} stroke="#C9A86A" strokeWidth="3.5" />
        <line x1={lx} y1={ly} x2={lx + 88} y2={lPanY - 48} stroke="#C9A86A" strokeWidth="3.5" />
        <path d={`M ${lx - 118} ${lPanY - 48} Q ${lx} ${lPanY + 34} ${lx + 118} ${lPanY - 48} Z`} fill="url(#v2_c34_pan)" stroke="#E7C78E" strokeWidth="3" />
        <ellipse cx={lx} cy={lPanY - 48} rx="118" ry="16" fill="#3A2A1A" opacity="0.6" />
        {heartK > 0.01 && (
          <g transform={`translate(${lx} ${lPanY - 36}) scale(${heartK * (1.25 + 0.06 * Math.sin(frame * 0.12) + extreme * 0.12)})`}>
            <circle r="70" fill="url(#v2_c34_heart)" opacity={0.6 + extreme * 0.4} />
            <path d="M 0 20 C -34 -6, -26 -40, 0 -20 C 26 -40, 34 -6, 0 20 Z" fill="#FFB472" stroke="#FFE4BE" strokeWidth="2.5" />
            <path d="M -10 -8 q 8 -12 18 -10" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}
        <SvgChip x={lx} y={lPanY + 100} text="这一生" size={26} opacity={labelLeftK} fg="#FFE2B4" bg="rgba(34, 22, 12, 0.85)" border="rgba(248, 196, 120, 0.55)" />
      </g>

      {/* 右盘：钱 / 评价 */}
      <g>
        <line x1={rx} y1={ry} x2={rx - 88} y2={rPanY - 48} stroke="#C9A86A" strokeWidth="3.5" />
        <line x1={rx} y1={ry} x2={rx + 88} y2={rPanY - 48} stroke="#C9A86A" strokeWidth="3.5" />
        <path d={`M ${rx - 118} ${rPanY - 48} Q ${rx} ${rPanY + 34} ${rx + 118} ${rPanY - 48} Z`} fill="url(#v2_c34_pan)" stroke="#E7C78E" strokeWidth="3" />
        <ellipse cx={rx} cy={rPanY - 48} rx="118" ry="16" fill="#3A2A1A" opacity="0.6" />
        {extreme < 0.9 && (
          <text x={rx} y={rPanY - 34} textAnchor="middle" fill="rgba(220,230,248,0.28)" fontFamily={FONT_SERIF} fontSize="26" letterSpacing="4" opacity={(1 - labelLeftK) * (1 - extreme) + 0.01}>
            ？
          </text>
        )}
        {coins}
        {zeros}

        {/* 评价气泡 */}
        {bubbles.map((b, i) => {
          const p = Math.min(1, Math.max(0, (ls - b.t0) / 0.34));
          if (p <= 0) return null;
          const pe = p < 1 ? EASE.out(p) : 1;
          const popK = tw(ls, b.tp, b.tp + 0.3, 0, 1, EASE.out);
          if (popK >= 1) return null;
          const tx = rx + b.dx * 0.78;
          const ty = rPanY - 10 + b.dy;
          const sx = 1560 + i * 24;
          const sy = 60;
          const x = mix(sx, tx, pe);
          const y = mix(sy, ty, pe);
          const w = b.t.length * 19 + 30;
          return (
            <g key={i} opacity={Math.min(1, p * 5) * (1 - popK)} transform={`translate(${x} ${y}) scale(${(0.7 + 0.3 * pe) * (1 + popK * 0.3)})`}>
              <rect x={-w / 2} y="-21" width={w} height="42" rx="21" fill="rgba(24, 34, 54, 0.94)" stroke="rgba(150,180,230,0.55)" strokeWidth="2" />
              <text y="7" textAnchor="middle" fill="#D6E2F8" fontFamily={FONT_SANS} fontSize="20">
                {b.t}
              </text>
              {popK > 0.05 &&
                [0, 1, 2].map((k) => {
                  const a = (k / 3) * Math.PI * 2 + i;
                  return (
                    <circle
                      key={k}
                      cx={Math.cos(a) * (26 + popK * 34)}
                      cy={Math.sin(a) * (18 + popK * 22)}
                      r={7 * (1 - popK) + 2}
                      fill="rgba(200,216,244,0.5)"
                    />
                  );
                })}
            </g>
          );
        })}

        <SvgChip x={rx} y={rPanY + 100} text="账户余额" size={26} opacity={labelMoneyK} fg="#FFE2B4" bg="rgba(34, 22, 12, 0.85)" border="rgba(248, 196, 120, 0.55)" />
        <SvgChip x={rx} y={rPanY + 100} text="别人的评价" size={26} opacity={labelJudgK} fg="#D6E2F8" bg="rgba(16, 24, 40, 0.86)" border="rgba(150, 180, 230, 0.5)" />
      </g>

      {/* 余额数字 */}
      {numK > 0.01 && (
        <g transform="translate(1576 238)" opacity={numK}>
          <rect x="-150" y="-38" width="300" height="76" rx="20" fill="rgba(20, 16, 12, 0.82)" stroke="rgba(248, 196, 120, 0.4)" strokeWidth="1.6" />
          <text y="-4" textAnchor="middle" fill="rgba(220,228,244,0.55)" fontFamily={FONT_MONO} fontSize="15" letterSpacing="3">
            SAVINGS · 账户余额
          </text>
          <text y="26" textAnchor="middle" fill="#FFDCA0" fontFamily={FONT_MONO} fontSize="27" fontWeight="600">
            ¥ {balVal.toLocaleString()}
          </text>
        </g>
      )}

      {/* 收尾小星点 */}
      <Sparkle x={lx - 60} y={lPanY - 80} r={18 * extreme * (0.8 + 0.2 * Math.sin(frame * 0.12))} opacity={extreme} fill="#FFF0C8" />
      <Sparkle x={lx + 84} y={lPanY - 26} r={11 * extreme} opacity={extreme} fill="#FFF0C8" />
    </svg>
  );
};

/* =====================================================================
 * CUT 35 (206.0s - 215.3s): 老了以后，某个晒着太阳的下午
 * "而是老了以后 / 某个晒着太阳的下午 / 你闭上眼睛回想这辈子 / 能平平静静地对自己说一句"
 * 叠在金色百叶窗光束上：左边是亮着暖光的窗，摇椅上的白发老人盖着毯子闭眼晒太阳，
 * 茶杯冒着热气，猫睡在脚边；3.7s 起记忆像琥珀色的小光球从她身边升起。
 * ===================================================================== */
export const OldAfternoonOverlay: React.FC<{ ls: number; frame: number }> = ({ ls, frame }) => {
  const elderK = tw(ls, 0.1, 1.5, 0, 1, EASE.out);
  const rock = Math.sin(frame * 0.045) * 1.3;
  const breathe = Math.sin(frame * 0.055) * 3;
  const haloK = tw(ls, 6.15, 8.8, 0, 1, EASE.out);
  const catBreath = 1 + Math.sin(frame * 0.06) * 0.025;

  const orbs = [
    { g: 0, dx: -40, rise: 250, sx: -480, sway: 1 },
    { g: 1, dx: 20, rise: 300, sx: -380, sway: -1 },
    { g: 2, dx: -60, rise: 210, sx: -560, sway: 1 },
    { g: 3, dx: 30, rise: 270, sx: -320, sway: -1 },
    { g: 4, dx: 0, rise: 340, sx: -430, sway: 1 },
    { g: 0, dx: -20, rise: 190, sx: -250, sway: -1 },
    { g: 2, dx: 40, rise: 240, sx: -600, sway: 1 },
    { g: 1, dx: -30, rise: 330, sx: -520, sway: -1 },
    { g: 4, dx: 10, rise: 280, sx: -360, sway: 1 },
  ];

  return (
    <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
      <defs>
        <radialGradient id="v2_c35_amber" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE2AE" stopOpacity="0.6" />
          <stop offset="55%" stopColor="#F4B264" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#F4B264" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="v2_c35_glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF8E4" />
          <stop offset="100%" stopColor="#FFE2A8" />
        </linearGradient>
        <linearGradient id="v2_c35_floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(90, 52, 22, 0.46)" />
          <stop offset="100%" stopColor="rgba(56, 30, 12, 0.78)" />
        </linearGradient>
      </defs>

      {/* 地板与房间暗角 */}
      <rect x="0" y="880" width="1920" height="200" fill="url(#v2_c35_floor)" />

      {/* 左边的窗 */}
      <g>
        <rect x="84" y="96" width="470" height="716" rx="6" fill="url(#v2_c35_glass)" opacity="0.9" />
        {/* 窗外叶影 */}
        {[
          [150, 210, 120, "#C9A24A"],
          [340, 170, 140, "#B8964A"],
          [460, 300, 110, "#D9B45A"],
          [210, 380, 100, "#9AA24E"],
          [400, 470, 120, "#C9A24A"],
          [130, 560, 90, "#B08A44"],
        ].map(([cx, cy, r, col], i) => (
          <circle key={i} cx={cx as number} cy={cy as number} r={r as number} fill={col as string} opacity="0.55" />
        ))}
        <rect x="84" y="96" width="470" height="716" rx="6" fill="none" stroke="#3E2616" strokeWidth="20" />
        <line x1="319" y1="96" x2="319" y2="812" stroke="#3E2616" strokeWidth="12" />
        <line x1="84" y1="430" x2="554" y2="430" stroke="#3E2616" strokeWidth="12" />
        <rect x="56" y="806" width="526" height="24" rx="6" fill="#3A2414" />
        {/* 窗边光晕 */}
        <circle cx="320" cy="450" r="440" fill="url(#v2_c35_amber)" opacity="0.5" />
      </g>

      {/* 边桌 + 热茶 */}
      <g transform="translate(712 716)">
        <ellipse cx="0" cy="0" rx="76" ry="17" fill="#5A381E" stroke="#9A6A3A" strokeWidth="3" />
        <rect x="-8" y="10" width="16" height="180" fill="#4A2C16" />
        <ellipse cx="0" cy="194" rx="56" ry="12" fill="#4A2C16" />
        <ellipse cx="0" cy="-4" rx="46" ry="11" fill="#F2E6D2" />
        <path d="M -30 -28 L 30 -28 C 30 -6, 18 2, 0 2 C -18 2, -30 -6, -30 -28 Z" fill="#FAF2E4" stroke="#B6804A" strokeWidth="3" />
        <ellipse cx="0" cy="-28" rx="30" ry="8" fill="#D98B3E" />
        <SteamPlumes frame={frame} cx={0} cy={-38} spread={14} height={120} color="rgba(255, 250, 232, 0.7)" count={4} />
      </g>

      {/* 摇椅上的老人 */}
      <g opacity={elderK} transform={`translate(1210 ${900 + (1 - elderK) * 26})`}>
        <ellipse cx="0" cy="4" rx="230" ry="26" fill="rgba(40, 20, 8, 0.4)" />
        {/* 摇椅 */}
        <g transform={`rotate(${rock} 60 -20)`}>
          <path d="M -196 -8 Q -20 54 196 -12" fill="none" stroke="#3E2616" strokeWidth="15" strokeLinecap="round" />
          <line x1="-118" y1="-232" x2="-150" y2="-40" stroke="#3E2616" strokeWidth="18" strokeLinecap="round" />
          <line x1="98" y1="-232" x2="136" y2="-40" stroke="#3E2616" strokeWidth="18" strokeLinecap="round" />
          <rect x="-132" y="-254" width="240" height="26" rx="10" fill="#4A2C16" />
          <path d="M 72 -544 L 134 -242 L 64 -242 L 22 -544 Z" fill="#4A2C16" />
          <line x1="46" y1="-500" x2="92" y2="-500" stroke="rgba(160, 110, 60, 0.35)" strokeWidth="6" />
          <line x1="56" y1="-420" x2="104" y2="-420" stroke="rgba(160, 110, 60, 0.35)" strokeWidth="6" />
          <rect x="-158" y="-358" width="240" height="18" rx="9" fill="#5A381E" />
          <line x1="60" y1="-342" x2="74" y2="-252" stroke="#4A2C16" strokeWidth="14" strokeLinecap="round" />

          {/* 老人 */}
          <g transform={`translate(0 ${breathe})`}>
            {/* 脚凳上的脚 */}
            <line x1="-168" y1="-200" x2="-196" y2="-96" stroke="#6A4630" strokeWidth="30" strokeLinecap="round" />
            <ellipse cx="-208" cy="-84" rx="40" ry="15" fill="#3A2418" />
            <ellipse cx="-166" cy="-76" rx="37" ry="14" fill="#46301F" />
            {/* 毯子 */}
            <path d="M -132 -272 Q -10 -316 88 -272 L 98 -196 Q -10 -166 -146 -204 Z" fill="#B0683E" />
            <path d="M -110 -258 Q -10 -292 76 -258" fill="none" stroke="rgba(255, 220, 170, 0.28)" strokeWidth="4" strokeDasharray="14 10" />
            {/* 开衫 */}
            <path d="M -80 -262 C -98 -386, -60 -470, 4 -474 C 70 -470, 96 -390, 86 -262 Z" fill="#7A5232" />
            <path d="M -64 -278 C -90 -372, -64 -446, -14 -466" fill="none" stroke="rgba(255, 226, 176, 0.6)" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M -6 -466 L -2 -270" fill="none" stroke="rgba(60, 34, 18, 0.35)" strokeWidth="4" />
            {/* 交叠的手 */}
            <ellipse cx="-58" cy="-284" rx="26" ry="14" fill="#E7BE98" />
            <ellipse cx="-30" cy="-276" rx="22" ry="12" fill="#DEB38C" />
            {/* 头 */}
            <circle cx="-16" cy="-516" r="43" fill="#EAC6A4" />
            <path d="M -60 -520 C -64 -568, 8 -584, 36 -550 C 14 -558, -30 -554, -60 -520 Z" fill="#F4EBDD" />
            <circle cx="34" cy="-554" r="23" fill="#EFE4D4" />
            <path d="M -46 -520 q 12 -8 26 -2" fill="none" stroke="#C9A684" strokeWidth="4" strokeLinecap="round" />
            <path d="M -42 -508 q 9 6 18 0" fill="none" stroke="#5A3E2C" strokeWidth="4" strokeLinecap="round" />
            <path d="M -40 -480 q 13 11 26 -2" fill="none" stroke="#8A5A44" strokeWidth="4" strokeLinecap="round" />
            <path d="M -34 -462 q 14 7 30 -2" fill="none" stroke="rgba(138, 90, 68, 0.45)" strokeWidth="2.5" strokeLinecap="round" />
          </g>
          {/* 脚凳 */}
          <rect x="-364" y="-80" width="190" height="24" rx="9" fill="#4A2C16" />
          <line x1="-346" y1="-56" x2="-356" y2="-4" stroke="#3E2616" strokeWidth="14" strokeLinecap="round" />
          <line x1="-196" y1="-56" x2="-186" y2="-4" stroke="#3E2616" strokeWidth="14" strokeLinecap="round" />
        </g>
      </g>

      {/* 脚边打盹的猫 */}
      <g transform="translate(820 912)">
        <ellipse cx="0" cy="4" rx="72" ry="12" fill="rgba(40,20,8,0.36)" />
        <g transform={`scale(1 ${catBreath})`}>
          <ellipse cx="0" cy="-28" rx="64" ry="32" fill="#3E2A1C" />
          <circle cx="-52" cy="-40" r="24" fill="#3E2A1C" />
          <path d="M -72 -56 L -66 -80 L -50 -62 Z" fill="#3E2A1C" />
          <path d="M -42 -62 L -30 -82 L -24 -58 Z" fill="#3E2A1C" />
          <path d="M -60 -42 q 6 5 12 0" fill="none" stroke="rgba(255, 214, 150, 0.7)" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 58 -18 C 90 -10, 96 -40, 76 -46" fill="none" stroke="#3E2A1C" strokeWidth="12" strokeLinecap="round" />
        </g>
      </g>

      {/* 记忆光球：从老人身边飘向窗外 */}
      {orbs.map((o, i) => {
        const delay = 3.85 + i * 0.2;
        const t = (ls - delay) / 2.9;
        if (t <= 0 || t >= 1) return null;
        const ox = 1196 + o.dx + o.sx * t + Math.sin(t * 5 + i) * 22 * o.sway;
        const oy = 392 - o.rise * t - 90 * t * t;
        const op = Math.sin(t * Math.PI) * 0.82;
        const r = 20 + (i % 3) * 6;
        return (
          <g key={i} transform={`translate(${ox} ${oy})`} opacity={op}>
            <circle r={r + 14} fill="url(#v2_c35_amber)" />
            <circle r={r} fill="rgba(255, 232, 188, 0.34)" stroke="rgba(255, 238, 204, 0.75)" strokeWidth="2" />
            {/* 记忆里的小图形 */}
            {o.g === 0 && (
              <path d="M 0 8 C -13 -3, -9 -16, 0 -8 C 9 -16, 13 -3, 0 8 Z" fill="#FFE7BC" />
            )}
            {o.g === 1 && (
              <g fill="#FFE7BC">
                <polygon points="0,-13 14,0 9,0 9,11 -9,11 -9,0 -14,0" />
              </g>
            )}
            {o.g === 2 && (
              <path d="M 0 -12 Q 3 -3 12 0 Q 3 3 0 12 Q -3 3 -12 0 Q -3 -3 0 -12 Z" fill="#FFE7BC" />
            )}
            {o.g === 3 && (
              <g fill="none" stroke="#FFE7BC" strokeWidth="2.6" strokeLinecap="round">
                <line x1="-12" y1="8" x2="12" y2="-10" />
                <polygon points="0,-13 13,-2 0,10 -13,-2" fill="rgba(255,231,188,0.4)" stroke="#FFE7BC" strokeWidth="2" />
              </g>
            )}
            {o.g === 4 && (
              <g fill="#FFE7BC">
                <circle cx="-6" cy="0" r="5" />
                <circle cx="7" cy="0" r="5" />
                <rect x="-4" y="-8" width="2.6" height="8" />
                <rect x="9" y="-8" width="2.6" height="8" />
                <rect x="-4" y="-8" width="16" height="2.6" />
              </g>
            )}
          </g>
        );
      })}

      {/* 平静的光晕 */}
      <circle cx="1160" cy="520" r="430" fill="url(#v2_c35_amber)" opacity={haloK * 0.6} />
      <Sparkle x={1110} y={300} r={14 * haloK * (0.8 + 0.2 * Math.sin(frame * 0.1))} opacity={haloK} fill="#FFF4DC" />
      <Sparkle x={1420} y={380} r={10 * haloK} opacity={haloK * 0.8} fill="#FFF4DC" />

      <FloatingDust frame={frame} count={34} color="#FFF0C4" />
    </svg>
  );
};

/* =====================================================================
 * CUT 37 (225.7s - 240.8s): 金色海面前，一个人一步一步走完
 * "这一趟不好走 / 但我没闭着眼糊弄过去 / 我是睁着眼 / 踩着地 / 一步一步 /
 *  自己走完的 / 如果能这样 / 这一生 / 就值了"
 * 叠在金色海面程序背景上：一个迎着光的背影沿着海岸往前走，每一步都落在实地、
 * 留下发光的脚印；走到尽头停下、抬头，"就值了"时整片海亮起来。
 * 返回 { overlay, warmth }，warmth 传给 ProceduralGoldenSea 提亮太阳。
 * ===================================================================== */
export const seaWalkerWarmth = (ls: number): number =>
  keys(ls, [
    [10.05, 0],
    [11.25, 0.45],
    [12.6, 0.75],
    [12.95, 0.9],
    [14.6, 1],
  ]);

const walkerX = (t: number): number => {
  const p = Math.min(1, Math.max(0, (t - 0.25) / 12.1));
  const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
  return 400 + (760 * 0.55 * p + 760 * 0.45 * e);
};

export const SeaWalkerOverlay: React.FC<{ ls: number; frame: number }> = ({ ls, frame }) => {
  const warmth = seaWalkerWarmth(ls);
  const t = Math.min(1, Math.max(0, (ls - 0.25) / 12.1));
  const walking = ls > 0.25 && ls < 12.35;
  const x = walkerX(ls);
  const phase = ls * 5.7;
  const bob = walking ? -Math.abs(Math.sin(phase)) * 6 : Math.sin(frame * 0.05) * 1.5;
  const headUp = tw(ls, 11.55, 12.5, 0, 1, EASE.out);
  const feetY = 930 - 30 * t;
  const stepTimes = Array.from({ length: 26 }, (_, i) => 0.25 + i * 0.5).filter((st) => st <= Math.min(ls, 12.4));
  const steps = stepTimes.map((st, i) => ({ st, i }));

  return (
    <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
      <defs>
        <radialGradient id="v2_c37_bloom" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF6DC" stopOpacity="0.85" />
          <stop offset="38%" stopColor="#FFD48E" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#FFD48E" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="v2_c37_print" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF2CE" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#FFC97E" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="v2_c37_figure" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1A110C" />
          <stop offset="70%" stopColor="#241710" />
          <stop offset="100%" stopColor="#3A2414" />
        </linearGradient>
      </defs>

      {/* 太阳绽放 */}
      <circle cx="960" cy="548" r={230 + warmth * 320} fill="url(#v2_c37_bloom)" opacity={warmth * 0.9} />

      {/* 每一步的脚印与落地涟漪 */}
      {steps.map(({ st, i }) => {
        const stT = Math.min(1, Math.max(0, (st - 0.25) / 12.1));
        const px = walkerX(st) + (i % 2 === 0 ? -10 : 12);
        const py = 930 - 30 * stT + 22 + (i % 2 === 0 ? -5 : 6);
        const age = ls - st;
        const appear = Math.min(1, age * 6);
        const paintFade = 1 - tw(ls, 13.0, 15.6, 0, 1) * 0.4;
        const sc = 0.78 + ((px - 400) / 760) * 0.24;
        return (
          <g key={i} transform={`translate(${px} ${py}) scale(${sc})`} opacity={appear * paintFade}>
            {/* 脚印的暖光小坑 */}
            <ellipse cx="0" cy="0" rx="42" ry="14" fill="url(#v2_c37_print)" opacity="0.55" />
            {/* 前脚掌 */}
            <path d="M 4 -1 C 14 -9, 30 -8, 34 0 C 30 8, 14 9, 4 1 Z" fill="#FFE9BC" opacity="0.88" />
            {/* 后跟 */}
            <ellipse cx="-16" cy="1" rx="10" ry="6.5" fill="#FFE4B2" opacity="0.74" />
            <path d="M 4 -1 C 14 -9, 30 -8, 34 0" fill="none" stroke="rgba(120, 74, 30, 0.4)" strokeWidth="2" />
            {age < 0.55 && (
              <ellipse
                cx="4"
                cy="2"
                rx={26 + age * 100}
                ry={8 + age * 28}
                fill="none"
                stroke="rgba(255, 234, 190, 0.75)"
                strokeWidth={3.5 * (1 - age / 0.55)}
                opacity={1 - age / 0.55}
              />
            )}
          </g>
        );
      })}

      {/* 走完这一趟的人 */}
      <g opacity={tw(ls, 0.25, 0.8, 0, 1)} transform={`translate(${x} ${feetY + bob}) scale(1.22)`}>
        {/* 影子被身后的夕阳拉长 */}
        <ellipse cx="-66" cy="4" rx="84" ry="10" fill="rgba(20, 10, 6, 0.4)" />
        {/* 后摆的手臂 */}
        <line x1="2" y1="-150" x2={walking ? 2 - Math.sin(phase) * 26 : -6} y2="-112" stroke="#241710" strokeWidth="15" strokeLinecap="round" />
        {/* 腿 */}
        <line x1="-6" y1="-94" x2={walking ? Math.sin(phase) * 38 : -20} y2="-6" stroke="#1F140E" strokeWidth="24" strokeLinecap="round" />
        <line x1="6" y1="-94" x2={walking ? -Math.sin(phase) * 38 : 20} y2="-6" stroke="#180F0B" strokeWidth="24" strokeLinecap="round" />
        <ellipse cx={walking ? Math.sin(phase) * 38 + 9 : -12} cy="-4" rx="19" ry="8" fill="#130C08" />
        <ellipse cx={walking ? -Math.sin(phase) * 38 + 9 : 28} cy="-4" rx="19" ry="8" fill="#130C08" />
        {/* 大衣 */}
        <path d="M -30 -88 C -38 -136, -32 -168, 2 -176 C 34 -170, 40 -134, 30 -88 Z" fill="#221610" />
        {/* 头：越接近尽头越抬起 */}
        <g transform={`rotate(${-headUp * 10} 8 -176)`}>
          <circle cx="8" cy="-198" r="27" fill="#1A110C" />
          <path d="M -16 -204 C -14 -228, 30 -232, 36 -206 C 22 -218, -2 -218, -16 -204 Z" fill="#140D09" />
          <path d="M 14 -224 C 30 -218, 38 -200, 34 -184" fill="none" stroke="rgba(255, 216, 156, 0.75)" strokeWidth="3.5" strokeLinecap="round" />
        </g>
        {/* 迎光的轮廓线 */}
        <path d="M 28 -166 C 38 -140, 36 -110, 28 -90" fill="none" stroke="rgba(255, 216, 156, 0.68)" strokeWidth="3.5" strokeLinecap="round" />
        {/* 摆动的前臂 */}
        <line x1="14" y1="-150" x2={walking ? 24 + Math.sin(phase) * 26 : 24} y2="-112" stroke="#2C1B12" strokeWidth="15" strokeLinecap="round" />
        {/* 被风吹起的两条围巾尾巴 */}
        <path
          d={`M -4 -172 q -36 ${-4 + Math.sin(phase * 0.9) * 7} -72 ${6 + Math.sin(phase * 0.7) * 5}`}
          fill="none"
          stroke="#A65A38"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d={`M -6 -164 q -30 ${8 + Math.sin(phase * 0.8 + 1) * 6} -58 ${18 + Math.sin(phase * 0.6) * 4}`}
          fill="none"
          stroke="#8A4A2E"
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.88"
        />
        {/* 围巾绕颈 */}
        <path d="M -18 -176 Q 4 -164 26 -176 L 26 -164 Q 4 -152 -20 -164 Z" fill="#B4623A" />
      </g>

      {/* 走到尽头：光落在他身上 */}
      {warmth > 0.01 &&
        [0, 1, 2, 3, 4, 5].map((i) => {
          const t0 = i / 6;
          const yy = 760 - ((ls * 26 + i * 70) % 300);
          const xx = 960 + (rnd(i, 97) - 0.5) * 620;
          return (
            <path
              key={i}
              d="M 0 -10 Q 2.5 -2 8 0 Q 2.5 2 0 10 Q -2.5 2 -8 0 Q -2.5 -2 0 -10 Z"
              fill="#FFF4D2"
              opacity={Math.sin(Math.min(1, Math.max(0, (yy - 460) / 300)) * Math.PI) * 0.7 * warmth}
              transform={`translate(${xx} ${yy}) scale(${1 + t0})`}
            />
          );
        })}
      <rect width="1920" height="1080" fill="#FFC276" opacity={warmth * 0.08} />
    </svg>
  );
};

/* =====================================================================
 * CUT 39 (252.2s - 269.8s): 最温柔的提醒 —— 心跳线变成晨光，窗边的人伸了个懒腰
 * "却用最温柔的方式 / 提醒了我们 / 该怎么好好活着" + 钢琴尾奏
 * 0-4s 金色心跳由尖锐慢慢松成平缓的呼吸波；6.2s 起晨光漫上来，
 * 窗框里太阳升起、鸟飞过，一个背影在窗前伸展开手臂，然后画面缓缓暗下。
 * ===================================================================== */
export const SunriseEndingScene: React.FC<{ ls: number; frame: number }> = ({ ls, frame }) => {
  const energy = 0.5;
  // Sync sunrise window & stretching figure directly ON "该怎么好好活着" (256.55s = ls 4.35s!)
  const toSunrise = tw(ls, 2.5, 5.2, 0, 1, EASE.inOut);
  const finalFade = tw(ls, 14.0, 17.4, 0, 1, EASE.inOut);
  const softK = tw(ls, 0.4, 2.4, 0, 1, EASE.inOut);
  const lineK = 1 - tw(ls, 2.3, 4.3, 0, 1, EASE.inOut);
  const frameK = tw(ls, 2.4, 4.1, 0, 1, EASE.out);
  const stretchK = tw(ls, 3.6, 5.4, 0, 1, EASE.out) * (1 - tw(ls, 10.1, 11.5, 0, 1, EASE.inOut));
  const riseK = tw(ls, 2.5, 8.8, 0, 1, EASE.out);

  const pts: string[] = [];
  for (let i = 0; i < 150; i++) {
    const x = 180 + (i / 149) * 1560;
    const phase = (((i * 0.2 - frame * 0.12) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    const spike = Math.exp(-Math.pow((phase - Math.PI) * 3.8, 2)) * 118 * Math.sin((phase - Math.PI) * 3.6);
    const calm = Math.sin(i * 0.11 - frame * 0.09) * 22 + Math.sin(i * 0.047 + frame * 0.04) * 12;
    const y = 520 - (spike * (1 - softK) + calm * softK);
    pts.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }

  const sunY = mix(880, 706, riseK);
  const birds = [0, 1, 2, 3, 4];

  return (
    <AbsoluteFill style={{ backgroundColor: "#060810" }}>
      <AbsoluteFill style={{ opacity: 0.28 + toSunrise * 0.72 }}>
        <ProceduralSunsetSky globalFrame={frame} />
      </AbsoluteFill>

      {/* 心跳 -> 呼吸波 */}
      {lineK > 0.01 && (
        <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, opacity: lineK }}>
          <defs>
            <filter id="v2_c39_glow" x="-120%" y="-120%" width="340%" height="340%">
              <feGaussianBlur stdDeviation="8" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path d={pts.join(" ")} fill="none" stroke="#F8CE8C" strokeWidth={4.5 + energy * 2} strokeLinecap="round" filter="url(#v2_c39_glow)" />
          <circle cx="960" cy="520" r={16 + 6 * Math.sin(frame * 0.1)} fill="#FFE6B4" opacity={0.8 * (1 - softK * 0.7)} filter="url(#v2_c39_glow)" />
        </svg>
      )}

      {/* 晨光里的窗与伸懒腰的人 */}
      {frameK > 0.01 && (
        <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
          <defs>
            <radialGradient id="v2_c39_sun" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFF6DC" stopOpacity="0.95" />
              <stop offset="40%" stopColor="#FFD48E" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#FFD48E" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* 升起的太阳光晕 */}
          <circle cx="1060" cy={sunY} r={120 + riseK * 130} fill="url(#v2_c39_sun)" />
          <circle cx="1060" cy={sunY} r={62} fill="#FFF7E4" opacity="0.9" />

          {/* 飞鸟 */}
          {birds.map((i) => {
            const bx = 20 + ((ls - 2.6) * 150 + i * 190) % 1700;
            const by = 250 + (i % 3) * 56 + Math.sin(ls * 1.3 + i) * 10;
            const flap = Math.sin(ls * 8.5 + i * 1.6) * 6;
            return (
              <path
                key={i}
                d={`M ${bx - 22} ${by} Q ${bx - 10} ${by - 13 - flap} ${bx} ${by} Q ${bx + 10} ${by - 13 - flap} ${bx + 22} ${by}`}
                fill="none"
                stroke="#2A1B14"
                strokeWidth="4.5"
                strokeLinecap="round"
                opacity={tw(ls, 2.9 + i * 0.12, 3.9 + i * 0.12) * 0.8}
              />
            );
          })}

          {/* 窗框（室内剪影） */}
          <g opacity={frameK}>
            <rect x="0" y="0" width="1920" height="130" fill="#1A1210" opacity="0.94" />
            <rect x="0" y="0" width="250" height="900" fill="#1A1210" opacity="0.94" />
            <rect x="1660" y="0" width="260" height="900" fill="#1A1210" opacity="0.94" />
            <rect x="0" y="878" width="1920" height="202" fill="#150E0C" opacity="0.96" />
            <rect x="250" y="126" width="24" height="756" fill="#1A1210" opacity="0.9" />
            <rect x="1646" y="126" width="24" height="756" fill="#1A1210" opacity="0.9" />
            <rect x="700" y="126" width="16" height="756" fill="#1A1210" opacity="0.85" />
            <rect x="1204" y="126" width="16" height="756" fill="#1A1210" opacity="0.85" />
            {/* 窗帘被晨风轻轻吹动 */}
            <path d={`M 274 126 C ${300 + Math.sin(frame * 0.05) * 24} 360, ${288 + Math.sin(frame * 0.05 + 1) * 26} 620, 300 882 L 410 882 C ${396 + Math.sin(frame * 0.04) * 20} 640, 404 380, 372 126 Z`} fill="#1E1512" opacity="0.92" />
            <path d={`M 1646 126 C ${1620 + Math.sin(frame * 0.045) * 22} 360, ${1628 + Math.sin(frame * 0.05 + 1) * 24} 620, 1614 882 L 1516 882 C ${1528 + Math.sin(frame * 0.04) * 18} 640, 1520 380, 1548 126 Z`} fill="#1E1512" opacity="0.92" />
            {/* 窗台小盆栽 */}
            <rect x="1450" y="846" width="66" height="48" rx="8" fill="#1A1210" />
            <path d="M 1482 846 C 1466 806, 1446 792, 1432 786 M 1482 846 C 1486 800, 1502 780, 1520 770 M 1482 846 C 1476 812, 1460 796, 1482 780" fill="none" stroke="#1A1210" strokeWidth="10" strokeLinecap="round" />
          </g>

          {/* 窗前伸懒腰的背影（柔和舒展的人体轮廓与自然晨光轮廓光） */}
          {stretchK > 0.01 && (
            <g opacity={frameK}>
              {/* 柔和晨光晕置于背影之后，避免胸口泛白雾 */}
              <circle cx="810" cy="540" r={250 + stretchK * 90} fill="url(#v2_c39_sun)" opacity={stretchK * 0.2} />
              <g transform={`translate(772 ${1006 + (1 - frameK) * 38})`}>
                <ellipse cx="0" cy="4" rx="138" ry="18" fill="rgba(0,0,0,0.42)" />
                {/* 自然微开的站姿双腿（渐细裤脚 + 落地脚影） */}
                <path
                  d="M -50 -238 L -8 -238 L -18 -14 C -20 -6 -32 -4 -44 -4 C -54 -4 -58 -10 -56 -18 Z"
                  fill="#170F0C"
                />
                <path
                  d="M 8 -238 L 52 -238 L 56 -18 C 58 -10 54 -4 42 -4 C 30 -4 20 -6 18 -14 Z"
                  fill="#150D0A"
                />
                {/* 左臂：从肩部自然抬起微曲伸展 */}
                <g transform={`translate(-58 -406) rotate(${mix(16, 134, stretchK)})`}>
                  <path
                    d="M -14 0 C -18 32 -16 68 -10 92 C -6 108 -3 136 -5 154 C -6 164 -2 172 4 172 C 10 172 13 163 11 150 C 9 132 10 106 12 88 C 16 64 16 30 12 0 Z"
                    fill="#1A110D"
                  />
                  {/* 自然张开的微曲手掌 */}
                  <ellipse cx="3" cy="176" rx="10" ry="15" transform="rotate(-12 3 176)" fill="#1E140F" />
                </g>
                {/* 右臂：沐浴在朝阳中的微曲手臂 */}
                <g transform={`translate(58 -406) rotate(${mix(-16, -132, stretchK)})`}>
                  <path
                    d="M -12 0 C -16 30 -16 64 -12 88 C -10 106 -9 132 -11 150 C -13 163 -10 172 -4 172 C 2 172 6 164 5 154 C 3 136 6 108 10 92 C 16 68 18 32 14 0 Z"
                    fill="#1C130E"
                  />
                  <ellipse cx="-3" cy="176" rx="10" ry="15" transform="rotate(12 -3 176)" fill="#221711" />
                  {/* 手臂迎光金边 */}
                  <path
                    d="M -12 8 C -15 44 -14 82 -10 112"
                    fill="none"
                    stroke="rgba(255, 220, 162, 0.52)"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                </g>
                {/* 柔顺上衣剪影：自然肩宽 → 收腰 → 微摆弧形衣角 */}
                <path
                  d="M -68 -404 C -74 -372 -62 -324 -52 -286 C -54 -258 -62 -232 -66 -216 Q 0 -200 66 -216 C 62 -232 54 -258 52 -286 C 62 -324 74 -372 68 -404 C 48 -426 24 -434 16 -436 L -16 -436 C -24 -434 -48 -426 -68 -404 Z"
                  fill="#1C130F"
                />
                {/* 晨光勾勒右肩与衣侧暖边 */}
                <path
                  d="M 20 -433 C 46 -424 64 -412 68 -396 C 72 -368 62 -324 52 -284 C 54 -260 60 -238 64 -218"
                  fill="none"
                  stroke="rgba(255, 218, 158, 0.62)"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                {/* 自然连接的脖颈 */}
                <path d="M -17 -434 L -14 -470 L 14 -470 L 17 -434 Z" fill="#1A110D" />
                {/* 微微仰望晨光的圆润头部与发丝轮廓 */}
                <g transform={`translate(0, -504) rotate(${mix(0, -4, stretchK)})`}>
                  <ellipse cx="0" cy="0" rx="44" ry="48" fill="#18100C" />
                  <path
                    d="M -42 -12 C -46 -48 -8 -62 24 -54 C 44 -48 50 -24 44 2 C 38 -20 18 -34 -8 -34 C -24 -34 -34 -24 -42 -12 Z"
                    fill="#120B08"
                  />
                  {/* 右侧发梢与面颊迎光金线 */}
                  <path
                    d="M 16 -52 C 38 -42 46 -18 42 8"
                    fill="none"
                    stroke="rgba(255, 224, 168, 0.68)"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </g>
              </g>
            </g>
          )}
        </svg>
      )}

      {finalFade > 0.005 && <AbsoluteFill style={{ backgroundColor: "#040508", opacity: finalFade }} />}
    </AbsoluteFill>
  );
};
