import React from "react";
import { AbsoluteFill, Easing } from "remotion";
import { FloatingDust, SteamPlumes } from "../../cinema/CinemaHelpers";
import { FONT_MONO, FONT_SANS, FONT_SERIF } from "../../fonts";
import { EASE, mix, Sparkle, tw } from "./kit";

/* =====================================================================
 * CUT 14 - 15 (70.80s -> 81.30s, ls 0.00 -> 10.50s):
 * 「我们活得太紧绷了 / 总觉得慢一步就会输 / 错一次就完了 /
 *   可谁都是第一次当人 / 谁手里也没有剧本」
 *
 * 时间点严格对齐 timeline.ts 字幕气口:
 *   0.00 - 2.15s  (70.80 - 72.95s)  我们活得太紧绷了   暮色高空钢丝 · 颤抖的钢丝与平衡杆 + 紧绷度 96%
 *   2.15 - 4.05s  (72.95 - 74.85s)  总觉得慢一步就会输 追光夜色跑道 · 众人领先冲线 + -0.4s 落后红标 + 秒表狂跳
 *   4.05 - 5.90s  (74.85 - 76.70s)  错一次就完了       23 个绿勾 ✓ 被 1 个刺眼红叉 ✗ 裂开压灰 · 容错率 0%
 *   5.90 - 10.50s (76.70 - 81.30s)  第一次当人/没剧本  暖光剧场幕布 + 精装空白《人生剧本》翻页 + 首映票根 + 热茶
 * ===================================================================== */

/* =====================================================================
 * BEAT 1 (0.00 - 2.15s): 我们活得太紧绷了 — 城市暮色高空钢丝上的剪影
 * ===================================================================== */
const TightropeBeat: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const p = Math.min(1, Math.max(0, t / 2.15));
  const tension = Math.round(mix(82, 98, p));
  const shiver = Math.sin(t * 36) * (2.5 + p * 3.5);
  const tilt = Math.sin(t * 9.5) * (4.2 + p * 3.8);
  const wireSag = 18 + Math.sin(t * 28) * 3;
  const walkX = mix(895, 975, p);

  return (
    <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="tns_tr_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#080B18" />
          <stop offset="48%" stopColor="#1B1830" />
          <stop offset="78%" stopColor="#462535" />
          <stop offset="100%" stopColor="#171019" />
        </linearGradient>
        <radialGradient id="tns_tr_glow" cx="50%" cy="56%" r="36%">
          <stop offset="0%" stopColor="#FF8E6B" stopOpacity={0.28 + p * 0.22} />
          <stop offset="55%" stopColor="#D64838" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
        <filter id="tns_tr_wireGlow" x="-20%" y="-200%" width="140%" height="500%">
          <feGaussianBlur stdDeviation="6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="tns_tr_shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#000" floodOpacity="0.55" />
        </filter>
      </defs>

      <rect width="1920" height="1080" fill="url(#tns_tr_sky)" />
      <rect width="1920" height="1080" fill="url(#tns_tr_glow)" />

      {/* Distant subtle city skyline far below (heightened vertigo!) */}
      {[
        [180, 680, 96], [300, 740, 80], [410, 650, 110], [560, 770, 92],
        [720, 710, 112], [880, 785, 86], [1020, 725, 108], [1190, 665, 98],
        [1350, 755, 88], [1490, 685, 116], [1660, 735, 92],
      ].map(([bx, by, bw], i) => (
        <g key={i}>
          <rect x={bx} y={by} width={bw} height={1080 - by} fill="#0D0C18" opacity="0.88" />
          {Array.from({ length: 7 }, (_, r) => (
            <rect
              key={r}
              x={bx + 16 + ((i + r) % 3) * 20}
              y={by + 20 + r * 30}
              width="12"
              height="7"
              fill={r % 2 === 0 ? "#F5BC78" : "#9BB8E8"}
              opacity={0.18 + ((i + r) % 3) * 0.14}
            />
          ))}
        </g>
      ))}

      {/* Left & Right brutal concrete skyscraper ledges anchoring the wire */}
      <g>
        <rect x="0" y="540" width="168" height="540" fill="#090C16" />
        <rect x="148" y="532" width="28" height="18" rx="4" fill="#3D465E" />
        <circle cx="162" cy="542" r="8" fill="#FFE0A6" />

        <rect x="1752" y="540" width="168" height="540" fill="#090C16" />
        <rect x="1744" y="532" width="28" height="18" rx="4" fill="#3D465E" />
        <circle cx="1758" cy="542" r="8" fill="#FFE0A6" />
      </g>

      {/* Subtle trembling harmonic vibration arcs around the wire */}
      {[1, 2].map((ring) => (
        <path
          key={ring}
          d={`M 162 542 Q ${walkX} ${542 + wireSag + Math.sin(t * 42 + ring) * (18 * ring)} 1758 542`}
          fill="none"
          stroke="#FF7E66"
          strokeWidth={ring === 1 ? 2.5 : 1.4}
          opacity={0.22 + p * 0.25}
        />
      ))}

      {/* Razor-taut glowing high-wire cable */}
      <path
        d={`M 162 542 Q ${walkX} ${542 + wireSag} 1758 542`}
        fill="none"
        stroke={p > 0.55 ? "#FF7A62" : "#F8C882"}
        strokeWidth="5"
        filter="url(#tns_tr_wireGlow)"
      />

      {/* Balancing Person Silhouette on Tiptoe */}
      <g transform={`translate(${walkX}, ${542 + wireSag * 0.52})`}>
        {/* Soft crimson foot tension ripple */}
        <ellipse
          cx="0"
          cy="6"
          rx={32 + Math.sin(t * 28) * 10}
          ry="8"
          fill="none"
          stroke="#FF7A62"
          strokeWidth="2.5"
          opacity={0.45 + p * 0.4}
        />
        <g transform={`rotate(${tilt})`}>
          {/* Long trembling balancing pole */}
          <line
            x1="-255"
            y1={-152 + shiver * 0.6}
            x2="255"
            y2={-152 - shiver * 0.6}
            stroke="#E8D8C2"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <circle cx="-255" cy={-152 + shiver * 0.6} r="7" fill="#FF8C72" />
          <circle cx="255" cy={-152 - shiver * 0.6} r="7" fill="#FF8C72" />

          {/* Graceful slightly-bent balancing legs & shoes */}
          <path d="M -12 -90 L -18 -46 L -12 -4" fill="none" stroke="#0C0F1A" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 12 -90 L 22 -48 L 16 -6" fill="none" stroke="#141A2C" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="-12" cy="-2" rx="16" ry="6" fill="#202A40" />
          <ellipse cx="18" cy="-4" rx="16" ry="6" fill="#202A40" />

          {/* Tapered coat torso with subtle amber shoulder rim light */}
          <path
            d="M -32 -184 C -40 -150, -44 -116, -42 -84 Q 0 -76 42 -84 C 44 -116, 40 -150, 32 -184 C 14 -198, -14 -198, -32 -184 Z"
            fill="#101626"
            stroke="rgba(255, 198, 148, 0.45)"
            strokeWidth="2.2"
          />
          {/* Subtle flying scarf tail catching breeze */}
          <path
            d={`M 14 -176 Q ${42 + Math.sin(t * 14) * 8} -162 ${58 + Math.sin(t * 14) * 14} -144`}
            fill="none"
            stroke="#C96442"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          {/* Tense outstretched arms gripping pole */}
          <path d="M -28 -174 L -64 -160 L -98 -152" fill="none" stroke="#121A2C" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 28 -174 L 64 -160 L 98 -152" fill="none" stroke="#121A2C" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="-98" cy="-152" r="9.5" fill="#F0D2B4" />
          <circle cx="98" cy="-152" r="9.5" fill="#F0D2B4" />

          {/* Head & amber rim light */}
          <circle cx="0" cy="-224" r="27" fill="#101626" />
          <path d="M 4 -249 A 26 26 0 0 1 26 -224" fill="none" stroke="#F8C882" strokeWidth="3" strokeLinecap="round" />
          {/* Tiny floating sweat drop emphasizing tension */}
          <path
            d="M 42 -246 C 47 -238, 50 -234, 50 -229 A 7 7 0 0 1 36 -229 C 36 -234, 38 -238, 42 -246 Z"
            fill="#BFE4FF"
            opacity={0.75 + Math.sin(t * 14) * 0.2}
          />
        </g>
      </g>

      {/* Clean Upper-Left Tension Gauge (zero overlap with artwork!) */}
      <g transform="translate(86, 78)" filter="url(#tns_tr_shadow)">
        <rect x="0" y="0" width="386" height="96" rx="18" fill="rgba(12, 14, 24, 0.78)" stroke="rgba(255, 134, 108, 0.4)" strokeWidth="1.8" />
        <text x="26" y="34" fill="rgba(255, 198, 178, 0.85)" fontFamily={FONT_MONO} fontSize="16" letterSpacing="3">
          TENSION · 紧绷度
        </text>
        <text x="360" y="36" textAnchor="end" fill="#FF7E66" fontFamily={FONT_MONO} fontSize="22" fontWeight="700">
          {tension}%
        </text>
        {Array.from({ length: 14 }, (_, i) => {
          const lit = (tension / 100) * 14 > i + 0.1;
          const col = i >= 11 ? "#FF5B4A" : i >= 8 ? "#FF925E" : "#F4C278";
          return (
            <rect
              key={i}
              x={26 + i * 24}
              y="52"
              width="18"
              height="20"
              rx="4"
              fill={lit ? col : "rgba(255,255,255,0.08)"}
            />
          );
        })}
      </g>

      {/* Clean Upper-Right Caption Chip */}
      <g transform="translate(1545, 78)">
        <rect x="0" y="0" width="290" height="58" rx="29" fill="rgba(12, 14, 24, 0.7)" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
        <text x="145" y="36" textAnchor="middle" fill="#FADAB8" fontFamily={FONT_SANS} fontSize="21" fontWeight="600" letterSpacing="2">
          连呼吸都不敢太重
        </text>
      </g>

      <FloatingDust frame={frame} count={24} color="#FFD8A8" bounds={{ x0: 200, x1: 1720, y0: 120, y1: 680 }} />
    </svg>
  );
};

/* =====================================================================
 * BEAT 2 (2.15 - 4.05s): 总觉得慢一步就会输 — 夜色追光跑道竞速与落后红标
 * ===================================================================== */
const TrackRaceBeat: React.FC<{ t: number }> = ({ t }) => {
  const p = Math.min(1, Math.max(0, t / 1.9));
  const secVal = 58.2 + p * 2.65;
  const stride = Math.sin(t * 22);
  // Leader runners surge ahead across the track while hero falls slightly behind the dashed reference line
  const lead1 = mix(980, 1490, p);
  const lead2 = mix(890, 1340, p);
  const heroX = mix(650, 960, p);
  const gapSec = (0.3 + p * 0.5).toFixed(1);

  const drawRunner = (
    cx: number,
    cy: number,
    scale: number,
    color: string,
    rim: string,
    phaseOffset: number,
    isHero = false
  ) => {
    const s = Math.sin(t * 22 + phaseOffset);
    return (
      <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
        {/* Speed streak behind runner */}
        <line
          x1="-20"
          y1="-72"
          x2={isHero ? -120 : -180}
          y2="-72"
          stroke={rim}
          strokeWidth="5"
          strokeLinecap="round"
          opacity={isHero ? 0.35 : 0.52}
        />
        <line
          x1="-30"
          y1="-42"
          x2={isHero ? -95 : -145}
          y2="-42"
          stroke={rim}
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.28"
        />
        <ellipse cx="0" cy="6" rx="46" ry="8" fill="rgba(0,0,0,0.42)" />
        {/* Natural Olympic sprinter legs (knees drive forward, shins trail smoothly) */}
        <path
          d={`M -2 -56 L ${10 + s * 24} -30 L ${-6 + s * 28 - Math.max(0, -s) * 14} ${-Math.max(0, -s) * 6}`}
          fill="none"
          stroke={color}
          strokeWidth="12.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={`M 4 -56 L ${10 - s * 24} -30 L ${-6 - s * 28 - Math.max(0, s) * 14} ${-Math.max(0, s) * 6}`}
          fill="none"
          stroke={color}
          strokeWidth="12.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Sleek sculpted leaning sprinter torso */}
        <path
          d="M -14 -52 C -8 -78, 4 -102, 18 -114 C 30 -116, 36 -104, 30 -94 C 18 -80, 10 -62, 6 -48 Z"
          fill={color}
          stroke={rim}
          strokeWidth="2.2"
        />
        {/* Bent pumping elbows */}
        <path
          d={`M 16 -102 L ${-12 - s * 14} -86 L ${-26 - s * 18} -98`}
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={`M 24 -98 L ${42 + s * 14} -82 L ${56 + s * 18} -94`}
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Head */}
        <circle cx="34" cy="-128" r="17" fill={color} stroke={rim} strokeWidth="2.2" />
      </g>
    );
  };

  return (
    <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="tns_r_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#070B16" />
          <stop offset="55%" stopColor="#121B30" />
          <stop offset="100%" stopColor="#1A1520" />
        </linearGradient>
        <linearGradient id="tns_r_track" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3B1E24" />
          <stop offset="55%" stopColor="#5C282B" />
          <stop offset="100%" stopColor="#2A1216" />
        </linearGradient>
        <linearGradient id="tns_r_beam" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#FFF0CE" stopOpacity="0.28" />
          <stop offset="45%" stopColor="#FFDFA8" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#FFF0CE" stopOpacity="0" />
        </linearGradient>
        <filter id="tns_r_beamBlur" x="-40%" y="-20%" width="180%" height="140%">
          <feGaussianBlur stdDeviation="24" />
        </filter>
        <filter id="tns_r_shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#000" floodOpacity="0.52" />
        </filter>
      </defs>

      <rect width="1920" height="1080" fill="url(#tns_r_sky)" />
      {/* Soft feathered stadium floodlight beams from upper light banks */}
      <g filter="url(#tns_r_beamBlur)">
        <polygon points="240,0 410,0 920,880 0,880" fill="url(#tns_r_beam)" />
        <polygon points="1510,0 1680,0 1920,880 1000,880" fill="url(#tns_r_beam)" />
      </g>
      {/* Glowing overhead floodlight bar fixtures */}
      <rect x="240" y="18" width="170" height="14" rx="7" fill="#FFF3D2" opacity="0.72" />
      <rect x="1510" y="18" width="170" height="14" rx="7" fill="#FFF3D2" opacity="0.72" />
      {/* Stadium tiered silhouette stands */}
      <rect x="0" y="290" width="1920" height="110" fill="#0B1120" />
      <line x1="0" y1="330" x2="1920" y2="330" stroke="rgba(180,206,255,0.08)" strokeWidth="3" />
      <line x1="0" y1="370" x2="1920" y2="370" stroke="rgba(180,206,255,0.12)" strokeWidth="3" />

      {/* Crimson stadium track surface with crisp painted white lanes */}
      <rect x="0" y="400" width="1920" height="515" fill="url(#tns_r_track)" />
      {[400, 528, 656, 784, 912].map((ly, i) => (
        <line key={i} x1="0" y1={ly} x2="1920" y2={ly} stroke="rgba(255, 246, 234, 0.42)" strokeWidth={i === 0 || i === 4 ? 6 : 3.5} />
      ))}
      {/* Subtle painted lane numbers */}
      {[1, 2, 3, 4].map((num, idx) => (
        <text
          key={num}
          x="52"
          y={482 + idx * 128}
          fill={num === 3 ? "rgba(255, 168, 146, 0.65)" : "rgba(255, 244, 230, 0.22)"}
          fontFamily={FONT_MONO}
          fontSize="52"
          fontWeight="700"
        >
          {num}
        </text>
      ))}

      {/* Checkered finish line ribbon on right */}
      <g transform="translate(1520, 400)">
        {Array.from({ length: 16 }, (_, r) => (
          <React.Fragment key={r}>
            <rect x="0" y={r * 32} width="22" height="32" fill={r % 2 === 0 ? "#FAF4E8" : "#1B1517"} opacity="0.88" />
            <rect x="22" y={r * 32} width="22" height="32" fill={r % 2 === 0 ? "#1B1517" : "#FAF4E8"} opacity="0.88" />
          </React.Fragment>
        ))}
        <rect x="-56" y="-42" width="156" height="36" rx="8" fill="#F8D28C" />
        <text x="22" y="-17" textAnchor="middle" fill="#2A180D" fontFamily={FONT_SANS} fontSize="19" fontWeight="700" letterSpacing="3">
          终点线
        </text>
      </g>

      {/* Moving reference dashed laser line ("别人已经跑到这里") */}
      <g transform={`translate(${lead2 + 40}, 400)`}>
        <line x1="0" y1="0" x2="0" y2="512" stroke="#FFE0A4" strokeWidth="3.5" strokeDasharray="12 8" opacity="0.65" />
      </g>

      {/* Lane 1: Leading Runner A */}
      {drawRunner(lead1, 514, 0.96, "#162036", "#FFE0A4", 0.4)}
      {/* Lane 2: Leading Runner B */}
      {drawRunner(lead2, 642, 1.0, "#162036", "#89C2FF", 1.8)}
      {/* Lane 3: HERO (slightly behind, pushing hard in coral rim light) */}
      {drawRunner(heroX, 770, 1.06, "#1B141D", "#FF7E66", 0.0, true)}
      {/* Lane 4: Leading Runner C */}
      {drawRunner(lead1 - 95, 892, 1.02, "#162036", "#FFE0A4", 2.9)}

      {/* Clear gap dimension bracket between Hero and Leader */}
      <g transform="translate(0, 702)" filter="url(#tns_r_shadow)">
        <line x1={heroX + 36} y1="0" x2={lead2 + 32} y2="0" stroke="#FF7E66" strokeWidth="4" strokeDasharray="8 6" />
        <rect x={(heroX + lead2) / 2 - 96} y="-50" width="196" height="40" rx="20" fill="#B93B2E" stroke="#FFD6CE" strokeWidth="1.8" />
        <text x={(heroX + lead2) / 2 + 2} y="-23" textAnchor="middle" fill="#FFF7F4" fontFamily={FONT_MONO} fontSize="20" fontWeight="700">
          慢了 -{gapSec}s
        </text>
      </g>

      {/* Giant Crisp Stadium Digital Stopwatch in top center */}
      <g transform="translate(960, 138)" filter="url(#tns_r_shadow)">
        <rect x="-250" y="-66" width="500" height="128" rx="22" fill="#0B101C" stroke="rgba(255, 198, 128, 0.42)" strokeWidth="2.5" />
        <text x="0" y="-28" textAnchor="middle" fill="rgba(248, 206, 146, 0.72)" fontFamily={FONT_MONO} fontSize="17" letterSpacing="4">
          STOPWATCH · 追赶计时
        </text>
        <text x="0" y="38" textAnchor="middle" fill="#FFE6B8" fontFamily={FONT_MONO} fontSize="68" fontWeight="700" letterSpacing="4">
          00:{secVal.toFixed(2).padStart(5, "0")}
        </text>
      </g>

      {/* Subtle lane marker badge */}
      <g transform="translate(88, 700)" opacity={0.85 + stride * 0.08}>
        <rect x="0" y="0" width="128" height="42" rx="10" fill="rgba(20, 12, 16, 0.72)" stroke="#FF8C72" strokeWidth="1.5" />
        <text x="64" y="27" textAnchor="middle" fill="#FFD2C4" fontFamily={FONT_SANS} fontSize="18" fontWeight="600">
          你 · 3 道
        </text>
      </g>
    </svg>
  );
};

/* =====================================================================
 * BEAT 3 (4.05 - 5.90s): 错一次就完了 — 23 个对勾 ✓ 却被 1 个红叉 ✗ 瞬间压灰归零
 * ===================================================================== */
const OneMistakeBeat: React.FC<{ t: number }> = ({ t }) => {
  const crackK = tw(t, 0.34, 0.78, 0, 1, EASE.out);
  const stampPop = tw(t, 0.28, 0.5, 1.85, 1, EASE.snap);
  const dimOthers = tw(t, 0.34, 0.7, 0, 1, EASE.inOut);
  const shake = t > 0.28 && t < 0.62 ? Math.sin(t * 72) * Math.exp(-(t - 0.28) * 11) * 10 : 0;

  // 6x4 = 24 tiles; tile 19 (col 1, row 3 — right near visual focal point!) snaps red X
  const failIdx = 14; // col 2, row 2 (center-right hero!)

  return (
    <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
      <defs>
        <radialGradient id="tns_m_bg" cx="50%" cy="46%" r="65%">
          <stop offset="0%" stopColor={crackK > 0.2 ? "#361216" : "#1D2433"} />
          <stop offset="70%" stopColor="#101218" />
          <stop offset="100%" stopColor="#07080C" />
        </radialGradient>
        <filter id="tns_m_redGlow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="16" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="tns_m_shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="22" stdDeviation="20" floodColor="#000" floodOpacity="0.58" />
        </filter>
      </defs>

      <rect width="1920" height="1080" fill="url(#tns_m_bg)" />

      {/* Main Ceramic Scoreboard Frame */}
      <g transform={`translate(${410 + shake}, ${135 + shake * 0.4})`} filter="url(#tns_m_shadow)">
        <rect x="0" y="0" width="1100" height="695" rx="28" fill="#171B24" stroke={crackK > 0.2 ? "rgba(255,96,82,0.52)" : "rgba(255,255,255,0.14)"} strokeWidth="3" />

        {/* Header Row */}
        <text x="52" y="66" fill="#F2EDE4" fontFamily={FONT_SERIF} fontSize="34" fontWeight="700" letterSpacing="4">
          人生容错板 · 对了 23 次
        </text>
        <rect x="812" y="30" width="236" height="48" rx="24" fill={crackK > 0.2 ? "#C8362B" : "rgba(68,209,142,0.16)"} />
        <text
          x="930"
          y="62"
          textAnchor="middle"
          fill={crackK > 0.2 ? "#FFF6F4" : "#7AE8B4"}
          fontFamily={FONT_MONO}
          fontSize="21"
          fontWeight="700"
        >
          {crackK > 0.2 ? "容错率 · 0%" : "PERFECT · 100%"}
        </text>
        <line x1="48" y1="98" x2="1052" y2="98" stroke="rgba(255,255,255,0.08)" strokeWidth="2" />

        {/* 6 × 4 Tile Grid: 23 crisp emerald checkmarks vs ONE glaring crimson X */}
        {Array.from({ length: 24 }, (_, i) => {
          const col = i % 6;
          const row = Math.floor(i / 6);
          const x = 52 + col * 168;
          const y = 128 + row * 124;
          const isFail = i === failIdx;
          if (isFail) return null; // draw hero fail tile on top!
          return (
            <g key={i} transform={`translate(${x}, ${y})`} opacity={1 - dimOthers * 0.62}>
              <rect
                x="0"
                y="0"
                width="150"
                height="104"
                rx="14"
                fill={dimOthers > 0.5 ? "#1D2028" : "rgba(52, 179, 130, 0.14)"}
                stroke={dimOthers > 0.5 ? "rgba(255,255,255,0.08)" : "rgba(110, 226, 170, 0.42)"}
                strokeWidth="2"
              />
              <path
                d="M 52 54 L 68 70 L 98 36"
                fill="none"
                stroke={dimOthers > 0.5 ? "rgba(160,170,188,0.45)" : "#6EE2AA"}
                strokeWidth="6.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          );
        })}

        {/* Spreading hairline glass fracture lines erupting from the single X tile */}
        {crackK > 0.01 && (
          <g stroke="#FF7866" strokeWidth="2.8" fill="none" strokeLinecap="round" opacity={crackK * 0.78}>
            <path pathLength={100} strokeDasharray={100} strokeDashoffset={100 - crackK * 100} d="M 463 428 L 360 320 L 245 270 L 110 210" />
            <path pathLength={100} strokeDasharray={100} strokeDashoffset={100 - crackK * 100} d="M 463 428 L 620 295 L 775 240 L 980 140" />
            <path pathLength={100} strokeDasharray={100} strokeDashoffset={100 - crackK * 100} d="M 463 428 L 285 520 L 130 610" />
            <path pathLength={100} strokeDasharray={100} strokeDashoffset={100 - crackK * 100} d="M 463 428 L 650 545 L 860 635" />
          </g>
        )}

        {/* THE ONE SINGLE GLARING RED X TILE */}
        <g transform={`translate(${52 + (failIdx % 6) * 168 + 75}, ${128 + Math.floor(failIdx / 6) * 124 + 52}) scale(${t >= 0.28 ? stampPop : 1})`}>
          {t >= 0.28 && (
            <rect
              x="-84"
              y="-60"
              width="168"
              height="120"
              rx="18"
              fill="#D93B2E"
              stroke="#FFE6E0"
              strokeWidth="4"
              filter="url(#tns_m_redGlow)"
            />
          )}
          <rect
            x="-75"
            y="-52"
            width="150"
            height="104"
            rx="14"
            fill={t >= 0.28 ? "#C83428" : "rgba(52, 179, 130, 0.14)"}
            stroke={t >= 0.28 ? "#FFF2EE" : "rgba(110, 226, 170, 0.42)"}
            strokeWidth="3"
          />
          {t >= 0.28 ? (
            <>
              <line x1="-30" y1="-26" x2="30" y2="26" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" />
              <line x1="30" y1="-26" x2="-30" y2="26" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" />
            </>
          ) : (
            <path d="M -23 2 L -7 18 L 23 -16" fill="none" stroke="#6EE2AA" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
          )}
        </g>

        {/* Bottom emotional punchline tag */}
        <g transform="translate(550, 646)" opacity={tw(t, 0.42, 0.72, 0, 1)}>
          <rect x="-235" y="-22" width="470" height="44" rx="22" fill="rgba(200, 52, 40, 0.2)" stroke="rgba(255, 118, 102, 0.55)" strokeWidth="1.5" />
          <text x="0" y="7" textAnchor="middle" fill="#FFD2C8" fontFamily={FONT_SANS} fontSize="22" fontWeight="600" letterSpacing="3">
            错了 1 次 · 仿佛前面 23 次全不算
          </text>
        </g>
      </g>
    </svg>
  );
};

/* =====================================================================
 * BEAT 4 (5.90 - 10.50s): 可谁都是第一次当人 / 谁手里也没有剧本
 * 暖光剧场大幕拉开、胡桃木桌上的精装空白《人生剧本》随风翻页、
 * 左侧嵌入「第一次当人」首映戏票、右侧热茶与钢笔、手写「一边走 · 一边写」
 * ===================================================================== */
const BlankScriptBeat: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const openScale = tw(t, 0.0, 0.9, 0.92, 1, EASE.out);
  const curtainOpen = tw(t, 0.0, 1.35, 0, 1, EASE.inOut);
  const ticketGlow = tw(t, 0.35, 1.1, 0, 1, EASE.out);
  // Animated curling blank page turn on "谁手里也没有剧本" (t >= 2.0s!)
  const pageTurn = tw(t, 2.05, 3.05, 0, 1, EASE.inOut);
  const noteOp = tw(t, 2.65, 3.45, 0, 1, EASE.out);
  const sway = Math.sin(frame * 0.04) * 4;

  // Dynamic turning-sheet width compression (simulating realistic 3D book page flip!)
  const foldScaleX = Math.cos(pageTurn * Math.PI);

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(ellipse at 50% 38%, #3D291B 0%, #1C130E 55%, #0D0907 100%)",
        justifyContent: "center",
        alignItems: "center",
        paddingBottom: 68,
        overflow: "hidden",
      }}
    >
      {/* Diagonal Warm Golden Stage Spotlight + Hanging Marquee String Bulbs */}
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
        <defs>
          <linearGradient id="tns_s_beam" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FFF4D2" stopOpacity="0.46" />
            <stop offset="60%" stopColor="#F5BD6E" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#F5BD6E" stopOpacity="0" />
          </linearGradient>
          <filter id="tns_s_blur" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="24" />
          </filter>
        </defs>
        {/* Warm walnut stage desk */}
        <rect x="0" y="690" width="1920" height="390" fill="#2A1B12" />
        <line x1="0" y1="690" x2="1920" y2="690" stroke="#7A5234" strokeWidth="4" />
        {/* Theater spotlight cone */}
        <polygon points="820,0 1100,0 1640,940 280,940" fill="url(#tns_s_beam)" filter="url(#tns_s_blur)" />

        {/* Subtle string of warm theater bulbs overhead */}
        <path d="M -20 40 Q 960 125 1940 40" fill="none" stroke="rgba(220, 178, 120, 0.35)" strokeWidth="2.5" />
        {Array.from({ length: 13 }, (_, i) => {
          const u = i / 12;
          const x = -20 + u * 1960;
          const y = 40 + 4 * u * (1 - u) * 85;
          const pulse = 0.72 + 0.28 * Math.sin(frame * 0.06 + i * 1.1);
          return (
            <g key={i}>
              <circle cx={x} cy={y + 8} r={22} fill="#FFD588" opacity={0.18 * pulse} />
              <circle cx={x} cy={y + 8} r={5.5} fill="#FFF4D2" opacity={0.92 * pulse} />
            </g>
          );
        })}

        {/* Velvet Theater Curtains softly parting on left & right edges */}
        <path
          d={`M 0 0 L ${290 - curtainOpen * 130} 0 Q ${250 - curtainOpen * 120 + sway} 520 ${190 - curtainOpen * 95} 1080 L 0 1080 Z`}
          fill="#4A1A22"
          opacity="0.82"
        />
        <path
          d={`M 1920 0 L ${1630 + curtainOpen * 130} 0 Q ${1670 + curtainOpen * 120 - sway} 520 ${1730 + curtainOpen * 95} 1080 L 1920 1080 Z`}
          fill="#4A1A22"
          opacity="0.82"
        />
      </svg>

      {/* Center Hero Composition: Open Linen-Bound Blank Screenplay + Fountain Pen + Warm Teacup */}
      <div
        style={{
          position: "relative",
          scale: `${openScale}`,
          display: "flex",
          flexDirection: "row",
          alignItems: "flex-end",
          gap: 56,
          zIndex: 2,
        }}
      >
        {/* Hardcover Open Book */}
        <div
          style={{
            position: "relative",
            width: 1080,
            height: 600,
            borderRadius: 18,
            background: "linear-gradient(145deg, #3C2C20 0%, #241912 100%)",
            padding: 18,
            boxShadow: "0 48px 115px rgba(0,0,0,0.72), 0 0 80px rgba(255, 206, 128, 0.14)",
            display: "flex",
            flexDirection: "row",
          }}
        >
          {/* Red silk bookmark ribbon hanging subtly from spine */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              bottom: -44,
              marginLeft: -9,
              width: 18,
              height: 76,
              background: "linear-gradient(180deg, #B84232 0%, #8C2B1E 100%)",
              clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 80%, 0 100%)",
              zIndex: 6,
            }}
          />

          {/* LEFT PAGE: Embossed Vintage Ticket ("第一次当人 · 首映") */}
          <div
            style={{
              flex: 1,
              background: "linear-gradient(90deg, #F5ECDC 0%, #F1E5D0 86%, #D6C4AA 100%)",
              borderRadius: "10px 0 0 10px",
              padding: "40px 44px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              position: "relative",
            }}
          >
            <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: FONT_MONO, fontSize: 15, color: "rgba(96, 72, 50, 0.6)", letterSpacing: "0.2em" }}>
                LIFE · ACT I
              </span>
              <span style={{ fontFamily: FONT_SERIF, fontSize: 20, color: "rgba(96, 72, 50, 0.72)", letterSpacing: "0.14em" }}>
                人生脚本
              </span>
            </div>

            {/* Cream-and-Gold Vintage Admission Ticket tucked onto left page */}
            <div
              style={{
                opacity: ticketGlow,
                translate: `0px ${(1 - ticketGlow) * 18}px`,
                rotate: "-3deg",
                alignSelf: "center",
                width: 410,
                padding: "24px 28px",
                borderRadius: 12,
                background: "linear-gradient(145deg, #FFFDF8 0%, #F5E6CB 100%)",
                border: "2.5px solid #C89658",
                boxShadow: "0 14px 32px rgba(96, 62, 28, 0.16)",
                display: "flex",
                flexDirection: "column",
                gap: 12,
                position: "relative",
              }}
            >
              <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", borderBottom: "1.5px dashed rgba(180, 128, 72, 0.45)", paddingBottom: 10 }}>
                <span style={{ fontFamily: FONT_MONO, fontSize: 14, fontWeight: 700, color: "#9C652C", letterSpacing: "0.18em" }}>
                  ADMIT ONE · 首映票
                </span>
                <span style={{ fontFamily: FONT_MONO, fontSize: 14, color: "#B84A36", fontWeight: 700 }}>
                  NO. 0001
                </span>
              </div>
              <span style={{ fontFamily: FONT_SERIF, fontSize: 38, fontWeight: 700, color: "#362316", letterSpacing: "0.08em", textAlign: "center" }}>
                第一次当人
              </span>
              <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", fontFamily: FONT_SANS, fontSize: 16, color: "#7D5C3E" }}>
                <span>经验值：0%</span>
                <span>彩排次数：0</span>
                <span>重来：无</span>
              </div>
            </div>

            <span style={{ fontFamily: FONT_MONO, fontSize: 15, color: "rgba(96, 72, 50, 0.45)" }}>
              01
            </span>
          </div>

          {/* RIGHT PAGE: Clean Blank Ruled Pages + Flipping Sheet Animation + Handwritten Release */}
          <div
            style={{
              flex: 1,
              background: "linear-gradient(270deg, #FBF5EA 0%, #F4E9D6 86%, #D3C0A5 100%)",
              borderRadius: "0 10px 10px 0",
              padding: "40px 44px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              alignItems: "flex-end",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div style={{ width: "100%", display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: FONT_MONO, fontSize: 15, color: "rgba(96, 72, 50, 0.48)", letterSpacing: "0.14em" }}>
                {pageTurn > 0.5 ? "PAGE 03 · BLANK" : "PAGE 02 · BLANK"}
              </span>
              <span style={{ fontFamily: FONT_SERIF, fontSize: 22, color: "rgba(96, 72, 50, 0.72)", letterSpacing: "0.16em" }}>
                空白剧本
              </span>
            </div>

            {/* Delicate faint empty script lines */}
            <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 36, opacity: 0.72 }}>
              {[0, 1, 2, 3, 4, 5].map((l) => (
                <div key={l} style={{ height: 1.5, backgroundColor: "rgba(130, 100, 68, 0.18)" }} />
              ))}
            </div>

            {/* Animated Turning Blank Page Sheet sweeping right -> left */}
            {pageTurn > 0.01 && pageTurn < 0.99 && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  transformOrigin: "left center",
                  transform: `scaleX(${Math.max(0.04, Math.abs(foldScaleX))})`,
                  background: "linear-gradient(90deg, #E2D2B8 0%, #FDF8EE 55%, #E8DAC2 100%)",
                  boxShadow: "12px 0 36px rgba(60, 40, 20, 0.25)",
                  opacity: foldScaleX >= 0 ? 0.96 : 0.7,
                  pointerEvents: "none",
                }}
              />
            )}

            {/* Delicate Handwritten Amber Stamp / Release Note appearing on blank page */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                gap: 16,
                opacity: noteOp,
                translate: `0px ${(1 - noteOp) * 14}px`,
                pointerEvents: "none",
              }}
            >
              <span
                style={{
                  fontFamily: FONT_SERIF,
                  fontSize: 44,
                  fontWeight: 700,
                  color: "#8E4A28",
                  letterSpacing: "0.14em",
                }}
              >
                没有剧本
              </span>
              <div
                style={{
                  padding: "7px 22px",
                  borderRadius: 99,
                  border: "1.8px solid rgba(180, 114, 62, 0.5)",
                  backgroundColor: "rgba(255, 248, 232, 0.85)",
                }}
              >
                <span style={{ fontFamily: FONT_SANS, fontSize: 20, color: "#9C5B2E", letterSpacing: "0.12em" }}>
                  那就一边走 · 一边写
                </span>
              </div>
            </div>

            <span style={{ fontFamily: FONT_MONO, fontSize: 15, color: "rgba(96, 72, 50, 0.45)" }}>
              {pageTurn > 0.5 ? "03" : "02"}
            </span>
          </div>
        </div>

      {/* Beside Book: Quiet Brass-Trimmed Fountain Pen + Warm Porcelain Teacup */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18, marginBottom: 14, flexShrink: 0 }}>
        <svg width="160" height="220" viewBox="0 0 160 220">
          <ellipse cx="80" cy="196" rx="64" ry="14" fill="rgba(0,0,0,0.45)" />
          <path d="M 122 118 C 154 118, 154 162, 122 162" fill="none" stroke="#EFE4D2" strokeWidth="10" strokeLinecap="round" />
          <path d="M 28 96 L 132 96 C 130 168, 110 192, 80 192 C 50 192, 30 168, 28 96 Z" fill="#FAF2E4" stroke="#B68A58" strokeWidth="3" />
          <ellipse cx="80" cy="96" rx="52" ry="13" fill="#C97F3C" stroke="#FAF2E4" strokeWidth="4" />
          <SteamPlumes frame={frame} cx={80} cy={80} spread={20} height={68} color="rgba(255,244,218,0.68)" count={3} />
        </svg>
      </div>
      </div>

      {/* Delicate brass fountain pen resting softly diagonally across lower-right corner of the book */}
      <svg
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 4 }}
      >
        <g transform={`translate(1150, 695) rotate(-14) scale(${openScale})`} opacity={0.94}>
          <rect x="0" y="-9" width="185" height="18" rx="7" fill="#2A1E18" stroke="#C89B58" strokeWidth="1.8" />
          <rect x="110" y="-9" width="12" height="18" fill="#E6B970" />
          <rect x="180" y="-7" width="16" height="14" rx="2" fill="#E6B970" />
          <polygon points="0,-7 -38,0 0,7" fill="#F2CE8A" stroke="#8C6226" strokeWidth="1.5" />
          <line x1="-10" y1="0" x2="-36" y2="0" stroke="#4A3214" strokeWidth="1.5" />
          <circle cx="-12" cy="0" r="2.2" fill="#4A3214" />
        </g>
        <FloatingDust frame={frame} count={42} color="#FFE8B0" bounds={{ x0: 300, x1: 1620, y0: 100, y1: 780 }} />
        <Sparkle x={1470} y={208} r={22 * noteOp} opacity={noteOp * 0.92} fill="#FFE9B4" />
        <Sparkle x={440} y={214} r={16 * ticketGlow} opacity={ticketGlow * 0.8} fill="#FFE2A0" />
      </svg>
    </AbsoluteFill>
  );
};

/* =====================================================================
 * Master Component: 4 Crisp Visually Grounded Beats across 70.80s -> 81.30s
 * ===================================================================== */
export const TensionToNoScriptScene: React.FC<{ ls: number; frame: number }> = ({ ls, frame }) => {
  const slideDur = 0.16;

  const renderBeat = (
    start: number,
    end: number,
    transition: "none" | "slide" | "fade",
    children: (t: number) => React.ReactNode
  ) => {
    if (ls < start - 0.02 || ls > end + slideDur + 0.04) return null;
    const t = Math.max(0, ls - start);
    const enterK =
      transition === "none"
        ? 1
        : tw(ls, start, start + (transition === "fade" ? 0.35 : slideDur), 0, 1, Easing.bezier(0.22, 1, 0.36, 1));
    const exitK =
      end >= 10.45 ? 0 : tw(ls, end, end + (end === 5.9 ? 0.35 : slideDur), 0, 1, Easing.bezier(0.55, 0, 0.85, 0.35));

    const tx = transition === "slide" ? (1 - enterK) * 1920 : 0;
    const outX = end === 5.9 ? 0 : exitK * -240;
    const opacity =
      transition === "fade"
        ? enterK
        : end === 5.9
        ? 1 - exitK
        : 1 - exitK * 0.35;

    return (
      <AbsoluteFill
        style={{
          translate: `${tx + outX}px 0px`,
          opacity,
          overflow: "hidden",
        }}
      >
        {children(t)}
      </AbsoluteFill>
    );
  };

  return (
    <AbsoluteFill style={{ backgroundColor: "#090B14", overflow: "hidden" }}>
      {renderBeat(0.0, 2.15, "none", (t) => (
        <TightropeBeat t={t} frame={frame} />
      ))}
      {renderBeat(2.15, 4.05, "slide", (t) => (
        <TrackRaceBeat t={t} />
      ))}
      {renderBeat(4.05, 5.9, "slide", (t) => (
        <OneMistakeBeat t={t} />
      ))}
      {renderBeat(5.9, 10.5, "fade", (t) => (
        <BlankScriptBeat t={t} frame={frame} />
      ))}
    </AbsoluteFill>
  );
};
