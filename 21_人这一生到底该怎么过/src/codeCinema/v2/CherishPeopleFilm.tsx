import React from "react";
import { AbsoluteFill, Easing } from "remotion";
import { FallingGinkgoLeaves, FloatingDust, SteamPlumes } from "../../cinema/CinemaHelpers";
import { FONT_MONO, FONT_SANS, FONT_SERIF } from "../../fonts";
import { EASE, mix, Sparkle, tw } from "./kit";

/* =====================================================================
 * CUT 23 - 24 (122.90s -> 135.40s, ls 0.00 -> 12.50s):
 * 「可父母走路变慢 / 老朋友渐渐走散 / 从来都不会提前打招呼 /
 *   趁来得及 / 去见想见的人 / 好好吃几顿不赶时间的饭吧」
 *
 * 5 幕电影级催泪转场:
 *   0.00 - 1.95s   Beat 1  父母走慢了     远景昔日牵着小孩快步走 -> 近景白发挽手拄拐慢慢走，你转身放慢等他们
 *   1.95 - 3.95s   Beat 2  老朋友走散     毕业合影拍立得 + 四条渐行渐远的星光小路 + 停在三年前的「下次聚」
 *   3.95 - 6.55s   Beat 3  不打招呼       黄昏半掩的家门、两双布鞋、秋叶吹过门阶、「告别从不提前敲门」
 *   6.55 - 9.05s   Beat 4a 趁来得及回家   冷夜里亮起的暖黄门廊，提着水果袋归来，父母笑着侧身迎出来
 *   9.05 - 12.50s  Beat 4b 不赶时间的饭   平视暖灯餐桌：母亲探身用筷子往你碗里夹菜，砂锅热气氤氲，挂钟缓缓停下
 * ===================================================================== */

/* =====================================================================
 * BEAT 1 (0.00 - 1.95s): 可父母走路变慢 — 昔日快步牵你 vs 如今白发挽手慢慢走
 * ===================================================================== */
const ParentsSlowBeat: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const p = Math.min(1, Math.max(0, t / 1.95));
  const slowX = mix(855, 895, p);
  const step = t * 2.2;
  const memFade = tw(t, 0.0, 0.65, 0.25, 0.62, EASE.out);

  return (
    <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="cp_p_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1E1824" />
          <stop offset="44%" stopColor="#5C3B34" />
          <stop offset="78%" stopColor="#C8824D" />
          <stop offset="100%" stopColor="#F5C07A" />
        </linearGradient>
        <radialGradient id="cp_p_sun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF5D8" stopOpacity="0.95" />
          <stop offset="40%" stopColor="#F8C276" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#F8C276" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cp_p_path" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A67046" />
          <stop offset="55%" stopColor="#5E3C26" />
          <stop offset="100%" stopColor="#1E120C" />
        </linearGradient>
        <filter id="cp_p_blur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
        <filter id="cp_p_memBlur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
      </defs>

      <rect width="1920" height="1080" fill="url(#cp_p_sky)" />
      <circle cx="1180" cy="510" r="460" fill="url(#cp_p_sun)" />
      <circle cx="1180" cy="510" r="78" fill="#FFF3D2" opacity="0.92" />

      {/* Misty horizon ridge */}
      <path d="M 0 580 Q 480 530 980 568 T 1920 546 L 1920 680 L 0 680 Z" fill="#362019" opacity="0.65" />

      {/* Soft distant ginkgo trees */}
      <g>
        <path d="M 140 1080 C 170 840, 140 620, 210 430 L 270 430 C 235 640, 265 860, 250 1080 Z" fill="#1C110C" />
        <g filter="url(#cp_p_blur)">
          <ellipse cx="235" cy="305" rx="310" ry="185" fill="#B5742D" opacity="0.92" />
          <ellipse cx="370" cy="340" rx="200" ry="130" fill="#DE9F46" opacity="0.78" />
          <ellipse cx="140" cy="215" rx="210" ry="120" fill="#F0BC60" opacity="0.7" />
        </g>
      </g>
      <g>
        <path d="M 1780 1080 C 1750 840, 1790 610, 1720 420 L 1665 420 C 1700 630, 1675 860, 1690 1080 Z" fill="#1C110C" />
        <g filter="url(#cp_p_blur)">
          <ellipse cx="1725" cy="305" rx="260" ry="175" fill="#A46628" opacity="0.92" />
          <ellipse cx="1615" cy="340" rx="175" ry="120" fill="#D6943B" opacity="0.78" />
        </g>
      </g>

      {/* Autumn avenue stretching forward */}
      <rect x="0" y="590" width="1920" height="490" fill="#23150E" />
      <polygon points="360,1080 1060,592 1300,592 1840,1080" fill="url(#cp_p_path)" />

      {/* Distant warm MEMORY ECHO backlit sharply against the bright golden sun halo: young parents holding tiny child! */}
      <g transform="translate(1180, 602) scale(0.62)" opacity={memFade * 0.92}>
        {/* Young tall Father backlit silhouette */}
        <path d="M -112 -175 L -116 -18 M -78 -175 L -66 -18" stroke="#6E3D22" strokeWidth="22" strokeLinecap="round" />
        <path d="M -130 -168 C -136 -246, -120 -296, -92 -300 C -62 -296, -48 -246, -58 -168 Z" fill="#7A4526" />
        <circle cx="-94" cy="-330" r="30" fill="#7A4526" />
        {/* Young Mother backlit silhouette */}
        <path d="M 62 -166 L 54 -18 M 94 -166 L 104 -18" stroke="#6E3D22" strokeWidth="20" strokeLinecap="round" />
        <path d="M 42 -158 C 36 -236, 52 -280, 80 -284 C 108 -280, 122 -236, 114 -158 Z" fill="#7A4526" />
        <circle cx="78" cy="-312" r="28" fill="#7A4526" />
        {/* Tiny Child happily holding both parents' hands swinging between them! */}
        <line x1="-62" y1="-220" x2="-24" y2="-168" stroke="#7A4526" strokeWidth="12" strokeLinecap="round" />
        <line x1="48" y1="-214" x2="12" y2="-168" stroke="#7A4526" strokeWidth="12" strokeLinecap="round" />
        <circle cx="-6" cy="-174" r="20" fill="#6E3B20" />
        <path d="M -24 -152 L 12 -152 L 18 -90 L -28 -90 Z" fill="#6E3B20" />
        <line x1="-14" y1="-90" x2="-26" y2="-38" stroke="#6E3B20" strokeWidth="13" strokeLinecap="round" />
        <line x1="4" y1="-90" x2="18" y2="-38" stroke="#6E3B20" strokeWidth="13" strokeLinecap="round" />
      </g>
      <text
        x="1155"
        y="366"
        textAnchor="middle"
        fill="#FFEBC4"
        fontFamily={FONT_SERIF}
        fontSize="24"
        letterSpacing="4"
        opacity={memFade * 0.9}
      >
        当年 · 他们牵着你大步走
      </text>

      {/* Subtle warm golden footsteps shrinking slowly beneath foreground parents */}
      {[0, 1, 2, 3, 4].map((i) => (
        <ellipse
          key={i}
          cx={620 + i * 54}
          cy={910 - i * 4}
          rx={14 - i * 1.4}
          ry={5}
          fill="#FFE0A4"
          opacity={0.22 + i * 0.08}
        />
      ))}

      {/* FOREGROUND HEART-WRENCHING MOMENT: Silver-haired Mom & Dad walking slowly arm-in-arm + cane */}
      <g transform={`translate(${slowX}, 896)`}>
        <ellipse cx="-24" cy="6" rx="145" ry="20" fill="rgba(0,0,0,0.48)" />
        {/* Father (slightly stooped, wooden cane, glowing white hair rim!) */}
        <g transform="translate(-48, 0)">
          <line x1="-14" y1="-92" x2={-18 + Math.sin(step) * 8} y2="-4" stroke="#18100C" strokeWidth="26" strokeLinecap="round" />
          <line x1="14" y1="-92" x2={18 - Math.sin(step) * 8} y2="-4" stroke="#221712" strokeWidth="26" strokeLinecap="round" />
          {/* Dark warm winter coat curving gently hunched */}
          <path d="M -38 -84 C -48 -164, -28 -216, 12 -218 C 42 -214, 52 -164, 42 -84 Z" fill="#1C1412" />
          <path d="M 10 -216 C 36 -208, 48 -164, 42 -96" fill="none" stroke="rgba(255, 214, 156, 0.5)" strokeWidth="3.5" strokeLinecap="round" />
          {/* Slightly bent head with tender SILVER HAIR halo */}
          <circle cx="24" cy="-244" r="32" fill="#2A201D" />
          <path d="M -6 -250 C -2 -282, 46 -284, 54 -250 C 38 -266, 10 -266, -6 -250 Z" fill="#E8E4DC" opacity="0.92" />
          {/* Warm wooden walking cane */}
          <path d="M 32 -162 L 68 -116" stroke="#1C1412" strokeWidth="16" strokeLinecap="round" />
          <line x1="68" y1="-116" x2="76" y2="2" stroke="#B6804A" strokeWidth="7.5" strokeLinecap="round" />
          <path d="M 60 -116 C 64 -130, 82 -130, 82 -112" fill="none" stroke="#B6804A" strokeWidth="7" strokeLinecap="round" />
        </g>

        {/* Mother (smaller, silver hair bun, softly holding Dad's arm!) */}
        <g transform="translate(-142, 8) scale(0.92)">
          <line x1="-12" y1="-90" x2={-16 - Math.sin(step) * 7} y2="-4" stroke="#221712" strokeWidth="24" strokeLinecap="round" />
          <line x1="12" y1="-90" x2={16 + Math.sin(step) * 7} y2="-4" stroke="#18100C" strokeWidth="24" strokeLinecap="round" />
          <path d="M -36 -82 C -44 -160, -24 -208, 12 -210 C 40 -206, 48 -158, 38 -82 Z" fill="#2B1C1B" />
          {/* Warm knitted shawl */}
          <path d="M -32 -196 Q 6 -166 40 -196 L 36 -156 Q 6 -136 -30 -156 Z" fill="#8C4E42" opacity="0.88" />
          {/* Silver hair + sweet low bun */}
          <circle cx="16" cy="-236" r="30" fill="#2A201D" />
          <path d="M -14 -240 C -10 -272, 38 -274, 44 -240 C 30 -256, 2 -256, -14 -240 Z" fill="#E8E4DC" opacity="0.92" />
          <circle cx="-18" cy="-244" r="14" fill="#DDD8CE" />
          {/* Gently holding Dad's arm */}
          <path d="M 28 -164 Q 54 -156 76 -152" fill="none" stroke="#8C4E42" strokeWidth="16" strokeLinecap="round" />
        </g>

        {/* Adult child walking a step ahead, TURNING BACK to wait warmly */}
        <g transform="translate(152, 10) scale(1.04)">
          <ellipse cx="0" cy="4" rx="56" ry="10" fill="rgba(0,0,0,0.42)" />
          <line x1="-14" y1="-98" x2="-18" y2="-4" stroke="#121622" strokeWidth="24" strokeLinecap="round" />
          <line x1="14" y1="-98" x2="18" y2="-4" stroke="#161C2C" strokeWidth="24" strokeLinecap="round" />
          <path d="M -38 -94 C -44 -176, -34 -226, 0 -230 C 34 -226, 44 -176, 38 -94 Z" fill="#182032" stroke="rgba(255,214,156,0.42)" strokeWidth="2.5" />
          {/* Scarf gently blowing backward toward parents */}
          <path d={`M -10 -216 Q ${-38 + Math.sin(t * 6) * 6} -202 -54 -184`} fill="none" stroke="#D97E4C" strokeWidth="8" strokeLinecap="round" />
          {/* Head turned LEFT looking back tenderly at Mom & Dad */}
          <circle cx="-4" cy="-260" r="30" fill="#141926" />
          <path d="M -32 -268 A 28 28 0 0 1 -4 -288" fill="none" stroke="#F8C87A" strokeWidth="3" strokeLinecap="round" />
          {/* Open hand gently reaching back toward them */}
          <path d="M -28 -184 L -72 -156" stroke="#182032" strokeWidth="16" strokeLinecap="round" />
          <circle cx="-74" cy="-154" r="9" fill="#EFCFB0" />
        </g>
      </g>

      {/* Quiet caption pill on left */}
      <g transform="translate(88, 78)" opacity={tw(t, 0.15, 0.65, 0, 1)}>
        <rect x="0" y="0" width="330" height="54" rx="27" fill="rgba(20, 12, 10, 0.68)" stroke="rgba(248, 206, 146, 0.4)" strokeWidth="1.5" />
        <text x="165" y="34" textAnchor="middle" fill="#FFE6BC" fontFamily={FONT_SANS} fontSize="20" fontWeight="600" letterSpacing="2">
          现在 · 换我们慢下来等他们
        </text>
      </g>

      <FallingGinkgoLeaves frame={frame} count={28} />
    </svg>
  );
};

/* =====================================================================
 * BEAT 2 (1.95 - 3.95s): 老朋友渐渐走散 — 褪色的四人合照 + 停在三年前的「下次聚」
 * ===================================================================== */
const FriendsDriftBeat: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const drift = tw(t, 0.15, 1.85, 0, 1, EASE.inOut);

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(155deg, #101322 0%, #1E1C2E 52%, #2B2028 100%)",
        justifyContent: "center",
        alignItems: "center",
        paddingBottom: 70,
        overflow: "hidden",
      }}
    >
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <defs>
          <radialGradient id="cp_f_glow" cx="30%" cy="46%" r="52%">
            <stop offset="0%" stopColor="#F5BE78" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#F5BE78" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1920" height="1080" fill="url(#cp_f_glow)" />

        {/* Subtle curving dashed path lines drifting apart across the night sky */}
        {[
          { d: "M 780 510 Q 1120 420 1820 190", col: "#F6C882" },
          { d: "M 780 510 Q 1160 480 1820 410", col: "#9EC2FF" },
          { d: "M 780 510 Q 1160 555 1820 670", col: "#E8A286" },
          { d: "M 780 510 Q 1120 630 1820 880", col: "#B4A6D6" },
        ].map((line, i) => (
          <path
            key={i}
            d={line.d}
            fill="none"
            stroke={line.col}
            strokeWidth="2.5"
            strokeDasharray="10 12"
            opacity={0.22 + (1 - drift * 0.4) * 0.25}
          />
        ))}
        <FloatingDust frame={frame} count={28} color="#FFE4B4" bounds={{ x0: 80, x1: 1840, y0: 60, y1: 920 }} />
      </svg>

      {/* Main Centered Composition: Left Vintage Group Photo + Right Fading Chat Timestamps */}
      <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 86, zIndex: 2 }}>
        {/* LEFT: Nostalgic Tilted Polaroid of 4 Old Friends Shoulder-to-Shoulder at Sunset */}
        <div
          style={{
            width: 560,
            height: 600,
            borderRadius: 16,
            backgroundColor: "#FAF3E6",
            padding: "26px 26px 86px 26px",
            boxShadow: "0 38px 95px rgba(0,0,0,0.62)",
            rotate: "-3.5deg",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <svg width="100%" height="420" viewBox="0 0 508 420" style={{ borderRadius: 6, overflow: "hidden" }}>
            <defs>
              <linearGradient id="cp_f_picSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6D5E86" />
                <stop offset="56%" stopColor="#E69E6E" />
                <stop offset="100%" stopColor="#FCE09E" />
              </linearGradient>
            </defs>
            <rect width="508" height="420" fill="url(#cp_f_picSky)" />
            <circle cx="254" cy="240" r="88" fill="#FFF7DE" opacity="0.88" />
            <rect x="0" y="328" width="508" height="92" fill="#3D261D" />
            {/* 4 happy young friends with arms draped around each other's shoulders */}
            {[
              { x: 118, h: 175, col: "#2D2120" },
              { x: 204, h: 186, col: "#362520" },
              { x: 294, h: 180, col: "#2B1E1C" },
              { x: 382, h: 168, col: "#3A2622" },
            ].map((fr, i) => (
              <g key={i} transform={`translate(${fr.x}, 360)`}>
                <path d={`M -34 0 L -28 ${-fr.h + 52} Q 0 ${-fr.h + 32} 28 ${-fr.h + 52} L 34 0 Z`} fill={fr.col} />
                <circle cx="0" cy={-fr.h + 18} r="28" fill={fr.col} />
                <path d={`M 18 ${-fr.h + 58} L 68 ${-fr.h + 62}`} stroke={fr.col} strokeWidth="14" strokeLinecap="round" opacity={i < 3 ? 1 : 0} />
              </g>
            ))}
          </svg>
          <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingTop: 18 }}>
            <span style={{ fontFamily: FONT_SERIF, fontSize: 30, fontWeight: 700, color: "#4A3426", letterSpacing: "0.08em" }}>
              那年夏天 · 四个老友
            </span>
            <span style={{ fontFamily: FONT_MONO, fontSize: 18, color: "#9C7858" }}>
              2018
            </span>
          </div>
        </div>

        {/* RIGHT: Quiet Fading Group Chat History ("上次聊天，停在三年前") */}
        <div
          style={{
            width: 590,
            borderRadius: 28,
            backgroundColor: "rgba(18, 22, 34, 0.88)",
            border: "1.5px solid rgba(255,255,255,0.12)",
            boxShadow: "0 36px 90px rgba(0,0,0,0.58)",
            padding: "32px 34px",
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid rgba(255,255,255,0.08)", paddingBottom: 16 }}>
            <span style={{ fontFamily: FONT_SANS, fontSize: 23, fontWeight: 600, color: "#F2EFE8" }}>
              老地方四人小群 (4)
            </span>
            <span style={{ fontFamily: FONT_MONO, fontSize: 15, color: "rgba(195,208,232,0.5)" }}>
              已安静 1096 天
            </span>
          </div>

          {[
            { yr: "2019", msg: "今晚老地方烧烤走起！谁都不许鸽", op: 1.0, col: "#FFE0A4" },
            { yr: "2021", msg: "忙完这阵一定找个周末聚一下", op: 0.72, col: "#D8E0F0" },
            { yr: "2023", msg: "新年快乐啊兄弟们，改天喝两杯", op: 0.45, col: "#B6C0D6" },
          ].map((m, i) => (
            <div
              key={m.yr}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 6,
                opacity: tw(t, i * 0.25, i * 0.25 + 0.35, 0, m.op, EASE.out),
                translate: `0px ${tw(t, i * 0.25, i * 0.25 + 0.35, 16, 0, EASE.out)}px`,
              }}
            >
              <span style={{ fontFamily: FONT_MONO, fontSize: 14, color: "rgba(182, 196, 224, 0.56)" }}>
                {m.yr}
              </span>
              <div
                style={{
                  alignSelf: "flex-start",
                  padding: "14px 20px",
                  borderRadius: "16px 16px 16px 4px",
                  backgroundColor: i === 0 ? "rgba(245, 196, 122, 0.16)" : "rgba(255,255,255,0.06)",
                  border: i === 0 ? "1px solid rgba(245,196,122,0.34)" : "1px solid rgba(255,255,255,0.08)",
                  fontFamily: FONT_SANS,
                  fontSize: 22,
                  color: m.col,
                }}
              >
                {m.msg}
              </div>
            </div>
          ))}

          {/* Heart-aching final muted notice */}
          <div
            style={{
              marginTop: 8,
              paddingTop: 16,
              borderTop: "1px dashed rgba(255,255,255,0.12)",
              textAlign: "center",
              fontFamily: FONT_SANS,
              fontSize: 19,
              letterSpacing: "0.08em",
              color: "rgba(220, 204, 188, 0.62)",
              opacity: tw(t, 0.75, 1.15, 0, 1),
            }}
          >
            没有争吵，也没有告别，只是各自走远了
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* =====================================================================
 * BEAT 3 (3.95 - 6.55s): 从来都不会提前打招呼 — 半掩的旧家门与没有提前响起的提醒
 * ===================================================================== */
const UnannouncedBeat: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const pulse = Math.sin(t * 3.5) * 0.5 + 0.5;
  const noteOp = tw(t, 0.35, 1.05, 0, 1, EASE.out);

  return (
    <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="cp_u_bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0D101B" />
          <stop offset="60%" stopColor="#1B171D" />
          <stop offset="100%" stopColor="#261A16" />
        </linearGradient>
        <linearGradient id="cp_u_spill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFD898" stopOpacity="0.48" />
          <stop offset="55%" stopColor="#E69E52" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#E69E52" stopOpacity="0" />
        </linearGradient>
        <filter id="cp_u_blur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="20" />
        </filter>
      </defs>

      <rect width="1920" height="1080" fill="url(#cp_u_bg)" />

      {/* Quiet porch floor */}
      <rect x="0" y="710" width="1920" height="370" fill="#171110" />
      <line x1="0" y1="710" x2="1920" y2="710" stroke="rgba(255,214,158,0.14)" strokeWidth="3" />

      {/* Left: Half-open warm wooden home door casting golden honey trapezoid onto doorstep */}
      <g transform="translate(260, 160)">
        {/* Dark recessed doorframe */}
        <rect x="0" y="0" width="380" height="552" rx="10" fill="#0B090C" stroke="#3D2C22" strokeWidth="14" />
        {/* Warm interior glow spilling from narrow gap */}
        <rect x="190" y="8" width="182" height="536" fill="#FAD292" opacity="0.72" />
        <polygon points="190,544 372,544 1020,880 340,880" fill="url(#cp_u_spill)" filter="url(#cp_u_blur)" />
        {/* Half-open wooden door leaf */}
        <polygon points="8,8 238,24 238,528 8,544" fill="#3B261A" stroke="#5A3C2A" strokeWidth="3" />
        <circle cx="206" cy="296" r="11" fill="#E6BA72" />
        {/* Small glowing porch lantern overhead */}
        <circle cx="190" cy="-42" r="90" fill="url(#cp_u_spill)" filter="url(#cp_u_blur)" />
        <rect x="172" y="-56" width="36" height="44" rx="8" fill="#FFE8B6" opacity={0.75 + pulse * 0.25} />
      </g>

      {/* Two neat pairs of cloth shoes sitting peacefully inside the warm doorstep light */}
      <g transform="translate(520, 745)" opacity="0.88">
        <ellipse cx="0" cy="0" rx="34" ry="11" fill="#2A201E" />
        <ellipse cx="48" cy="4" rx="34" ry="11" fill="#2A201E" />
        <ellipse cx="132" cy="-6" rx="28" ry="10" fill="#3E2A26" />
        <ellipse cx="174" cy="-2" rx="28" ry="10" fill="#3E2A26" />
      </g>

      {/* Autumn leaves rendered BEHIND reminder card so text stays crystal clear */}
      <FallingGinkgoLeaves frame={frame} count={16} />

      {/* Right: Subtle calm minimalist reminder card — "没有通知，没有倒计时" */}
      <g transform="translate(960, 290)" opacity={noteOp}>
        <rect x="0" y="0" width="660" height="320" rx="26" fill="rgba(18, 18, 24, 0.88)" stroke="rgba(248, 206, 146, 0.36)" strokeWidth="2" />
        <circle cx="62" cy="64" r={10 + pulse * 6} fill="none" stroke="rgba(248, 206, 146, 0.4)" strokeWidth="2" />
        <circle cx="62" cy="64" r="6" fill="#F8C87A" />
        <text x="90" y="72" fill="rgba(248, 212, 166, 0.78)" fontFamily={FONT_MONO} fontSize="18" letterSpacing="3">
          NO REMINDER · 0 条提前通知
        </text>
        <line x1="48" y1="108" x2="612" y2="108" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
        <text x="48" y="182" fill="#FAF2E4" fontFamily={FONT_SERIF} fontSize="42" fontWeight="700" letterSpacing="4">
          时间带走一个人
        </text>
        <text x="48" y="246" fill="rgba(248, 212, 166, 0.85)" fontFamily={FONT_SERIF} fontSize="34" letterSpacing="4">
          从来不会提前敲门
        </text>
      </g>
    </svg>
  );
};

/* =====================================================================
 * BEAT 4a (6.55 - 9.05s): 趁来得及 / 去见想见的人 — 亮起的家门，父母笑着迎出来
 * ===================================================================== */
const HomecomingDoorBeat: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const arrive = tw(t, 0.0, 1.35, 0, 1, EASE.out);
  const doorGlow = tw(t, 0.2, 1.4, 0.35, 1, EASE.inOut);
  const childX = mix(410, 770, arrive);

  return (
    <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="cp_h_night" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#091020" />
          <stop offset="65%" stopColor="#181A28" />
          <stop offset="100%" stopColor="#261A16" />
        </linearGradient>
        <radialGradient id="cp_h_warmth" cx="62%" cy="48%" r="58%">
          <stop offset="0%" stopColor="#FFE6A8" stopOpacity={0.7 * doorGlow} />
          <stop offset="45%" stopColor="#E69A4C" stopOpacity={0.28 * doorGlow} />
          <stop offset="100%" stopColor="#E69A4C" stopOpacity="0" />
        </radialGradient>
        <filter id="cp_h_blur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="24" />
        </filter>
      </defs>

      <rect width="1920" height="1080" fill="url(#cp_h_night)" />
      <rect width="1920" height="1080" fill="url(#cp_h_warmth)" />

      {/* Quiet night stars in upper left */}
      {[
        [180, 130], [340, 210], [490, 96], [620, 190], [260, 310],
      ].map(([sx, sy], i) => (
        <circle key={i} cx={sx} cy={sy} r="2.2" fill="#FFF6DC" opacity={0.45 + 0.4 * Math.sin(frame * 0.05 + i)} />
      ))}

      {/* Street ground & warm spill carpet */}
      <rect x="0" y="740" width="1920" height="340" fill="#1C130F" />
      <polygon points="1030,740 1440,740 820,1080 180,1080" fill="#FFDFA0" opacity={0.26 * doorGlow} filter="url(#cp_h_blur)" />

      {/* RIGHT: Cozy Lit Family House Front Door Opened Wide with Warm Golden Light */}
      <g transform="translate(970, 165)">
        {/* Exterior house wall */}
        <rect x="-40" y="-120" width="980" height="695" fill="#2A1E1B" />
        {/* Warm kitchen window glowing gently beside door */}
        <rect x="520" y="130" width="250" height="220" rx="10" fill="#FFE0A4" stroke="#4D3324" strokeWidth="12" opacity="0.88" />
        <line x1="645" y1="130" x2="645" y2="350" stroke="#4D3324" strokeWidth="8" />
        <line x1="520" y1="240" x2="770" y2="240" stroke="#4D3324" strokeWidth="8" />

        {/* Bright Open Front Door Frame */}
        <rect x="60" y="36" width="380" height="540" rx="12" fill="#FFE7B4" stroke="#5A3B28" strokeWidth="14" />
        {/* Warm porch lamp above door */}
        <circle cx="250" cy="-22" r="95" fill="#FFE8B2" opacity="0.34" filter="url(#cp_h_blur)" />
        <rect x="232" y="-36" width="36" height="38" rx="8" fill="#FFF4D0" />

        {/* Doorway Welcome: Dad (right) & Mom (left waving toward returning child!) with warm natural shoulders */}
        <g transform="translate(248, 566)">
          {/* Dad gently standing back-right smiling */}
          <g transform="translate(52, 0)">
            <rect x="-26" y="-92" width="22" height="92" rx="8" fill="#32231B" />
            <rect x="4" y="-92" width="22" height="92" rx="8" fill="#2A1C15" />
            <path d="M -42 -90 C -50 -168, -42 -228, 0 -234 C 42 -228, 50 -168, 42 -90 Z" fill="#463126" />
            <circle cx="0" cy="-266" r="30" fill="#3A271E" />
            <path d="M -28 -276 C -22 -306, 22 -306, 28 -276 C 14 -288, -14 -288, -28 -276 Z" fill="#E6E1D8" />
          </g>
          {/* Mom slightly closer left, waving happily to child! */}
          <g transform="translate(-56, 4) scale(0.92)">
            <rect x="-22" y="-86" width="19" height="86" rx="8" fill="#4E2A24" />
            <rect x="3" y="-86" width="19" height="86" rx="8" fill="#462520" />
            <path d="M -38 -82 C -46 -158, -36 -216, 0 -220 C 36 -216, 46 -158, 38 -82 Z" fill="#8A483E" />
            {/* Warm cozy shawl */}
            <path d="M -34 -202 Q 0 -174 34 -202 L 32 -162 Q 0 -142 -32 -162 Z" fill="#A6584C" />
            <circle cx="0" cy="-252" r="28" fill="#3A271E" />
            <path d="M -26 -262 C -20 -290, 20 -290, 26 -262 C 12 -274, -12 -274, -26 -262 Z" fill="#E6E1D8" />
            <circle cx="28" cy="-258" r="12" fill="#DAD4CA" />
            {/* Happy waving left arm cleanly clear in open air */}
            <path
              d={`M -30 -186 L ${-64 - Math.sin(t * 9) * 8} ${-230 - Math.cos(t * 9) * 6}`}
              stroke="#8A483E"
              strokeWidth="15"
              strokeLinecap="round"
            />
          </g>
        </g>

        {/* Warm little floating speech tag */}
        <g transform="translate(250, -68)" opacity={tw(t, 0.5, 0.95, 0, 1)}>
          <rect x="-112" y="-28" width="224" height="50" rx="25" fill="rgba(255, 248, 232, 0.94)" />
          <text x="0" y="6" textAnchor="middle" fill="#6E3A1E" fontFamily={FONT_SERIF} fontSize="25" fontWeight="700" letterSpacing="4">
            “回来啦！”
          </text>
        </g>
      </g>

      {/* Returning child walking briskly toward the open warm light carrying a paper fruit/gift bag! */}
      <g transform={`translate(${childX}, 836)`}>
        <ellipse cx="0" cy="4" rx="52" ry="10" fill="rgba(0,0,0,0.45)" />
        <line x1="-12" y1="-100" x2={-20 + Math.sin(t * 10) * 16 * (1 - arrive)} y2="-4" stroke="#182032" strokeWidth="24" strokeLinecap="round" />
        <line x1="12" y1="-100" x2={20 - Math.sin(t * 10) * 16 * (1 - arrive)} y2="-4" stroke="#121826" strokeWidth="24" strokeLinecap="round" />
        <path d="M -38 -96 C -44 -176, -34 -226, 0 -230 C 34 -226, 44 -176, 38 -96 Z" fill="#20283A" stroke="#FFE0A4" strokeWidth="2.5" />
        {/* Warm amber scarf */}
        <path d="M -18 -220 Q 4 -200 24 -220" fill="none" stroke="#E07D48" strokeWidth="10" strokeLinecap="round" />
        <circle cx="4" cy="-260" r="30" fill="#182032" />
        <path d="M 10 -288 A 28 28 0 0 1 32 -258" fill="none" stroke="#FFE0A4" strokeWidth="3.5" strokeLinecap="round" />
        {/* Warm paper gift/fruit bag held in hand */}
        <g transform="translate(36, -126)">
          <path d="M 6 0 C 6 -22, 34 -22, 34 0" fill="none" stroke="#E0A868" strokeWidth="3.5" />
          <rect x="0" y="0" width="42" height="50" rx="5" fill="#E8B87E" stroke="#8A5A2E" strokeWidth="2.5" />
          <circle cx="14" cy="-4" r="9" fill="#D95D42" />
          <circle cx="28" cy="-4" r="8" fill="#F29E48" />
        </g>
      </g>

      <FloatingDust frame={frame} count={24} color="#FFEAB8" bounds={{ x0: 460, x1: 960, y0: 180, y1: 780 }} />
    </svg>
  );
};

/* =====================================================================
 * BEAT 4b (9.05 - 12.50s): 好好吃几顿不赶时间的饭吧
 * 最温暖的平视晚餐画面：
 * - 蜂蜜暖光吊灯洒满胡桃木餐桌，背后窗外是安静夜蓝
 * - 妈妈探身用筷子轻轻往你碗里夹热菜，父亲微笑着举起茶壶添热茶
 * - 中央砂锅热气氤氲上升
 * - 墙上挂钟指针缓缓减速停住，亮出温柔的「不赶时间」
 * ===================================================================== */
const UnhurriedDinnerBeat: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const serveK = tw(t, 0.25, 1.35, 0, 1, EASE.inOut);
  const clockSlow = tw(t, 0.4, 2.2, 0, 1, EASE.inOut);
  const minDeg = 60 + t * 50 * (1 - clockSlow * 0.92);

  return (
    <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="cp_d_wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2E1E17" />
          <stop offset="65%" stopColor="#462B1E" />
          <stop offset="100%" stopColor="#24150E" />
        </linearGradient>
        <radialGradient id="cp_d_lampPool" cx="50%" cy="46%" r="54%">
          <stop offset="0%" stopColor="#FFE6AC" stopOpacity="0.62" />
          <stop offset="48%" stopColor="#D68E48" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#1A0F0A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cp_d_beam" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#FFF0C4" stopOpacity="0.48" />
          <stop offset="65%" stopColor="#F5BD6E" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#F5BD6E" stopOpacity="0" />
        </linearGradient>
        <filter id="cp_d_blur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="20" />
        </filter>
        <filter id="cp_d_shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#000" floodOpacity="0.44" />
        </filter>
      </defs>

      {/* Cozy honey-brown home dining room */}
      <rect width="1920" height="1080" fill="url(#cp_d_wall)" />

      {/* Back evening window looking out onto serene deep indigo night (warm inside vs cool outside!) */}
      <g transform="translate(1320, 148)">
        <rect x="0" y="0" width="420" height="330" rx="12" fill="#0B1426" stroke="#3D281D" strokeWidth="14" />
        <line x1="210" y1="0" x2="210" y2="330" stroke="#3D281D" strokeWidth="9" />
        <line x1="0" y1="165" x2="420" y2="165" stroke="#3D281D" strokeWidth="9" />
        {/* Twinkling night stars & distant apartment lights */}
        {[[84, 72], [312, 88], [134, 240], [346, 260], [278, 224]].map(([bx, by], i) => (
          <circle key={i} cx={bx} cy={by} r={i < 2 ? 2.5 : 5} fill={i < 2 ? "#FFF6DC" : "#F5C87A"} opacity="0.55" />
        ))}
      </g>

      {/* Left Quiet Wall Clock slowing peacefully to a stop: "不赶时间" */}
      <g transform="translate(268, 268)" filter="url(#cp_d_shadow)">
        <circle r="86" fill="#FAF2E4" stroke="#6E4428" strokeWidth="12" />
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i * 30 * Math.PI) / 180;
          return <line key={i} x1={Math.cos(a) * 62} y1={Math.sin(a) * 62} x2={Math.cos(a) * 72} y2={Math.sin(a) * 72} stroke="#6E4428" strokeWidth={i % 3 === 0 ? 4 : 2} />;
        })}
        <line x1="0" y1="0" x2={Math.cos((minDeg * Math.PI) / 180) * 52} y2={Math.sin((minDeg * Math.PI) / 180) * 52} stroke="#B84B32" strokeWidth="5" strokeLinecap="round" />
        <line x1="0" y1="0" x2={Math.cos(((minDeg / 12 + 210) * Math.PI) / 180) * 34} y2={Math.sin(((minDeg / 12 + 210) * Math.PI) / 180) * 34} stroke="#4A2C1A" strokeWidth="6.5" strokeLinecap="round" />
        <circle r="6" fill="#4A2C1A" />
        <g transform="translate(0, 128)" opacity={tw(t, 0.7, 1.35, 0, 1)}>
          <rect x="-86" y="-22" width="172" height="44" rx="22" fill="rgba(34, 20, 12, 0.82)" stroke="rgba(248, 206, 146, 0.55)" strokeWidth="1.5" />
          <text x="0" y="7" textAnchor="middle" fill="#FFE6BC" fontFamily={FONT_SANS} fontSize="21" fontWeight="600" letterSpacing="4">
            不赶时间
          </text>
        </g>
      </g>

      {/* Warm Amber Overhead Pendant Lamp & Honey Cone */}
      <ellipse cx="960" cy="490" rx="760" ry="440" fill="url(#cp_d_lampPool)" filter="url(#cp_d_blur)" />
      <polygon points="862,190 1058,190 1620,860 300,860" fill="url(#cp_d_beam)" />
      <line x1="960" y1="0" x2="960" y2="128" stroke="#3D2A1D" strokeWidth="5" />
      <path d="M 848 192 C 864 128, 1056 128, 1072 192 Z" fill="#E8A852" stroke="#8C5422" strokeWidth="4" />
      <ellipse cx="960" cy="192" rx="112" ry="16" fill="#FFF6DC" />

      {/* Warm Family Characters Seated Closely Behind & Around Table */}
      {/* LEFT: Mother leaning tenderly forward */}
      <g transform={`translate(620, 622) rotate(${serveK * 5})`}>
        <ellipse cx="0" cy="-215" rx="46" ry="50" fill="#F2CAA4" />
        {/* Natural soft dark hair with subtle upper silver sheen (NOT a headband!) */}
        <path d="M -46 -222 C -46 -272, 46 -272, 46 -222 C 26 -248, -20 -248, -46 -222 Z" fill="#463E3B" />
        <path d="M -32 -254 C -10 -268, 12 -268, 32 -254 C 12 -262, -12 -262, -32 -254 Z" fill="#C8C4BC" opacity="0.6" />
        <circle cx="-54" cy="-218" r="20" fill="#463E3B" />
        {/* Sweet happy crescent eyes & gentle smile */}
        <path d="M -10 -216 Q -2 -224 6 -216" fill="none" stroke="#462E22" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M 16 -216 Q 24 -224 32 -216" fill="none" stroke="#462E22" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M 4 -194 Q 16 -184 26 -196" fill="none" stroke="#9C4E3C" strokeWidth="3.5" strokeLinecap="round" />
        {/* Warm maroon sweater */}
        <path d="M -78 40 C -84 -90, -56 -166, 0 -168 C 56 -166, 84 -90, 78 40 Z" fill="#8C483E" />
      </g>

      {/* RIGHT: Father smiling peacefully */}
      <g transform="translate(1300, 622)">
        <ellipse cx="0" cy="-222" rx="46" ry="50" fill="#EBC29B" />
        <path d="M -46 -226 C -48 -276, 46 -276, 46 -226 C 24 -250, -24 -250, -46 -226 Z" fill="#4E4845" />
        <path d="M -32 -260 C -10 -272, 12 -272, 32 -260 C 12 -266, -12 -266, -32 -260 Z" fill="#D2CEC6" opacity="0.65" />
        <path d="M -32 -224 Q -24 -232 -16 -224" fill="none" stroke="#462E22" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M -6 -224 Q 2 -232 10 -224" fill="none" stroke="#462E22" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M -22 -198 Q -10 -188 2 -198" fill="none" stroke="#8A4838" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M -84 40 C -88 -92, -60 -170, 0 -172 C 60 -170, 88 -92, 84 40 Z" fill="#3D4C5E" />
      </g>

      {/* CENTER-BACKGROUND: You (happy peaceful expression) sitting right beside them */}
      <g transform="translate(960, 626)">
        <ellipse cx="0" cy="-214" rx="44" ry="48" fill="#F2CAA4" />
        <path d="M -44 -222 C -46 -272, 46 -272, 44 -222 C 26 -246, -24 -246, -44 -222 Z" fill="#2A1F1B" />
        <path d="M -22 -214 Q -14 -222 -6 -214" fill="none" stroke="#3A241A" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M 6 -214 Q 14 -222 22 -214" fill="none" stroke="#3A241A" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M -12 -192 Q 0 -180 12 -192" fill="none" stroke="#9C4E3C" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M -78 40 C -82 -90, -56 -166, 0 -168 C 56 -166, 82 -90, 78 40 Z" fill="#2D4A4C" />
      </g>

      {/* Warm Solid Walnut Dining Table spanning foreground */}
      <polygon points="180,645 1740,645 1920,900 0,900" fill="#6E462A" stroke="#9E6A42" strokeWidth="4" />
      <rect x="0" y="900" width="1920" height="180" fill="#24150D" />

      {/* Center Hero Steaming Clay-Pot Hot Broth */}
      <g transform="translate(960, 682)" filter="url(#cp_d_shadow)">
        <ellipse cx="0" cy="48" rx="134" ry="26" fill="rgba(42,20,8,0.45)" />
        <path d="M -124 -8 C -124 44, -68 58, 0 58 C 68 58, 124 44, 124 -8 Z" fill="#3B2316" stroke="#D9A86A" strokeWidth="4" />
        <ellipse cx="0" cy="-8" rx="124" ry="30" fill="#E39B4B" stroke="#F8D298" strokeWidth="5" />
        {/* Floating greens & tofu */}
        <circle cx="-38" cy="-12" r="10" fill="#5D964B" />
        <circle cx="24" cy="-4" r="11" fill="#FFF6DC" />
        <circle cx="52" cy="-16" r="8" fill="#5D964B" />
        {/* Lush rising curling steam */}
        <SteamPlumes frame={frame} cx={0} cy={-26} spread={68} height={210} color="rgba(255, 248, 224, 0.72)" count={6} />
      </g>

      {/* Three Foreground Rice Bowls + Realistic Ceramic Teapot */}
      {[680, 960, 1240].map((bx, i) => (
        <g key={i} transform={`translate(${bx}, ${i === 1 ? 770 : 756})`} filter="url(#cp_d_shadow)">
          <ellipse cx="0" cy="24" rx="68" ry="14" fill="rgba(30,14,6,0.38)" />
          <path d="M -56 -6 Q 0 -30 56 -6 Z" fill="#FFFDF8" />
          <path d="M -64 -8 C -64 26, -36 38, 0 38 C 36 38, 64 26, 64 -8 Z" fill={i === 1 ? "#CE6B38" : "#F2E6D2"} stroke="#8A5230" strokeWidth="3" />
          <SteamPlumes frame={frame + i * 11} cx={0} cy={-18} spread={22} height={70} color="rgba(255,248,228,0.55)" count={3} />
        </g>
      ))}
      {/* Detailed ceramic teapot with spout, curved handle, lid knob! */}
      <g transform="translate(1418, 725)" filter="url(#cp_d_shadow)">
        <ellipse cx="0" cy="30" rx="46" ry="12" fill="rgba(30,14,6,0.38)" />
        {/* Curved handle right */}
        <path d="M 30 -12 C 58 -14, 58 20, 28 22" fill="none" stroke="#9E5232" strokeWidth="8" strokeLinecap="round" />
        {/* Pouring spout left */}
        <path d="M -32 -2 L -58 -16 L -54 -6 L -28 14 Z" fill="#9E5232" stroke="#F0C88E" strokeWidth="2" />
        <path d="M -36 -18 C -46 18, -28 32, 0 32 C 28 32, 46 18, 36 -18 Z" fill="#9E5232" stroke="#F0C88E" strokeWidth="2.5" />
        <ellipse cx="0" cy="-18" rx="28" ry="9" fill="#B8643E" stroke="#F0C88E" strokeWidth="2" />
        <circle cx="0" cy="-26" r="7" fill="#D9A86A" />
        <SteamPlumes frame={frame + 18} cx={-56} cy={-24} spread={8} height={54} color="rgba(255,248,228,0.58)" count={2} />
      </g>

      {/* FOREGROUND HANDS (drawn IN FRONT of table & bowls so Mom's loving gesture reads crystal clear!) */}
      <g>
        {/* Mom's arm reaching forward with wooden chopsticks placing a warm dumpling RIGHT INTO YOUR BOWL! */}
        <path d="M 658 532 L 796 638" stroke="#8C483E" strokeWidth="28" strokeLinecap="round" />
        <circle cx="798" cy="640" r="14" fill="#F2CAA4" />
        <line x1="794" y1="636" x2={910 + serveK * 42} y2={702 + serveK * 36} stroke="#E4B47B" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="788" y1="646" x2={904 + serveK * 42} y2={712 + serveK * 36} stroke="#C99454" strokeWidth="5.5" strokeLinecap="round" />
        <ellipse cx={912 + serveK * 42} cy={708 + serveK * 36} rx="15" ry="10" fill="#FFF8E8" stroke="#D9A05C" strokeWidth="2" />
      </g>
      <g>
        {/* Dad's relaxed warm hand resting near the teapot */}
        <path d="M 1252 536 L 1356 646" stroke="#3D4C5E" strokeWidth="28" strokeLinecap="round" />
        <circle cx="1358" cy="648" r="14" fill="#EBC29B" />
      </g>

      {/* Tender little whisper tag */}
      <g transform="translate(960, 128)" opacity={tw(t, 0.85, 1.45, 0, 1)}>
        <Sparkle x={-165} y={-8} r={12} fill="#FFEAB8" />
        <Sparkle x={165} y={-8} r={12} fill="#FFEAB8" />
      </g>

      <FloatingDust frame={frame} count={42} color="#FFE8B0" bounds={{ x0: 360, x1: 1560, y0: 140, y1: 820 }} />
    </svg>
  );
};

/* =====================================================================
 * Master Emotional Arc (122.90s -> 135.40s, ls 0.00 -> 12.50s)
 * ===================================================================== */
export const CherishPeopleFilm: React.FC<{ ls: number; frame: number }> = ({ ls, frame }) => {
  const renderBeat = (
    start: number,
    end: number,
    fadeDur: number,
    children: (t: number) => React.ReactNode
  ) => {
    if (ls < start - 0.05 || ls > end + fadeDur + 0.05) return null;
    const t = Math.max(0, ls - start);
    const enterOp =
      start === 0 ? 1 : tw(ls, start, start + fadeDur, 0, 1, Easing.bezier(0.22, 1, 0.36, 1));
    const exitOp =
      end >= 12.45 ? 1 : 1 - tw(ls, end, end + fadeDur, 0, 1, Easing.bezier(0.42, 0, 0.58, 1));
    return (
      <AbsoluteFill style={{ opacity: Math.min(enterOp, exitOp), overflow: "hidden" }}>
        {children(t)}
      </AbsoluteFill>
    );
  };

  return (
    <AbsoluteFill style={{ backgroundColor: "#0D0A10", overflow: "hidden" }}>
      {renderBeat(0.0, 1.95, 0.35, (t) => (
        <ParentsSlowBeat t={t} frame={frame} />
      ))}
      {renderBeat(1.95, 3.95, 0.38, (t) => (
        <FriendsDriftBeat t={t} frame={frame} />
      ))}
      {renderBeat(3.95, 6.55, 0.38, (t) => (
        <UnannouncedBeat t={t} frame={frame} />
      ))}
      {renderBeat(6.55, 9.05, 0.42, (t) => (
        <HomecomingDoorBeat t={t} frame={frame} />
      ))}
      {renderBeat(9.05, 12.5, 0.45, (t) => (
        <UnhurriedDinnerBeat t={t} frame={frame} />
      ))}
    </AbsoluteFill>
  );
};
