import React from "react";
import { AbsoluteFill, Easing } from "remotion";
import { FloatingDust } from "../../cinema/CinemaHelpers";
import { FONT_MONO, FONT_SANS, FONT_SERIF } from "../../fonts";
import { EASE, keys, mix, rnd, Sparkle, SvgChip, tw } from "./kit";

/* =====================================================================
 * CUT 16 (81.3s - 86.7s): 现在的眼光，审判当年的自己
 * "别总拿现在的眼光 / 去审判当年那个手足无措的自己"
 * 右侧蓝色冷光里的"现在的你"举起法槌，聚光灯打在左侧老照片上；
 * 照片里十七岁的自己缩着肩、攥着皱纸、冒汗。4s 后冷光转暖，法槌放下，
 * 少年重新站直、露出笑，汗珠化成暖光。
 * ===================================================================== */
export const JudgeScene: React.FC<{ ls: number; frame: number }> = ({ ls, frame }) => {
  const presentK = tw(ls, 0.12, 0.6, 0, 1, EASE.out);
  const judgeK = tw(ls, 1.95, 2.35, 0, 1, EASE.out);
  const slamT = ls - 2.66;
  const slamK = slamT > 0 && slamT < 0.5 ? Math.max(0, 1 - slamT / 0.5) : 0;
  const warmK = tw(ls, 3.9, 4.9, 0, 1, EASE.inOut);
  const shake = slamT > 0 && slamT < 0.6 ? Math.sin(slamT * 50) * Math.exp(-slamT * 8) * 9 : 0;

  const swing = keys(ls, [
    [0.2, -12],
    [1.9, -28],
    [2.42, -34],
    [2.66, 14],
    [2.84, 9],
    [3.9, 9],
    [4.35, -8],
    [5.4, -6],
  ]);

  const shrink = 1 - judgeK * 0.1 * (1 - warmK) + warmK * 0.04;
  const sweatK = judgeK * (1 - warmK);
  const paperWobble = Math.sin(frame * 0.6) * (1.5 + judgeK * 3 * (1 - warmK));

  const spotCold = `rgba(170, 200, 255, ${0.34 * judgeK * (1 - warmK)})`;
  const spotWarm = `rgba(255, 214, 160, ${0.34 * judgeK * warmK + 0.08 * warmK})`;

  return (
    <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="v2_c16_bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={warmK > 0.5 ? "#241A1A" : "#101624"} />
          <stop offset="100%" stopColor="#07090F" />
        </linearGradient>
        <linearGradient id="v2_c16_photo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4A342C" />
          <stop offset="60%" stopColor="#7A543E" />
          <stop offset="100%" stopColor="#3A261E" />
        </linearGradient>
        <linearGradient id="v2_c16_spotCold" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={spotCold} />
          <stop offset="100%" stopColor="rgba(170,200,255,0)" />
        </linearGradient>
        <linearGradient id="v2_c16_spotWarm" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={spotWarm} />
          <stop offset="100%" stopColor="rgba(255,214,160,0)" />
        </linearGradient>
        <linearGradient id="v2_c16_gavel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E9C083" />
          <stop offset="100%" stopColor="#8A5A32" />
        </linearGradient>
        <filter id="v2_c16_soft" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="26" />
        </filter>
        <clipPath id="v2_c16_picClip">
          <rect x="-290" y="-320" width="580" height="560" rx="4" />
        </clipPath>
      </defs>
      <rect width="1920" height="1080" fill="url(#v2_c16_bg)" />

      {/* 暖色底光（软化阶段） */}
      <rect width="1920" height="1080" fill="#3A2216" opacity={warmK * 0.4} />

      {/* 聚光灯：从右上"现在的眼光"打向老照片 */}
      <g filter="url(#v2_c16_soft)">
        <polygon points="1760,-80 900,880 120,190 1560,-80" fill="url(#v2_c16_spotCold)" opacity={judgeK * (1 - warmK)} />
        <polygon points="1760,-80 900,880 120,190 1560,-80" fill="url(#v2_c16_spotWarm)" opacity={judgeK * warmK} />
      </g>

      {/* 老照片 */}
      <g transform={`translate(${520 + shake} ${526 + shake * 0.3}) rotate(-3)`}>
        <rect x="-330" y="-360" width="660" height="700" rx="12" fill="#F3E9D8" opacity={0.96} />
        <rect x="-330" y="-360" width="660" height="700" rx="12" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
        <g clipPath="url(#v2_c16_picClip)">
          <rect x="-290" y="-320" width="580" height="560" fill="url(#v2_c16_photo)" />
          {/* 教室/走廊背景 */}
          <rect x="-290" y="-320" width="580" height="560" fill="#FFD9A0" opacity={warmK * 0.22} />
          <rect x="-190" y="-250" width="220" height="150" rx="6" fill="rgba(30,22,20,0.35)" />
          <line x1="-290" y1="212" x2="290" y2="212" stroke="rgba(20,12,10,0.5)" strokeWidth="4" />
          <rect x="-290" y="214" width="580" height="40" fill="rgba(24,14,10,0.4)" />
          {/* 窗格光 */}
          <rect x="150" y="-240" width="110" height="170" fill="rgba(255,226,170,0.22)" />

          {/* 十七岁的自己 */}
          <g transform={`translate(${Math.sin(frame * 0.5) * shake * 0.6} 208) scale(${shrink})`}>
            <ellipse cx="0" cy="6" rx="92" ry="16" fill="rgba(0,0,0,0.35)" />
            {/* 书包 */}
            <rect x="-66" y="-228" width="46" height="126" rx="16" fill="#6E4E36" />
            {/* 腿 */}
            <line x1="-16" y1="-96" x2="-22" y2="-8" stroke="#2E2622" strokeWidth="22" strokeLinecap="round" />
            <line x1="16" y1="-96" x2="22" y2="-8" stroke="#2E2622" strokeWidth="22" strokeLinecap="round" />
            <ellipse cx="-24" cy="-2" rx="22" ry="9" fill="#1F1815" />
            <ellipse cx="24" cy="-2" rx="22" ry="9" fill="#1F1815" />
            {/* 校服 */}
            <path d="M -52 -214 C -60 -180, -56 -128, -44 -92 L 44 -92 C 56 -128, 60 -180, 52 -214 C 20 -228, -20 -228, -52 -214 Z" fill="#C9CFDA" />
            <path d="M -52 -214 C -58 -190 -58 -160 -52 -130" fill="none" stroke="rgba(120,60,40,0.4)" strokeWidth="3" />
            {/* 书包带 */}
            <path d="M -36 -212 C -44 -180, -44 -150, -40 -120" fill="none" stroke="#6E4E36" strokeWidth="9" strokeLinecap="round" />
            <path d="M 36 -212 C 44 -180, 44 -150, 40 -120" fill="none" stroke="#6E4E36" strokeWidth="9" strokeLinecap="round" />
            {/* 皱巴巴的卷子 */}
            <g transform={`translate(4 -138) rotate(${paperWobble * 2})`}>
              <rect x="-34" y="-46" width="68" height="88" rx="4" fill="#FFF7E6" />
              <path d="M -34 -46 L 34 -46 L 34 42 L -34 42 Z" fill="none" stroke="rgba(120,90,60,0.35)" strokeWidth="2" />
              <path d="M -18 -30 L 16 -12 M -18 -8 L 20 8 M -18 14 L 10 26" stroke="rgba(80,60,50,0.4)" strokeWidth="3" strokeLinecap="round" />
              <path d="M -34 -20 L -22 -12 L -34 2 M 34 -4 L 22 4 L 34 16" fill="none" stroke="rgba(80,60,50,0.3)" strokeWidth="2.5" />
            </g>
            {/* 攥着卷子的双手 */}
            <path d="M -46 -172 C -34 -160, -22 -150, -14 -142" fill="none" stroke="#C9CFDA" strokeWidth="20" strokeLinecap="round" />
            <path d="M 50 -172 C 38 -160, 26 -150, 18 -142" fill="none" stroke="#C9CFDA" strokeWidth="20" strokeLinecap="round" />
            <circle cx="-12" cy="-140" r="11" fill="#EBCBA8" />
            <circle cx="16" cy="-140" r="11" fill="#EBCBA8" />
            {/* 头 */}
            <circle cx="0" cy="-268" r="40" fill="#EBCBA8" />
            <path d="M -42 -274 C -44 -314, 42 -322, 44 -274 C 30 -296, -10 -300, -42 -274 Z" fill="#2A201C" />
            {/* 眉、眼、嘴：紧张 vs 放松 */}
            {warmK < 0.5 ? (
              <>
                <path d="M -24 -268 L -10 -278" stroke="#2A201C" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M 24 -268 L 10 -278" stroke="#2A201C" strokeWidth="3.5" strokeLinecap="round" />
                <circle cx="-15" cy="-262" r="3.6" fill="#2A201C" />
                <circle cx="15" cy="-262" r="3.6" fill="#2A201C" />
                <path d="M -10 -244 q 5 -5 10 0 q 5 5 10 0" fill="none" stroke="#2A201C" strokeWidth="3" strokeLinecap="round" />
              </>
            ) : (
              <>
                <path d="M -24 -280 Q -17 -286 -10 -280" fill="none" stroke="#2A201C" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M 24 -280 Q 17 -286 10 -280" fill="none" stroke="#2A201C" strokeWidth="3.5" strokeLinecap="round" />
                <circle cx="-15" cy="-262" r="3.6" fill="#2A201C" />
                <circle cx="15" cy="-262" r="3.6" fill="#2A201C" />
                <path d="M -12 -246 Q 0 -236 12 -246" fill="none" stroke="#2A201C" strokeWidth="3.2" strokeLinecap="round" />
              </>
            )}
            {/* 腮红/窘迫线 */}
            <path d="M -34 -250 l 8 -6 M -30 -246 l 8 -6 M 26 -250 l 8 -6 M 30 -246 l 8 -6" stroke="rgba(214,110,80,0.6)" strokeWidth="2.5" strokeLinecap="round" />
            {/* 冷汗 */}
            <g opacity={sweatK}>
              <path d="M 40 -302 C 46 -292, 50 -286, 50 -280 A 8 8 0 0 1 34 -280 C 34 -286, 36 -292, 40 -302 Z" fill="#BFE4FF" />
              <path d="M -46 -286 C -42 -280, -40 -276, -40 -272 A 6 6 0 0 1 -52 -272 C -52 -276, -50 -280, -46 -286 Z" fill="#BFE4FF" opacity="0.8" />
            </g>
            {/* 软化后的暖光点缀 */}
            {warmK > 0.4 && (
              <Sparkle x={58} y={-330} r={14 * warmK} opacity={warmK} fill="#FFE7BA" />
            )}
          </g>
          {/* 卷起的旧照片边角 */}
          <path d="M 250 -320 L 290 -320 L 290 -280 Z" fill="rgba(255,255,255,0.25)" />
        </g>
        <text x="0" y="308" textAnchor="middle" fill="#5A4030" fontFamily={FONT_SERIF} fontSize="34" fontWeight="600" letterSpacing="6">
          那年 · 十七岁
        </text>
      </g>

      {/* 手足无措的注解 */}
      <SvgChip
        x={906}
        y={226}
        text="手足无措"
        size={28}
        opacity={tw(ls, 2.35, 2.7) * (1 - tw(ls, 3.9, 4.5))}
        fg="#DCE8FF"
        bg="rgba(16, 22, 36, 0.82)"
        border="rgba(170,200,255,0.5)"
      />
      <path
        d="M 820 250 q -24 26 -50 46"
        fill="none"
        stroke="rgba(170,200,255,0.55)"
        strokeWidth="2.5"
        strokeDasharray="6 7"
        opacity={tw(ls, 2.35, 2.7) * (1 - tw(ls, 3.9, 4.5))}
      />

      {/* 现在的你：右侧剪影 + 举槌 */}
      <g opacity={presentK} transform="translate(1510 996)">
        <ellipse cx="0" cy="4" rx="170" ry="22" fill="rgba(0,0,0,0.5)" />
        {/* 腿 */}
        <rect x="-70" y="-260" width="56" height="260" rx="14" fill="#0C101A" />
        <rect x="14" y="-260" width="56" height="260" rx="14" fill="#0C101A" />
        {/* 身体 */}
        <path d="M -118 -258 C -134 -430, -108 -548, 0 -562 C 108 -548, 134 -430, 118 -258 Z" fill="#121826" />
        <path d="M 104 -290 C 122 -410, 96 -528, 20 -556" fill="none" stroke={warmK > 0.5 ? "rgba(255,210,150,0.6)" : "rgba(150,186,255,0.5)"} strokeWidth="4" strokeLinecap="round" />
        {/* 头（侧脸朝左） */}
        <circle cx="-2" cy="-612" r="54" fill="#0C111C" />
        <path d="M -52 -628 C -44 -664, 24 -672, 46 -636 C 22 -650, -22 -650, -52 -628 Z" fill="#080B12" />
        <path d="M -56 -610 C -74 -602, -74 -586, -58 -580" fill="#0C111C" />
        <circle cx="-26" cy="-616" r="3.4" fill={warmK > 0.5 ? "rgba(255,214,160,0.9)" : "rgba(170,200,255,0.85)"} />
        {/* 举起法槌的手臂（绕肩旋转） */}
        <g transform={`translate(70 -486) rotate(${swing})`}>
          <line x1="0" y1="0" x2="118" y2="34" stroke="#131A2A" strokeWidth="52" strokeLinecap="round" />
          <circle cx="118" cy="34" r="26" fill="#1B2436" />
          <line x1="118" y1="34" x2="196" y2="-118" stroke="#8A5E3A" strokeWidth="18" strokeLinecap="round" />
          <g transform="translate(196 -118) rotate(36)">
            <rect x="-62" y="-32" width="124" height="64" rx="12" fill="url(#v2_c16_gavel)" />
            <rect x="-62" y="-32" width="20" height="64" rx="8" fill="#F4D9A8" opacity="0.6" />
            <rect x="42" y="-32" width="20" height="64" rx="8" fill="#6B4326" opacity="0.5" />
          </g>
        </g>
        {/* 另一只手：软化时轻轻递向照片 */}
        <g transform={`translate(-70 -486) rotate(${mix(6, 24, warmK)})`}>
          <line x1="0" y1="0" x2="-104" y2="42" stroke="#121826" strokeWidth="46" strokeLinecap="round" />
          <circle cx="-104" cy="42" r="23" fill="#1A2233" />
        </g>
      </g>

      {/* 现在的眼光 标签 */}
      <SvgChip
        x={1430}
        y={210}
        text={warmK > 0.5 ? "现在的你" : "现在的眼光"}
        size={28}
        opacity={presentK * (1 - warmK * 0.55)}
        fg={warmK > 0.5 ? "#FFE0B0" : "#D6E4FF"}
        bg="rgba(14, 20, 34, 0.8)"
        border={warmK > 0.5 ? "rgba(248,200,140,0.55)" : "rgba(160,190,255,0.5)"}
      />

      {/* 法槌落下的冲击环 */}
      {slamK > 0.01 && (
        <circle cx="520" cy="180" r={40 + (1 - slamK) * 260} fill="none" stroke="rgba(190,214,255,0.5)" strokeWidth={4 * slamK} />
      )}
    </svg>
  );
};

/* =====================================================================
 * CUT 17 (86.7s - 93.1s): 雨夜里提着仅有的一盏小灯往前走
 * "那时候的你 / 已经用尽手里仅有的见识 / 在尽量往前走了"
 * 小人在雨里一步步往前，手里的小灯只有很小一圈光，被风吹得直晃；
 * 每走一步，身后就多一个发着微光的脚印。
 * ===================================================================== */
export const LanternRainScene: React.FC<{ ls: number; frame: number }> = ({ ls, frame }) => {
  const walkX = (t: number): number =>
    keys(
      t,
      [
        [0.2, 512],
        [1.5, 578],
        [3.6, 700],
        [4.0, 718],
        [5.75, 905],
        [6.6, 925],
      ],
      EASE.linear
    );
  const x = walkX(ls);
  const feetY = 852 - tw(ls, 0.2, 6.0, 0, 14, EASE.linear);
  const bob = -Math.abs(Math.sin(ls * 5.6)) * 6;
  const effort = tw(ls, 1.55, 3.3, 0, 1, EASE.inOut);
  const flicker = 0.82 + 0.18 * Math.sin(ls * 27) * tw(ls, 1.4, 1.9);
  const lampR = (170 + effort * 60) * flicker;
  const lampX = x + 82;
  const lampY = feetY - 118 + bob;
  const stepPhase = ls * 5.6;
  const swing = Math.sin(stepPhase) * 26;

  const prints = Array.from({ length: 12 }, (_, i) => 0.45 + i * 0.5).filter((t0) => t0 <= ls);
  const chipK = tw(ls, 1.95, 2.35, 0, 1) * (1 - tw(ls, 4.5, 5.1, 0, 1));

  return (
    <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="v2_c17_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#070E1E" />
          <stop offset="55%" stopColor="#0E1D36" />
          <stop offset="85%" stopColor="#22395A" />
          <stop offset="100%" stopColor="#2B4466" />
        </linearGradient>
        <linearGradient id="v2_c17_ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1D3050" />
          <stop offset="30%" stopColor="#0E1A2E" />
          <stop offset="100%" stopColor="#070C16" />
        </linearGradient>
        <radialGradient id="v2_c17_glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE3AC" stopOpacity="0.9" />
          <stop offset="35%" stopColor="#F7B266" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#F7B266" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="v2_c17_hz" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFC98A" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#FFC98A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1920" height="1080" fill="url(#v2_c17_sky)" />
      <ellipse cx="1250" cy="760" rx="760" ry="200" fill="url(#v2_c17_hz)" />

      {/* 远处城市剪影 */}
      {Array.from({ length: 22 }, (_, i) => {
        const bw = 48 + rnd(i, 31) * 46;
        const bx = i * 92 - 30;
        const bh = 50 + rnd(i, 32) * 130;
        return (
          <g key={i}>
            <rect x={bx} y={772 - bh} width={bw} height={bh} fill="#0D1A30" />
            {Array.from({ length: 5 }, (_, j) =>
              rnd(i * 7 + j, 33) > 0.62 ? (
                <rect key={j} x={bx + 8 + (j % 3) * 12} y={772 - bh + 12 + Math.floor(j / 3) * 16} width="5" height="6" fill="rgba(255,208,140,0.4)" />
              ) : null
            )}
          </g>
        );
      })}
      <rect x="0" y="772" width="1920" height="308" fill="url(#v2_c17_ground)" />
      <line x1="0" y1="772" x2="1920" y2="772" stroke="rgba(180,210,255,0.18)" strokeWidth="2" />

      {/* 地面灯光的倒影 */}
      <ellipse cx={lampX} cy={feetY + 44} rx={lampR * 0.7} ry={lampR * 0.18} fill="url(#v2_c17_glow)" opacity="0.55" />

      {/* 雨丝 */}
      {Array.from({ length: 70 }, (_, i) => {
        const rx = ((rnd(i, 41) * 2200 + frame * (5 + rnd(i, 42) * 4)) % 2240) - 120;
        const ry = ((frame * (24 + rnd(i, 43) * 12) + rnd(i, 44) * 1300) % 1300) - 100;
        const len = 32 + rnd(i, 45) * 30;
        return (
          <line
            key={i}
            x1={rx}
            y1={ry}
            x2={rx - 9}
            y2={ry + len}
            stroke="rgba(170,200,255,0.26)"
            strokeWidth={i % 4 === 0 ? 2 : 1.3}
            strokeLinecap="round"
          />
        );
      })}

      {/* 身后留下的柔化微光脚印 */}
      {prints.map((t0, i) => {
        const px = walkX(t0) + (i % 2 === 0 ? -10 : 16);
        const py = 852 + 34 + (i % 2 === 0 ? -4 : 4);
        const age = ls - t0;
        const op = Math.min(1, age * 6) * (0.34 + 0.2 * rnd(i, 7));
        const sc = 0.78 + (px / 1920) * 0.45;
        return (
          <g key={i} transform={`translate(${px} ${py}) scale(${sc})`} opacity={op}>
            <ellipse cx="0" cy="0" rx="34" ry="12" fill="url(#v2_c17_glow)" opacity={0.62} />
            <ellipse cx="0" cy="0" rx="14" ry="5" fill="#FFE6B8" opacity={0.48} transform="rotate(-6)" />
          </g>
        );
      })}

      {/* 小人 + 小灯 */}
      <g transform={`translate(${x} ${feetY + bob})`}>
        <ellipse cx="0" cy="4" rx="56" ry="10" fill="rgba(0,0,0,0.45)" />
        {/* 腿 */}
        <line x1="-8" y1="-78" x2={-8 + swing} y2="-4" stroke="#0D1830" strokeWidth="20" strokeLinecap="round" />
        <line x1="8" y1="-78" x2={8 - swing} y2="-4" stroke="#0A1326" strokeWidth="20" strokeLinecap="round" />
        <ellipse cx={-8 + swing + 6} cy="-2" rx="17" ry="7" fill="#070D1A" />
        <ellipse cx={8 - swing + 6} cy="-2" rx="17" ry="7" fill="#070D1A" />
        {/* 雨衣/外套 */}
        <path d="M -30 -78 C -38 -128, -32 -158, 0 -162 C 32 -158, 38 -128, 30 -78 Z" fill="#16284A" />
        <path d="M 14 -160 C 30 -150, 36 -118, 28 -80" fill="none" stroke="rgba(255,206,140,0.55)" strokeWidth="2.5" strokeLinecap="round" />
        {/* 背包 */}
        <rect x="-46" y="-148" width="26" height="60" rx="10" fill="#0E1C36" />
        {/* 兜帽下的头 */}
        <circle cx="0" cy="-178" r="25" fill="#122342" />
        <path d="M -24 -184 C -22 -208, 22 -208, 24 -184 C 14 -196, -14 -196, -24 -184 Z" fill="#0B1630" />
        <path d="M 12 -198 C 24 -190, 29 -170, 23 -156" fill="none" stroke="rgba(255,206,140,0.5)" strokeWidth="2.5" strokeLinecap="round" />
        {/* 提灯的手臂 */}
        <line x1="16" y1="-136" x2="58" y2="-128" stroke="#16284A" strokeWidth="16" strokeLinecap="round" />
        <line x1="60" y1="-128" x2="82" y2="-132" stroke="#B4824A" strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* 灯光光晕 */}
      <circle cx={lampX} cy={lampY} r={lampR} fill="url(#v2_c17_glow)" />
      <circle cx={lampX} cy={lampY} r={lampR * 0.42} fill="url(#v2_c17_glow)" opacity={0.8} />
      {/* 小灯本体 */}
      <g transform={`translate(${lampX} ${lampY})`}>
        <rect x="-13" y="-18" width="26" height="36" rx="8" fill="#FFD58E" stroke="#9C6A36" strokeWidth="2.5" />
        <line x1="-13" y1="0" x2="13" y2="0" stroke="rgba(156,106,54,0.6)" strokeWidth="2" />
        <rect x="-9" y="-24" width="18" height="7" rx="3" fill="#7A5228" />
        <rect x="-7" y="18" width="14" height="5" rx="2" fill="#7A5228" />
      </g>

      <SvgChip x={lampX + 14} y={lampY - 82} text="仅有的光" size={28} opacity={chipK} fg="#FFE3B4" />
    </svg>
  );
};

/* =====================================================================
 * CUT 18 (93.1s - 99.6s): 摔过的跤、走错的路、流过的泪 —— 不是废片
 * "那些摔过的跤 / 走错的路 / 流过的眼泪 / 从来不是人生的废片"
 * 三格胶片依次被点亮："废片"红章砸下来又被金色的"保留 KEEP"翻掉。
 * ===================================================================== */
const MiniFall: React.FC = () => (
  <g>
    <rect x="0" y="0" width="340" height="330" fill="#3A2A3C" />
    <rect x="0" y="250" width="340" height="80" fill="#241A2C" />
    {/* 同学/远处人影 */}
    <circle cx="292" cy="150" r="24" fill="#2A1E30" />
    <rect x="272" y="172" width="40" height="90" rx="14" fill="#2A1E30" />
    {/* 飞出去的鞋 */}
    <g transform="translate(56 96) rotate(-28)">
      <path d="M -24 0 L 24 -4 C 30 6, 30 16, 22 20 L -24 20 Z" fill="#3E4B68" />
      <rect x="-24" y="16" width="46" height="8" rx="4" fill="#E8E2D6" />
    </g>
    <path d="M 18 70 q 10 10 0 22 M 36 64 q 14 14 2 30 M 54 72 q 8 8 0 18" fill="none" stroke="rgba(255,210,140,0.55)" strokeWidth="3" strokeLinecap="round" />
    {/* 摔倒的小人（手脚着地） */}
    <circle cx="132" cy="170" r="34" fill="#E9C6A2" />
    <path d="M 102 158 C 104 128, 154 122, 166 152 C 148 140, 122 142, 102 158 Z" fill="#2C211D" />
    <path d="M 122 180 q 6 5 12 0" fill="none" stroke="#3A2A22" strokeWidth="3" strokeLinecap="round" />
    {/* 身体 */}
    <line x1="168" y1="182" x2="236" y2="206" stroke="#C86A4A" strokeWidth="56" strokeLinecap="round" />
    <line x1="168" y1="182" x2="200" y2="204" stroke="#D98262" strokeWidth="46" strokeLinecap="round" />
    {/* 前臂撑地 */}
    <line x1="150" y1="196" x2="116" y2="250" stroke="#C86A4A" strokeWidth="22" strokeLinecap="round" />
    <ellipse cx="112" cy="252" rx="18" ry="9" fill="#E9C6A2" />
    {/* 折叠的腿 */}
    <line x1="236" y1="204" x2="278" y2="246" stroke="#33405C" strokeWidth="32" strokeLinecap="round" />
    <line x1="278" y1="246" x2="214" y2="254" stroke="#2A3550" strokeWidth="26" strokeLinecap="round" />
    <ellipse cx="204" cy="254" rx="18" ry="9" fill="#E8E2D6" />
    {/* 膝盖撞击线 */}
    <path d="M 270 222 l 14 -12 M 288 238 l 18 -4 M 262 210 l 6 -16" stroke="#FFD27A" strokeWidth="3.5" strokeLinecap="round" />
    {/* 散落的卷子 */}
    {[
      [50, 232, -18],
      [296, 228, 14],
      [286, 276, -8],
    ].map(([px, py, r], i) => (
      <rect key={i} x={px} y={py} width="44" height="56" rx="3" fill="#F2E8D6" transform={`rotate(${r} ${px + 22} ${py + 28})`} opacity="0.85" />
    ))}
  </g>
);

const MiniWrongRoad: React.FC = () => (
  <g>
    <rect x="0" y="0" width="340" height="330" fill="#153430" />
    <rect x="0" y="0" width="340" height="180" fill="#1B423A" opacity="0.8" />
    <circle cx="272" cy="62" r="28" fill="#F4D9A0" opacity="0.75" />
    <path d="M 0 232 Q 80 190 170 214 T 340 206 L 340 330 L 0 330 Z" fill="#0E2422" />
    {/* 正确但没人走的大路 */}
    <polygon points="150,330 190,330 216,150 200,150" fill="#7A6A54" opacity="0.5" />
    <line x1="170" y1="330" x2="208" y2="150" stroke="rgba(255,224,170,0.55)" strokeWidth="3" strokeDasharray="14 14" />
    {/* 走错的小路：蜿蜒、碎石、越走越偏 */}
    <path d="M 150 330 C 120 292, 250 274, 244 236 C 238 200, 120 206, 108 176 C 100 156, 150 148, 176 140" fill="none" stroke="#5E7A7A" strokeWidth="30" strokeLinecap="round" opacity="0.85" />
    <path d="M 150 330 C 120 292, 250 274, 244 236 C 238 200, 120 206, 108 176 C 100 156, 150 148, 176 140" fill="none" stroke="#8FB0AC" strokeWidth="3" strokeDasharray="8 12" strokeLinecap="round" />
    {/* 路牌 */}
    <line x1="200" y1="160" x2="200" y2="248" stroke="#B48A5A" strokeWidth="7" strokeLinecap="round" />
    <g transform="translate(200 176)">
      <polygon points="-72,-16 -46,-16 -46,-26 -22,0 -46,26 -46,16 -72,16" fill="#D9B27C" />
      <polygon points="72,-16 46,-16 46,-26 22,0 46,26 46,16 72,16" fill="#B08856" />
    </g>
    {/* 走上岔路的小人（背对） */}
    <g transform="translate(236 236)">
      <ellipse cx="0" cy="4" rx="30" ry="7" fill="rgba(0,0,0,0.4)" />
      <line x1="-7" y1="-44" x2="-8" y2="-2" stroke="#14242A" strokeWidth="13" strokeLinecap="round" />
      <line x1="7" y1="-44" x2="10" y2="-4" stroke="#14242A" strokeWidth="13" strokeLinecap="round" />
      <path d="M -22 -42 C -26 -78, -18 -96, 0 -98 C 18 -96, 26 -78, 22 -42 Z" fill="#E0A85C" />
      <circle cx="0" cy="-116" r="17" fill="#EAC8A4" />
      <path d="M -17 -118 C -16 -136, 16 -136, 17 -118 C 8 -126, -8 -126, -17 -118 Z" fill="#2C211D" />
    </g>
    <text x="262" y="118" fontFamily={FONT_SERIF} fontSize="26" fontWeight="700" fill="rgba(255,220,170,0.8)">
      ?
    </text>
  </g>
);

const MiniTears: React.FC<{ frame: number }> = ({ frame }) => (
  <g>
    <rect x="0" y="0" width="340" height="330" fill="#16243C" />
    <rect x="0" y="0" width="340" height="330" fill="#0C1526" opacity="0.4" />
    {Array.from({ length: 12 }, (_, i) => (
      <line
        key={i}
        x1={20 + i * 30}
        y1={((frame * 8 + i * 47) % 360) - 30}
        x2={12 + i * 30}
        y2={((frame * 8 + i * 47) % 360) + 12}
        stroke="rgba(170,200,255,0.18)"
        strokeWidth="2"
      />
    ))}
    {/* 低头流泪的脸 */}
    <g transform="translate(170 170)">
      <path d="M -98 -30 C -98 -110, 98 -110, 98 -30 L 98 46 C 60 110, -60 110, -98 46 Z" fill="#E9C6A6" />
      <path d="M -104 -34 C -108 -122, 108 -122, 104 -34 C 76 -72, 34 -84, 0 -70 C -38 -84, -76 -72, -104 -34 Z" fill="#2A1F1E" />
      {/* 闭眼垂泪 */}
      <path d="M -58 6 q 16 14 32 0" fill="none" stroke="#2A1F1E" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M 26 6 q 16 14 32 0" fill="none" stroke="#2A1F1E" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M -40 16 C -46 34, -52 48, -42 58 C -32 48, -36 34, -40 16 Z" fill="#9AD4FF" />
      <path d="M 44 16 C 38 36, 32 52, 42 62 C 52 52, 48 36, 44 16 Z" fill="#9AD4FF" opacity="0.9" />
      <path d="M -14 64 q 14 -12 28 0" fill="none" stroke="#2A1F1E" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M -40 36 q 10 8 22 4 M 40 38 q -10 8 -22 4" fill="none" stroke="rgba(214,110,80,0.5)" strokeWidth="5" strokeLinecap="round" />
    </g>
    <circle cx="128" cy="236" r="10" fill="#9AD4FF" opacity="0.8" />
    <circle cx="222" cy="270" r="7" fill="#9AD4FF" opacity="0.6" />
  </g>
);

export const FilmKeptScene: React.FC<{ ls: number; frame: number }> = ({ ls, frame }) => {
  const cues = [0.2, 1.6, 2.62];
  const ends = [1.48, 2.5, 3.8];
  const warmK = tw(ls, 3.85, 4.5, 0, 1, EASE.inOut);
  const roll = tw(ls, 4.6, 6.6, 0, 130, EASE.inOut);

  // "废片"章：3.95 砸下，4.62 被掀飞
  const stampIn = tw(ls, 3.95, 4.13, 0, 1, Easing.bezier(0.4, 0, 0.9, 0.4));
  const stampOut = tw(ls, 4.62, 5.0, 0, 1, EASE.in);
  const stampVis = ls >= 3.95 && stampOut < 1;
  // "保留 KEEP"章：4.78 盖下
  const keepIn = tw(ls, 4.78, 4.98, 0, 1, EASE.snap);
  const keepVis = ls >= 4.78;

  const titles = ["摔过的跤", "走错的路", "流过的眼泪"];
  const xs = [-424, 0, 424];

  return (
    <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="v2_c18_bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#181218" />
          <stop offset="100%" stopColor="#08070C" />
        </linearGradient>
        <filter id="v2_c18_gold" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="10" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <rect width="1920" height="1080" fill="url(#v2_c18_bg)" />
      <circle cx="960" cy="540" r="620" fill="rgba(248, 190, 110, 0.07)" opacity={warmK} />

      <g transform={`translate(${960 - roll} 528) rotate(-2)`}>
        {/* 胶片带 */}
        <rect x="-760" y="-300" width="1520" height="600" rx="18" fill="#13121A" stroke="rgba(255,255,255,0.1)" strokeWidth="3" />
        {Array.from({ length: 26 }, (_, i) => (
          <React.Fragment key={i}>
            <rect x={-740 + i * 58} y="-288" width="34" height="20" rx="5" fill="#07070B" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
            <rect x={-740 + i * 58} y="268" width="34" height="20" rx="5" fill="#07070B" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
          </React.Fragment>
        ))}

        {xs.map((cx, i) => {
          const focus =
            tw(ls, cues[i], cues[i] + 0.22, 0, 1, EASE.out) * (1 - tw(ls, ends[i], ends[i] + 0.22, 0, 1)) +
            (ls >= 3.85 ? warmK : 0);
          const f = Math.min(1, focus);
          const op = 0.36 + f * 0.64;
          const sc = 0.96 + f * 0.05;
          const borderCol = keepVis ? "rgba(248, 196, 120, 0.85)" : `rgba(248, 196, 120, ${0.18 + f * 0.5})`;
          return (
            <g key={i} transform={`translate(${cx} 0) scale(${sc})`} opacity={op}>
              <rect x="-200" y="-244" width="400" height="480" rx="10" fill="#0D0E15" stroke={borderCol} strokeWidth={keepVis ? 4 : 2.5} />
              <g transform="translate(-170 -228) scale(1)">
                <svg width="340" height="330" viewBox="0 0 340 330">
                  {i === 0 && <MiniFall />}
                  {i === 1 && <MiniWrongRoad />}
                  {i === 2 && <MiniTears frame={frame} />}
                </svg>
              </g>
              {/* 暖金罩色 */}
              <rect x="-200" y="-244" width="400" height="420" rx="10" fill="#F6B25E" opacity={warmK * 0.26} />
              <text
                x="0"
                y="216"
                textAnchor="middle"
                fill={f > 0.4 || keepVis ? "#F7C97F" : "#D8CCB8"}
                fontFamily={FONT_SERIF}
                fontSize="32"
                fontWeight={700}
                letterSpacing="6"
              >
                {titles[i]}
              </text>
              {keepVis && (
                <text x="152" y="-214" textAnchor="end" fill="rgba(248,200,140,0.85)" fontFamily={FONT_MONO} fontSize="17" letterSpacing="3">
                  KEEP
                </text>
              )}
            </g>
          );
        })}

        {/* 红色 "废片" 章 */}
        {stampVis && (
          <g
            transform={`translate(${-30 + stampOut * 520} ${-10 - stampOut * 180}) rotate(${-10 - stampOut * 26}) scale(${
              mix(2.3, 1, stampIn) * (1 - stampOut * 0.3)
            })`}
            opacity={stampIn}
          >
            <rect x="-190" y="-82" width="380" height="164" rx="16" fill="rgba(26, 10, 12, 0.86)" stroke="#E85A48" strokeWidth="9" />
            <text x="0" y="34" textAnchor="middle" fill="#F2624E" fontFamily={FONT_SERIF} fontSize="96" fontWeight={900} letterSpacing="18">
              废片
            </text>
          </g>
        )}
        {/* 金色 "保留" 章 */}
        {keepVis && (
          <g transform={`translate(40 26) rotate(-7) scale(${keepIn})`} opacity={Math.min(1, keepIn * 1.4)}>
            <rect x="-220" y="-78" width="440" height="156" rx="16" fill="rgba(30, 20, 10, 0.82)" stroke="#FFD58E" strokeWidth="7" filter="url(#v2_c18_gold)" />
            <text x="-30" y="30" textAnchor="middle" fill="#FFE2AE" fontFamily={FONT_SERIF} fontSize="84" fontWeight={900} letterSpacing="12">
              保留
            </text>
            <text x="130" y="22" textAnchor="middle" fill="#FFE2AE" fontFamily={FONT_MONO} fontSize="30" fontWeight="700" letterSpacing="4">
              KEEP
            </text>
          </g>
        )}
      </g>

      {/* 章碎掉的金屑 */}
      {stampOut > 0.05 &&
        Array.from({ length: 16 }, (_, i) => {
          const ang = (i / 16) * Math.PI * 2;
          const dist = 80 + stampOut * 260 * (0.6 + rnd(i, 61) * 0.7);
          return (
            <circle
              key={i}
              cx={930 + Math.cos(ang) * dist}
              cy={520 + Math.sin(ang) * dist}
              r={(5 - stampOut * 3) * rnd(i, 62) + 2}
              fill={i % 3 === 0 ? "#FFD58E" : "#F8B25E"}
              opacity={(1 - stampOut) * 0.85}
            />
          );
        })}

      <FloatingDust frame={frame} count={30} color="#FFE0A6" bounds={{ x0: 120, x1: 1800, y0: 80, y1: 900 }} />
    </svg>
  );
};

/* =====================================================================
 * CUT 19 (99.6s - 104.8s): 金缮陶碗 —— 裂痕里长出金色的底气
 * "它们最后 / 都会长成你骨头里的底气"
 * ===================================================================== */
export const KintsugiScene: React.FC<{ ls: number; frame: number }> = ({ ls, frame }) => {
  const veins = [
    "M 870 480 L 905 552 L 862 618 L 934 684 L 926 738",
    "M 905 552 L 1018 574 L 1112 528 L 1188 470",
    "M 1018 574 L 1068 648 L 1035 728",
    "M 862 618 L 762 602 L 692 548",
    "M 934 684 L 884 716",
    "M 1112 528 L 1146 566",
  ];
  const grow = tw(ls, 1.0, 3.5, 0, 1, EASE.inOut);
  const halo = tw(ls, 1.2, 3.7, 0, 1, EASE.inOut);
  const endSpark = tw(ls, 3.3, 3.9, 0, 1, EASE.out);

  return (
    <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
      <defs>
        <radialGradient id="v2_c19_bg" cx="50%" cy="46%" r="58%">
          <stop offset="0%" stopColor="#23283B" />
          <stop offset="100%" stopColor="#090B12" />
        </radialGradient>
        <radialGradient id="v2_c19_halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFD48C" stopOpacity="0.42" />
          <stop offset="55%" stopColor="#F4A857" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#F4A857" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="v2_c19_bowl" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2F3954" />
          <stop offset="55%" stopColor="#151B2B" />
          <stop offset="100%" stopColor="#0A0D16" />
        </linearGradient>
        <filter id="v2_c19_gold" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="7" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="v2_c19_beam"><feGaussianBlur stdDeviation="34" /></filter>
      </defs>
      <rect width="1920" height="1080" fill="url(#v2_c19_bg)" />
      <circle cx="960" cy="590" r="560" fill="url(#v2_c19_halo)" opacity={halo} />
      <polygon points="1400,-40 1980,-40 1280,1120 720,1120" fill="rgba(255, 224, 166, 0.16)" filter="url(#v2_c19_beam)" />
      <rect x="0" y="715" width="1920" height="365" fill="#130F0E" />
      <ellipse cx="960" cy="770" rx="285" ry="38" fill="rgba(0,0,0,0.65)" />
      <path d="M 590 420 C 595 625, 725 742, 960 742 C 1195 742, 1325 625, 1330 420 Z" fill="url(#v2_c19_bowl)" stroke="rgba(245,204,136,0.28)" strokeWidth="2.5" />
      <ellipse cx="960" cy="420" rx="370" ry="62" fill="#0D111C" stroke={`rgba(245,204,136,${0.4 + halo * 0.5})`} strokeWidth="3" />
      <ellipse cx="960" cy="430" rx="300" ry="38" fill="none" stroke="rgba(255,220,160,0.18)" strokeWidth="2" />
      <g filter="url(#v2_c19_gold)">
        {veins.map((d, i) => {
          const k = Math.max(0, Math.min(1, grow * 1.45 - i * 0.14));
          if (k <= 0.001) return null;
          return (
            <path
              key={i}
              d={d}
              pathLength={100}
              strokeDasharray={100}
              strokeDashoffset={100 - k * 100}
              fill="none"
              stroke={i === 0 ? "#FCE3A0" : "#F8CA70"}
              strokeWidth={(i === 0 ? 6 : 4.5) + halo * 1.6}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          );
        })}
      </g>
      <Sparkle x={702} y={452} r={16 * endSpark} opacity={endSpark} fill="#FFF0C8" />
      <Sparkle x={1210} y={410} r={20 * endSpark} opacity={endSpark} fill="#FFF0C8" />
      <Sparkle x={960} y={250} r={11 * endSpark} opacity={endSpark * 0.8} fill="#FFE7BA" />
      <FloatingDust frame={frame} count={44} color="#FFE09C" bounds={{ x0: 420, x1: 1560, y0: 120, y1: 760 }} />
    </svg>
  );
};

/* =====================================================================
 * CUT 20 (104.8s - 119.1s): 两部手机 —— 好脾气给陌生人，敷衍留给妈妈
 * "还有一件事 / 越长大越觉得残忍 / 我们总把最好的脾气 / 给了下周就忘了名字的陌生人 /
 *  却把最敷衍的语气 / 留给了最亲近的人"
 * 左边手机从开场就在（不再空屏）：陌生人消息先到、长段客气回复在"最好的脾气"弹出、
 * 联系人名字在"忘了名字"时糊成 ???；右边手机在"最敷衍的语气"滑入，两句话冷冰冰弹出。
 * ===================================================================== */
export const PhonesScene: React.FC<{ ls: number }> = ({ ls }) => {
  const leftK = tw(ls, 0.5, 1.1, 0, 1, EASE.out);
  const leftY = tw(ls, 0.5, 1.1, 36, 0, EASE.out);
  const nameGone = tw(ls, 7.2, 8.0, 0, 1, EASE.inOut);
  const typingL = ls >= 4.55 && ls < 5.25;
  const replyL = tw(ls, 5.25, 5.55, 0, 1, EASE.snap);

  const rightK = tw(ls, 9.25, 9.9, 0, 1, EASE.out);
  const rightX = tw(ls, 9.25, 9.95, 70, 0, EASE.out);
  const momMsg = tw(ls, 9.55, 9.9, 0, 1, EASE.out);
  const cold1 = tw(ls, 10.35, 10.6, 0, 1, EASE.snap);
  const cold2 = tw(ls, 11.45, 11.7, 0, 1, EASE.snap);
  const typingR = ls >= 10.05 && ls < 10.35;
  const headerK = tw(ls, 2.1, 2.7, 0, 1, EASE.out) * (1 - tw(ls, 4.7, 5.3, 0, 1));
  const capK = tw(ls, 12.2, 12.8, 0, 1, EASE.out);
  const coldTint = tw(ls, 10.2, 11.6, 0, 1, EASE.inOut);

  const phoneShell = (children: React.ReactNode): React.ReactNode => (
    <div
      style={{
        width: 450,
        height: 650,
        borderRadius: 44,
        padding: 12,
        background: "linear-gradient(145deg, #2D3342 0%, #161A24 100%)",
        boxShadow: "0 36px 90px rgba(0,0,0,0.78)",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: 34,
          backgroundColor: "#141821",
          padding: "26px 22px",
          display: "flex",
          flexDirection: "column",
          gap: 16,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {children}
      </div>
    </div>
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B0C12", justifyContent: "center", alignItems: "center" }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 30% 45%, rgba(60,120,90,0.12) 0%, transparent 55%)" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 70% 45%, rgba(70,90,130,0.14) 0%, transparent 55%)" }} />

      {/* 顶部主题条 */}
      <div
        style={{
          position: "absolute",
          top: 66,
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 18,
          opacity: headerK,
          translate: `0px ${(1 - headerK) * -10}px`,
        }}
      >
        <div style={{ width: 36, height: 2, backgroundColor: "rgba(244,196,126,0.5)" }} />
        <span style={{ fontFamily: FONT_SERIF, fontSize: 32, fontWeight: 600, color: "rgba(248,214,166,0.9)", letterSpacing: "0.12em" }}>
          越长大 · 越觉得残忍
        </span>
        <div style={{ width: 36, height: 2, backgroundColor: "rgba(244,196,126,0.5)" }} />
      </div>

      <div style={{ display: "flex", flexDirection: "row", gap: 150, alignItems: "center", paddingBottom: 40, marginTop: 10 }}>
        {/* 左：陌生人 */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
            translate: `${300 * (1 - rightK)}px 0px`,
          }}
        >
          <div style={{ opacity: leftK, translate: `0px ${leftY}px` }}>
            {phoneShell(
              <>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                    borderBottom: "1px solid rgba(255,255,255,0.08)",
                    paddingBottom: 14,
                    minHeight: 48,
                  }}
                >
                  <div style={{ position: "relative", height: 32, width: 250 }}>
                    <span
                      style={{
                        position: "absolute",
                        left: 0,
                        top: 0,
                        whiteSpace: "nowrap",
                        fontFamily: FONT_SANS,
                        fontSize: 24,
                        fontWeight: 600,
                        color: "#EFF3FC",
                        opacity: 1 - nameGone,
                        filter: `blur(${nameGone * 8}px)`,
                      }}
                    >
                      王先生（上周认识）
                    </span>
                    <span
                      style={{
                        position: "absolute",
                        left: 0,
                        top: 0,
                        fontFamily: FONT_MONO,
                        fontSize: 26,
                        fontWeight: 600,
                        color: "rgba(170,186,214,0.75)",
                        opacity: nameGone,
                        letterSpacing: "0.12em",
                      }}
                    >
                      ???（下周就忘）
                    </span>
                  </div>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 14, color: "#7CE8B4" }}>ONLINE</span>
                </div>

                {/* 陌生人消息 */}
                <div
                  style={{
                    opacity: tw(ls, 1.5, 1.8, 0, 1),
                    alignSelf: "flex-start",
                    maxWidth: "86%",
                    padding: "14px 18px",
                    borderRadius: "18px 18px 18px 5px",
                    backgroundColor: "#232938",
                    fontFamily: FONT_SANS,
                    fontSize: 21,
                    lineHeight: 1.5,
                    color: "#E4EAF7",
                  }}
                >
                  不好意思这么晚打扰，能帮我看下这份表格吗？
                </div>

                {/* 对方正在输入 → 秒回 */}
                {typingL && (
                  <div
                    style={{
                      alignSelf: "flex-end",
                      padding: "12px 18px",
                      borderRadius: "18px 18px 5px 18px",
                      backgroundColor: "rgba(42,122,88,0.5)",
                      display: "flex",
                      flexDirection: "row",
                      gap: 6,
                    }}
                  >
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: "50%",
                          backgroundColor: "#BFF3DC",
                          opacity: 0.4 + 0.6 * Math.abs(Math.sin(ls * 9 + i)),
                        }}
                      />
                    ))}
                  </div>
                )}
                {ls >= 5.25 && (
                  <div
                    style={{
                      opacity: Math.min(1, replyL * 1.3),
                      alignSelf: "flex-end",
                      maxWidth: "90%",
                      padding: "16px 20px",
                      borderRadius: "18px 18px 5px 18px",
                      backgroundColor: "#2A7A58",
                      fontFamily: FONT_SANS,
                      fontSize: 21,
                      lineHeight: 1.55,
                      color: "#FFFFFF",
                      scale: `${0.86 + replyL * 0.14}`,
                      transformOrigin: "right bottom",
                    }}
                  >
                    完全没关系！一点都不打扰，我现在就帮您仔细核对一遍，马上发给您，您别客气 😊
                  </div>
                )}
                {ls >= 5.65 && (
                  <div
                    style={{
                      alignSelf: "flex-end",
                      fontFamily: FONT_MONO,
                      fontSize: 15,
                      color: "rgba(124,232,180,0.78)",
                      opacity: tw(ls, 5.65, 5.95, 0, 1),
                    }}
                  >
                    ✓ 秒回 · 还加了个笑脸
                  </div>
                )}

                {/* 底部输入框里的"好脾气" */}
                <div
                  style={{
                    marginTop: "auto",
                    borderRadius: 16,
                    backgroundColor: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.09)",
                    padding: "10px 14px",
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    opacity: 0.9,
                  }}
                >
                  <span style={{ fontFamily: FONT_SANS, fontSize: 17, color: "rgba(190,204,228,0.55)" }}>
                    最好的脾气 · 都打在这儿了
                  </span>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 18, color: "#7CE8B4" }}>↑</span>
                </div>
              </>
            )}
          </div>
          <div style={{ opacity: capK, fontFamily: FONT_SANS, fontSize: 23, color: "rgba(160,228,190,0.88)", letterSpacing: "0.06em" }}>
            最好的脾气 · 给了陌生人
          </div>
        </div>

        {/* 右：妈妈 */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, opacity: rightK, translate: `${rightX}px 0px` }}>
          {phoneShell(
            <>
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderBottom: "1px solid rgba(255,255,255,0.08)",
                  paddingBottom: 14,
                  minHeight: 48,
                }}
              >
                <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 10 }}>
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: "50%",
                      backgroundColor: "rgba(247,210,158,0.2)",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      fontFamily: FONT_SANS,
                      fontSize: 18,
                      fontWeight: 700,
                      color: "#F7D29E",
                    }}
                  >
                    妈
                  </div>
                  <span style={{ fontFamily: FONT_SANS, fontSize: 24, fontWeight: 600, color: "#F7D29E" }}>妈妈</span>
                </div>
                <span style={{ fontFamily: FONT_SANS, fontSize: 16, color: "#E86D5B" }}>未接语音 ×2</span>
              </div>

              {/* 妈妈的消息 */}
              <div
                style={{
                  opacity: momMsg,
                  translate: `0px ${(1 - momMsg) * 10}px`,
                  alignSelf: "flex-start",
                  maxWidth: "88%",
                  padding: "14px 18px",
                  borderRadius: "18px 18px 18px 5px",
                  backgroundColor: "#232938",
                  fontFamily: FONT_SANS,
                  fontSize: 21,
                  lineHeight: 1.55,
                  color: "#E4EAF7",
                }}
              >
                降温了记得加衣服，这周末有空回家吃顿饭吗？
              </div>

              {typingR && (
                <div style={{ alignSelf: "flex-end", display: "flex", flexDirection: "row", gap: 6, padding: "10px 4px" }}>
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        backgroundColor: "#9AA6BE",
                        opacity: 0.35 + 0.55 * Math.abs(Math.sin(ls * 10 + i)),
                      }}
                    />
                  ))}
                </div>
              )}
              {ls >= 10.35 && (
                <div
                  style={{
                    opacity: Math.min(1, cold1 * 1.3),
                    alignSelf: "flex-end",
                    padding: "12px 22px",
                    borderRadius: "18px 18px 5px 18px",
                    backgroundColor: "#2D3648",
                    fontFamily: FONT_SANS,
                    fontSize: 23,
                    color: "rgba(235,240,250,0.86)",
                    scale: `${0.86 + cold1 * 0.14}`,
                    transformOrigin: "right bottom",
                  }}
                >
                  忙着呢
                </div>
              )}
              {ls >= 11.45 && (
                <div
                  style={{
                    opacity: Math.min(1, cold2 * 1.3),
                    alignSelf: "flex-end",
                    padding: "12px 22px",
                    borderRadius: "18px 18px 5px 18px",
                    backgroundColor: "#2D3648",
                    fontFamily: FONT_SANS,
                    fontSize: 23,
                    color: "rgba(235,240,250,0.86)",
                    scale: `${0.86 + cold2 * 0.14}`,
                    transformOrigin: "right bottom",
                  }}
                >
                  嗯，再说吧
                </div>
              )}

              {/* 输入框：只剩冷冰冰的快捷回复 */}
              <div
                style={{
                  marginTop: "auto",
                  borderRadius: 16,
                  backgroundColor: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.09)",
                  padding: "10px 14px",
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span style={{ fontFamily: FONT_SANS, fontSize: 17, color: "rgba(190,204,228,0.5)" }}>
                  最敷衍的语气 · 都留在这儿
                </span>
                <span style={{ fontFamily: FONT_MONO, fontSize: 18, color: "rgba(160,176,204,0.55)" }}>↑</span>
              </div>

              {/* 冷色覆盖 */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundColor: "rgba(90, 120, 170, 0.12)",
                  opacity: coldTint,
                  pointerEvents: "none",
                }}
              />
            </>
          )}
          <div style={{ opacity: capK, fontFamily: FONT_SANS, fontSize: 23, color: "rgba(190,204,228,0.85)", letterSpacing: "0.06em" }}>
            最敷衍的语气 · 留给了最亲的人
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
