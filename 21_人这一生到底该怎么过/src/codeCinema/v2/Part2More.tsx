import React from "react";
import { AbsoluteFill } from "remotion";
import { FallingGinkgoLeaves, SteamPlumes } from "../../cinema/CinemaHelpers";
import { FONT_MONO, FONT_SANS, FONT_SERIF } from "../../fonts";
import { EASE, mix, rnd, Sparkle, SvgChip, tw } from "./kit";

/* =====================================================================
 * CUT 22 (119.1s - 122.9s): 总以为还有很多顿饭、很多个过年
 * "总以为以后还有很多顿饭 / 很多个过年"
 * 0-2.3s 日历格子里一顿接一顿冒出热饭；2.35s 起翻页钟年份 2019→2031 狂奔。
 * ===================================================================== */
export const MealsYearsScene: React.FC<{ ls: number; frame: number }> = ({ ls, frame }) => {
  const mealOp = 1 - tw(ls, 2.3, 2.56, 0, 1, EASE.inOut);
  const yearOp = tw(ls, 2.34, 2.56, 0, 1, EASE.inOut);
  const tags = [
    "周末", "除夕", "生日", "中秋", "回家",
    "元宵", "端午", "冬至", "立秋", "重阳",
    "下周", "改天", "明年", "回头", "有空",
    "初一", "团圆", "聚餐", "跨年", "下次",
  ];
  const year = Math.min(2031, 2019 + Math.floor(Math.max(0, ls - 2.35) / 0.098));
  const digits = String(year).split("");

  return (
    <AbsoluteFill style={{ backgroundColor: "#120E0D", overflow: "hidden" }}>
      {/* 第一拍：往后还有很多顿饭 */}
      {mealOp > 0.005 && (
        <AbsoluteFill
          style={{
            opacity: mealOp,
            background: "linear-gradient(160deg, #F6E4C6 0%, #E6BF8A 100%)",
            alignItems: "center",
            justifyContent: "center",
            paddingBottom: 70,
          }}
        >
          <div style={{ position: "absolute", top: 78, fontFamily: FONT_SERIF, fontSize: 36, fontWeight: 600, color: "#7A4A26", letterSpacing: "0.2em" }}>
            以后的日子 · 还有很多顿
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", width: 1130, gap: 18, justifyContent: "center", marginTop: 30 }}>
            {Array.from({ length: 20 }, (_, i) => {
              const t0 = 0.08 + i * 0.07;
              const k = tw(ls, t0, t0 + 0.26, 0, 1, EASE.snap);
              const steam = Math.sin(frame * 0.12 + i) * 4;
              return (
                <div
                  key={i}
                  style={{
                    width: 208,
                    height: 142,
                    borderRadius: 18,
                    backgroundColor: "rgba(255,249,238,0.94)",
                    border: "1.5px solid rgba(160,110,62,0.28)",
                    boxShadow: "0 10px 24px rgba(120,74,34,0.14)",
                    opacity: Math.min(1, k * 1.4),
                    scale: `${0.6 + k * 0.4}`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 2,
                    position: "relative",
                  }}
                >
                  <svg width="120" height="86" viewBox="0 0 120 86">
                    <path d={`M 42 22 q ${-4 + steam * 0.4} -8 0 -16 M 60 18 q ${4 - steam * 0.5} -8 0 -16 M 78 22 q ${-4 + steam * 0.4} -8 0 -16`} fill="none" stroke="rgba(150,100,60,0.4)" strokeWidth="3" strokeLinecap="round" />
                    <path d="M 26 42 C 28 68, 44 78, 60 78 C 76 78, 92 68, 94 42 Z" fill="#C96A3E" />
                    <ellipse cx="60" cy="42" rx="34" ry="8" fill="#FFF4E0" stroke="#C96A3E" strokeWidth="3" />
                    <path d="M 46 42 q 14 -6 28 0" fill="none" stroke="rgba(200,140,90,0.6)" strokeWidth="2.5" />
                    <rect x="48" y="78" width="24" height="5" rx="2" fill="#9A4E2A" />
                  </svg>
                  <span style={{ fontFamily: FONT_SANS, fontSize: 19, color: "#8A5630", letterSpacing: "0.12em" }}>
                    {tags[i % tags.length]}
                  </span>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      )}

      {/* 第二拍：很多个过年 */}
      {yearOp > 0.005 && (
        <AbsoluteFill
          style={{
            opacity: yearOp,
            backgroundColor: "#120E0D",
            alignItems: "center",
            justifyContent: "center",
            paddingBottom: 70,
          }}
        >
          <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, rgba(235,156,82,0.22) 0%, transparent 65%)" }} />
          <div style={{ fontFamily: FONT_SERIF, fontSize: 34, fontWeight: 600, color: "rgba(248,208,150,0.85)", letterSpacing: "0.24em", marginBottom: 40 }}>
            很多个过年
          </div>
          <div style={{ display: "flex", flexDirection: "row", gap: 22 }}>
            {digits.map((d, i) => (
              <div
                key={i}
                style={{
                  width: 190,
                  height: 260,
                  borderRadius: 18,
                  backgroundColor: "#1C1715",
                  border: "1.5px solid rgba(242,188,126,0.26)",
                  boxShadow: "0 28px 70px rgba(0,0,0,0.72)",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  position: "relative",
                }}
              >
                <span style={{ fontFamily: FONT_MONO, fontSize: 148, fontWeight: 700, color: "#F6D4A2" }}>{d}</span>
                <div style={{ position: "absolute", left: 0, right: 0, top: "50%", height: 4, backgroundColor: "#0A0807" }} />
              </div>
            ))}
          </div>
          <div style={{ marginTop: 38, fontFamily: FONT_MONO, fontSize: 20, color: "rgba(240,190,130,0.55)", letterSpacing: "0.3em" }}>
            {year} · 又一年
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/* =====================================================================
 * CUT 23 (122.9s - 129.4s): 秋天的路 —— 父母走慢了，老朋友走散了
 * "可父母走路变慢 / 老朋友渐渐走散 / 从来都不会提前打招呼"
 * 银杏叶落满黄昏小路：驼背的爸妈拄着拐慢慢往前挪；远处的四个老友越走越开，
 * 一个接一个淡进暮色里，没有谁提前打一声招呼。
 * ===================================================================== */
const WalkSilhouette: React.FC<{
  x: number;
  y: number;
  s: number;
  col: string;
  step: number;
  cane?: boolean;
  hunch?: number;
  op?: number;
}> = ({ x, y, s, col, step, cane = false, hunch = 1, op = 1 }) => {
  const sw = Math.sin(step) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
      <ellipse cx={6} cy={2} rx={44} ry={8} fill="rgba(0,0,0,0.32)" />
      <line x1={-12} y1={-72} x2={-16 + sw} y2={-4} stroke={col} strokeWidth="21" strokeLinecap="round" />
      <line x1={8} y1={-72} x2={14 - sw} y2={-4} stroke={col} strokeWidth="21" strokeLinecap="round" />
      <ellipse cx={-15 + sw} cy={-2} rx={18} ry={7} fill={col} />
      <ellipse cx={16 - sw} cy={-2} rx={18} ry={7} fill={col} />
      <line x1={-6} y1={-76} x2={16 * hunch} y2={-138} stroke={col} strokeWidth="52" strokeLinecap="round" />
      <circle cx={22 * hunch} cy={-160} r={24} fill={col} />
      {/* 微驼的背 */}
      <path d={`M ${-22} -108 Q ${-6} -142 ${16 * hunch} -148`} fill="none" stroke={col} strokeWidth="26" strokeLinecap="round" />
      {cane && (
        <>
          <line x1={18 * hunch} y1={-120} x2={50} y2={-78} stroke={col} strokeWidth="13" strokeLinecap="round" />
          <line x1={50} y1={-78} x2={56} y2={2} stroke="#3E2A1C" strokeWidth="5.5" strokeLinecap="round" />
        </>
      )}
    </g>
  );
};

export const AutumnWalkScene: React.FC<{ ls: number; frame: number }> = ({ ls, frame }) => {
  const parentsS = mix(1.0, 0.93, tw(ls, 0, 6.5, 0, 1, EASE.linear));
  const spread = tw(ls, 1.85, 3.7, 0, 1, EASE.inOut);
  const dimK = tw(ls, 3.5, 4.4, 0, 1, EASE.inOut);
  const friends = [
    { bx: 1128, by: 704, s: 0.6, off: -150, col: "#2A1A12", at: 2.7 },
    { bx: 1178, by: 698, s: 0.62, off: -50, col: "#33200F", at: 2.95 },
    { bx: 1232, by: 694, s: 0.64, off: 40, col: "#2A1A12", at: 3.15 },
    { bx: 1288, by: 690, s: 0.66, off: 140, col: "#33200F", at: 3.32 },
  ];

  return (
    <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="v2_c23_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2A1C22" />
          <stop offset="42%" stopColor="#6E3F30" />
          <stop offset="78%" stopColor="#C77D45" />
          <stop offset="100%" stopColor="#E8A85E" />
        </linearGradient>
        <linearGradient id="v2_c23_path" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8A5A34" />
          <stop offset="55%" stopColor="#5C3A22" />
          <stop offset="100%" stopColor="#2A1810" />
        </linearGradient>
        <radialGradient id="v2_c23_sun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF0C8" stopOpacity="0.95" />
          <stop offset="35%" stopColor="#FFC878" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FFC878" stopOpacity="0" />
        </radialGradient>
        <filter id="v2_c23_foliageBlur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <linearGradient id="v2_c23_fog" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F2B878" stopOpacity="0" />
          <stop offset="100%" stopColor="#F2B878" stopOpacity="0.42" />
        </linearGradient>
      </defs>

      <rect width="1920" height="1080" fill="url(#v2_c23_sky)" />
      <circle cx="1290" cy="560" r="420" fill="url(#v2_c23_sun)" />
      <circle cx="1290" cy="560" r="74" fill="#FFE9BC" />

      {/* 远处树线与薄雾 */}
      <path d="M 0 600 C 140 560, 280 590, 420 574 C 560 556, 680 592, 820 582 C 980 570, 1080 588, 1240 578 C 1440 566, 1620 590, 1920 568 L 1920 660 L 0 660 Z" fill="#3A2219" opacity="0.75" />
      <rect x="0" y="520" width="1920" height="160" fill="url(#v2_c23_fog)" />

      {/* 草地与小路 */}
      <rect x="0" y="600" width="1920" height="480" fill="#2A1A14" />
      <path d="M 0 1080 L 0 760 C 200 720, 420 700, 640 640 L 1130 600 L 1310 600 L 1900 1080 Z" fill="#22140F" />
      <polygon points="610,1080 1150,604 1310,604 1900,1080" fill="url(#v2_c23_path)" />
      <line x1="1150" y1="604" x2="610" y2="1080" stroke="rgba(255,214,150,0.22)" strokeWidth="4" />
      <line x1="1310" y1="604" x2="1900" y2="1080" stroke="rgba(255,214,150,0.14)" strokeWidth="4" />

      {/* 两棵银杏树（柔和层次感金色树冠，告别生硬半透明几何圆） */}
      <g>
        <path d="M 150 1080 C 190 860, 150 620, 230 420 L 300 420 C 250 640, 290 860, 270 1080 Z" fill="#1E120E" />
        <path d="M 260 450 C 330 400, 430 360, 520 372 M 250 380 C 200 300, 180 240, 210 190" fill="none" stroke="#1E120E" strokeWidth="26" strokeLinecap="round" />
        {/* Soft glowing outer sunlit foliage clusters nestled tightly onto trunk & branches */}
        <g filter="url(#v2_c23_foliageBlur)">
          <ellipse cx="260" cy="300" rx="355" ry="195" fill="#B8762E" opacity="0.95" />
          <ellipse cx="430" cy="340" rx="235" ry="145" fill="#DC9A3E" opacity="0.86" />
          <ellipse cx="145" cy="215" rx="240" ry="140" fill="#E8B052" opacity="0.78" />
          <ellipse cx="325" cy="175" rx="220" ry="120" fill="#F0C066" opacity="0.72" />
          <ellipse cx="85" cy="355" rx="190" ry="120" fill="#7C4E22" opacity="0.9" />
        </g>
        {/* Crisp layered darker inner leaf depth */}
        <path d="M 250 430 Q 220 355 165 300 M 280 430 Q 345 365 425 335" fill="none" stroke="#2D1A12" strokeWidth="10" strokeLinecap="round" opacity="0.65" />
      </g>
      <g>
        <path d="M 1790 1080 C 1760 860, 1800 620, 1730 430 L 1660 430 C 1710 640, 1680 860, 1690 1080 Z" fill="#22140F" />
        <g filter="url(#v2_c23_foliageBlur)">
          <ellipse cx="1740" cy="310" rx="295" ry="190" fill="#A86A28" opacity="0.95" />
          <ellipse cx="1635" cy="345" rx="190" ry="130" fill="#D8983C" opacity="0.82" />
          <ellipse cx="1805" cy="205" rx="220" ry="130" fill="#E8B052" opacity="0.74" />
          <ellipse cx="1860" cy="365" rx="170" ry="120" fill="#7C4E22" opacity="0.88" />
        </g>
      </g>

      {/* 远处的老朋友：渐渐走散 */}
      {friends.map((f, i) => {
        const op = tw(ls, 1.72 + i * 0.1, 2.05 + i * 0.1, 0, 1) * (1 - tw(ls, f.at, f.at + 0.55, 0, 1, EASE.inOut));
        return (
          <WalkSilhouette
            key={i}
            x={f.bx + f.off * spread}
            y={f.by - tw(ls, 1.85, 3.7, 0, 14)}
            s={f.s}
            col={f.col}
            step={ls * 4 + i * 1.3}
            op={op * 0.9}
          />
        );
      })}
      <SvgChip
        x={1210}
        y={540}
        text="老朋友"
        size={26}
        opacity={tw(ls, 1.95, 2.3) * (1 - tw(ls, 3.2, 3.7))}
        fg="#FFE0B0"
        bg="rgba(24, 14, 10, 0.72)"
      />

      {/* 近处：父母，越走越慢 */}
      <g opacity={tw(ls, 0.0, 0.35, 0, 1)}>
        <WalkSilhouette x={1010 - tw(ls, 0, 6.5, 0, 50, EASE.linear)} y={884} s={parentsS} col="#170E0A" step={ls * 2.3} cane hunch={1.22} />
        <WalkSilhouette x={920 - tw(ls, 0, 6.5, 0, 44, EASE.linear)} y={892} s={parentsS * 0.94} col="#1F130C" step={ls * 2.3 + 1.4} hunch={1.18} />
        {/* 两位老人挽着的手 */}
        <line
          x1={952 - tw(ls, 0, 6.5, 0, 44, EASE.linear)}
          y1={798}
          x2={996 - tw(ls, 0, 6.5, 0, 50, EASE.linear)}
          y2={770}
          stroke="#1A100B"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <SvgChip
          x={962}
          y={652}
          text="父母"
          size={26}
          opacity={tw(ls, 0.45, 0.8) * (1 - tw(ls, 1.75, 2.2))}
          fg="#FFE0B0"
          bg="rgba(24, 14, 10, 0.72)"
        />
      </g>

      {/* 暮色压下来 */}
      <rect width="1920" height="1080" fill="#0E0A14" opacity={dimK * 0.34} />

      <FallingGinkgoLeaves frame={frame} count={30} />
    </svg>
  );
};

/* =====================================================================
 * CUT 24 (129.4s - 135.4s): 去见想见的人，吃几顿不赶时间的饭
 * "趁来得及 / 去见想见的人 / 好好吃几顿不赶时间的饭吧"
 * 俯视木桌：1.4s 起两个人从画外滑到座位上；3.0s 锅盖掀开、蒸汽涌起、小菜上桌，
 * 左上角的挂钟越走越慢，最后停住，标上"不赶时间"。
 * ===================================================================== */
export const DinnerArriveScene: React.FC<{ ls: number; frame: number }> = ({ ls, frame }) => {
  const seatK = (t: number): number => tw(ls, t, t + 0.75, 0, 1, EASE.out);
  const lidK = tw(ls, 3.0, 3.5, 0, 1, EASE.out);
  const dishK = [tw(ls, 3.05, 3.35), tw(ls, 3.3, 3.6)].map((v) => v);
  const clockSlow = tw(ls, 2.9, 3.9, 0, 1, EASE.inOut);
  const minuteDeg = ls < 2.9 ? ls * 420 : 1218 + (ls - 2.9) * 14 * (1 - clockSlow);
  const chipK = tw(ls, 3.55, 3.95, 0, 1);

  const PersonTop: React.FC<{ x: number; y: number; col: string; hair: string; op: number; face: number }> = ({ x, y, col, hair, op, face }) => (
    <g opacity={op} transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="2" rx="128" ry="70" fill={col} opacity="0.96" />
      <ellipse cx="-66" cy="6" rx="30" ry="42" fill={col} />
      <ellipse cx="66" cy="6" rx="30" ry="42" fill={col} />
      <circle cx="0" cy="0" r="54" fill={hair} />
      <ellipse cx="0" cy={face * 20} rx="34" ry="24" fill="#E8BE96" />
      <path d={`M -52 ${face * 4} C -50 ${-46}, 50 ${-46}, 52 ${face * 4} C 34 ${-14}, -34 ${-14}, -52 ${face * 4} Z`} fill={hair} />
    </g>
  );

  return (
    <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
      <defs>
        <radialGradient id="v2_c24_lamp" cx="50%" cy="46%" r="56%">
          <stop offset="0%" stopColor="#FFE5AD" stopOpacity="0.62" />
          <stop offset="48%" stopColor="#B86E34" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#140D09" stopOpacity="1" />
        </radialGradient>
        <linearGradient id="v2_c24_wood" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5A3822" />
          <stop offset="100%" stopColor="#3A2214" />
        </linearGradient>
      </defs>
      <rect width="1920" height="1080" fill="url(#v2_c24_lamp)" />

      {/* 挂钟 */}
      <g transform="translate(268 222)">
        <circle r="74" fill="#F4E3C8" stroke="#7A4A2A" strokeWidth="10" />
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i * 30 * Math.PI) / 180;
          return <line key={i} x1={Math.cos(a) * 54} y1={Math.sin(a) * 54} x2={Math.cos(a) * 62} y2={Math.sin(a) * 62} stroke="#7A4A2A" strokeWidth={i % 3 === 0 ? 4 : 2} />;
        })}
        <line x1="0" y1="0" x2={Math.cos((minuteDeg * Math.PI) / 180) * 46} y2={Math.sin((minuteDeg * Math.PI) / 180) * 46} stroke="#4A2A18" strokeWidth="5" strokeLinecap="round" />
        <line x1="0" y1="0" x2={Math.cos(((minuteDeg / 12 + 40) * Math.PI) / 180) * 30} y2={Math.sin(((minuteDeg / 12 + 40) * Math.PI) / 180) * 30} stroke="#4A2A18" strokeWidth="6" strokeLinecap="round" />
        <circle r="5" fill="#C86733" />
      </g>
      <SvgChip x={268} y={330} text="不赶时间" size={26} opacity={chipK} fg="#FFE2B0" bg="rgba(36, 20, 10, 0.78)" />

      {/* 木桌 */}
      <circle cx="960" cy="520" r="352" fill="url(#v2_c24_wood)" stroke="rgba(245,196,132,0.45)" strokeWidth="5" />
      <circle cx="960" cy="520" r="320" fill="none" stroke="rgba(245,196,132,0.14)" strokeWidth="2" />
      <circle cx="960" cy="520" r="180" fill="rgba(0,0,0,0.14)" />

      {/* 小菜上桌 */}
      {[
        { x: 690, y: 430 },
        { x: 1232, y: 430 },
      ].map((p, i) => (
        <g key={i} transform={`translate(${p.x} ${p.y}) scale(${dishK[i]})`} opacity={dishK[i]}>
          <circle r="56" fill="#F2E6D2" stroke="#B6885A" strokeWidth="4" />
          <circle r="40" fill="#C86A3E" opacity="0.65" />
          {[-18, 0, 18].map((dx, j) => (
            <ellipse key={j} cx={dx} cy={-6 + (j % 2) * 12} rx="17" ry="12" fill="#FBE9C8" stroke="#D9A05C" strokeWidth="2" />
          ))}
          <ellipse cx="0" cy="16" rx="18" ry="8" fill="#5E9A5A" />
        </g>
      ))}

      {/* 三副碗筷 */}
      {[
        { cx: 960, cy: 286, rot: 0 },
        { cx: 752, cy: 650, rot: 240 },
        { cx: 1168, cy: 650, rot: 120 },
      ].map((seat, i) => (
        <g key={i}>
          <circle cx={seat.cx} cy={seat.cy} r="62" fill="#2A1D15" stroke="#F4C78D" strokeWidth="3.5" />
          <circle cx={seat.cx} cy={seat.cy} r="44" fill="#F9EFE0" opacity="0.9" />
          <g transform={`rotate(${seat.rot} ${seat.cx} ${seat.cy})`}>
            <line x1={seat.cx + 76} y1={seat.cy - 44} x2={seat.cx + 76} y2={seat.cy + 44} stroke="#E4B47B" strokeWidth="4.5" strokeLinecap="round" />
            <line x1={seat.cx + 88} y1={seat.cy - 44} x2={seat.cx + 88} y2={seat.cy + 44} stroke="#E4B47B" strokeWidth="4.5" strokeLinecap="round" />
          </g>
          <SteamPlumes frame={frame + i * 11} cx={seat.cx} cy={seat.cy - 24} spread={18} height={90} color="rgba(255,246,224,0.5)" count={3} />
        </g>
      ))}

      {/* 锅 + 掀开的盖子 + 蒸汽 */}
      <circle cx="960" cy="520" r="100" fill="#3A2215" stroke="#F7CB8B" strokeWidth="4" />
      <circle cx="960" cy="520" r="78" fill="#D98B44" opacity={0.55 + lidK * 0.4} />
      <g transform={`translate(${lidK * 236} ${-lidK * 176}) rotate(${lidK * 34} 960 520)`} opacity={1 - lidK * 0.55}>
        <circle cx="960" cy="520" r="90" fill="#8A5A34" stroke="#F7CB8B" strokeWidth="4" />
        <circle cx="960" cy="520" r="18" fill="#3A2215" stroke="#F7CB8B" strokeWidth="3" />
      </g>
      <SteamPlumes frame={frame} cx={960} cy={494} spread={62} height={220 + lidK * 90} color={`rgba(255,244,218,${0.42 + lidK * 0.26})`} count={6} />
      <SteamPlumes frame={frame + 25} cx={960} cy={490} spread={44} height={240 + lidK * 80} color={`rgba(255,246,226,${0.26 + lidK * 0.24})`} count={4} />

      {/* 从画外滑进来的两个人：去见想见的人 */}
      <PersonTop x={mix(260, 960, seatK(1.7))} y={mix(40, 132, seatK(1.7))} col="#3E5A66" hair="#2A1D18" op={seatK(1.7)} face={1} />
      <PersonTop x={mix(1660, 1168, seatK(1.45))} y={mix(1020, 872, seatK(1.45))} col="#8A4A36" hair="#2A1D18" op={seatK(1.45)} face={-1} />
      <PersonTop x={mix(200, 752, seatK(1.2))} y={mix(1020, 872, seatK(1.2))} col="#4A6070" hair="#241812" op={seatK(1.2)} face={-1} />

      {/* 暖光呼吸 */}
      <circle cx="960" cy="520" r="420" fill="rgba(255, 206, 140, 0.07)" opacity={0.6 + lidK * 0.4} />
    </svg>
  );
};

/* =====================================================================
 * CUT 25 (135.4s - 149.0s): 不需要被全世界理解，只要两三个人陪你吃顿饭
 * "这一生不需要被全世界理解 / 有两三个见过你最狼狈的样子 /
 *  却还是愿意坐在一张桌上陪你吃顿饭的人 / 就已经是顶大的福气"
 * 第一拍：冷色人海与七嘴八舌的议论气泡，中间一个人站在一小圈暖光里；
 * 第二拍：雨夜小馆，浑身湿透、头发滴水的你坐在桌边，三个朋友陆续坐过来，
 * 一只热锅、一句"先吃饭"，暖光把整张桌子罩住。
 * ===================================================================== */
export const TableBlessingScene: React.FC<{ ls: number; frame: number }> = ({ ls, frame }) => {
  const aOp = 1 - tw(ls, 3.0, 3.5, 0, 1, EASE.inOut);
  const bOp = tw(ls, 3.3, 3.85, 0, 1, EASE.inOut);
  const warmK = tw(ls, 9.6, 11.2, 0, 1, EASE.out);
  const patK = tw(ls, 5.15, 5.75, 0, 1, EASE.out);
  const pat = Math.sin((ls - 5.4) * 5) * 3 * patK;
  const bubbleK = tw(ls, 6.25, 6.7, 0, 1, EASE.snap) * (1 - tw(ls, 9.0, 9.5, 0, 1));
  const smileK = tw(ls, 9.8, 10.6, 0, 1, EASE.out);

  const voices = [
    { t: "你该稳定了", x: 560, y: 190, at: 0.45 },
    { t: "别人都买房了", x: 1330, y: 170, at: 0.62 },
    { t: "怎么还不结婚", x: 1480, y: 360, at: 0.79 },
    { t: "这有什么用", x: 420, y: 380, at: 0.96 },
    { t: "太天真了", x: 360, y: 600, at: 1.13 },
    { t: "不务正业", x: 1550, y: 590, at: 1.3 },
    { t: "看看人家孩子", x: 600, y: 790, at: 1.47 },
    { t: "白折腾", x: 1330, y: 800, at: 1.64 },
  ];

  const rainOnWin = Array.from({ length: 16 }, (_, i) => i);

  return (
    <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="v2_c25_coldBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0A1120" />
          <stop offset="100%" stopColor="#070A12" />
        </linearGradient>
        <radialGradient id="v2_c25_warmBg" cx="46%" cy="58%" r="62%">
          <stop offset="0%" stopColor="#4A2E1A" />
          <stop offset="55%" stopColor="#1E1410" />
          <stop offset="100%" stopColor="#0C0908" />
        </radialGradient>
        <radialGradient id="v2_c25_myGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFDFA8" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#FFDFA8" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="v2_c25_tableGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFD89A" stopOpacity="0.55" />
          <stop offset="60%" stopColor="#F4A85C" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#F4A85C" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="v2_c25_cone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFE0A8" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#FFE0A8" stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id="v2_c25_win" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0C1730" />
          <stop offset="100%" stopColor="#1D3158" />
        </linearGradient>
        <clipPath id="v2_c25_winClip">
          <rect x="1180" y="130" width="470" height="400" rx="8" />
        </clipPath>
      </defs>

      {/* ============ 第一拍：不需要被全世界理解 ============ */}
      {aOp > 0.005 && (
        <g opacity={aOp}>
          <rect width="1920" height="1080" fill="url(#v2_c25_coldBg)" />
          {/* 冷色人海剪影 */}
          {[0, 1].map((row) =>
            Array.from({ length: 9 }, (_, i) => {
              const x = 150 + i * 205 + (row ? 96 : 0);
              const y = row ? 610 : 470;
              const s = row ? 1.05 : 0.86;
              return (
                <g key={`${row}-${i}`} transform={`translate(${x} ${y}) scale(${s})`} opacity={row ? 0.95 : 0.6}>
                  <path d="M -74 190 C -78 86, -48 30, 0 30 C 48 30, 78 86, 74 190 Z" fill={row ? "#141D30" : "#101828"} />
                  <circle cx="0" cy="-16" r="46" fill={row ? "#182339" : "#121A2C"} />
                  <circle cx="0" cy="-52" r="46" fill={row ? "#141D30" : "#101828"} />
                  <circle cx="-15" cy="-12" r="4" fill="rgba(170,196,236,0.4)" />
                  <circle cx="15" cy="-12" r="4" fill="rgba(170,196,236,0.4)" />
                </g>
              );
            })
          )}
          {/* 压暗中间人海 */}
          <rect y="300" width="1920" height="780" fill="#070B14" opacity="0.4" />

          {/* 中间的小圈暖光 */}
          <ellipse cx="960" cy="850" rx="290" ry="70" fill="url(#v2_c25_myGlow)" />
          <circle cx="960" cy="560" r="150" fill="url(#v2_c25_myGlow)" opacity="0.9" />
          <circle cx="960" cy="560" r="268" fill="none" stroke="rgba(248,206,140,0.28)" strokeWidth="2.5" strokeDasharray="4 12" />

          {/* 站在暖光里的人 */}
          <g>
            <ellipse cx="960" cy="872" rx="92" ry="16" fill="rgba(0,0,0,0.5)" />
            <line x1="934" y1="760" x2="926" y2="866" stroke="#1A2438" strokeWidth="30" strokeLinecap="round" />
            <line x1="986" y1="760" x2="994" y2="866" stroke="#1A2438" strokeWidth="30" strokeLinecap="round" />
            <path d="M 898 770 C 888 640, 902 560, 960 552 C 1018 560, 1032 640, 1022 770 Z" fill="#222E46" />
            <path d="M 1012 600 C 1026 660, 1028 720, 1020 766" fill="none" stroke="rgba(248,206,140,0.7)" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="960" cy="492" r="42" fill="#E8BE96" />
            <path d="M 918 488 C 916 436, 1004 428, 1004 486 C 982 462, 940 462, 918 488 Z" fill="#2A1D18" />
            <path d="M 940 496 q 7 6 14 0 M 968 496 q 7 6 14 0" fill="none" stroke="#3A2A20" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M 950 516 q 10 6 20 0" fill="none" stroke="#3A2A20" strokeWidth="3" strokeLinecap="round" />
            {/* 胸口一点暖意 */}
            <circle cx="960" cy="640" r="12" fill="#FFD58E" opacity="0.9" />
            <circle cx="960" cy="640" r="34" fill="url(#v2_c25_myGlow)" />
          </g>

          {/* 七嘴八舌的议论气泡 */}
          {voices.map((v, i) => {
            const inn = tw(ls, v.at, v.at + 0.25, 0, 1, EASE.snap);
            if (inn <= 0.01) return null;
            const bob = Math.sin(frame * 0.05 + i * 1.4) * 6;
            const w = v.t.length * 30 + 52;
            return (
              <g key={i} transform={`translate(${v.x} ${v.y + bob}) scale(${0.8 + inn * 0.2})`} opacity={inn * 0.92}>
                <rect x={-w / 2} y={-32} width={w} height={64} rx={22} fill="rgba(20, 30, 48, 0.92)" stroke="rgba(150,180,230,0.42)" strokeWidth="1.6" />
                <path d={`M -10 30 L 4 48 L 16 30 Z`} fill="rgba(20, 30, 48, 0.92)" />
                <text x="0" y="10" textAnchor="middle" fill="#C9D6EE" fontFamily={FONT_SANS} fontSize="29">
                  {v.t}
                </text>
              </g>
            );
          })}
        </g>
      )}

      {/* ============ 第二拍：雨夜小馆，两三个人陪你吃顿饭 ============ */}
      {bOp > 0.005 && (
        <g opacity={bOp}>
          <rect width="1920" height="1080" fill="url(#v2_c25_warmBg)" />

          {/* 窗外雨夜 */}
          <rect x="1180" y="130" width="470" height="400" rx="8" fill="url(#v2_c25_win)" />
          <g clipPath="url(#v2_c25_winClip)">
            {Array.from({ length: 12 }, (_, i) => (
              <rect key={i} x={1200 + i * 38} y={410 - rnd(i, 71) * 130} width={32} height={130 + rnd(i, 72) * 100} fill="#0B1428" opacity="0.9" />
            ))}
            {Array.from({ length: 18 }, (_, i) => (
              <circle key={i} cx={1196 + rnd(i, 73) * 450} cy={380 + rnd(i, 74) * 110} r={3 + rnd(i, 75) * 5} fill={i % 2 ? "rgba(255,208,140,0.5)" : "rgba(140,180,255,0.4)"} />
            ))}
            {rainOnWin.map((i) => {
              const rx = 1196 + rnd(i, 76) * 440;
              const ry = 140 + rnd(i, 77) * 380;
              const len = 14 + rnd(i, 78) * 14;
              return <line key={i} x1={rx} y1={ry} x2={rx - 6} y2={ry + len} stroke="rgba(170,200,255,0.3)" strokeWidth="2" />;
            })}
          </g>
          <rect x="1180" y="130" width="470" height="400" rx="8" fill="none" stroke="#2A1B14" strokeWidth="16" />
          <line x1="1415" y1="130" x2="1415" y2="530" stroke="#2A1B14" strokeWidth="10" />
          <line x1="1180" y1="330" x2="1650" y2="330" stroke="#2A1B14" strokeWidth="10" />

          {/* 吊灯与光锥 */}
          <line x1="800" y1="0" x2="800" y2="160" stroke="#2A1B12" strokeWidth="4" />
          <path d="M 742 214 L 858 214 L 882 160 L 718 160 Z" fill="#E2A855" stroke="#8A5A2A" strokeWidth="3" />
          <ellipse cx="800" cy="214" rx="58" ry="10" fill="#FFE7B4" />
          <polygon points="742,214 858,214 1130,790 470,790" fill="url(#v2_c25_cone)" />
          <circle cx="800" cy="470" r="330" fill="url(#v2_c25_myGlow)" opacity={0.55 + warmK * 0.4} />

          {/* 地板 */}
          <rect y="900" width="1920" height="180" fill="#0C0807" />

          {/* 圆桌 */}
          <g>
            <rect x="592" y="800" width="26" height="128" rx="8" fill="#2A1A10" />
            <rect x="1002" y="800" width="26" height="128" rx="8" fill="#2A1A10" />
            <ellipse cx="812" cy="812" rx="290" ry="44" fill="#3A2416" />
            <ellipse cx="812" cy="782" rx="290" ry="44" fill="#6A4326" stroke="#B47A44" strokeWidth="4" />
            <ellipse cx="812" cy="782" rx="250" ry="34" fill="none" stroke="rgba(255,214,150,0.18)" strokeWidth="2" />
            <circle cx="812" cy="772" r="200" fill="url(#v2_c25_tableGlow)" opacity={0.55 + warmK * 0.45} />
          </g>

          {/* 热锅 + 蒸汽 */}
          <g>
            <ellipse cx="812" cy="760" rx="104" ry="30" fill="#2A1A12" stroke="#7A4E2C" strokeWidth="3" />
            <ellipse cx="812" cy="756" rx="88" ry="23" fill="#D98B44" />
            <ellipse cx="812" cy="752" rx="60" ry="14" fill="#F2B46A" opacity="0.8" />
            <ellipse cx="812" cy="784" rx="60" ry="12" fill="#FF8A3C" opacity={0.5 + 0.3 * Math.sin(frame * 0.2)} />
            <SteamPlumes frame={frame} cx={812} cy={730} spread={66} height={250 + warmK * 50} color="rgba(255,244,222,0.55)" count={6} />
            <SteamPlumes frame={frame + 21} cx={812} cy={726} spread={42} height={230 + warmK * 40} color="rgba(255,248,232,0.3)" count={4} />
          </g>

          {/* 碗 */}
          {[
            { x: 654, y: 768, s: 1 },
            { x: 968, y: 766, s: 1 },
            { x: 748, y: 800, s: 0.92 },
            { x: 890, y: 802, s: 0.92 },
          ].map((b, i) => (
            <g key={i} transform={`translate(${b.x} ${b.y}) scale(${b.s})`}>
              <ellipse cx="0" cy="24" rx="34" ry="9" fill="rgba(0,0,0,0.35)" />
              <path d="M -32 0 L 32 0 C 30 22, 18 28, 0 28 C -18 28, -30 22, -32 0 Z" fill="#F2E6D2" stroke="#B6885A" strokeWidth="3" />
              <ellipse cx="0" cy="0" rx="32" ry="8" fill="#FFF6E6" />
              <SteamPlumes frame={frame + i * 13} cx={0} cy={-8} spread={14} height={70} color="rgba(255,244,222,0.4)" count={2} />
            </g>
          ))}

          {/* 你：浑身湿透、头发滴水的狼狈样子（坐在桌左） */}
          <g>
            <rect x="470" y="700" width="22" height="200" rx="8" fill="#2A1A10" />
            <ellipse cx="600" cy="996" rx="140" ry="18" fill="rgba(110,150,220,0.16)" />
            <ellipse cx="700" cy="986" rx="40" ry="8" fill="rgba(150,190,255,0.22)" />
            <ellipse cx="620" cy="904" rx="120" ry="16" fill="rgba(0,0,0,0.5)" />
            {/* 坐姿身体 */}
            <path d="M 552 896 C 548 800, 566 736, 628 724 C 676 728, 696 780, 694 830 L 690 896 Z" fill="#1C2638" />
            <path d="M 650 736 C 678 752, 690 790, 690 896" fill="none" stroke="rgba(150,190,255,0.45)" strokeWidth="3" />
            {/* 手臂搭在桌沿 */}
            <line x1="646" y1="770" x2="734" y2="788" stroke="#1C2638" strokeWidth="26" strokeLinecap="round" />
            <circle cx="742" cy="790" r="13" fill="#D9AE8A" />
            {/* 头：低着，湿发贴额 */}
            <circle cx="636" cy="668" r="40" fill="#DDB590" />
            <path d="M 598 662 C 594 616, 676 610, 678 658 C 664 640, 640 630, 618 640 C 610 646, 604 654, 598 662 Z" fill="#241814" />
            <path d="M 612 640 C 604 654, 606 668, 614 680 M 630 632 C 622 650, 626 666, 634 678 M 654 632 C 668 648, 670 664, 664 680" fill="none" stroke="#241814" strokeWidth="5" strokeLinecap="round" />
            {/* 湿发滴水 */}
            {[0, 1, 2].map((i) => {
              const t = (frame * 0.09 + i * 0.37) % 1;
              return (
                <path
                  key={i}
                  d="M 0 0 C 3 6, 5 9, 5 12 A 5 5 0 0 1 -5 12 C -5 9, -3 6, 0 0 Z"
                  fill="#A8D0FF"
                  opacity={0.85 * (1 - t)}
                  transform={`translate(${608 + i * 26} ${684 + t * 150}) scale(0.9)`}
                />
              );
            })}
            {/* 低垂的眼睛 */}
            <path d="M 622 670 q 8 4 16 0" fill="none" stroke="#3A2A20" strokeWidth="3" strokeLinecap="round" opacity={1 - smileK} />
            <path d={`M 616 708 q 14 ${smileK > 0.4 ? 10 : -4} 28 0`} fill="none" stroke="#3A2A20" strokeWidth="3.2" strokeLinecap="round" transform={smileK > 0.4 ? "translate(0 -4)" : undefined} />
            {/* 肩膀上的雨珠高光 */}
            <circle cx="580" cy="770" r="4" fill="rgba(170,205,255,0.6)" />
            <circle cx="596" cy="800" r="3" fill="rgba(170,205,255,0.5)" />
            <circle cx="572" cy="824" r="3.5" fill="rgba(170,205,255,0.5)" />
          </g>

          {/* 朋友 1：从右边进来，带着收起的湿伞，坐到桌右 */}
          <g opacity={tw(ls, 3.75, 4.35)} transform={`translate(${tw(ls, 3.75, 4.35, 140, 0)} 0)`}>
            <rect x="1130" y="700" width="22" height="200" rx="8" fill="#2A1A10" />
            <ellipse cx="1070" cy="906" rx="120" ry="16" fill="rgba(0,0,0,0.5)" />
            <path d="M 1150 900 C 1154 800, 1136 736, 1076 724 C 1028 728, 1008 780, 1010 830 L 1014 900 Z" fill="#2E2A22" />
            <path d="M 1040 740 C 1018 760, 1010 800, 1012 900" fill="none" stroke="rgba(255,206,140,0.5)" strokeWidth="3" />
            <line x1="1058" y1="770" x2="980" y2="788" stroke="#2E2A22" strokeWidth="26" strokeLinecap="round" />
            <circle cx="972" cy="790" r="13" fill="#E0B48E" />
            <circle cx="1068" cy="668" r="40" fill="#E3B892" />
            <path d="M 1028 664 C 1028 616, 1108 614, 1110 664 C 1088 640, 1052 642, 1028 664 Z" fill="#2E221C" />
            <circle cx="1054" cy="672" r="3.4" fill="#3A2A20" />
            <circle cx="1082" cy="670" r="3.4" fill="#3A2A20" />
            <path d="M 1052 692 q 16 10 32 0" fill="none" stroke="#3A2A20" strokeWidth="3.2" strokeLinecap="round" />
            {/* 靠在椅边的湿伞 */}
            <line x1="1176" y1="730" x2="1148" y2="908" stroke="#3E506E" strokeWidth="9" strokeLinecap="round" />
            <path d="M 1176 730 q 16 -10 22 6" fill="none" stroke="#3E506E" strokeWidth="7" strokeLinecap="round" />
            <line x1="1172" y1="752" x2="1164" y2="790" stroke="rgba(255,255,255,0.25)" strokeWidth="2.5" />
            {[0, 1].map((i) => (
              <circle key={i} cx={1152 + i * 6} cy={900 + ((frame * 2 + i * 20) % 40)} r="3.5" fill="rgba(168,208,255,0.8)" opacity={0.6} />
            ))}
          </g>

          {/* 朋友 2：坐在桌子对面 */}
          <g opacity={tw(ls, 4.45, 4.95)} transform={`translate(0 ${tw(ls, 4.45, 4.95, 34, 0)})`}>
            <path d="M 742 760 C 744 700, 762 670, 806 664 C 850 670, 868 700, 870 760 Z" fill="#262C24" />
            <circle cx="806" cy="630" r="38" fill="#D9AE8A" />
            <path d="M 768 626 C 768 580, 844 578, 846 626 C 824 604, 790 604, 768 626 Z" fill="#241A16" />
            <circle cx="794" cy="636" r="3.2" fill="#2E211A" />
            <circle cx="820" cy="636" r="3.2" fill="#2E211A" />
            <path d="M 794 652 q 12 8 24 0" fill="none" stroke="#3A2A20" strokeWidth="3" strokeLinecap="round" />
          </g>

          {/* 朋友 3：坐到你身边，手搭在你肩上，把碗往你面前推 */}
          <g opacity={patK} transform={`translate(${(1 - patK) * -90} 0)`}>
            <ellipse cx="470" cy="922" rx="110" ry="16" fill="rgba(0,0,0,0.5)" />
            <path d="M 392 922 C 388 820, 410 744, 470 730 C 522 738, 540 800, 536 922 Z" fill="#3A2A1E" />
            <path d="M 498 748 C 524 772, 536 830, 536 920" fill="none" stroke="rgba(255,206,140,0.55)" strokeWidth="3" />
            <circle cx="462" cy="672" r="40" fill="#E3B892" />
            <path d="M 422 668 C 420 618, 504 614, 504 670 C 484 646, 446 646, 422 668 Z" fill="#2A1D18" />
            <path d="M 424 664 C 404 680, 398 710, 404 732 C 392 712, 394 680, 412 660 Z" fill="#2A1D18" />
            <circle cx="448" cy="678" r="3.2" fill="#2E211A" />
            <circle cx="476" cy="676" r="3.2" fill="#2E211A" />
            <path d="M 448 694 q 14 8 28 0" fill="none" stroke="#3A2A20" strokeWidth="3" strokeLinecap="round" />
            {/* 搭在肩上的手臂（轻轻拍） */}
            <path d={`M 512 752 Q 560 ${724 + pat} 600 ${728 + pat}`} fill="none" stroke="#3A2A1E" strokeWidth="24" strokeLinecap="round" />
            <circle cx={604} cy={728 + pat} r="13" fill="#E0B48E" />
            {/* 推向你的那只碗 */}
            <g transform="translate(660 800)">
              <path d="M -30 0 L 30 0 C 28 20, 16 26, 0 26 C -16 26, -28 20, -30 0 Z" fill="#F2E6D2" stroke="#B6885A" strokeWidth="3" />
              <ellipse cx="0" cy="0" rx="30" ry="7" fill="#FFF6E6" />
              <SteamPlumes frame={frame} cx={0} cy={-8} spread={12} height={64} color="rgba(255,244,222,0.45)" count={2} />
            </g>
          </g>

          {/* 朋友 3 的话 */}
          {bubbleK > 0.01 && (
            <g transform={`translate(646 470) scale(${0.85 + bubbleK * 0.15})`} opacity={bubbleK}>
              <rect x="-214" y="-40" width="428" height="80" rx="26" fill="rgba(255, 240, 214, 0.96)" />
              <path d="M -90 38 L -110 66 L -56 38 Z" fill="rgba(255, 240, 214, 0.96)" />
              <text x="0" y="11" textAnchor="middle" fill="#4A2A14" fontFamily={FONT_SERIF} fontSize="31" fontWeight={600} letterSpacing="2">
                先吃饭，别的明天再说
              </text>
            </g>
          )}

          {/* 最狼狈的样子 注解 */}
          <SvgChip x={430} y={540} text="最狼狈的样子" size={24} opacity={tw(ls, 3.5, 3.9) * (1 - tw(ls, 5.8, 6.3))} fg="#CFE0FF" bg="rgba(14, 20, 36, 0.78)" border="rgba(150,190,255,0.45)" />

          {/* 顶大的福气：整张桌子被暖光罩住 + 升起的小爱心 */}
          <rect width="1920" height="1080" fill="#FFB466" opacity={warmK * 0.1} />
          <circle cx="812" cy="740" r={360 + warmK * 80} fill="url(#v2_c25_tableGlow)" opacity={warmK * 0.7} />
          {[0, 1, 2, 3].map((i) => {
            const t = tw(ls, 9.9 + i * 0.28, 12.2 + i * 0.28, 0, 1, EASE.out);
            if (t <= 0.01 || t >= 1) return null;
            const hx = 640 + i * 120 + Math.sin(t * 6 + i) * 22;
            const hy = 640 - t * 190 - i * 16;
            return (
              <path
                key={i}
                d="M 0 10 C -18 -4, -14 -22, 0 -12 C 14 -22, 18 -4, 0 10 Z"
                fill={i % 2 ? "#FFD9A2" : "#FFB680"}
                opacity={Math.sin(t * Math.PI) * 0.85}
                transform={`translate(${hx} ${hy}) scale(${1.3 - t * 0.4})`}
              />
            );
          })}
          <Sparkle x={1040} y={600} r={18 * warmK * (0.8 + 0.2 * Math.sin(frame * 0.1))} opacity={warmK} fill="#FFE7BA" />
          <Sparkle x={560} y={560} r={12 * warmK} opacity={warmK} fill="#FFE7BA" />
        </g>
      )}
    </svg>
  );
};
