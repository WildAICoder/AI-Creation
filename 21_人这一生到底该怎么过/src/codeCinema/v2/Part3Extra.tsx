import React from "react";
import { AbsoluteFill, Easing } from "remotion";
import { FloatingDust, SteamPlumes } from "../../cinema/CinemaHelpers";
import { FONT_MONO, FONT_SANS, FONT_SERIF } from "../../fonts";
import { ProceduralSunsetSky } from "../ProceduralCanvas";
import { EASE, mix, rnd, Sparkle, SvgChip, tw } from "./kit";

/* =====================================================================
 * CUT 27 (154.1s - 161.6s): 别再跑"交差的比赛"，去亲口尝一尝味道
 * "别把它过成一场向别人交差的比赛 / 把它过成一场你自己亲身尝过味道的体验"
 * 0-3.2s：跑道、冲刺线、记分牌上别人的分数一路涨，我们排第 4 还在喘着追；
 * 3.3s 起：金色转场，一碗热汤，勺子舀起一勺，酸甜苦辣鲜在四周绽开。
 * ===================================================================== */
const Runner: React.FC<{ x: number; y: number; s?: number; col: string; phase: number; bib?: string; bibCol?: string; sweat?: number }> = ({
  x,
  y,
  s = 1,
  col,
  phase,
  bib,
  bibCol = "#F6C57D",
  sweat = 0,
}) => {
  const sw = Math.sin(phase) * 26;
  const sw2 = Math.cos(phase) * 26;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="4" rx="42" ry="8" fill="rgba(0,0,0,0.4)" />
      <line x1="-4" y1="-70" x2={sw} y2="-4" stroke={col} strokeWidth="21" strokeLinecap="round" />
      <line x1="4" y1="-70" x2={-sw} y2="-4" stroke={col} strokeWidth="21" strokeLinecap="round" />
      <line x1="0" y1="-76" x2="10" y2="-140" stroke={col} strokeWidth="44" strokeLinecap="round" />
      <line x1="8" y1="-136" x2={16 + sw2} y2="-100" stroke={col} strokeWidth="16" strokeLinecap="round" />
      <line x1="-2" y1="-136" x2={-18 - sw2} y2="-104" stroke={col} strokeWidth="16" strokeLinecap="round" />
      <circle cx="16" cy="-166" r="22" fill={col} />
      {bib && (
        <>
          <rect x="-12" y="-118" width="44" height="30" rx="6" fill={bibCol} />
          <text x="10" y="-95" textAnchor="middle" fill="#2A1A12" fontFamily={FONT_SANS} fontSize="21" fontWeight="700">
            {bib}
          </text>
        </>
      )}
      {sweat > 0.05 &&
        [0, 1].map((i) => (
          <path
            key={i}
            d="M 0 0 C 3 6, 5 9, 5 12 A 5 5 0 0 1 -5 12 C -5 9, -3 6, 0 0 Z"
            fill="#BFE4FF"
            opacity={sweat}
            transform={`translate(${40 + i * 10} ${-180 + ((phase * 14 + i * 22) % 46)}) rotate(${20 + i * 20})`}
          />
        ))}
    </g>
  );
};

export const RaceToTasteScene: React.FC<{ ls: number; frame: number }> = ({ ls, frame }) => {
  const aOp = 1 - tw(ls, 3.18, 3.58, 0, 1, EASE.inOut);
  const bOp = tw(ls, 3.26, 3.68, 0, 1, EASE.inOut);
  const flash = Math.max(0, 1 - Math.abs(ls - 3.38) / 0.28);

  const score = Math.round(78 + tw(ls, 0.2, 2.7, 0, 20, EASE.inOut));
  const run = ls * 110;
  const spoonK = tw(ls, 4.05, 4.95, 0, 1, EASE.inOut);
  const dipK = tw(ls, 3.7, 4.05, 0, 1, EASE.inOut);
  const flavors = [
    { t: "酸", x: 496, y: 468, col: "#E7C64A", at: 4.95 },
    { t: "甜", x: 1420, y: 408, col: "#F28E96", at: 5.35 },
    { t: "苦", x: 520, y: 706, col: "#9A6A44", at: 5.75 },
    { t: "辣", x: 1400, y: 712, col: "#E85A40", at: 6.15 },
    { t: "鲜", x: 724, y: 316, col: "#58B6A8", at: 6.55 },
  ];

  return (
    <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="v2_c27_cold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1B2438" />
          <stop offset="100%" stopColor="#0B101C" />
        </linearGradient>
        <linearGradient id="v2_c27_warm" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F8EAD2" />
          <stop offset="100%" stopColor="#E7C08A" />
        </linearGradient>
        <linearGradient id="v2_c27_bowl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3A7680" />
          <stop offset="100%" stopColor="#1D4650" />
        </linearGradient>
        <radialGradient id="v2_c27_sun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF6DC" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#FFE2A8" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* ============ 第一拍：向别人交差的比赛 ============ */}
      {aOp > 0.005 && (
        <g opacity={aOp}>
          <rect width="1920" height="1080" fill="url(#v2_c27_cold)" />
          {/* 背景水印：别人的赛道 */}
          <text x="250" y="500" fill="rgba(180, 200, 240, 0.055)" fontFamily={FONT_SERIF} fontSize="210" fontWeight={800} letterSpacing="30">
            交差
          </text>
          <text x="1160" y="452" fill="rgba(244, 214, 170, 0.5)" fontFamily={FONT_SANS} fontSize="26" letterSpacing="8">
            别人的赛道 · 别人的秒表 · 别人的分数
          </text>
          {/* 跑道 */}
          <rect x="0" y="600" width="1920" height="480" fill="#4E2A2C" />
          {[620, 716, 812, 908, 1004].map((y) => (
            <line key={y} x1="0" y1={y} x2="1920" y2={y} stroke="rgba(245,230,220,0.55)" strokeWidth="4" />
          ))}
          <rect x="0" y="592" width="1920" height="10" fill="rgba(255,255,255,0.25)" />
          {/* 终点线 */}
          <g>
            {Array.from({ length: 10 }, (_, i) =>
              Array.from({ length: 2 }, (_, j) => (
                <rect
                  key={`${i}-${j}`}
                  x={1630 + j * 26}
                  y={604 + i * 47}
                  width="26"
                  height="47"
                  fill={(i + j) % 2 === 0 ? "#F4EDE1" : "#1A1418"}
                />
              ))
            )}
            <text x="1690" y="554" textAnchor="middle" fill="#FFDCA8" fontFamily={FONT_MONO} fontSize="24" letterSpacing="6">
              FINISH
            </text>
          </g>
          {/* 四个选手：我们在第 3 道，落到最后一个 */}
          <Runner x={1390 + run} y={700} col="#2A3248" phase={ls * 15 + 1} bib="1" bibCol="#9FB6E8" />
          <Runner x={1160 + run} y={796} col="#2A3248" phase={ls * 15 + 2.1} bib="2" bibCol="#9FB6E8" />
          <Runner x={1500 + run} y={892} col="#2A3248" phase={ls * 15 + 3.4} bib="4" bibCol="#9FB6E8" />
          <Runner x={860 + run} y={988} s={1.1} col="#5A4630" phase={ls * 16} bib="我" bibCol="#F6C57D" sweat={1} />

          {/* 记分牌 */}
          <g transform="translate(960 150)">
            <rect x="-390" y="-96" width="780" height="196" rx="22" fill="#0E1320" stroke="rgba(160,190,255,0.3)" strokeWidth="2.5" />
            <text x="-350" y="-48" fill="rgba(180,200,235,0.65)" fontFamily={FONT_MONO} fontSize="22" letterSpacing="5">
              别人给你的评分
            </text>
            <text x="-350" y="38" fill="#F4E9D4" fontFamily={FONT_MONO} fontSize="96" fontWeight="700">
              {score}
              <tspan fontSize="42" fill="rgba(244,233,212,0.55)"> / 100</tspan>
            </text>
            <rect x="120" y="-66" width="232" height="56" rx="28" fill="rgba(232,90,72,0.18)" stroke="rgba(240,110,90,0.6)" strokeWidth="2" />
            <text x="236" y="-28" textAnchor="middle" fill="#FF8E7C" fontFamily={FONT_SANS} fontSize="26" fontWeight="600">
              当前第 4 名
            </text>
            <text x="236" y="36" fill="rgba(255,206,140,0.9)" fontFamily={FONT_SANS} fontSize="24" letterSpacing="3">
              {"交差中" + ".".repeat((Math.floor(frame / 9) % 3) + 1)}
            </text>
            <rect x="120" y="52" width="232" height="8" rx="4" fill="rgba(255,255,255,0.1)" />
            <rect x="120" y="52" width={(score / 100) * 232} height="8" rx="4" fill="#F0A850" />
          </g>

          {/* 秒表 */}
          <g transform="translate(250 170)">
            <circle r="66" fill="#101726" stroke="rgba(180,204,240,0.4)" strokeWidth="4" />
            {Array.from({ length: 12 }, (_, i) => {
              const a = (i * 30 * Math.PI) / 180;
              return <line key={i} x1={Math.cos(a) * 50} y1={Math.sin(a) * 50} x2={Math.cos(a) * 58} y2={Math.sin(a) * 58} stroke="rgba(180,204,240,0.55)" strokeWidth="2.5" />;
            })}
            <line x1="0" y1="0" x2={Math.sin(ls * 9) * 44} y2={-Math.cos(ls * 9) * 44} stroke="#FF7A66" strokeWidth="5" strokeLinecap="round" />
            <circle r="5" fill="#FFDCA8" />
            <rect x="-12" y="-86" width="24" height="16" rx="5" fill="rgba(180,204,240,0.5)" />
          </g>
          <text x="250" y="286" textAnchor="middle" fill="rgba(255,150,130,0.85)" fontFamily={FONT_MONO} fontSize="22">
            {"00:" + (12 + ls * 2.4).toFixed(1)}
          </text>
        </g>
      )}

      {/* ============ 第二拍：自己亲身尝过味道的体验 ============ */}
      {bOp > 0.005 && (
        <g opacity={bOp}>
          <rect width="1920" height="1080" fill="url(#v2_c27_warm)" />
          <circle cx="420" cy="120" r="460" fill="url(#v2_c27_sun)" />
          {/* 木桌 */}
          <rect x="0" y="830" width="1920" height="250" fill="#C8925A" />
          <rect x="0" y="830" width="1920" height="14" fill="#E0AE74" />
          {/* 碗的投影 */}
          <ellipse cx="960" cy="884" rx="330" ry="44" fill="rgba(92,54,24,0.28)" />
          {/* 大陶碗 */}
          <g transform="translate(960 690)">
            <path d="M -276 0 C -266 128, -150 196, 0 196 C 150 196, 266 128, 276 0 Z" fill="url(#v2_c27_bowl)" />
            <path d="M -240 44 C -200 130, -110 176, 0 178" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="8" strokeLinecap="round" />
            <ellipse cx="0" cy="0" rx="276" ry="66" fill="#F3E6CE" stroke="#1D4650" strokeWidth="6" />
            <ellipse cx="0" cy="6" rx="248" ry="54" fill="#E8A052" />
            <ellipse cx="0" cy="2" rx="228" ry="44" fill="#F2B468" opacity="0.8" />
            {/* 丰富有层次的手工汤面细节（告别圆点汤！） */}
            <path d="M -180 6 Q -90 22 0 10 Q 90 -2 170 12" fill="none" stroke="#F8E2B4" strokeWidth="7" strokeLinecap="round" opacity="0.72" />
            <path d="M -150 22 Q -50 4 40 24 Q 115 36 160 18" fill="none" stroke="#F5D79E" strokeWidth="6" strokeLinecap="round" opacity="0.65" />
            {/* 溏心荷包蛋 */}
            <g transform="translate(-88, -4) rotate(-8)">
              <ellipse cx="0" cy="0" rx="50" ry="20" fill="#FFFDF6" />
              <ellipse cx="4" cy="-2" rx="20" ry="11" fill="#F29E38" />
              <ellipse cx="-2" cy="-5" rx="6" ry="3" fill="#FFF0C4" opacity="0.7" />
            </g>
            {/* 翠绿葱花与切片香菇 */}
            <ellipse cx="96" cy="-4" rx="28" ry="10" fill="#5A3A24" opacity="0.88" />
            <ellipse cx="96" cy="-5" rx="20" ry="6" fill="#9A7248" opacity="0.65" />
            {[
              [42, 16], [62, 10], [18, -14], [-10, 22], [126, 14], [14, 10],
            ].map(([nx, ny], i) => (
              <ellipse key={i} cx={nx} cy={ny} rx="8" ry="4" fill="#569454" opacity="0.88" />
            ))}
            <path d="M -190 2 q 60 -22 120 0" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="5" strokeLinecap="round" />
          </g>
          {/* 热气 */}
          <SteamPlumes frame={frame} cx={960} cy={676} spread={170} height={290} color="rgba(255,251,240,0.55)" count={7} />
          <SteamPlumes frame={frame + 23} cx={960} cy={670} spread={120} height={260} color="rgba(255,250,236,0.3)" count={5} />

          {/* 勺子：舀起一勺汤 */}
          <g
            transform={`translate(${mix(0, -30, spoonK)} ${mix(46, -96, spoonK)}) rotate(${mix(-8, -19, spoonK)} 1040 650)`}
            opacity={dipK}
          >
            <line x1="1250" y1="384" x2="1052" y2="640" stroke="#D9C6A8" strokeWidth="14" strokeLinecap="round" />
            <line x1="1250" y1="384" x2="1148" y2="514" stroke="#8A6A44" strokeWidth="17" strokeLinecap="round" />
            <ellipse cx="1026" cy="662" rx="64" ry="42" fill="#FBF4E6" stroke="#C9B18A" strokeWidth="5" transform="rotate(-32 1026 662)" />
            <ellipse cx="1023" cy="661" rx="44" ry="26" fill="#E8A052" transform="rotate(-32 1023 661)" />
            {/* 勺里滴落的汤 */}
            {spoonK > 0.4 && (
              <ellipse cx="1004" cy={704 + ((frame * 6) % 40)} rx="5" ry="8" fill="#F2B468" opacity={0.85 * (1 - ((frame * 6) % 40) / 40)} />
            )}
          </g>

          {/* 味道的光环 */}
          {[4.85, 5.25, 5.65, 6.05, 6.45].map((t0, i) => {
            const k = tw(ls, t0, t0 + 1.4, 0, 1, EASE.out);
            if (k <= 0 || k >= 1) return null;
            return (
              <ellipse
                key={i}
                cx="960"
                cy="676"
                rx={180 + k * 480}
                ry={44 + k * 116}
                fill="none"
                stroke={["#E7C64A", "#F28E96", "#9A6A44", "#E85A40", "#58B6A8"][i]}
                strokeWidth={4 * (1 - k)}
                opacity={0.7 * (1 - k)}
              />
            );
          })}

          {/* 酸甜苦辣鲜 */}
          {flavors.map((f, i) => {
            const k = tw(ls, f.at, f.at + 0.36, 0, 1, EASE.snap);
            if (k <= 0.01) return null;
            const bob = Math.sin(frame * 0.06 + i * 1.3) * 7;
            return (
              <g key={i} transform={`translate(${f.x} ${f.y + bob}) scale(${0.5 + k * 0.5})`} opacity={Math.min(1, k * 1.3)}>
                <circle r="52" fill={f.col} opacity="0.92" />
                <circle r="52" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="4" />
                <circle r="64" fill="none" stroke={f.col} strokeWidth="2" opacity="0.35" />
                <text x="0" y="15" textAnchor="middle" fill="#FFFDF6" fontFamily={FONT_SERIF} fontSize="44" fontWeight={700}>
                  {f.t}
                </text>
              </g>
            );
          })}

          <SvgChip x={960} y={176} text="自己尝过 · 才算数" size={30} opacity={tw(ls, 6.3, 6.75)} fg="#7A4A24" bg="rgba(255, 250, 238, 0.88)" border="rgba(160, 104, 56, 0.4)" />
        </g>
      )}

      {/* 转场金闪 */}
      {flash > 0.01 && <rect width="1920" height="1080" fill="#FFF6E2" opacity={flash * 0.85} />}
    </svg>
  );
};

/* =====================================================================
 * CUT 30 (169.6s - 174.7s): 傍晚起风 → 把手机放进兜里 → 抬头看一眼天
 * "傍晚起风的时候 / 把手机放进兜里 / 抬头看一眼天"
 * ===================================================================== */
export const WindSkyScene: React.FC<{ ls: number; frame: number }> = ({ ls, frame }) => {
  const drop = tw(ls, 1.35, 2.3, 0, 800, Easing.bezier(0.45, 0, 0.9, 0.6));
  const phoneGone = ls >= 2.32;
  const pocketK = tw(ls, 0.3, 0.9, 0, 1) * (1 - tw(ls, 3.25, 3.6, 0, 1));
  const headK = tw(ls, 3.32, 3.95, 0, 1, EASE.out);
  const windK = tw(ls, 0.08, 0.5, 0, 1) * (1 - tw(ls, 1.4, 2.0, 0, 1) * 0.55);
  const birdsK = tw(ls, 3.3, 3.8, 0, 1);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0A0F1E" }}>
      <ProceduralSunsetSky globalFrame={frame} />
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        {/* 起风的线条 */}
        {Array.from({ length: 9 }, (_, i) => {
          const x = ((ls * 520 + i * 290) % 2500) - 300;
          const y = 170 + i * 62 + rnd(i, 81) * 26;
          return (
            <path
              key={i}
              d={`M ${x} ${y} q 70 -18 140 0 q 40 10 86 -4`}
              fill="none"
              stroke="rgba(255, 240, 214, 0.42)"
              strokeWidth={2 + (i % 3)}
              strokeLinecap="round"
              opacity={windK * (0.4 + rnd(i, 82) * 0.6)}
            />
          );
        })}

        {/* 裤兜 */}
        {pocketK > 0.01 && (
          <g opacity={pocketK}>
            <path d="M 760 1080 C 762 1006, 838 960, 960 960 C 1082 960, 1158 1006, 1160 1080 Z" fill="#1A2740" stroke="rgba(160,190,255,0.35)" strokeWidth="3" />
            <path d="M 790 1030 C 840 990, 900 978, 960 978" fill="none" stroke="rgba(200,216,246,0.28)" strokeWidth="3" strokeDasharray="10 8" />
            <path d="M 1130 1030 C 1080 990, 1020 978, 960 978" fill="none" stroke="rgba(200,216,246,0.28)" strokeWidth="3" strokeDasharray="10 8" />
          </g>
        )}

        {/* 手机滑进兜里 */}
        {!phoneGone && (
          <g transform={`translate(960 ${560 + drop})`}>
            <rect x="-118" y="-210" width="236" height="420" rx="38" fill="#141822" stroke="#3A4458" strokeWidth="7" />
            <rect x="-100" y="-190" width="200" height="380" rx="26" fill="#0C1018" />
            <rect x="-60" y="-200" width="120" height="16" rx="8" fill="#05070C" />
            <path d="M -92 -176 L -56 -176 L -56 -60 L -92 -60 Z" fill="rgba(170,200,255,0.08)" />
          </g>
        )}

        {/* 抬头看天：自然柔和的后背、微风发梢与夕阳轮廓光（告别大圆耳朵与横带！） */}
        {headK > 0.01 && (
          <g transform={`translate(0 ${(1 - headK) * 130})`} opacity={headK}>
            <path d="M 620 1080 Q 680 946 840 906 Q 960 892 1080 906 Q 1240 946 1300 1080 Z" fill="#0D1220" />
            <path d="M 906 908 L 916 844 L 1004 844 L 1014 908 Z" fill="#0B101C" />
            {/* Natural sculpted back of head with soft wind-swept hair contour */}
            <path
              d="M 862 848 Q 848 790 866 742 Q 892 694 960 692 Q 1032 694 1054 744 Q 1072 794 1058 848 Q 1020 874 960 876 Q 900 874 862 848 Z"
              fill="#0B0F1B"
            />
            <path
              d="M 866 748 Q 888 698 960 694 Q 1028 696 1054 746 Q 1018 724 960 724 Q 902 724 866 748 Z"
              fill="#070A12"
            />
            {/* Delicate golden sunset rim-light curving along crown & right shoulder */}
            <path d="M 964 694 Q 1034 698 1056 758 Q 1064 786 1058 818" fill="none" stroke="rgba(255, 214, 148, 0.56)" strokeWidth="4" strokeLinecap="round" />
            <path d="M 1050 904 Q 1164 934 1244 1016" fill="none" stroke="rgba(255, 204, 138, 0.36)" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        )}

        {/* 飞鸟 */}
        {birdsK > 0.01 &&
          [0, 1, 2, 3].map((i) => {
            const bx = 300 + ((ls - 3.2) * 210 + i * 190) % 1500;
            const by = 290 + (i % 3) * 56 + Math.sin(ls * 1.4 + i) * 12;
            const flap = Math.sin(ls * 9 + i * 1.7) * 6;
            return (
              <path
                key={i}
                d={`M ${bx - 20} ${by} Q ${bx - 9} ${by - 12 - flap} ${bx} ${by} Q ${bx + 9} ${by - 12 - flap} ${bx + 20} ${by}`}
                fill="none"
                stroke="#2A2438"
                strokeWidth="4"
                strokeLinecap="round"
                opacity={birdsK * (0.85 - i * 0.12)}
                transform={`translate(0 ${(1 - birdsK) * 20})`}
              />
            );
          })}
      </svg>
    </AbsoluteFill>
  );
};

/* =====================================================================
 * CUT 31 (174.7s - 182.2s): 一点没用的热爱，只为了让眼睛亮一下
 * "给自己留一点没用的热爱 / 不为了赚钱 / 不为了炫耀 / 只为了让你眼睛亮一下"
 * 戴耳机闭眼听歌的人轻轻晃；"赚钱""炫耀"两块牌子飘进来又被划掉；
 * 5s 一到睁眼，眼里"叮"地亮起星光，整个人暖了一圈。
 * ===================================================================== */
export const EyesLightScene: React.FC<{ ls: number; frame: number }> = ({ ls, frame }) => {
  const openK = tw(ls, 4.95, 5.32, 0, 1, EASE.snap);
  const sparkK = tw(ls, 5.15, 5.6, 0, 1, EASE.out);
  const glowK = tw(ls, 5.0, 5.8, 0, 1, EASE.out);
  const sway = Math.sin(frame * 0.035) * 2.0;

  const moneyIn = tw(ls, 2.3, 2.68, 0, 1, EASE.snap);
  const moneyStrike = tw(ls, 3.0, 3.25, 0, 1);
  const moneyOut = tw(ls, 3.25, 3.7, 0, 1, EASE.in);
  const moneyOp = moneyIn * (1 - moneyOut);

  const showIn = tw(ls, 3.62, 3.98, 0, 1, EASE.snap);
  const showStrike = tw(ls, 4.3, 4.55, 0, 1);
  const showOut = tw(ls, 4.55, 5.0, 0, 1, EASE.in);
  const showOp = showIn * (1 - showOut);

  return (
    <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="v2_c31_bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#221620" />
          <stop offset="55%" stopColor="#3E2426" />
          <stop offset="100%" stopColor="#6E3E2C" />
        </linearGradient>
        <radialGradient id="v2_c31_halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFD9A6" stopOpacity="0.45" />
          <stop offset="60%" stopColor="#F2A860" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#F2A860" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="v2_c31_eyeglow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE9BC" stopOpacity="0.75" />
          <stop offset="55%" stopColor="#FFC878" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#FFC878" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1920" height="1080" fill="url(#v2_c31_bg)" />
      <circle cx="960" cy="520" r="640" fill="url(#v2_c31_halo)" opacity={0.55 + glowK * 0.45} />

      {/* 暖色小串灯与散景 */}
      {Array.from({ length: 11 }, (_, i) => {
        const u = i / 10;
        const bx = 80 + u * 1760;
        const by = 60 + Math.sin(u * Math.PI * 3) * 46 + 46;
        const twk = 0.55 + 0.45 * Math.sin(frame * 0.05 + i * 1.2);
        return (
          <g key={i}>
            <circle cx={bx} cy={by} r={44} fill="url(#v2_c31_halo)" opacity={0.5 * twk} />
            <circle cx={bx} cy={by} r={9} fill="#FFD89A" opacity={0.6 + 0.4 * twk} />
          </g>
        );
      })}
      {Array.from({ length: 10 }, (_, i) => (
        <circle
          key={i}
          cx={rnd(i, 91) * 1920}
          cy={120 + rnd(i, 92) * 420}
          r={18 + rnd(i, 93) * 30}
          fill={i % 2 === 0 ? "rgba(255,196,120,0.12)" : "rgba(255,150,120,0.1)"}
        />
      ))}

      {/* 飘起来又消散的音符 */}
      {Array.from({ length: 9 }, (_, i) => {
        const speed = 52 + rnd(i, 94) * 46;
        const prog = ((ls * speed + i * 97) % 540) / 540;
        const nx = 960 + (i % 2 === 0 ? -1 : 1) * (200 + rnd(i, 95) * 150) + Math.sin(prog * 6 + i) * 26;
        const ny = 560 - prog * 500;
        const op = Math.sin(prog * Math.PI) * (0.55 + glowK * 0.3);
        const sc = 0.8 + rnd(i, 96) * 0.5 + glowK * 0.12;
        return (
          <g key={i} transform={`translate(${nx} ${ny}) scale(${sc}) rotate(${(i % 2 ? 1 : -1) * 12})`} opacity={op}>
            <ellipse cx="0" cy="0" rx="15" ry="11" transform="rotate(-20)" fill="#FFD9A0" />
            <rect x="10" y="-46" width="4.5" height="46" fill="#FFD9A0" />
            <path d="M 14 -46 q 18 6 20 24" fill="none" stroke="#FFD9A0" strokeWidth="4.5" strokeLinecap="round" />
          </g>
        );
      })}

      {/* 人物：戴耳机听歌 */}
      <g transform={`rotate(${sway} 960 1080) translate(0 ${Math.sin(frame * 0.07) * 4})`}>
        {/* 肩膀 */}
        <path d="M 520 1080 C 570 880, 760 790, 960 790 C 1160 790, 1350 880, 1400 1080 Z" fill="#2E4C54" />
        <path d="M 700 890 C 800 856, 1120 856, 1220 890" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="4" />
        <path d="M 898 786 L 1022 786 L 1000 876 L 920 876 Z" fill="#264048" />
        {/* 脖子 */}
        <rect x="918" y="688" width="84" height="104" rx="32" fill="#E4B288" />
        {/* 耳朵 */}
        <ellipse cx="832" cy="580" rx="22" ry="36" fill="#E9B88E" />
        <ellipse cx="1088" cy="580" rx="22" ry="36" fill="#E9B88E" />
        {/* 脸 */}
        <ellipse cx="960" cy="560" rx="128" ry="152" fill="#F3C89F" />
        {/* 头发 */}
        <path d="M 828 548 C 820 372, 1100 372, 1092 548 C 1084 470, 1036 434, 960 430 C 884 434, 836 470, 828 548 Z" fill="#2B1D1B" />
        <path d="M 828 548 C 834 590, 836 622, 842 648 C 852 600, 848 560, 842 528 Z" fill="#2B1D1B" />
        <path d="M 1092 548 C 1086 590, 1084 622, 1078 648 C 1068 600, 1072 560, 1078 528 Z" fill="#2B1D1B" />
        {/* 耳机 */}
        <path d="M 800 530 C 796 356, 1124 356, 1120 530" fill="none" stroke="#DDA75F" strokeWidth="24" strokeLinecap="round" />
        <rect x="776" y="522" width="58" height="112" rx="26" fill="#E7B36A" stroke="#A97238" strokeWidth="4" />
        <rect x="1086" y="522" width="58" height="112" rx="26" fill="#E7B36A" stroke="#A97238" strokeWidth="4" />
        <rect x="794" y="544" width="26" height="68" rx="12" fill="#2A1A14" opacity="0.65" />
        <rect x="1100" y="544" width="26" height="68" rx="12" fill="#2A1A14" opacity="0.65" />

        {/* 眉毛 */}
        <g transform={`translate(0 ${-9 * openK})`}>
          <path d="M 862 540 Q 906 524 950 538" fill="none" stroke="#3A2418" strokeWidth="7" strokeLinecap="round" />
          <path d="M 1058 540 Q 1014 524 970 538" fill="none" stroke="#3A2418" strokeWidth="7" strokeLinecap="round" />
        </g>
        {/* 腮红 */}
        <ellipse cx="866" cy="642" rx="30" ry="18" fill="rgba(238,132,104,0.34)" opacity={0.8 + openK * 0.2} />
        <ellipse cx="1054" cy="642" rx="30" ry="18" fill="rgba(238,132,104,0.34)" opacity={0.8 + openK * 0.2} />
        {/* 鼻子 */}
        <path d="M 954 598 q 8 16 14 1" fill="none" stroke="#C98F6A" strokeWidth="4.5" strokeLinecap="round" />

        {/* 闭着的眼睛 */}
        {openK < 0.99 && (
          <g opacity={1 - openK}>
            <path d="M 868 582 Q 908 604 948 582" fill="none" stroke="#3A2418" strokeWidth="7.5" strokeLinecap="round" />
            <path d="M 1052 582 Q 1012 604 972 582" fill="none" stroke="#3A2418" strokeWidth="7.5" strokeLinecap="round" />
          </g>
        )}
        {/* 睁开的眼睛：眼里有光 */}
        {openK > 0.01 && (
          <g opacity={openK}>
            <ellipse cx="960" cy="572" rx="250" ry="130" fill="url(#v2_c31_eyeglow)" opacity={sparkK} />
            {[
              { ex: 906, ey: 578 },
              { ex: 1014, ey: 578 },
            ].map((e, i) => (
              <g key={i} transform={`translate(${e.ex} ${e.ey})`}>
                <ellipse rx="39" ry={27 * (0.45 + openK * 0.55)} fill="#FFFDF8" />
                <circle cx="2" cy="1" r="21" fill="#6E4528" />
                <circle cx="2" cy="1" r="11" fill="#1E120C" />
                <circle cx="-5" cy="-6" r="5.5" fill="#FFFFFF" opacity="0.9" />
                <ellipse rx="39" ry={27 * (0.45 + openK * 0.55)} fill="none" stroke="#3A2418" strokeWidth="6" />
                <path d="M -39 -10 Q 0 -40 39 -10" fill="none" stroke="#3A2418" strokeWidth="7.5" strokeLinecap="round" />
                {/* 眼里的星 */}
                <Sparkle x={-12} y={-10} r={17 * sparkK * (0.85 + 0.15 * Math.sin(frame * 0.2 + i))} opacity={sparkK} fill="#FFF6DA" />
                <Sparkle x={14} y={8} r={7 * sparkK} opacity={sparkK} fill="#FFF6DA" rot={20} />
              </g>
            ))}
            <Sparkle x={742} y={486} r={24 * sparkK * (0.7 + 0.3 * Math.sin(frame * 0.16))} opacity={sparkK} fill="#FFF0C8" />
            <Sparkle x={1182} y={478} r={28 * sparkK * (0.7 + 0.3 * Math.cos(frame * 0.14))} opacity={sparkK} fill="#FFF0C8" />
            <Sparkle x={960} y={506} r={11 * sparkK * (0.8 + 0.2 * Math.sin(frame * 0.2))} opacity={sparkK * 0.85} fill="#FFF0C8" />
            <circle cx="960" cy="578" r={110 + sparkK * 170} fill="none" stroke={`rgba(255, 226, 170, ${Math.max(0, 1 - sparkK) * 0.7})`} strokeWidth="4" />
          </g>
        )}

        {/* 嘴：闭眼时浅笑，睁眼时笑开 */}
        {openK < 0.5 ? (
          <path d="M 918 664 Q 960 692 1002 664" fill="none" stroke="#8A3E32" strokeWidth="6.5" strokeLinecap="round" />
        ) : (
          <g opacity={tw(openK, 0.5, 1, 0, 1)}>
            <path d="M 908 658 Q 960 726 1012 658 Z" fill="#7A2E28" />
            <path d="M 934 700 Q 960 678 986 700 Q 960 714 934 700 Z" fill="#E87A6A" />
          </g>
        )}
      </g>

      {/* 暖光罩 */}
      <rect width="1920" height="1080" fill="#FFB466" opacity={glowK * 0.08} />

      {/* "赚钱"牌子：飘进来，被划掉 */}
      {moneyOp > 0.01 && (
        <g transform={`translate(${430 - (1 - moneyIn) * 90 - moneyOut * 70} ${392 + Math.sin(frame * 0.06) * 6}) scale(${0.86 + moneyIn * 0.14})`} opacity={moneyOp}>
          <circle r="64" fill="#F2C463" stroke="#A8752A" strokeWidth="5" />
          <circle r="50" fill="none" stroke="rgba(120,74,20,0.35)" strokeWidth="3" strokeDasharray="5 7" />
          <text x="0" y="22" textAnchor="middle" fill="#6E4414" fontFamily={FONT_SERIF} fontSize="66" fontWeight={800}>
            ¥
          </text>
          <circle cx="92" cy="-46" r="20" fill="#E8B24E" stroke="#A8752A" strokeWidth="3" />
          <circle cx="116" cy="-8" r="15" fill="#F6CD74" stroke="#A8752A" strokeWidth="3" />
          {moneyStrike > 0.01 && (
            <line x1="-78" y1="-74" x2={-78 + 156 * moneyStrike} y2={-74 + 148 * moneyStrike} stroke="#FF6E5C" strokeWidth="11" strokeLinecap="round" />
          )}
          <SvgChip x={0} y={100} text="不为了赚钱" size={26} opacity={moneyStrike} fg="#FFD9C0" bg="rgba(40, 18, 16, 0.8)" border="rgba(255,140,110,0.5)" />
        </g>
      )}

      {/* "炫耀"牌子：飘进来，被划掉 */}
      {showOp > 0.01 && (
        <g transform={`translate(${1490 + (1 - showIn) * 90 + showOut * 70} ${392 + Math.sin(frame * 0.06 + 1.5) * 6}) scale(${0.86 + showIn * 0.14})`} opacity={showOp}>
          <rect x="-156" y="-58" width="312" height="116" rx="58" fill="rgba(34, 24, 22, 0.88)" stroke="#E7B36A" strokeWidth="4" />
          {/* 小奖杯 */}
          <g transform="translate(-104 -4) scale(0.9)">
            <path d="M -22 -34 L 22 -34 L 16 0 C 12 16, -12 16, -16 0 Z" fill="#E8B24E" />
            <path d="M -22 -28 C -42 -28, -40 -4, -20 -6 M 22 -28 C 42 -28, 40 -4, 20 -6" fill="none" stroke="#E8B24E" strokeWidth="6" strokeLinecap="round" />
            <rect x="-6" y="14" width="12" height="14" fill="#B8862E" />
            <rect x="-20" y="28" width="40" height="9" rx="4" fill="#B8862E" />
          </g>
          <text x="22" y="13" textAnchor="middle" fill="#FFE0B0" fontFamily={FONT_SANS} fontSize="33" fontWeight={600}>
            ♥ 1.2 万赞
          </text>
          {showStrike > 0.01 && (
            <line x1="-170" y1="-66" x2={-170 + 340 * showStrike} y2={-66 + 132 * showStrike} stroke="#FF6E5C" strokeWidth="11" strokeLinecap="round" />
          )}
          <SvgChip x={0} y={98} text="不为了炫耀" size={26} opacity={showStrike} fg="#FFD9C0" bg="rgba(40, 18, 16, 0.8)" border="rgba(255,140,110,0.5)" />
        </g>
      )}
    </svg>
  );
};

/* =====================================================================
 * CUT 33 (186.1s - 195.6s): 寻常的周二过暖了，大半辈子就稳了
 * "能把这些寻常的周二 / 普通的傍晚过暖了 / 这一生的大半 / 就已经稳了"
 * 台历撕下一页还是"星期二"；傍晚的光漫进窗；底部 30 格的日子条一格一格
 * 亮到"大半"，"稳"字落下，画面不再晃。
 * ===================================================================== */
export const TuesdayStableScene: React.FC<{ ls: number; frame: number }> = ({ ls, frame }) => {
  const tearK = tw(ls, 0.12, 1.0, 0, 1, EASE.inOut);
  const eveK = tw(ls, 2.3, 4.1, 0, 1, EASE.inOut);
  const panelK = tw(ls, 4.5, 4.95, 0, 1, EASE.out);
  const fillK = tw(ls, 4.72, 6.25, 0, 1, EASE.linear);
  const litCells = Math.floor(fillK * 30 + 0.001);
  const steadyK = tw(ls, 6.5, 6.95, 0, 1, EASE.snap);
  const settle = ls > 6.5 ? Math.sin((ls - 6.5) * 20) * Math.exp(-(ls - 6.5) * 6) * 6 : 0;

  const skyTop = `rgb(${Math.round(mix(247, 240, eveK))}, ${Math.round(mix(223, 150, eveK))}, ${Math.round(mix(182, 98, eveK))})`;
  const skyBot = `rgb(${Math.round(mix(235, 196, eveK))}, ${Math.round(mix(203, 96, eveK))}, ${Math.round(mix(154, 66, eveK))})`;

  return (
    <AbsoluteFill style={{ background: "linear-gradient(160deg, #F8EBD6 0%, #EBD0A9 100%)", overflow: "hidden" }}>
      {/* 左：台历 */}
      <div style={{ position: "absolute", left: 250, top: 146, width: 520 }}>
        <div
          style={{
            borderRadius: 24,
            backgroundColor: "#FFFBF4",
            border: "1.5px solid rgba(184, 114, 62, 0.28)",
            boxShadow: "0 36px 90px rgba(120, 74, 34, 0.2)",
            overflow: "hidden",
          }}
        >
          <div style={{ backgroundColor: "#C86733", padding: "22px 36px", display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: FONT_MONO, fontSize: 20, color: "#FFF6EB", letterSpacing: "0.18em" }}>ORDINARY TUESDAY</span>
            <span style={{ fontFamily: FONT_SANS, fontSize: 22, color: "#FFF6EB" }}>宜 · 慢慢生活</span>
          </div>
          <div style={{ padding: "52px 44px 64px", display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
            <span style={{ fontFamily: FONT_SERIF, fontSize: 112, fontWeight: 700, letterSpacing: "0.14em", color: "#281D15" }}>星期二</span>
            <span style={{ fontFamily: FONT_SANS, fontSize: 28, color: "#7A5D46", letterSpacing: "0.14em" }}>普通的傍晚 · 微微起风</span>
          </div>
        </div>
        {/* 撕下来的那张：还是同一天 */}
        {tearK < 1 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 24,
              backgroundColor: "#FFFBF4",
              border: "1.5px solid rgba(184, 114, 62, 0.28)",
              boxShadow: "0 30px 70px rgba(120, 74, 34, 0.24)",
              overflow: "hidden",
              translate: `${tearK * 200}px ${-tearK * 230}px`,
              rotate: `${tearK * 16}deg`,
              opacity: 1 - tw(ls, 0.72, 1.02, 0, 1),
            }}
          >
            <div style={{ backgroundColor: "#C86733", padding: "22px 36px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: FONT_MONO, fontSize: 20, color: "#FFF6EB", letterSpacing: "0.18em" }}>ORDINARY TUESDAY</span>
              <span style={{ fontFamily: FONT_SANS, fontSize: 22, color: "#FFF6EB" }}>宜 · 慢慢生活</span>
            </div>
            <div style={{ padding: "52px 44px 64px", display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
              <span style={{ fontFamily: FONT_SERIF, fontSize: 112, fontWeight: 700, letterSpacing: "0.14em", color: "#281D15" }}>星期二</span>
              <span style={{ fontFamily: FONT_SANS, fontSize: 28, color: "#7A5D46", letterSpacing: "0.14em" }}>普通的傍晚 · 微微起风</span>
            </div>
          </div>
        )}
        {/* 撕下的旧页（干净错落在主日历下方，绝不遮挡底部进度条！） */}
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 36 + i * 24,
              top: 472 + i * 10,
              width: 248,
              height: 62,
              borderRadius: 10,
              backgroundColor: "#FFF7EA",
              border: "1px solid rgba(184,124,70,0.25)",
              boxShadow: "0 8px 18px rgba(120,74,34,0.12)",
              rotate: `${-3 + i * 3}deg`,
              opacity: tw(ls, 0.55 + i * 0.35, 0.95 + i * 0.35, 0, 1),
              display: "flex",
              alignItems: "center",
              paddingLeft: 20,
              fontFamily: FONT_SERIF,
              fontSize: 22,
              fontWeight: 600,
              color: "#A87A52",
              letterSpacing: "0.12em",
            }}
          >
            星期二 · 平安
          </div>
        ))}
      </div>

      {/* 右：窗与傍晚 */}
      <div
        style={{
          position: "absolute",
          left: 1090,
          top: 150,
          width: 540,
          height: 560,
          borderRadius: 10,
          border: "16px solid #8A5A3A",
          boxShadow: "0 30px 70px rgba(120, 74, 34, 0.24)",
          overflow: "hidden",
          background: `linear-gradient(180deg, ${skyTop} 0%, ${skyBot} 100%)`,
        }}
      >
        {/* 云与落日 */}
        <div style={{ position: "absolute", left: 90, top: 110, width: 200, height: 34, borderRadius: 99, backgroundColor: "rgba(255,255,255,0.22)" }} />
        <div style={{ position: "absolute", left: 240, top: 180, width: 240, height: 30, borderRadius: 99, backgroundColor: "rgba(255,255,255,0.16)" }} />
        <div
          style={{
            position: "absolute",
            left: 300,
            top: 180 + eveK * 160,
            width: 150,
            height: 150,
            borderRadius: "50%",
            background: "radial-gradient(circle, #FFF7DE 0%, #FFE0A0 55%, rgba(255,206,130,0) 72%)",
            opacity: 0.75 + eveK * 0.25,
          }}
        />
        {/* 窗外屋顶剪影 */}
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 130, backgroundColor: "rgba(70,40,24,0.72)" }} />
        <div style={{ position: "absolute", left: 70, bottom: 110, width: 110, height: 110, backgroundColor: "rgba(56,32,20,0.72)" }} />
        <div style={{ position: "absolute", left: 350, bottom: 110, width: 90, height: 150, backgroundColor: "rgba(56,32,20,0.72)" }} />
        {/* 暖光洒进屋 */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(115deg, rgba(255,214,150,0) 35%, rgba(255,214,150,0.34) 80%)",
            opacity: eveK,
          }}
        />
        {/* 窗棂 */}
        <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 10, marginLeft: -5, backgroundColor: "#8A5A3A" }} />
        <div style={{ position: "absolute", top: "46%", left: 0, right: 0, height: 10, backgroundColor: "#8A5A3A" }} />
      </div>
      {/* 窗台纯代码陶瓷盆栽（告别 Emoji 和重叠色块） */}
      <div style={{ position: "absolute", left: 1126, top: 706, width: 468, height: 18, borderRadius: 6, backgroundColor: "#7A4E32" }} />
      <svg width="110" height="126" viewBox="0 0 110 126" style={{ position: "absolute", left: 1430, top: 584 }}>
        <path d="M 32 76 L 78 76 L 70 122 L 40 122 Z" fill="#C46B3B" stroke="#8C4422" strokeWidth="2" />
        <rect x="28" y="66" width="54" height="12" rx="4" fill="#D47946" />
        <path d="M 55 66 Q 52 38 55 20" stroke="#4D7844" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M 55 52 Q 30 42 22 22 Q 44 26 55 52 Z" fill="#5D8C4E" />
        <path d="M 55 44 Q 82 34 88 14 Q 64 20 55 44 Z" fill="#6EA05A" />
        <path d="M 55 28 Q 42 10 55 4 Q 68 10 55 28 Z" fill="#7FB468" />
      </svg>

      {/* 桌上的杯子 */}
      <div style={{ position: "absolute", left: 820, top: 680, width: 110, height: 120 }}>
        <div style={{ position: "absolute", left: 14, top: 34, width: 82, height: 78, borderRadius: "6px 6px 30px 30px", backgroundColor: "#FFF8EC", border: "2px solid #C9A074" }} />
        <div style={{ position: "absolute", left: 24, top: 46, width: 62, height: 16, borderRadius: "50%", backgroundColor: "#D98B3E" }} />
        <svg width="110" height="60" viewBox="0 0 110 60" style={{ position: "absolute", left: 0, top: -14 }}>
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              d={`M ${38 + i * 16} 46 q ${-6 + Math.sin(frame * 0.06 + i) * 6} -14 2 -24 q ${6 - Math.sin(frame * 0.06 + i) * 6} -12 -2 -20`}
              fill="none"
              stroke="rgba(200,160,120,0.6)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          ))}
        </svg>
      </div>

      {/* 底部：这一生的大半已经稳了 */}
      <div
        style={{
          position: "absolute",
          left: 360,
          top: 800,
          width: 1200,
          height: 118,
          borderRadius: 28,
          backgroundColor: "rgba(36, 23, 14, 0.88)",
          border: "1.5px solid rgba(248, 200, 140, 0.34)",
          boxShadow: "0 24px 60px rgba(80, 44, 16, 0.3)",
          opacity: panelK,
          translate: `0px ${(1 - panelK) * 26 + settle}px`,
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          padding: "0 40px",
          gap: 28,
        }}
      >
        <span style={{ fontFamily: FONT_SERIF, fontSize: 32, fontWeight: 600, color: "#FFE0B0", letterSpacing: "0.1em", whiteSpace: "nowrap" }}>
          这一生的大半
        </span>
        <div style={{ display: "flex", flexDirection: "row", gap: 9 }}>
          {Array.from({ length: 30 }, (_, i) => {
            const lit = i < litCells;
            return (
              <div
                key={i}
                style={{
                  width: 21,
                  height: 40,
                  borderRadius: 6,
                  backgroundColor: lit ? `rgba(246, ${Math.round(190 - i * 1.5)}, ${Math.round(120 - i * 1.4)}, 1)` : "rgba(255,255,255,0.09)",
                  boxShadow: lit ? "0 0 12px rgba(246,180,110,0.35)" : "none",
                }}
              />
            );
          })}
        </div>
        <span
          style={{
            fontFamily: FONT_SERIF,
            fontSize: 52,
            fontWeight: 800,
            color: "#FFD9A0",
            opacity: steadyK,
            scale: `${0.6 + steadyK * 0.4}`,
            marginLeft: 6,
            textShadow: "0 0 26px rgba(255,200,130,0.5)",
          }}
        >
          稳
        </span>
      </div>

      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <FloatingDust frame={frame} count={26} color="#FFF1D2" />
      </svg>
    </AbsoluteFill>
  );
};

/* =====================================================================
 * CUT 36 (215.3s - 225.7s): 五张拍立得，五段真真切切活过的滋味
 * "甜的我尝过了 / 苦的我也扛下来了 / 怕过哭过 / 但也真的大笑过 / 认真爱过"
 * 每一句字幕落下，就有一张带着画面的拍立得弹到桌上。
 * ===================================================================== */
const PolaroidSweet: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="v2_c36_sweet" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFE7BC" />
        <stop offset="100%" stopColor="#F7B07E" />
      </linearGradient>
    </defs>
    <rect width="264" height="220" fill="url(#v2_c36_sweet)" />
    <circle cx="204" cy="52" r="30" fill="#FFF4D2" opacity="0.9" />
    <circle cx="204" cy="52" r="46" fill="none" stroke="rgba(255,244,210,0.4)" strokeWidth="3" />
    {/* 西瓜 */}
    <g transform="translate(118 128) rotate(-8)">
      <path d="M -92 0 A 92 92 0 0 1 92 0 Z" fill="#3F8E52" />
      <path d="M -82 0 A 82 82 0 0 1 82 0 Z" fill="#F2E6C8" />
      <path d="M -74 0 A 74 74 0 0 1 74 0 Z" fill="#E85A5A" />
      {[-40, -14, 14, 40].map((dx, i) => (
        <ellipse key={i} cx={dx} cy={-34 - (i === 1 || i === 2 ? 12 : 0)} rx="4" ry="7" fill="#2A1A18" />
      ))}
    </g>
    {/* 冰淇淋 */}
    <g transform="translate(56 160)">
      <polygon points="-24,0 24,0 0,64" fill="#D9A05C" stroke="#B47A3C" strokeWidth="2" />
      <circle cx="0" cy="-12" r="27" fill="#FFF0DC" />
      <circle cx="-14" cy="-24" r="20" fill="#F8A8B4" />
      <circle cx="14" cy="-26" r="18" fill="#C9E6BC" />
      <circle cx="0" cy="-40" r="9" fill="#E85A5A" />
    </g>
  </g>
);

const PolaroidBitter: React.FC<{ frame: number }> = ({ frame }) => (
  <g>
    <defs>
      <linearGradient id="v2_c36_bitter" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1E2B48" />
        <stop offset="100%" stopColor="#0C1322" />
      </linearGradient>
    </defs>
    <rect width="264" height="220" fill="url(#v2_c36_bitter)" />
    <circle cx="212" cy="42" r="24" fill="#EFE6D2" />
    <circle cx="224" cy="36" r="20" fill="#16223C" />
    <rect x="0" y="176" width="264" height="44" fill="#161C2E" />
    {/* 台灯 */}
    <line x1="52" y1="176" x2="52" y2="70" stroke="#8A7258" strokeWidth="5" strokeLinecap="round" />
    <line x1="52" y1="70" x2="104" y2="52" stroke="#8A7258" strokeWidth="5" strokeLinecap="round" />
    <path d="M 90 40 L 136 58 L 118 92 L 78 74 Z" fill="#DDAF6E" />
    <polygon points="112,72 100,176 200,176 132,62" fill="rgba(255,214,150,0.16)" />
    {/* 苦咖啡 */}
    <g transform="translate(154 132)">
      <ellipse cx="0" cy="48" rx="52" ry="10" fill="rgba(0,0,0,0.5)" />
      <path d="M -38 0 L 38 0 C 36 34, 24 46, 0 46 C -24 46, -36 34, -38 0 Z" fill="#E8DFD0" />
      <ellipse cx="0" cy="0" rx="38" ry="10" fill="#3A2418" />
      <path d="M 38 8 C 62 8, 62 34, 36 34" fill="none" stroke="#E8DFD0" strokeWidth="7" />
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M ${-20 + i * 20} -8 q ${-6 + Math.sin(frame * 0.08 + i) * 6} -14 0 -24 q ${6 - Math.sin(frame * 0.08 + i) * 6} -12 0 -20`}
          fill="none"
          stroke="rgba(230,220,205,0.5)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      ))}
    </g>
    <text x="132" y="206" textAnchor="middle" fill="rgba(200,214,240,0.4)" fontFamily={FONT_MONO} fontSize="14" letterSpacing="3">
      02:14 · 再撑一下
    </text>
  </g>
);

const PolaroidCry: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="v2_c36_cry" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#26344F" />
        <stop offset="100%" stopColor="#111A2E" />
      </linearGradient>
    </defs>
    <rect width="264" height="220" fill="url(#v2_c36_cry)" />
    {/* 雨 */}
    {Array.from({ length: 14 }, (_, i) => (
      <line key={i} x1={10 + i * 19} y1={((i * 37) % 150) - 10} x2={2 + i * 19} y2={((i * 37) % 150) + 26} stroke="rgba(170,200,255,0.3)" strokeWidth="2.5" strokeLinecap="round" />
    ))}
    {/* 乌云 */}
    <g fill="#3A4A6C">
      <circle cx="56" cy="56" r="30" />
      <circle cx="96" cy="46" r="38" />
      <circle cx="140" cy="58" r="28" />
      <rect x="42" y="56" width="116" height="28" rx="14" />
    </g>
    {/* 大雨滴 */}
    <path d="M 52 100 C 62 118, 68 126, 68 136 A 16 16 0 0 1 36 136 C 36 126, 42 118, 52 100 Z" fill="#9AD4FF" />
    {/* 伞下抱膝的人 */}
    <g transform="translate(168 150)">
      <ellipse cx="0" cy="48" rx="54" ry="8" fill="rgba(0,0,0,0.4)" />
      <path d="M -52 -18 A 52 52 0 0 1 52 -18 Z" fill="#C8584A" />
      <path d="M -52 -18 L 52 -18" stroke="#8A3A30" strokeWidth="3" />
      <line x1="0" y1="-18" x2="0" y2="34" stroke="#B48A5A" strokeWidth="4" strokeLinecap="round" />
      <path d="M 0 -18 q 16 4 16 20" fill="none" stroke="#B48A5A" strokeWidth="4" strokeLinecap="round" />
      <line x1="-10" y1="8" x2="-10" y2="42" stroke="#1E2A40" strokeWidth="15" strokeLinecap="round" />
      <line x1="8" y1="8" x2="8" y2="42" stroke="#1E2A40" strokeWidth="15" strokeLinecap="round" />
      <path d="M -20 10 C -24 -8, -16 -22, 0 -24 C 16 -22, 24 -8, 20 10 Z" fill="#2A3C58" />
      <circle cx="0" cy="-36" r="15" fill="#E3B896" />
      <path d="M -15 -38 C -14 -54, 14 -54, 15 -38 C 8 -46, -8 -46, -15 -38 Z" fill="#2A201C" />
    </g>
    {/* 地上水洼 */}
    <ellipse cx="72" cy="188" rx="46" ry="9" fill="rgba(150,190,255,0.25)" />
    <ellipse cx="72" cy="188" rx="24" ry="5" fill="none" stroke="rgba(170,205,255,0.4)" strokeWidth="2" />
  </g>
);

const PolaroidLaugh: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="v2_c36_laugh" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFEBAE" />
        <stop offset="100%" stopColor="#FFC56A" />
      </linearGradient>
    </defs>
    <rect width="264" height="220" fill="url(#v2_c36_laugh)" />
    {Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2;
      return (
        <line
          key={i}
          x1={132 + Math.cos(a) * 92}
          y1={112 + Math.sin(a) * 86}
          x2={132 + Math.cos(a) * 112}
          y2={112 + Math.sin(a) * 104}
          stroke="rgba(226, 130, 52, 0.55)"
          strokeWidth="6"
          strokeLinecap="round"
        />
      );
    })}
    <circle cx="132" cy="112" r="76" fill="#F6C594" />
    <path d="M 58 104 C 54 34, 210 34, 206 104 C 186 70, 160 58, 132 58 C 104 58, 78 70, 58 104 Z" fill="#3A2A20" />
    {/* 笑弯的眼睛 */}
    <path d="M 88 102 Q 104 84 120 102" fill="none" stroke="#3A2A20" strokeWidth="7" strokeLinecap="round" />
    <path d="M 144 102 Q 160 84 176 102" fill="none" stroke="#3A2A20" strokeWidth="7" strokeLinecap="round" />
    <path d="M 80 118 q 8 6 16 2 M 168 120 q 8 4 16 -2" fill="none" stroke="rgba(214,110,80,0.5)" strokeWidth="3.5" strokeLinecap="round" />
    {/* 张大嘴笑 */}
    <path d="M 92 130 Q 132 190 172 130 Z" fill="#7A2E28" />
    <path d="M 108 140 L 156 140 L 152 148 L 112 148 Z" fill="#FFF8EC" />
    <ellipse cx="132" cy="164" rx="22" ry="10" fill="#E87A6A" />
    {/* 笑出的眼泪 */}
    <path d="M 66 92 q -8 8 0 14" fill="none" stroke="#7AC0F0" strokeWidth="5" strokeLinecap="round" />
    <path d="M 198 92 q 8 8 0 14" fill="none" stroke="#7AC0F0" strokeWidth="5" strokeLinecap="round" />
  </g>
);

const PolaroidLove: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="v2_c36_love" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFE0CC" />
        <stop offset="100%" stopColor="#F29A8E" />
      </linearGradient>
    </defs>
    <rect width="264" height="220" fill="url(#v2_c36_love)" />
    <circle cx="132" cy="128" r="64" fill="#FFE9BC" opacity="0.9" />
    <rect x="0" y="168" width="264" height="52" fill="#8A4648" opacity="0.75" />
    {/* 两个人靠在一起 */}
    <g fill="#5A3038">
      <circle cx="98" cy="126" r="22" />
      <path d="M 62 220 C 62 174, 76 148, 100 148 C 120 148, 132 166, 134 190 L 134 220 Z" />
      <circle cx="170" cy="120" r="22" />
      <path d="M 130 190 C 134 162, 148 142, 170 142 C 196 142, 210 170, 210 220 L 130 220 Z" />
    </g>
    {/* 头发 */}
    <path d="M 76 126 C 76 96, 122 96, 122 126 C 112 110, 92 110, 76 126 Z" fill="#2A1D18" />
    <path d="M 148 122 C 146 88, 194 86, 194 122 C 182 102, 162 102, 148 122 Z" fill="#2A1D18" />
    {/* 爱心 */}
    <path d="M 132 72 C 112 52, 118 28, 132 40 C 146 28, 152 52, 132 72 Z" fill="#FF6A6A" />
    <path d="M 132 72 C 112 52, 118 28, 132 40 C 146 28, 152 52, 132 72 Z" fill="none" stroke="#FFF0E0" strokeWidth="3" transform="translate(132 56) scale(1.35) translate(-132 -56)" opacity="0.6" />
    <Sparkle x={58} y={52} r={9} fill="#FFF4E0" />
    <Sparkle x={214} y={64} r={7} fill="#FFF4E0" />
  </g>
);

export const PolaroidMemoriesScene: React.FC<{ ls: number; frame: number }> = ({ ls, frame }) => {
  const cards = [
    { at: 0.35, rot: -5, label: "甜 · 尝过了", node: <PolaroidSweet /> },
    { at: 2.88, rot: 3, label: "苦 · 扛下来了", node: <PolaroidBitter frame={frame} /> },
    { at: 5.35, rot: -3, label: "怕过 · 哭过", node: <PolaroidCry /> },
    { at: 7.3, rot: 4, label: "大笑过", node: <PolaroidLaugh /> },
    { at: 8.85, rot: -2, label: "认真爱过", node: <PolaroidLove /> },
  ];
  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(155deg, #FBF0DC 0%, #E7C28D 100%)",
        justifyContent: "center",
        alignItems: "center",
        paddingBottom: 70,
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
              <div style={{ width: 264, height: 220, borderRadius: 4, overflow: "hidden", backgroundColor: "#DDD" }}>
                <svg width="264" height="220" viewBox="0 0 264 220">
                  {c.node}
                </svg>
              </div>
              <span style={{ fontFamily: FONT_SERIF, fontSize: 27, fontWeight: 600, color: "#4A3626", marginTop: 22, letterSpacing: "0.08em" }}>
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
