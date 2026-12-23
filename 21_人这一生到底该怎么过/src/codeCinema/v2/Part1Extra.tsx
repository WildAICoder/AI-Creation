import React from "react";
import { AbsoluteFill, Easing } from "remotion";
import { getPianoEnergy } from "../../audioUtils";
import { SteamPlumes } from "../../cinema/CinemaHelpers";
import { FONT_MONO, FONT_SANS, FONT_SERIF } from "../../fonts";
import { PureCodeNightBokeh } from "../ProceduralCanvas";
import { EASE, keys, mix, rnd, Sparkle, SvgChip, tw } from "./kit";

/* =====================================================================
 * CUT 02 (11.3s - 16.6s): 人生走到一半的精密表盘
 * "它说 / 大多数人活到一半 / 才会突然反应过来"
 * 指针在"活到一半"时扫到 50% 并锁定，刻度逐格点亮，
 * "突然反应过来"时表盘震一下 + 光环涟漪 + 数字变琥珀色。
 * ===================================================================== */
export const WatchDialScene: React.FC<{ ls: number }> = ({ ls }) => {
  const sweep = tw(ls, 1.55, 3.1, 0, 1, Easing.bezier(0.3, 0.85, 0.36, 1));
  const settle = ls > 3.1 ? Math.sin((ls - 3.1) * 21) * Math.exp(-(ls - 3.1) * 4.2) * 3.4 : 0;
  const handDeg = 140 + sweep * 40 + settle;
  const litCount = Math.floor(sweep * 30 + 0.001);
  const react = tw(ls, 3.32, 3.62, 0, 1, EASE.out);
  const sinceReact = Math.max(0, ls - 3.32);
  const ripple1 = Math.max(0, 1 - sinceReact / 1.15);
  const ripple2 = Math.max(0, 1 - Math.max(0, sinceReact - 0.18) / 1.25);
  const pct = Math.round(sweep * 50);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#080B14",
        justifyContent: "center",
        alignItems: "center",
        paddingBottom: 70,
      }}
    >
      <PureCodeNightBokeh warmDawn={0} />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(16,24,42,0.55) 0%, rgba(5,7,14,0.9) 72%)",
        }}
      />
      <svg width="690" height="690" viewBox="0 0 600 600" style={{ zIndex: 2 }}>
        <defs>
          <radialGradient id="v2_c2_dial" cx="42%" cy="35%" r="68%">
            <stop offset="0%" stopColor="#202A40" />
            <stop offset="100%" stopColor="#0B0F1A" />
          </radialGradient>
          <filter id="v2_c2_glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="v2_c2_hub" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFE2B0" stopOpacity={0.55 + react * 0.35} />
            <stop offset="100%" stopColor="#FFE2B0" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* 反应涟漪 */}
        {ripple1 > 0.01 && (
          <circle
            cx="300"
            cy="300"
            r={252 + (1 - ripple1) * 80}
            fill="none"
            stroke="#F8CE8C"
            strokeWidth={3}
            opacity={ripple1 * 0.55}
          />
        )}
        {ripple2 > 0.01 && (
          <circle
            cx="300"
            cy="300"
            r={252 + (1 - ripple2) * 110}
            fill="none"
            stroke="#F8CE8C"
            strokeWidth={2}
            opacity={ripple2 * 0.32}
          />
        )}

        {/* 表壳 */}
        <circle cx="300" cy="300" r="250" fill="none" stroke="rgba(195,212,245,0.2)" strokeWidth="14" />
        <circle
          cx="300"
          cy="300"
          r="238"
          fill="url(#v2_c2_dial)"
          stroke={react > 0.3 ? `rgba(248,206,140,${0.3 + react * 0.4})` : "rgba(255,255,255,0.14)"}
          strokeWidth="2.5"
        />
        <circle cx="300" cy="300" r="122" fill="url(#v2_c2_hub)" opacity={0.16 + react * 0.3} />

        {/* 60 格刻度：随指针扫过逐格点亮 */}
        {Array.from({ length: 60 }, (_, i) => {
          const rad = ((i * 6 - 90) * Math.PI) / 180;
          const major = i % 5 === 0;
          const r1 = major ? 196 : 208;
          const r2 = 222;
          const lit = i <= litCount && i <= 30;
          return (
            <line
              key={i}
              x1={300 + Math.cos(rad) * r1}
              y1={300 + Math.sin(rad) * r1}
              x2={300 + Math.cos(rad) * r2}
              y2={300 + Math.sin(rad) * r2}
              stroke={lit ? "#F4C27D" : "rgba(180,196,225,0.24)"}
              strokeWidth={major ? 4 : 1.6}
              strokeLinecap="round"
              opacity={lit ? 0.6 + sweep * 0.4 : 1}
            />
          );
        })}

        {/* 已走过的一半弧线（随指针生长） */}
        <path
          d="M 300 92 A 208 208 0 0 1 300 508"
          pathLength={100}
          fill="none"
          stroke="#F6C57D"
          strokeWidth={4.5 + react * 1.5}
          strokeLinecap="round"
          strokeDasharray={100}
          strokeDashoffset={100 - sweep * 100}
          filter={react > 0.05 ? "url(#v2_c2_glow)" : undefined}
        />

        {/* 指针 */}
        <g transform={`rotate(${handDeg} 300 300)`}>
          <line x1="300" y1="322" x2="300" y2="126" stroke="#F8D298" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="300" y1="300" x2="300" y2="350" stroke="#F8D298" strokeWidth="5.5" strokeLinecap="round" opacity="0.5" />
          <circle cx="300" cy="300" r="12" fill="#0E1220" stroke="#F8D298" strokeWidth="4" />
          <circle cx="300" cy="300" r="4" fill="#FFE9C8" />
        </g>

        {/* 中央数字：0 → 50 */}
        <text
          x="300"
          y="408"
          textAnchor="middle"
          fill={react > 0.2 ? "#F8CE8C" : "#EEF3FC"}
          fontFamily={FONT_MONO}
          fontSize="64"
          fontWeight="600"
          opacity={ls > 1.45 ? 1 : 0.0001}
        >
          {pct}%
        </text>
        <text
          x="300"
          y="440"
          textAnchor="middle"
          fill="rgba(200,214,240,0.6)"
          fontFamily={FONT_MONO}
          fontSize="17"
          letterSpacing="5"
        >
          {react > 0.2 ? "HALFWAY · 人生过半" : "HALFWAY"}
        </text>

        {/* 反应闪点 */}
        <Sparkle x={448} y={158} r={22 * react} opacity={react} fill="#FFE7BA" />
        <Sparkle x={452} y={172} r={9 * react} opacity={react} fill="#FFF4DC" rot={20} />
      </svg>
    </AbsoluteFill>
  );
};

/* =====================================================================
 * CUT 08 (27.9s - 35.4s): 人生海面 —— 一阵接一阵的浪
 * "可你回头看看 / 哪一次不是这一阵刚熬过去 / 下一阵马上又顶上来了"
 * 小人站在礁石上，身后沙滩留着一排"上一次"的潮痕；
 * 写着"这一阵"的浪刚退，"下一阵"更高的浪头已经压过来。
 * ===================================================================== */
const waveD = (baseY: number, amp: number, k: number, phase: number, sharp = 1.8): string => {
  const pts: string[] = [];
  for (let x = -120; x <= 2040; x += 24) {
    const th = k * x + phase;
    const h = Math.pow(0.5 + 0.5 * Math.sin(th), sharp);
    pts.push(`${x},${(baseY - amp * h).toFixed(1)}`);
  }
  return `M -120 1080 L -120 ${baseY} L ${pts.join(" L ")} L 2040 ${baseY} L 2040 1080 Z`;
};

const waveCrestX = (k: number, phase: number, near: number): number => {
  const n = Math.round((near * k + phase - Math.PI / 2) / (2 * Math.PI));
  return (Math.PI / 2 + 2 * Math.PI * n - phase) / k;
};

export const WavesScene: React.FC<{ ls: number; frame: number }> = ({ ls, frame }) => {
  const envB = keys(ls, [
    [1.85, 0],
    [2.6, 0.72],
    [3.1, 1],
    [3.75, 0.85],
    [4.35, 0.4],
    [5.1, 0.2],
  ]);
  const envC = keys(ls, [
    [4.3, 0],
    [4.85, 0.32],
    [5.45, 0.86],
    [6.05, 1],
    [7.5, 0.95],
  ]);

  const kB = 0.0049;
  const phaseB = 0.7 + (ls - 1.85) * 1.12;
  const kB2 = 0.0062;
  const phaseB2 = 1.3 + (ls - 1.85) * 1.4;
  const nearB = 1280 - (ls - 2.2) * 470;
  const crestBX = Math.max(560, Math.min(1700, waveCrestX(kB, phaseB, nearB)));

  const kC = 0.0041;
  const phaseC = 1.1 + (ls - 4.3) * 1.3;
  const nearC = 1450 - (ls - 4.4) * 400;
  const crestCX = Math.max(700, Math.min(1760, waveCrestX(kC, phaseC, nearC)));

  const labelB = tw(ls, 2.05, 2.4, 0, 1) * tw(ls, 4.15, 4.7, 1, 0);
  const labelC = tw(ls, 4.7, 5.05, 0, 1);

  // 浪打到礁石时的小人稳住姿态
  const braceB = Math.exp(-Math.pow((ls - 3.05) / 0.42, 2)) * 0.8 + Math.exp(-Math.pow((ls - 3.45) / 0.4, 2)) * 0.5;
  const braceC = Math.exp(-Math.pow((ls - 5.85) / 0.5, 2));
  const brace = Math.min(1, braceB * envB * 1.4 + braceC * envC);
  const lean = -brace * 7 + Math.sin(frame * 0.07) * 0.6;

  // 回头看的旧潮痕
  const marks = [
    { x: 96, y: 820, label: "上上次" },
    { x: 205, y: 852, label: "上一次" },
    { x: 300, y: 884, label: "刚刚" },
  ];

  return (
    <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="v2_c8_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#04070F" />
          <stop offset="55%" stopColor="#0B1730" />
          <stop offset="82%" stopColor="#1B2D4C" />
          <stop offset="100%" stopColor="#2C3A55" />
        </linearGradient>
        <linearGradient id="v2_c8_wA" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#274666" />
          <stop offset="100%" stopColor="#0E1B30" />
        </linearGradient>
        <linearGradient id="v2_c8_wB" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3D6284" />
          <stop offset="45%" stopColor="#1B3453" />
          <stop offset="100%" stopColor="#0A1425" />
        </linearGradient>
        <linearGradient id="v2_c8_wC" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4E7596" />
          <stop offset="42%" stopColor="#1E3A5C" />
          <stop offset="100%" stopColor="#080F1D" />
        </linearGradient>
        <radialGradient id="v2_c8_moon" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF3D6" stopOpacity="0.95" />
          <stop offset="35%" stopColor="#F5D9A8" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#F5D9A8" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="v2_c8_lantern" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFDFA6" stopOpacity="0.85" />
          <stop offset="45%" stopColor="#F4A757" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#F4A757" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="v2_c8_beach" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#16233A" />
          <stop offset="40%" stopColor="#0C1526" />
          <stop offset="100%" stopColor="#060A13" />
        </linearGradient>
      </defs>

      {/* 夜空 */}
      <rect width="1920" height="1080" fill="url(#v2_c8_sky)" />
      {Array.from({ length: 46 }, (_, i) => (
        <circle
          key={i}
          cx={rnd(i, 1) * 1920}
          cy={rnd(i, 2) * 420}
          r={0.9 + rnd(i, 3) * 1.4}
          fill="#FFF4DC"
          opacity={0.25 + 0.45 * (0.5 + 0.5 * Math.sin(frame * 0.04 + i * 2.3))}
        />
      ))}
      {/* 月亮（真实 SVG 月牙，告别暗圆遮罩！） */}
      <circle cx="1530" cy="190" r="230" fill="url(#v2_c8_moon)" />
      <path d="M 1546 132 A 62 62 0 1 0 1584 226 A 48 48 0 1 1 1546 132 Z" fill="#FFF3D6" />
      <path d="M 1230 250 Q 1400 236 1640 244" stroke="rgba(200,215,240,0.18)" strokeWidth="2" fill="none" />
      <path d="M 1340 300 Q 1520 288 1780 296" stroke="rgba(200,215,240,0.12)" strokeWidth="2" fill="none" />

      {/* 远海一层 */}
      <path d={waveD(648, 22, 0.0085, 0.6 + frame * 0.018, 2)} fill="#122338" />
      <path d={waveD(690, 26, 0.0072, 2.1 + frame * 0.022, 2)} fill="#152B45" />

      {/* 写着"这一阵"的浪（B） */}
      <g opacity={0.3 + envB * 0.7}>
        <path d={waveD(842, 128 * envB + 6, kB, phaseB)} fill="url(#v2_c8_wB)" />
        <path
          d={waveD(842, 128 * envB + 6, kB, phaseB)}
          fill="none"
          stroke="rgba(190,222,255,0.55)"
          strokeWidth={3}
          strokeDasharray="220 80 140 120"
          opacity={0.5 * envB}
        />
        {/* 浪尖白沫 */}
        {[0, 1, 2, 3].map((i) => {
          const cx = crestBX + (i - 1.5) * 26;
          const cy = 842 - (128 * envB + 6) + 10 + Math.abs(i - 1.5) * 7;
          return (
            <g key={i} opacity={envB}>
              <circle cx={cx} cy={cy} r={11 - Math.abs(i - 1.5) * 2.2} fill="rgba(225,240,255,0.75)" />
              <circle cx={cx + 22} cy={cy + 12} r={6} fill="rgba(225,240,255,0.5)" />
              <circle cx={cx - 24} cy={cy + 14} r={5} fill="rgba(225,240,255,0.45)" />
            </g>
          );
        })}
        <path d={waveD(842, 128 * envB + 6, kB2, phaseB2, 2)} fill="none" stroke="rgba(210,230,255,0.28)" strokeWidth="3" />
      </g>

      {/* 写着"下一阵"的浪（C）—— 更高、更近、压上来 */}
      <g opacity={0.25 + envC * 0.75}>
        <path d={waveD(956, 185 * envC + 8, kC, phaseC, 1.6)} fill="url(#v2_c8_wC)" />
        <path
          d={waveCrestPath(kC, phaseC, 956, 185 * envC + 8)}
          fill="none"
          stroke="rgba(215,236,255,0.7)"
          strokeWidth={4}
          opacity={0.55 * envC}
        />
        {Array.from({ length: 7 }, (_, i) => {
          const cx = crestCX + (i - 3) * 28;
          const cy = 956 - (185 * envC + 8) + 14 + Math.abs(i - 3) * 6;
          return (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={Math.max(0, 14 - Math.abs(i - 3) * 2.4) * envC}
              fill="rgba(232,244,255,0.8)"
              opacity={envC}
            />
          );
        })}
        {/* 浪前的碎沫线 */}
        <path
          d={`M ${crestCX - 260} ${960 - 60 * envC} Q ${crestCX - 90} ${940 - 120 * envC} ${crestCX + 40} ${952 - 140 * envC}`}
          fill="none"
          stroke="rgba(220,238,255,0.4)"
          strokeWidth="3"
          strokeDasharray="18 22"
          opacity={envC}
        />
      </g>

      {/* 前景沙滩（可回头看） */}
      <path d="M 0 760 C 240 800, 420 880, 640 1080 L 0 1080 Z" fill="url(#v2_c8_beach)" />
      <path d="M 0 760 C 240 800, 420 880, 640 1080" fill="none" stroke="rgba(190,215,250,0.2)" strokeWidth="3" />
      {marks.map((m, i) => {
        const a = tw(ls, 0.35 + i * 0.32, 0.7 + i * 0.32, 0, 1);
        return (
          <g key={i} opacity={a}>
            <path
              d={`M ${m.x - 62} ${m.y} q 16 -16 32 0 t 32 0 t 32 0`}
              fill="none"
              stroke="rgba(190,215,250,0.34)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <text
              x={m.x}
              y={m.y + 30}
              textAnchor="middle"
              fill="rgba(200,214,236,0.6)"
              fontFamily={FONT_SANS}
              fontSize="17"
              letterSpacing="2"
            >
              {m.label}
            </text>
          </g>
        );
      })}

      {/* 礁石 + 小人 */}
      <g>
        <path d="M 318 1080 L 358 944 L 424 900 L 540 904 L 606 950 L 648 1080 Z" fill="#080E18" />
        <path d="M 358 944 L 424 900 L 540 904" fill="none" stroke="rgba(200,222,252,0.22)" strokeWidth="3" />
        <ellipse cx="470" cy="908" rx="130" ry="40" fill="url(#v2_c8_lantern)" opacity="0.5" />
        {/* 小人（背对镜头站在礁石上） */}
        <g transform={`translate(474 906) rotate(${lean})`}>
          <ellipse cx="0" cy="2" rx="42" ry="8" fill="rgba(0,0,0,0.5)" />
          {/* 腿 */}
          <rect x="-22" y="-70" width="18" height="70" rx="8" fill="#0B1424" />
          <rect x="4" y="-70" width="18" height="70" rx="8" fill="#0B1424" />
          {/* 大衣 */}
          <path d="M -34 -66 C -40 -120, -30 -158, 0 -160 C 30 -158, 40 -120, 34 -66 Z" fill="#0E1A2E" />
          <path d="M 10 -158 C 30 -150, 38 -116, 32 -68" fill="none" stroke="rgba(248,206,140,0.5)" strokeWidth="2.5" strokeLinecap="round" />
          {/* 头 */}
          <circle cx="0" cy="-182" r="24" fill="#111C30" />
          <path d="M 2 -206 A 24 24 0 0 1 23 -184" fill="none" stroke="rgba(248,206,140,0.55)" strokeWidth="2.5" strokeLinecap="round" />
          {/* 围巾 */}
          <path d="M -24 -160 Q 0 -148 24 -160 L 30 -144 Q 0 -132 -30 -144 Z" fill="#B4643A" />
          <path d="M 16 -136 L 30 -96 L 18 -92 L 8 -134 Z" fill="#9E5530" />
        </g>
        {/* 打在礁石上的浪花 */}
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2;
          const dist = 30 + brace * 70 + (i % 3) * 14;
          return (
            <circle
              key={i}
              cx={390 + Math.cos(a) * dist}
              cy={900 + Math.sin(a) * dist * 0.55 - brace * 30}
              r={(3 + (i % 3) * 2) * brace}
              fill="rgba(232,244,255,0.8)"
              opacity={brace * 0.85}
            />
          );
        })}
        {/* 礁石上的小灯 */}
        <ellipse cx="560" cy="880" rx="60" ry="58" fill="url(#v2_c8_lantern)" />
        <rect x="552" y="872" width="16" height="22" rx="4" fill="#FFDCA0" />
      </g>

      {/* 浪头标签 */}
      <SvgChip
        x={crestBX}
        y={Math.max(250, 842 - 128 * envB - 78)}
        text="这一阵"
        opacity={labelB}
        size={34}
        fg="#FFE0B0"
      />
      <SvgChip
        x={crestCX}
        y={Math.max(220, 956 - 185 * envC - 84)}
        text="下一阵"
        opacity={labelC}
        size={40}
        fg="#FFE9C4"
        bg="rgba(30, 14, 12, 0.82)"
        border="rgba(255, 170, 120, 0.75)"
      />
    </svg>
  );
};

/** 只画浪尖轮廓线（用于高光） */
const waveCrestPath = (k: number, phase: number, baseY: number, amp: number): string => {
  const pts: string[] = [];
  for (let x = 380; x <= 1960; x += 24) {
    const th = k * x + phase;
    const h = Math.pow(0.5 + 0.5 * Math.sin(th), 1.6);
    pts.push(`${x},${(baseY - amp * h).toFixed(1)}`);
  }
  return `M ${pts.join(" L ")}`;
};

/* =====================================================================
 * CUT 09 (35.4s - 43.3s): 场记板 —— "总把今天当彩排"
 * 0.0-2.3s 场记板张开待命；2.35s "当彩排" 啪地合板、盖下"彩排 · 第01条"；
 * 5.15s "等哪天突然闲下来才发现" 板后开始漏出正片的金色放映光。
 * ===================================================================== */
export const ClapperScene: React.FC<{ ls: number; frame: number }> = ({ ls, frame }) => {
  const snap = tw(ls, 2.33, 2.47, 0, 1, Easing.bezier(0.6, 0, 0.9, 0.5));
  const hitT = ls - 2.47;
  const bounce = ls > 2.47 ? Math.sin(hitT * 24) * Math.exp(-hitT * 8) * 6 : 0;
  const armDeg = mix(-17 + Math.sin(frame * 0.05) * 1.6, 0, snap) + bounce;
  const shake = hitT > 0 ? Math.sin(hitT * 48) * Math.exp(-hitT * 7) * 9 : 0;
  const flash = hitT > 0 && hitT < 0.4 ? Math.max(0, 1 - hitT / 0.32) : 0;
  const stamped = ls >= 2.47;
  const stampK = tw(ls, 2.47, 2.7, 1.8, 1, EASE.snap);
  const stampOp = tw(ls, 2.47, 2.58, 0, 1);

  const reveal = tw(ls, 5.15, 6.35, 0, 1, EASE.inOut);
  const found = ls >= 5.35;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0B0D14",
        justifyContent: "center",
        alignItems: "center",
        paddingBottom: 70,
        overflow: "hidden",
      }}
    >
      {/* 板后漏出的正片金光 */}
      <div
        style={{
          position: "absolute",
          width: 1500,
          height: 1500,
          borderRadius: "50%",
          opacity: reveal,
          background:
            "repeating-conic-gradient(from 0deg, rgba(255,214,140,0.32) 0deg 6deg, rgba(255,214,140,0) 6deg 18deg)",
          rotate: `${ls * 6}deg`,
          scale: `${0.55 + reveal * 0.6}`,
          filter: "blur(10px)",
          maskImage: "radial-gradient(circle, black 20%, transparent 68%)",
          WebkitMaskImage: "radial-gradient(circle, black 20%, transparent 68%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 700,
          borderRadius: "50%",
          opacity: reveal * 0.85,
          background: "radial-gradient(ellipse, rgba(255,226,170,0.6) 0%, rgba(255,190,110,0.18) 48%, transparent 72%)",
        }}
      />

      {/* 取景框 HUD */}
      <div style={{ position: "absolute", inset: 74, border: "1px solid rgba(255,255,255,0.08)" }} />
      <div
        style={{
          position: "absolute",
          top: 96,
          left: 106,
          fontFamily: FONT_MONO,
          fontSize: 19,
          letterSpacing: "0.12em",
          color: found ? "rgba(248, 206, 140, 0.85)" : "rgba(210,222,245,0.52)",
        }}
      >
        {found ? "● THE REAL FILM · ROLLING" : stamped ? "REHEARSAL · TAKE 01" : "STANDBY · REHEARSAL MODE"}
      </div>
      <div
        style={{
          position: "absolute",
          top: 96,
          right: 106,
          fontFamily: FONT_MONO,
          fontSize: 19,
          color: "rgba(210,222,245,0.52)",
        }}
      >
        ISO 800 · 24FPS · 35MM
      </div>

      {/* 场记板主体 */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: 700,
          translate: `${shake}px ${shake * 0.4}px`,
        }}
      >
        {/* 开合臂 */}
        <div
          style={{
            width: 700,
            height: 62,
            borderRadius: "10px 10px 2px 2px",
            background: "repeating-linear-gradient(-55deg, #E8ECF4 0 40px, #161922 40px 80px)",
            transformOrigin: "left bottom",
            rotate: `${armDeg}deg`,
            boxShadow: "0 12px 32px rgba(0,0,0,0.65)",
          }}
        />
        {/* 板身 */}
        <div
          style={{
            width: 700,
            height: 372,
            borderRadius: "2px 2px 14px 14px",
            backgroundColor: "#141822",
            border: `2px solid ${found ? "rgba(248,206,140,0.55)" : "rgba(255,255,255,0.16)"}`,
            boxShadow: `0 36px 90px rgba(0,0,0,0.8), 0 0 ${60 * reveal}px rgba(248,196,120,${0.4 * reveal})`,
            padding: "32px 42px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              borderBottom: "1px solid rgba(255,255,255,0.12)",
              paddingBottom: 18,
            }}
          >
            <div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: "rgba(182,196,225,0.48)" }}>PRODUCTION</div>
              <div style={{ fontFamily: FONT_SERIF, fontSize: 42, color: "#EFF3FA", marginTop: 4 }}>今日 · 彩排</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: "rgba(182,196,225,0.48)" }}>
                {stamped ? "TAKE" : "STANDBY"}
              </div>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 52,
                  color: stamped ? "#F7C478" : "#9BB8FF",
                  scale: stamped ? `${1 + Math.max(0, 1 - stampK) * 0.6}` : "1",
                }}
              >
                {stamped ? "01" : "00"}
              </div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 18 }}>
            {["A", "B", "C", "D"].map((c, i) => (
              <div
                key={c}
                style={{
                  width: 122,
                  height: 96,
                  borderRadius: 8,
                  border: "1px solid rgba(255,255,255,0.1)",
                  backgroundColor:
                    stamped && i === 0 ? "rgba(248,196,120,0.16)" : "rgba(255,255,255,0.03)",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  fontFamily: FONT_MONO,
                  fontSize: 44,
                  color: stamped && i === 0 ? "#F7C478" : "rgba(200,212,236,0.35)",
                }}
              >
                {c}
              </div>
            ))}
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginLeft: 8 }}>
              <span style={{ fontFamily: FONT_MONO, fontSize: 15, color: "rgba(182,196,225,0.45)" }}>NOTE</span>
              <span
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 22,
                  color: found ? "#F7C478" : "rgba(210,220,240,0.7)",
                }}
              >
                {found ? "原来 · 没有重拍" : stamped ? "没关系 · 可以重来" : "先别开拍"}
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "flex-start",
              fontFamily: FONT_MONO,
              fontSize: 16,
              color: "rgba(195,208,235,0.55)",
              paddingRight: 230,
              whiteSpace: "nowrap",
            }}
          >
            <span>SCENE: ORDINARY DAY</span>
            <span style={{ marginLeft: 24, color: found ? "#F7C478" : undefined }}>
              {found ? "STATUS: REAL FILM" : stamped ? "STATUS: REHEARSAL" : "STATUS: WAITING"}
            </span>
          </div>

          {/* 盖下的红章（压住板角，不遮住任何文字） */}
          {stamped && (
            <div
              style={{
                position: "absolute",
                right: -30,
                bottom: -30,
                padding: "8px 22px",
                border: "4px solid rgba(236, 96, 72, 0.9)",
                borderRadius: 10,
                color: "rgba(244, 108, 82, 0.95)",
                fontFamily: FONT_SERIF,
                fontWeight: 700,
                fontSize: 32,
                letterSpacing: "0.12em",
                rotate: "-7deg",
                scale: `${stampK}`,
                opacity: stampOp,
                backgroundColor: "rgba(20, 12, 12, 0.72)",
                zIndex: 3,
              }}
            >
              彩排 · 第 01 条
            </div>
          )}
        </div>
      </div>

      {/* 合板闪白 */}
      {flash > 0.01 && (
        <AbsoluteFill style={{ backgroundColor: "#FFF4DC", opacity: flash * 0.3, pointerEvents: "none" }} />
      )}
    </AbsoluteFill>
  );
};

/* =====================================================================
 * CUT 11 (49.8s - 56.9s): 凌晨 02:14 的 iPhone —— 不是手机好玩
 * "你有没有发现 / 很多人深夜舍不得睡 / 根本不是手机有多好玩"
 * 4.35s 起手机下半屏浮出"什么都没发生"的清单：微信 0 条、朋友圈无更新、
 * 短视频已刷到底；屏幕光反而暗下去。
 * ===================================================================== */
export const PhoneNightScene: React.FC<{ ls: number; frame: number }> = ({ ls, frame }) => {
  const energy = getPianoEnergy(frame);
  const dimK = tw(ls, 4.3, 6.2, 0, 1, EASE.inOut);
  const rows = [
    { t: "微信 · 0 条新消息", at: 4.45 },
    { t: "朋友圈 · 没有更新", at: 4.8 },
    { t: "短视频 · 已经刷到底了", at: 5.15 },
  ];
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#060913",
        justifyContent: "center",
        alignItems: "center",
        paddingBottom: 70,
      }}
    >
      <PureCodeNightBokeh warmDawn={0} />
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 48%, rgba(108,162,255,${Math.max(
            0.1,
            0.26 + energy * 0.1 - dimK * 0.14
          )}) 0%, rgba(5,7,14,0.9) 64%)`,
        }}
      />
      {/* 手机 */}
      <div
        style={{
          width: 350,
          height: 680,
          borderRadius: 52,
          padding: 12,
          background: "linear-gradient(145deg, #32394A 0%, #151924 50%, #2B3242 100%)",
          boxShadow: `0 44px 110px rgba(0,0,0,0.85), 0 0 ${90 - dimK * 30}px rgba(104,158,255,${0.22 - dimK * 0.1})`,
          zIndex: 2,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: 42,
            background: "linear-gradient(180deg, #101A33 0%, #090E1C 100%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            paddingTop: 22,
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div style={{ width: 98, height: 26, borderRadius: 99, backgroundColor: "#040508" }} />
          <span style={{ marginTop: 48, fontFamily: FONT_SANS, fontSize: 18, color: "rgba(195,214,250,0.65)" }}>
            星期三 · 凌晨
          </span>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 82,
              fontWeight: 300,
              color: "#EAF2FF",
              letterSpacing: "0.02em",
              marginTop: 4,
            }}
          >
            02:14
          </span>

          {/* 深夜"无事发生"清单 */}
          <div
            style={{
              marginTop: 34,
              width: "82%",
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            {rows.map((r, i) => {
              const op = tw(ls, r.at, r.at + 0.3, 0, 1, EASE.out);
              return (
                <div
                  key={i}
                  style={{
                    opacity: op * 0.92,
                    translate: `0px ${(1 - op) * 10}px`,
                    padding: "11px 14px",
                    borderRadius: 14,
                    backgroundColor: "rgba(255,255,255,0.055)",
                    border: "1px solid rgba(160,184,235,0.14)",
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <div style={{ width: 7, height: 7, borderRadius: "50%", backgroundColor: "rgba(160,184,235,0.5)" }} />
                  <span style={{ fontFamily: FONT_SANS, fontSize: 16, color: "rgba(198,212,240,0.78)" }}>{r.t}</span>
                </div>
              );
            })}
          </div>
          <div
            style={{
              opacity: tw(ls, 5.55, 5.95, 0, 1),
              marginTop: 16,
              fontFamily: FONT_SANS,
              fontSize: 17,
              letterSpacing: "0.08em",
              color: "rgba(244, 200, 140, 0.8)",
            }}
          >
            不是手机好玩 · 只是不想睡
          </div>

          <div
            style={{
              marginTop: "auto",
              marginBottom: 18,
              width: 118,
              height: 5,
              borderRadius: 99,
              backgroundColor: "rgba(255,255,255,0.45)",
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* =====================================================================
 * CUT 13 (62.1s - 70.8s): 关灯之后，才有一会儿属于自己
 * "只有关了灯 / 没人叫你名字的时候 / 你才觉得 / 今天总算有一会儿 / 是属于自己的"
 * 0.34s 台灯熄灭 → 窗边月亮亮起；1.3-3.6s 四个叫人名字的消息气泡逐个静音消失；
 * 4.6s 起窗框小串灯一颗颗亮起，抱膝坐在窗下的人被一小圈暖光包住。
 * ===================================================================== */
export const LightsOffScene: React.FC<{ ls: number; frame: number }> = ({ ls, frame }) => {
  const offK = tw(ls, 0.34, 0.6, 0, 1, EASE.inOut);
  const lamp = 1 - offK;
  const flicker = ls > 0.3 && ls < 0.6 ? 0.35 + 0.65 * Math.abs(Math.sin(ls * 60)) : 1;
  const lampLum = lamp * flicker;

  const ownK = tw(ls, 6.4, 7.5, 0, 1, EASE.out);
  const figK = tw(ls, 4.55, 5.25, 0, 1, EASE.out);
  const fairyK = tw(ls, 4.65, 6.3, 0, 1, EASE.linear);
  const glowK = tw(ls, 4.6, 5.4, 0, 1, EASE.out);

  const bubbles = [
    { name: "同事", msg: "@你 在吗？", x: 1250, y: 214, t0: 1.32, t1: 2.55, col: "#7FA8FF" },
    { name: "客户", msg: "方案今晚再改一版", x: 1516, y: 300, t0: 1.66, t1: 2.9, col: "#F4A85C" },
    { name: "群聊", msg: "有人看到消息吗", x: 1300, y: 388, t0: 1.98, t1: 3.2, col: "#6EE2AA" },
    { name: "领导", msg: "明早提前半小时到", x: 1560, y: 438, t0: 2.3, t1: 3.5, col: "#FF8B7A" },
  ];

  return (
    <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="v2_c13_wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0B111E" />
          <stop offset="100%" stopColor="#070A12" />
        </linearGradient>
        <linearGradient id="v2_c13_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0A1632" />
          <stop offset="60%" stopColor="#16294F" />
          <stop offset="100%" stopColor="#2A3C63" />
        </linearGradient>
        <radialGradient id="v2_c13_lampGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFD79A" stopOpacity="0.95" />
          <stop offset="40%" stopColor="#F0A559" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#F0A559" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="v2_c13_ownGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE2AE" stopOpacity="0.55" />
          <stop offset="55%" stopColor="#F5B46E" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#F5B46E" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="v2_c13_moonHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#DCE9FF" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#DCE9FF" stopOpacity="0" />
        </radialGradient>
        <clipPath id="v2_c13_winClip">
          <rect x="520" y="140" width="560" height="430" rx="8" />
        </clipPath>
      </defs>

      {/* 房间墙面与地板 */}
      <rect width="1920" height="1080" fill="url(#v2_c13_wall)" />
      <rect x="0" y="862" width="1920" height="218" fill="#080A12" />
      <line x1="0" y1="862" x2="1920" y2="862" stroke="rgba(255,255,255,0.06)" strokeWidth="2" />

      {/* 台灯的暖光洒在墙上 */}
      <rect width="1920" height="1080" fill="url(#v2_c13_lampGlow)" opacity={lampLum * 0.62} />
      {/* 月光冷调 */}
      <rect width="1920" height="1080" fill="#16284A" opacity={(1 - lampLum) * 0.18} />

      {/* 窗户 */}
      <g transform="translate(800 355)">
        <g transform="translate(-800 -355)">
          <rect x="520" y="140" width="560" height="430" rx="8" fill="url(#v2_c13_sky)" />
          <g clipPath="url(#v2_c13_winClip)">
            {Array.from({ length: 22 }, (_, i) => (
              <circle
                key={i}
                cx={540 + rnd(i, 11) * 520}
                cy={160 + rnd(i, 12) * 250}
                r={1 + rnd(i, 13) * 1.3}
                fill="#FFF4DC"
                opacity={0.3 + 0.4 * (0.5 + 0.5 * Math.sin(frame * 0.05 + i))}
              />
            ))}
            <circle cx="925" cy="232" r="110" fill="url(#v2_c13_moonHalo)" />
            <path d="M 938 192 A 42 42 0 1 0 960 258 A 33 33 0 1 1 938 192 Z" fill="#F8E9C8" />
            {/* 窗外城市与散景 */}
            {Array.from({ length: 16 }, (_, i) => {
              const bx = 530 + i * 36;
              const bh = 90 + rnd(i, 5) * 150;
              return <rect key={i} x={bx} y={570 - bh} width={30} height={bh} fill="#0B1528" opacity="0.92" />;
            })}
            {Array.from({ length: 26 }, (_, i) => (
              <circle
                key={i}
                cx={540 + rnd(i, 21) * 520}
                cy={472 + rnd(i, 22) * 80}
                r={3 + rnd(i, 23) * 5}
                fill={i % 2 ? "rgba(255,208,140,0.5)" : "rgba(140,180,255,0.45)"}
              />
            ))}
          </g>
          {/* 窗棂 */}
          <rect x="520" y="140" width="560" height="430" rx="8" fill="none" stroke="#231A14" strokeWidth="16" />
          <line x1="800" y1="140" x2="800" y2="570" stroke="#231A14" strokeWidth="12" />
          <line x1="520" y1="355" x2="1080" y2="355" stroke="#231A14" strokeWidth="12" />
          <rect x="500" y="570" width="600" height="18" rx="4" fill="#1B1410" />
        </g>
      </g>

      {/* 窗帘 */}
      <path d="M 478 120 C 500 260, 492 430, 520 600 L 452 612 C 440 440, 436 270, 440 120 Z" fill="#101828" opacity="0.95" />
      <path d="M 1122 120 C 1100 260, 1108 430, 1080 600 L 1148 612 C 1160 440, 1164 270, 1160 120 Z" fill="#101828" opacity="0.95" />

      {/* 窗框上的小串灯 */}
      {Array.from({ length: 9 }, (_, i) => {
        const u = i / 8;
        const bx = 540 + u * 520;
        const by = 148 + Math.sin(u * Math.PI * 2) * 22 + 14;
        const litK = Math.min(1, Math.max(0, fairyK * 9 - i));
        return (
          <g key={i}>
            <line x1={bx} y1={by - 12} x2={bx} y2={by} stroke="rgba(160,180,220,0.25)" strokeWidth="2" />
            <circle cx={bx} cy={by} r={26 * litK} fill="url(#v2_c13_ownGlow)" opacity={litK} />
            <circle cx={bx} cy={by} r={6} fill={litK > 0.05 ? "#FFE2A8" : "#3A4460"} />
          </g>
        );
      })}

      {/* 床头柜 + 台灯 + 倒扣的手机 */}
      <g>
        <rect x="1290" y="668" width="300" height="22" rx="5" fill="#2A1D14" />
        <rect x="1304" y="690" width="272" height="172" rx="4" fill="#17110D" />
        <rect x="1322" y="716" width="236" height="10" rx="5" fill="#0C0907" />
        <rect x="1322" y="806" width="236" height="10" rx="5" fill="#0C0907" />
        {/* 台灯 */}
        <ellipse cx="1440" cy="662" rx="52" ry="12" fill="#2A1E16" />
        <rect x="1433" y="560" width="14" height="102" rx="6" fill="#4A3626" />
        <path
          d="M 1384 506 L 1496 506 L 1522 610 L 1358 610 Z"
          fill={lampLum > 0.2 ? "#F2C988" : "#3A2F28"}
          stroke={lampLum > 0.2 ? "#FFE6BA" : "#241C18"}
          strokeWidth="3"
        />
        <ellipse cx="1440" cy="612" rx="78" ry="12" fill="#FFE3B0" opacity={lampLum * 0.85} />
        <circle cx="1440" cy="600" r="330" fill="url(#v2_c13_lampGlow)" opacity={lampLum * 0.75} />
        {/* 倒扣的手机 */}
        <rect x="1500" y="654" width="64" height="14" rx="5" fill="#0A0C12" stroke="rgba(160,180,220,0.25)" strokeWidth="1.5" />
      </g>

      {/* "叫你名字"的消息气泡：逐个被静音、熄灭 */}
      {bubbles.map((b, i) => {
        const inK = tw(ls, b.t0, b.t0 + 0.28, 0, 1, EASE.snap);
        const outK = tw(ls, b.t1, b.t1 + 0.4, 0, 1, EASE.inOut);
        const op = inK * (1 - outK);
        const bob = Math.sin(frame * 0.05 + i * 1.7) * 5;
        if (op <= 0.01) return null;
        return (
          <g key={i} transform={`translate(${b.x} ${b.y + bob}) scale(${0.86 + inK * 0.14 - outK * 0.08})`} opacity={op}>
            <rect x="-172" y="-40" width="344" height="80" rx="22" fill="rgba(16, 22, 38, 0.92)" stroke="rgba(255,255,255,0.16)" strokeWidth="1.6" />
            <circle cx="-138" cy="-2" r="22" fill={b.col} opacity="0.9" />
            <text x="-138" y="5" textAnchor="middle" fill="#0B1020" fontFamily={FONT_SANS} fontSize="20" fontWeight="700">
              {b.name.slice(0, 1)}
            </text>
            <text x="-102" y="-8" fill={b.col} fontFamily={FONT_SANS} fontSize="18" fontWeight="600">
              {b.name}
            </text>
            <text x="-102" y="20" fill="#EDF1FA" fontFamily={FONT_SANS} fontSize="23">
              {b.msg}
            </text>
            {/* 小红点 -> 静音 */}
            {outK > 0.2 && (
              <g opacity={outK}>
                <circle cx="150" cy="-2" r="17" fill="rgba(244, 200, 140, 0.16)" stroke="rgba(244,200,140,0.6)" strokeWidth="1.5" />
                <line x1="142" y1="-10" x2="158" y2="6" stroke="#F6C88A" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="158" y1="-10" x2="142" y2="6" stroke="#F6C88A" strokeWidth="2.5" strokeLinecap="round" />
              </g>
            )}
            {outK < 0.5 && (
              <circle cx="150" cy="-2" r="7" fill="#F26A5A">
                <animate attributeName="opacity" values="1;0.3;1" dur="0.9s" repeatCount="indefinite" />
              </circle>
            )}
          </g>
        );
      })}

      {/* 墙上的钟 */}
      <g transform="translate(1690 210)" opacity={0.85}>
        <circle r="52" fill="#0F1626" stroke="rgba(190,208,240,0.3)" strokeWidth="3" />
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i * 30 * Math.PI) / 180;
          return (
            <line
              key={i}
              x1={Math.cos(a) * 40}
              y1={Math.sin(a) * 40}
              x2={Math.cos(a) * 46}
              y2={Math.sin(a) * 46}
              stroke="rgba(200,214,240,0.5)"
              strokeWidth="2"
            />
          );
        })}
        <line x1="0" y1="0" x2="-16" y2="-14" stroke="#E6ECF8" strokeWidth="4" strokeLinecap="round" />
        <line x1="0" y1="0" x2="10" y2="-30" stroke="#E6ECF8" strokeWidth="3" strokeLinecap="round" />
        <circle r="4" fill="#F4C47C" />
      </g>

      {/* 窗下抱膝坐着的人（柔和侧影，告别生硬几何线） */}
      <g opacity={figK} transform={`translate(0 ${(1 - figK) * 14})`}>
        {/* 属于自己的一小圈暖光 */}
        <circle cx="720" cy="742" r={300 + ownK * 60} fill="url(#v2_c13_ownGlow)" opacity={glowK * (0.55 + ownK * 0.45)} />
        <ellipse cx="720" cy="868" rx="150" ry="16" fill="rgba(0,0,0,0.5)" />
        {/* 屈起的膝盖与外套下摆自然融入地面 */}
        <path d="M 624 862 Q 618 762 666 712 Q 704 686 734 714 L 784 794 Q 802 830 784 862 Z" fill="#17233B" />
        <path d="M 664 862 Q 708 794 746 762 Q 786 778 808 862 Z" fill="#1D2C48" />
        {/* 轻柔抱膝的手臂轮廓 */}
        <path d="M 684 734 Q 736 748 776 802" fill="none" stroke="#223250" strokeWidth="20" strokeLinecap="round" />
        {/* 连贯的颈部、发际与微微仰望月光的侧脸 */}
        <path
          d="M 678 708 Q 668 682 676 654 Q 684 624 716 624 Q 742 626 742 658 Q 740 682 722 696 L 724 712 Z"
          fill="#18243C"
        />
        <path d="M 676 656 Q 674 622 716 620 Q 736 622 740 644 Q 716 632 690 644 Z" fill="#0D1526" />
        {/* 暖黄串灯打在侧脸和肩头的柔和边缘光 */}
        <path d="M 720 626 Q 744 640 738 672" fill="none" stroke="rgba(255, 222, 162, 0.56)" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M 736 718 Q 768 756 792 802" fill="none" stroke="rgba(255, 218, 154, 0.44)" strokeWidth="2.6" strokeLinecap="round" />
      </g>

      {/* 冒热气的杯子 */}
      <g opacity={figK}>
        <ellipse cx="880" cy="864" rx="34" ry="7" fill="rgba(0,0,0,0.45)" />
        <path d="M 856 822 L 904 822 C 904 848, 892 862, 880 862 C 868 862, 856 848, 856 822 Z" fill="#C98756" />
        <ellipse cx="880" cy="822" rx="24" ry="6" fill="#E9B07A" />
        <SteamPlumes frame={frame} cx={880} cy={812} spread={12} height={80} color="rgba(255,240,214,0.55)" count={3} />
      </g>

      {/* 属于自己的小星点 */}
      <Sparkle x={600} y={430} r={10 * ownK * (0.8 + 0.2 * Math.sin(frame * 0.12))} opacity={ownK} fill="#FFE7BA" />
      <Sparkle x={1112} y={318} r={7 * ownK * (0.8 + 0.2 * Math.cos(frame * 0.1))} opacity={ownK} fill="#FFE7BA" />
      <Sparkle x={1160} y={640} r={5 * ownK} opacity={ownK * 0.8} fill="#FFE7BA" />
    </svg>
  );
};

/* =====================================================================
 * CUT 14 (70.8s - 76.7s): 一张拉满的弓
 * "我们活得太紧绷了 / 总觉得慢一步就会输 / 错一次就完了"
 * 弓弦越拉越满：对手的箭已经扎在靶心，靶心缩成一个红点，只许一次。
 * ===================================================================== */
export const TautBowScene: React.FC<{ ls: number }> = ({ ls }) => {
  const base = keys(ls, [
    [0, 0.34],
    [1.5, 0.86],
    [2.15, 0.84],
    [4.0, 0.95],
    [4.2, 1.0],
  ]);
  const tremK = tw(ls, 4.05, 4.3, 0, 1);
  const trem = Math.sin(ls * 46) * 0.016 * tremK + Math.sin(ls * 31) * 0.006;
  const pull = Math.min(1.03, base + trem);
  const hotK = tw(ls, 2.2, 4.2, 0, 1, EASE.inOut);

  const tipX = 505 - 46 * pull;
  const nockX = 522 - 215 * pull;
  const nockY = 540;
  const arrowTipX = nockX + 640;

  const greenR = mix(34, 12, tw(ls, 4.15, 4.5, 0, 1, EASE.inOut));
  const bullCol = mix(1, 0, tw(ls, 4.15, 4.5, 0, 1)) > 0.5 ? "#F6E7C4" : "#FF5A4E";

  const oppArrows = [
    { dx: -16, dy: -8, rot: -7, at: 2.3 },
    { dx: 14, dy: 10, rot: 6, at: 2.62 },
    { dx: 2, dy: -2, rot: -1, at: 2.95 },
  ];

  return (
    <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
      <defs>
        <radialGradient id="v2_c14_bg" cx="50%" cy="52%" r="72%">
          <stop offset="0%" stopColor="#24121A" />
          <stop offset="65%" stopColor="#100A10" />
          <stop offset="100%" stopColor="#070509" />
        </radialGradient>
        <linearGradient id="v2_c14_bow" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8A5A32" />
          <stop offset="50%" stopColor="#E9C58F" />
          <stop offset="100%" stopColor="#7A4A28" />
        </linearGradient>
        <filter id="v2_c14_str" x="-50%" y="-200%" width="200%" height="500%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      <rect width="1920" height="1080" fill="url(#v2_c14_bg)" />

      {/* 红色紧绷脉冲背景 */}
      <circle cx="520" cy="540" r="420" fill="rgba(255, 96, 80, 0.08)" opacity={0.4 + hotK * 0.6} />
      <circle cx="520" cy="540" r={260 + hotK * 90} fill="none" stroke="rgba(255, 96, 80, 0.16)" strokeWidth="2" />

      {/* 靶子 */}
      <g>
        <rect x="1650" y="620" width="14" height="300" fill="#2A1B16" />
        <rect x="1736" y="620" width="14" height="300" fill="#2A1B16" />
        <rect x="1600" y="906" width="200" height="16" rx="6" fill="#2A1B16" />
        <circle cx="1700" cy="540" r="168" fill="#E7DFD0" />
        <circle cx="1700" cy="540" r="133" fill="#C2503F" />
        <circle cx="1700" cy="540" r="98" fill="#E7DFD0" />
        <circle cx="1700" cy="540" r="63" fill="#C2503F" />
        <circle cx="1700" cy="540" r="34" fill="#E7DFD0" />
        <circle cx="1700" cy="540" r={greenR} fill={bullCol} />
        {greenR > 20 && <circle cx="1700" cy="540" r="12" fill="#C2503F" />}
        {tremK > 0.3 && (
          <circle
            cx="1700"
            cy="540"
            r={26 + Math.sin(ls * 22) * 6}
            fill="none"
            stroke="#FF5A4E"
            strokeWidth="2.5"
            opacity={0.7}
          />
        )}
        <text
          x="1700"
          y="778"
          textAnchor="middle"
          fill="rgba(255,160,140,0.9)"
          fontFamily={FONT_SANS}
          fontSize="24"
          letterSpacing="4"
          opacity={tw(ls, 4.2, 4.5, 0, 1)}
        >
          只许一次
        </text>
      </g>

      {/* 对手已经命中的三箭 */}
      {oppArrows.map((a, i) => {
        const k = tw(ls, a.at, a.at + 0.22, 0, 1, EASE.snap);
        if (k <= 0.01) return null;
        return (
          <g key={i} transform={`translate(${1700 + a.dx} ${540 + a.dy}) rotate(${180 + a.rot}) scale(${0.7 + k * 0.3})`} opacity={k}>
            <line x1="0" y1="0" x2="190" y2="0" stroke="#E9D9BC" strokeWidth="6" strokeLinecap="round" />
            <polygon points="190,-12 232,0 190,12" fill="#F3E4C8" />
            <path d="M 22 -18 L 58 -26 L 50 -8 Z" fill="#E86A54" />
            <path d="M 22 18 L 58 26 L 50 8 Z" fill="#E86A54" />
            <circle r="6" fill="#1A0F0C" />
          </g>
        );
      })}

      {/* 弓身 */}
      <g>
        <path d={`M ${tipX} 160 Q ${tipX + 128 + pull * 26} 300 520 540`} fill="none" stroke="url(#v2_c14_bow)" strokeWidth="18" strokeLinecap="round" />
        <path d={`M 520 540 Q ${tipX + 128 + pull * 26} 780 ${tipX} 920`} fill="none" stroke="url(#v2_c14_bow)" strokeWidth="18" strokeLinecap="round" />
        <path d={`M ${tipX} 160 Q ${tipX + 128 + pull * 26} 300 520 540`} fill="none" stroke="rgba(255,236,200,0.35)" strokeWidth="3" strokeLinecap="round" />
        <rect x="502" y="478" width="36" height="124" rx="14" fill="#2C1D16" stroke="rgba(248,206,140,0.35)" strokeWidth="2" />
        <circle cx={tipX} cy="160" r="10" fill="#E9C58F" />
        <circle cx={tipX} cy="920" r="10" fill="#E9C58F" />
      </g>

      {/* 绷紧的弦光 */}
      <path
        d={`M ${tipX} 160 L ${nockX} ${nockY} L ${tipX} 920`}
        fill="none"
        stroke={`rgba(255, ${Math.round(150 - hotK * 60)}, ${Math.round(120 - hotK * 80)}, ${0.35 + hotK * 0.5})`}
        strokeWidth={12 + hotK * 6}
        filter="url(#v2_c14_str)"
      />
      <path
        d={`M ${tipX} 160 L ${nockX} ${nockY} L ${tipX} 920`}
        fill="none"
        stroke={hotK > 0.5 ? "#FFD9B8" : "#F6E4C6"}
        strokeWidth="4.5"
        strokeLinejoin="round"
      />

      {/* 箭 */}
      <g>
        <line x1={nockX} y1={nockY} x2={arrowTipX - 30} y2={nockY} stroke="#D9B27C" strokeWidth="8" strokeLinecap="round" />
        <polygon points={`${arrowTipX},${nockY} ${arrowTipX - 46},${nockY - 15} ${arrowTipX - 38},${nockY} ${arrowTipX - 46},${nockY + 15}`} fill="#FFEBD0" />
        <path d={`M ${nockX + 8} ${nockY} l 26 -22 l 30 0 l -22 22 Z`} fill="#E86A54" />
        <path d={`M ${nockX + 8} ${nockY} l 26 22 l 30 0 l -22 -22 Z`} fill="#C94F3E" />
        <circle cx={nockX} cy={nockY} r="7" fill="#F6E4C6" />
      </g>

      {/* 握弓的肩与手臂剪影 */}
      <g>
        <ellipse cx="40" cy="770" rx="190" ry="250" fill="#150D14" />
        <path d="M 60 748 C 240 690, 420 610, 520 544" fill="none" stroke="#1D1220" strokeWidth="64" strokeLinecap="round" />
        <path d="M 60 726 C 240 668, 420 588, 520 522" fill="none" stroke="rgba(244, 180, 130, 0.34)" strokeWidth="4" strokeLinecap="round" />
        <circle cx="520" cy="540" r="36" fill="#241723" />
      </g>

      {/* 紧绷值仪表 */}
      <g transform="translate(130 108)">
        <text fill="rgba(240,170,150,0.85)" fontFamily={FONT_MONO} fontSize="20" letterSpacing="4">
          TENSION · 紧绷
        </text>
        {Array.from({ length: 14 }, (_, i) => {
          const lit = pull * 14 > i + 0.2;
          const col = i >= 12 ? "#FF5A4E" : i >= 9 ? "#FF8A5E" : "#F2B876";
          return (
            <rect
              key={i}
              x={i * 30}
              y={20}
              width="22"
              height="14"
              rx="3"
              fill={lit ? col : "rgba(255,255,255,0.1)"}
              opacity={lit ? 1 : 0.7}
            />
          );
        })}
        <text x={14 * 30} y={68} fill="rgba(240,170,150,0.7)" fontFamily={FONT_MONO} fontSize="20">
          {Math.round(pull * 100)}%
        </text>
      </g>

      <SvgChip x={1700} y={250} text="对手已经命中" size={24} mono={false} opacity={tw(ls, 2.4, 2.75, 0, 1)} fg="#FFD9C0" bg="rgba(40,16,16,0.8)" border="rgba(255,140,110,0.5)" />

      {/* 拉满后的画面震动：随紧绷度递增的边缘红晕 */}
      <rect width="1920" height="1080" fill="none" stroke="rgba(255,90,70,0.5)" strokeWidth={hotK * tremK * 26} />
    </svg>
  );
};
