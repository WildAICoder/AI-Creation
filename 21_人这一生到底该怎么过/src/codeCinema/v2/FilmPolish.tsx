import React from "react";
import { AbsoluteFill, Easing } from "remotion";
import { FloatingDust, SteamPlumes } from "../../cinema/CinemaHelpers";
import { FONT_MONO, FONT_SANS, FONT_SERIF } from "../../fonts";
import { PureCodeNightBokeh } from "../ProceduralCanvas";
import { EASE, mix, Sparkle, tw } from "./kit";

/* =====================================================================
 * CUT 12 (56.9s - 62.1s): 白天全给了工作、别人、数不清的应该
 * Replaced bare floating dark cards with an atmospheric dusk office backdrop +
 * a 24-hour daytime timeline bar rapidly carved up until "自己: 0 分钟" remains.
 * ===================================================================== */
export const DaytimeTakenScene: React.FC<{ ls: number }> = ({ ls }) => {
  const workK = tw(ls, 0.05, 0.75, 0, 1, EASE.out);
  const othersK = tw(ls, 1.55, 2.25, 0, 1, EASE.out);
  const shouldK = tw(ls, 2.95, 3.65, 0, 1, EASE.out);
  const zeroOp = tw(ls, 3.7, 4.2, 0, 1, EASE.out);

  const notifs = [
    { at: 0.1, tag: "工作", app: "企业微信 · 项目群", msg: "明早九点前把最终方案发出来，谢谢", time: "白天 14:20", col: "#6CA8FF", badge: "24" },
    { at: 1.6, tag: "别人", app: "微信消息 · 同事", msg: "在吗？有个小忙想请你今天顺手帮一下", time: "白天 17:45", col: "#6EE2AA", badge: "9" },
    { at: 3.0, tag: "应该", app: "日程提醒 · 期待", msg: "这个年纪，你应该更稳定、更懂事一点", time: "每日重复", col: "#F4B870", badge: "∞" },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#070B15", overflow: "hidden" }}>
      {/* Soft blurred dusk city bokeh behind daytime cards */}
      <PureCodeNightBokeh warmDawn={0.12} />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 42%, rgba(28, 42, 72, 0.45) 0%, rgba(6, 9, 18, 0.88) 76%)",
        }}
      />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          paddingBottom: 92,
          gap: 34,
        }}
      >
        {/* Top Intuitive 08:00 -> 23:00 Daytime Allocation Bar */}
        <div
          style={{
            width: 1080,
            padding: "24px 30px",
            borderRadius: 22,
            backgroundColor: "rgba(15, 20, 34, 0.86)",
            border: "1.5px solid rgba(255,255,255,0.12)",
            boxShadow: "0 24px 60px rgba(0,0,0,0.48)",
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: FONT_MONO, fontSize: 16, letterSpacing: "0.14em", color: "rgba(200,214,240,0.62)" }}>
              DAYTIME · 08:00 → 23:00
            </span>
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 19,
                fontWeight: 600,
                color: zeroOp > 0.3 ? "#FF9278" : "rgba(240,224,196,0.72)",
              }}
            >
              {zeroOp > 0.3 ? "留给自己 · 0 分钟" : "这一天，正在被一点点切分"}
            </span>
          </div>

          <div
            style={{
              width: "100%",
              height: 44,
              borderRadius: 12,
              backgroundColor: "rgba(255,255,255,0.06)",
              overflow: "hidden",
              display: "flex",
              flexDirection: "row",
            }}
          >
            <div
              style={{
                width: `${workK * 52}%`,
                height: "100%",
                background: "linear-gradient(90deg, #3D74C8, #6CA8FF)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                overflow: "hidden",
              }}
            >
              {workK > 0.45 && (
                <span style={{ fontFamily: FONT_SANS, fontSize: 17, fontWeight: 700, color: "#FFFFFF", whiteSpace: "nowrap" }}>
                  工作 · 52%
                </span>
              )}
            </div>
            <div
              style={{
                width: `${othersK * 26}%`,
                height: "100%",
                background: "linear-gradient(90deg, #2FA072, #6EE2AA)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                overflow: "hidden",
              }}
            >
              {othersK > 0.45 && (
                <span style={{ fontFamily: FONT_SANS, fontSize: 17, fontWeight: 700, color: "#0D2419", whiteSpace: "nowrap" }}>
                  别人 · 26%
                </span>
              )}
            </div>
            <div
              style={{
                width: `${shouldK * 22}%`,
                height: "100%",
                background: "linear-gradient(90deg, #C9863C, #F4C078)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                overflow: "hidden",
              }}
            >
              {shouldK > 0.45 && (
                <span style={{ fontFamily: FONT_SANS, fontSize: 17, fontWeight: 700, color: "#2A180A", whiteSpace: "nowrap" }}>
                  应该 · 22%
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Stacked Realistic Notification Cards with Unread Badges */}
        <div style={{ width: 920, display: "flex", flexDirection: "column", gap: 18 }}>
          {notifs.map((n, idx) => {
            const op = tw(ls, n.at, n.at + 0.32, 0, 1, EASE.out);
            const y = tw(ls, n.at, n.at + 0.38, 28, 0, EASE.out);
            return (
              <div
                key={idx}
                style={{
                  opacity: op,
                  translate: `0px ${y}px`,
                  padding: "22px 28px",
                  borderRadius: 22,
                  backgroundColor: "rgba(22, 28, 42, 0.9)",
                  border: `1.5px solid ${n.col}44`,
                  boxShadow: "0 20px 50px rgba(0,0,0,0.52)",
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 22,
                }}
              >
                <div
                  style={{
                    width: 58,
                    height: 58,
                    borderRadius: 16,
                    backgroundColor: `${n.col}22`,
                    border: `1.5px solid ${n.col}66`,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    flexShrink: 0,
                    position: "relative",
                  }}
                >
                  <span style={{ fontFamily: FONT_SANS, fontSize: 20, fontWeight: 700, color: n.col }}>
                    {n.tag}
                  </span>
                  <div
                    style={{
                      position: "absolute",
                      top: -8,
                      right: -8,
                      minWidth: 26,
                      height: 24,
                      padding: "0 6px",
                      borderRadius: 99,
                      backgroundColor: "#D93D30",
                      color: "#FFF",
                      fontFamily: FONT_MONO,
                      fontSize: 13,
                      fontWeight: 700,
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    {n.badge}
                  </div>
                </div>
                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
                  <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontFamily: FONT_SANS, fontSize: 18, fontWeight: 600, color: n.col }}>{n.app}</span>
                    <span style={{ fontFamily: FONT_MONO, fontSize: 15, color: "rgba(195,210,235,0.48)" }}>{n.time}</span>
                  </div>
                  <span style={{ fontFamily: FONT_SANS, fontSize: 26, color: "#F2F5FC" }}>{n.msg}</span>
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* =====================================================================
 * CUT 26 (149.0s - 154.1s): 晨光法国木窗与微风纱帘 ("所以如果真要问我，人这一生该怎么过")
 * Replaces two sparse white slabs with a warm sunlit room opening onto sunrise hills,
 * windowsill plant & steaming coffee mug, pleated curtains, and dark oak floor for crisp subtitle legibility!
 * ===================================================================== */
export const MorningWindowScene: React.FC<{ frame: number }> = ({ frame }) => {
  const sway = Math.sin(frame * 0.045) * 20;
  return (
    <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="fp_mw_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6B83AD" />
          <stop offset="38%" stopColor="#D89A78" />
          <stop offset="72%" stopColor="#FCD396" />
          <stop offset="100%" stopColor="#FFF4D2" />
        </linearGradient>
        <linearGradient id="fp_mw_wall" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3B2B22" />
          <stop offset="55%" stopColor="#5C4231" />
          <stop offset="100%" stopColor="#261B15" />
        </linearGradient>
        <linearGradient id="fp_mw_beam" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#FFF2C8" stopOpacity="0.46" />
          <stop offset="55%" stopColor="#F8C87A" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#F8C87A" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="fp_mw_floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4F3422" />
          <stop offset="45%" stopColor="#2A1B12" />
          <stop offset="100%" stopColor="#120C08" />
        </linearGradient>
        <linearGradient id="fp_mw_curtain" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(255, 248, 232, 0.85)" />
          <stop offset="50%" stopColor="rgba(244, 224, 194, 0.56)" />
          <stop offset="100%" stopColor="rgba(255, 250, 238, 0.82)" />
        </linearGradient>
        <filter id="fp_mw_blur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="22" />
        </filter>
        <clipPath id="fp_mw_winClip">
          <rect x="440" y="96" width="1040" height="632" rx="14" />
        </clipPath>
      </defs>

      {/* Cozy warm shaded bedroom wall framing bright morning window */}
      <rect width="1920" height="1080" fill="url(#fp_mw_wall)" />

      {/* Bright Morning View Through Large Wooden French Window */}
      <g clipPath="url(#fp_mw_winClip)">
        <rect x="440" y="96" width="1040" height="632" fill="url(#fp_mw_sky)" />
        {/* Soft rising morning sun */}
        <circle cx="960" cy="495" r="240" fill="#FFF9DE" opacity="0.45" filter="url(#fp_mw_blur)" />
        <circle cx="960" cy="495" r="82" fill="#FFFDF2" />
        {/* Distant soft rolling hills */}
        <path d="M 420 560 Q 680 460 960 520 T 1520 500 L 1520 740 L 420 740 Z" fill="#8C6B5C" opacity="0.52" />
        <path d="M 420 620 Q 740 530 1080 596 T 1520 568 L 1520 740 L 420 740 Z" fill="#523C34" opacity="0.72" />
        {/* Tiny soaring morning birds */}
        {[
          [740, 268, 12], [790, 248, 9], [1160, 290, 11],
        ].map(([bx, by, br], i) => (
          <path
            key={i}
            d={`M ${bx - br} ${by} Q ${bx - br * 0.4} ${by - br * 0.55} ${bx} ${by} Q ${bx + br * 0.4} ${by - br * 0.55} ${bx + br} ${by}`}
            fill="none"
            stroke="rgba(72, 52, 48, 0.55)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        ))}
        {/* Soft diagonal sunlight sheen across glass */}
        <polygon points="520,96 860,96 1320,728 960,728" fill="rgba(255,252,238,0.18)" />
        {/* Window wooden muntins */}
        <line x1="960" y1="96" x2="960" y2="728" stroke="#4D3322" strokeWidth="14" />
        <line x1="440" y1="442" x2="1480" y2="442" stroke="#4D3322" strokeWidth="10" />
      </g>
      <rect x="440" y="96" width="1040" height="632" rx="14" fill="none" stroke="#3D281A" strokeWidth="18" />

      {/* Warm oak floor & sunlit diagonal patch (deep dark bottom edge for crisp subtitle!) */}
      <rect x="0" y="746" width="1920" height="334" fill="url(#fp_mw_floor)" />
      <polygon points="480,746 1440,746 1720,1080 280,1080" fill="url(#fp_mw_beam)" filter="url(#fp_mw_blur)" />

      {/* Wooden windowsill ledge + Potted Plant + Steaming Morning Coffee Mug */}
      <rect x="396" y="720" width="1128" height="32" rx="8" fill="#5E3E29" stroke="#362216" strokeWidth="3" />
      {/* Potted plant on left sill */}
      <g transform="translate(565, 650)">
        <polygon points="-28,16 28,16 20,72 -20,72" fill="#C96A3B" stroke="#6E351A" strokeWidth="2.5" />
        <rect x="-32" y="8" width="64" height="12" rx="4" fill="#DC7B4A" />
        <path d="M 0 10 C -8 -26, -34 -36, -42 -18 C -22 -14, -8 -2, 0 10 Z" fill="#5D8C54" />
        <path d="M 0 10 C 8 -34, 34 -44, 42 -24 C 22 -18, 8 -4, 0 10 Z" fill="#72A466" />
        <path d="M 0 10 C -2 -44, 4 -66, 0 -72 C -14 -52, -10 -18, 0 10 Z" fill="#4D7845" />
      </g>
      {/* Steaming warm ceramic mug on right sill */}
      <g transform="translate(1335, 666)">
        <path d="M 24 12 C 44 12, 44 40, 24 40" fill="none" stroke="#F4ECE0" strokeWidth="6" strokeLinecap="round" />
        <rect x="-26" y="2" width="52" height="54" rx="10" fill="#F6EFE2" stroke="#9C7A56" strokeWidth="2.5" />
        <ellipse cx="0" cy="4" rx="25" ry="6" fill="#B8743E" />
        <SteamPlumes frame={frame} cx={0} cy={-4} spread={14} height={58} color="rgba(255,250,236,0.78)" count={3} />
      </g>

      {/* Curtain rod & pleated translucent sheer linen curtains swaying in breeze */}
      <rect x="290" y="64" width="1340" height="16" rx="8" fill="#2E1E14" stroke="#8C6542" strokeWidth="2" />
      <circle cx="288" cy="72" r="14" fill="#B88B54" />
      <circle cx="1632" cy="72" r="14" fill="#B88B54" />
      {/* Left flowing curtain panel */}
      <path
        d={`M 320 76 L 620 76 C ${580 + sway} 300, ${660 + sway * 1.2} 560, ${590 + sway} 880 L 310 880 C ${340 + sway * 0.4} 580, 310 320, 320 76 Z`}
        fill="url(#fp_mw_curtain)"
      />
      {/* Right flowing curtain panel */}
      <path
        d={`M 1600 76 L 1300 76 C ${1340 - sway} 300, ${1260 - sway * 1.2} 560, ${1330 - sway} 880 L 1610 880 C ${1580 - sway * 0.4} 580, 1610 320, 1600 76 Z`}
        fill="url(#fp_mw_curtain)"
      />
      {/* Subtle curtain fold highlights */}
      <path d={`M 420 76 Q ${435 + sway * 0.6} 460 ${415 + sway * 0.7} 880`} fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="8" />
      <path d={`M 1500 76 Q ${1485 - sway * 0.6} 460 ${1505 - sway * 0.7} 880`} fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="8" />

      {/* Diagonal soft room light shaft */}
      <polygon points="480,104 1440,104 1860,1080 180,1080" fill="url(#fp_mw_beam)" style={{ pointerEvents: "none" }} />

      <FloatingDust frame={frame} count={44} color="#FFF4CC" bounds={{ x0: 420, x1: 1500, y0: 120, y1: 760 }} />
    </svg>
  );
};

/* =====================================================================
 * CUT 28 (161.6s - 165.5s): 认真吃一顿冒热气的饭
 * Cozy sunlit oak dining table with linen placemat, sculpted steaming rice bowl,
 * golden egg-drop soup, side plate of crisp greens, chopstick rest & morning sunbeams.
 * ===================================================================== */
export const WarmMealScene: React.FC<{ frame: number }> = ({ frame }) => {
  return (
    <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="fp_wm_wall" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6E523C" />
          <stop offset="48%" stopColor="#4F3828" />
          <stop offset="100%" stopColor="#261A12" />
        </linearGradient>
        <linearGradient id="fp_wm_wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A67448" />
          <stop offset="52%" stopColor="#6E4728" />
          <stop offset="100%" stopColor="#2B1A0F" />
        </linearGradient>
        <linearGradient id="fp_wm_beam" x1="0.1" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#FFEAC0" stopOpacity="0.42" />
          <stop offset="65%" stopColor="#F5BD70" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#F5BD70" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="fp_wm_pool" cx="50%" cy="56%" r="52%">
          <stop offset="0%" stopColor="#FFE8BE" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#FFE8BE" stopOpacity="0" />
        </radialGradient>
        <filter id="fp_wm_shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="18" stdDeviation="16" floodColor="#180D06" floodOpacity="0.46" />
        </filter>
        <filter id="fp_wm_blur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="20" />
        </filter>
      </defs>

      {/* Cozy dining wall + subtle morning window beam */}
      <rect width="1920" height="1080" fill="url(#fp_wm_wall)" />
      {/* Warm sunlit window patch on upper-left wall */}
      <g opacity="0.28" transform="skewX(-12)">
        <rect x="240" y="60" width="240" height="220" rx="8" fill="#FFF2CE" />
        <rect x="504" y="60" width="240" height="220" rx="8" fill="#FFF2CE" />
        <rect x="240" y="302" width="240" height="180" rx="8" fill="#FFF2CE" />
        <rect x="504" y="302" width="240" height="180" rx="8" fill="#FFF2CE" />
      </g>
      <polygon points="180,-20 980,-20 1660,1080 560,1080" fill="url(#fp_wm_beam)" filter="url(#fp_wm_blur)" />

      {/* Warm oak dining tabletop with wood grain lines */}
      <rect x="0" y="575" width="1920" height="505" fill="url(#fp_wm_wood)" />
      <line x1="0" y1="575" x2="1920" y2="575" stroke="#CFA070" strokeWidth="4" />
      {[640, 725, 810, 895].map((gy, i) => (
        <line key={i} x1="0" y1={gy} x2="1920" y2={gy} stroke="rgba(48, 28, 14, 0.22)" strokeWidth="2" />
      ))}

      {/* Woven Cream Linen Placemat */}
      <polygon points="390,600 1530,600 1650,895 270,895" fill="#E8DCC6" opacity="0.92" filter="url(#fp_wm_shadow)" />
      <polygon points="414,616 1506,616 1612,876 308,876" fill="none" stroke="rgba(162, 118, 72, 0.36)" strokeWidth="2.5" strokeDasharray="10 8" />

      <ellipse cx="960" cy="690" rx="640" ry="260" fill="url(#fp_wm_pool)" />

      {/* LEFT SIDE DISH: Crisp porcelain plate of stir-fried greens & cherry tomatoes */}
      <g transform="translate(565, 680)" filter="url(#fp_wm_shadow)">
        <ellipse cx="0" cy="24" rx="138" ry="44" fill="#FAF4E8" stroke="#D2C2AA" strokeWidth="3" />
        <ellipse cx="0" cy="20" rx="102" ry="30" fill="#F2E9D8" />
        {/* Warm greens */}
        <ellipse cx="-26" cy="14" rx="42" ry="18" fill="#5D8C48" transform="rotate(-14)" />
        <ellipse cx="22" cy="12" rx="44" ry="18" fill="#70A358" transform="rotate(10)" />
        <ellipse cx="-4" cy="22" rx="34" ry="15" fill="#4D783B" />
        {/* Bright cherry tomato / carrot accents */}
        <circle cx="-18" cy="12" r="10" fill="#D95338" />
        <circle cx="28" cy="20" r="9" fill="#E66942" />
        <circle cx="4" cy="4" r="8" fill="#F2A448" />
        <SteamPlumes frame={frame + 12} cx={0} cy={-4} spread={28} height={85} color="rgba(255,248,232,0.52)" count={3} />
      </g>

      {/* CENTER HERO: Handcrafted Terracotta Steaming Ceramic Rice Bowl */}
      <g transform="translate(940, 515)" filter="url(#fp_wm_shadow)">
        <ellipse cx="0" cy="242" rx="188" ry="34" fill="rgba(54, 28, 10, 0.34)" />
        {/* Fluffy mounded white rice with delicate grain texture arcs */}
        <path d="M -146 66 Q 0 -48 146 66 Z" fill="#FFFDF8" stroke="#E5D6BE" strokeWidth="3" />
        {[
          [-68, 30], [-24, 10], [28, 18], [66, 36], [-12, 34], [10, -4], [-46, 46], [46, 48],
        ].map(([gx, gy], i) => (
          <ellipse key={i} cx={gx} cy={gy} rx="11" ry="4.5" fill="#EFE4D2" transform={`rotate(${(i * 37) % 180} ${gx} ${gy})`} />
        ))}
        {/* Ceramic bowl body with cream slip glaze band */}
        <path d="M -176 64 C -176 190, -104 238, 0 238 C 104 238, 176 190, 176 64 Z" fill="#C96838" stroke="#6E3316" strokeWidth="3.5" />
        <path d="M -166 108 Q 0 128 166 108" fill="none" stroke="#FAF0DE" strokeWidth="4.5" opacity="0.72" />
        <path d="M -148 146 Q 0 162 148 146" fill="none" stroke="rgba(250,240,222,0.34)" strokeWidth="3" />
        <rect x="-66" y="232" width="132" height="22" rx="6" fill="#8C421E" />
        {/* Layered rising warm steam plumes */}
        <SteamPlumes frame={frame} cx={0} cy={-2} spread={74} height={240} color="rgba(255, 250, 236, 0.72)" count={6} />
        <SteamPlumes frame={frame + 8} cx={0} cy={4} spread={54} height={190} color="rgba(255, 236, 198, 0.48)" count={4} />
      </g>

      {/* RIGHT: Golden Egg-Drop & Scallion Soup Bowl */}
      <g transform="translate(1335, 622)" filter="url(#fp_wm_shadow)">
        <ellipse cx="0" cy="144" rx="116" ry="22" fill="rgba(54, 28, 10, 0.28)" />
        <path d="M -116 32 C -116 116, -62 142, 0 142 C 62 142, 116 116, 116 32 Z" fill="#3B3530" stroke="#1E1A18" strokeWidth="3" />
        <ellipse cx="0" cy="32" rx="114" ry="28" fill="#E3AB58" stroke="#FAF2E4" strokeWidth="5" />
        {/* Soft egg ribbons & green scallion rings */}
        <path d="M -60 28 Q -18 14 14 34 T 68 24" fill="none" stroke="#FFF4D2" strokeWidth="7" strokeLinecap="round" opacity="0.72" />
        {[[-34, 34], [18, 22], [46, 38], [-6, 44]].map(([sx, sy], i) => (
          <ellipse key={i} cx={sx} cy={sy} rx="7" ry="3.5" fill="#5D964B" />
        ))}
        <SteamPlumes frame={frame + 5} cx={0} cy={14} spread={36} height={138} color="rgba(255, 250, 238, 0.7)" count={3} />
      </g>

      {/* Foreground wooden chopsticks neatly resting on porcelain rest */}
      <g transform="translate(940, 835)" filter="url(#fp_wm_shadow)">
        <rect x="-124" y="-8" width="44" height="18" rx="9" fill="#FAF4E8" stroke="#B68052" strokeWidth="2" />
        <line x1="-186" y1="0" x2="184" y2="-4" stroke="#5A361C" strokeWidth="9" strokeLinecap="round" />
        <line x1="-186" y1="16" x2="184" y2="12" stroke="#6E4222" strokeWidth="9" strokeLinecap="round" />
      </g>

      <FloatingDust frame={frame} count={36} color="#FFE8B0" bounds={{ x0: 360, x1: 1580, y0: 140, y1: 780 }} />
    </svg>
  );
};

/* =====================================================================
 * CUT 29 (165.5s - 169.6s): 累了别硬扛，踏踏实实睡个好觉
 * Cozy late-night bedroom nightstand scene: starry moonlit window, warm bedside lamp
 * softly dimming down, digital alarm clock switching 07:00 -> OFF, peaceful breathing wave & Zzz.
 * ===================================================================== */
export const RestfulSleepScene: React.FC<{ ls: number; frame: number }> = ({ ls, frame }) => {
  const alarmOff = tw(ls, 0.85, 1.48, 0, 1, EASE.out);
  const lampGlow = mix(0.62, 0.16, alarmOff);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0E1019", overflow: "hidden" }}>
      <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
        <defs>
          <linearGradient id="fp_rs_wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0C111E" />
            <stop offset="68%" stopColor="#191620" />
            <stop offset="100%" stopColor="#120F16" />
          </linearGradient>
          <radialGradient id="fp_rs_lampGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFD898" stopOpacity={lampGlow} />
            <stop offset="55%" stopColor="#E69E52" stopOpacity={lampGlow * 0.35} />
            <stop offset="100%" stopColor="#E69E52" stopOpacity="0" />
          </radialGradient>
          <filter id="fp_rs_shadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="18" stdDeviation="16" floodColor="#000" floodOpacity="0.52" />
          </filter>
        </defs>

        <rect width="1920" height="1080" fill="url(#fp_rs_wall)" />

        {/* Left Moonlit Bedroom Window */}
        <g transform="translate(150, 128)">
          <rect x="0" y="0" width="380" height="470" rx="14" fill="#080E1E" stroke="#2D3346" strokeWidth="14" />
          <line x1="190" y1="0" x2="190" y2="470" stroke="#2D3346" strokeWidth="8" />
          <line x1="0" y1="235" x2="380" y2="235" stroke="#2D3346" strokeWidth="8" />
          {/* Gentle crescent moon & twinkling stars */}
          <circle cx="110" cy="112" r="34" fill="#FFF0C8" />
          <circle cx="126" cy="100" r="28" fill="#080E1E" />
          {[
            [270, 72], [312, 134], [240, 178], [76, 308], [304, 342],
          ].map(([sx, sy], i) => (
            <circle
              key={i}
              cx={sx}
              cy={sy}
              r={2.5 + (i % 2)}
              fill="#FFF6DC"
              opacity={0.45 + 0.5 * Math.sin(frame * 0.05 + i * 1.9)}
            />
          ))}
        </g>

        {/* Soft cozy pillow & draped blanket silhouette on right-bottom */}
        <g transform="translate(1180, 680)" opacity={0.82}>
          <rect x="-12" y="-120" width="600" height="220" rx="34" fill="#1E202E" />
          <ellipse cx="140" cy="-76" rx="108" ry="42" fill="#32384C" stroke="rgba(255,255,255,0.08)" strokeWidth="2" />
          <path d="M -24 -44 C 120 -92, 340 -72, 600 -32 L 600 220 L -24 220 Z" fill="#283044" />
          {/* Gentle Zzz letters rising peacefully after alarm turns OFF */}
          {alarmOff > 0.25 &&
            [0, 1, 2].map((i) => {
              const cyc = ((ls * 0.55 + i * 0.33) % 1);
              return (
                <text
                  key={i}
                  x={155 + i * 28 + Math.sin(frame * 0.06 + i) * 10}
                  y={-130 - cyc * 110}
                  fill="#F6D49C"
                  fontFamily={FONT_SERIF}
                  fontSize={24 + i * 9}
                  fontWeight="600"
                  opacity={Math.sin(cyc * Math.PI) * alarmOff * 0.8}
                >
                  Z
                </text>
              );
            })}
        </g>

        {/* Warm Bedside Lamp Glow Halo dimming peacefully */}
        <circle cx="805" cy="400" r="360" fill="url(#fp_rs_lampGlow)" />

        {/* Wooden Nightstand */}
        <rect x="640" y="640" width="440" height="260" rx="14" fill="#2E1F16" stroke="#4D3526" strokeWidth="3" />
        <line x1="668" y1="730" x2="1052" y2="730" stroke="#1E130D" strokeWidth="4" />
        <circle cx="860" cy="686" r="7" fill="#C99A58" />
        <circle cx="860" cy="776" r="7" fill="#C99A58" />

        {/* Cozy Bedside Table Lamp dimming smoothly */}
        <g transform="translate(805, 456)" filter="url(#fp_rs_shadow)">
          <ellipse cx="0" cy="184" rx="54" ry="12" fill="#241914" />
          <rect x="-8" y="42" width="16" height="142" fill="#8C653E" />
          <polygon
            points="-64,-52 64,-52 94,44 -94,44"
            fill={alarmOff > 0.6 ? "#4C3E32" : "#F2CE96"}
            stroke="#A87846"
            strokeWidth="3"
          />
          <ellipse cx="0" cy="44" rx="94" ry="14" fill="#FFE6B8" opacity={lampGlow + 0.15} />
        </g>

        {/* Closed Book sitting quietly beside lamp */}
        <g transform="translate(932, 608)">
          <rect x="0" y="0" width="112" height="32" rx="4" fill="#465A6E" />
          <rect x="6" y="5" width="98" height="22" rx="2" fill="#EFE4D2" />
        </g>
      </svg>

      {/* Center-Upper-Right Hero Tactile Alarm Switch Card (zero overlap with lamp, book, or bed!) */}
      <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", paddingTop: 148, paddingLeft: 480 }}>
        <div
          style={{
            width: 630,
            padding: "36px 46px",
            borderRadius: 32,
            backgroundColor: "rgba(24, 21, 28, 0.88)",
            border: `1.5px solid rgba(245, 204, 152, ${0.28 - alarmOff * 0.08})`,
            boxShadow: "0 34px 85px rgba(0,0,0,0.62)",
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 84,
                fontWeight: 300,
                color: alarmOff > 0.5 ? "rgba(235,220,205,0.42)" : "#FCE4C2",
                lineHeight: 1,
              }}
            >
              07:00
            </span>
            <span style={{ fontFamily: FONT_SANS, fontSize: 22, color: "rgba(235,212,188,0.72)" }}>
              {alarmOff > 0.5 ? "闹钟已关闭 · 好好睡一觉" : "工作日闹钟"}
            </span>
          </div>
          <div
            style={{
              width: 108,
              height: 60,
              borderRadius: 99,
              backgroundColor: alarmOff > 0.5 ? "#383238" : "#44C77B",
              padding: 6,
              display: "flex",
              alignItems: "center",
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: "50%",
                backgroundColor: "#FFFDF8",
                translate: `${(1 - alarmOff) * 48}px 0px`,
              }}
            />
          </div>
        </div>
        <svg width="630" height="68" viewBox="0 0 630 68" style={{ marginTop: 22, opacity: 0.48 + alarmOff * 0.42 }}>
          <path
            d={`M 20 34 Q 175 ${34 - Math.sin(frame * 0.06) * 22} 315 34 T 610 34`}
            fill="none"
            stroke="#F5C98E"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
        <div
          style={{
            marginTop: 8,
            opacity: alarmOff * 0.88,
            fontFamily: FONT_SANS,
            fontSize: 21,
            letterSpacing: "0.14em",
            color: "rgba(244, 212, 166, 0.88)",
          }}
        >
          累了别硬扛 · 今天先睡够
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* =====================================================================
 * CUT 31 (174.7s - 182.2s): 留一点「没用」的热爱，只为了让你眼睛亮一下
 * Replaces the uncanny close-up cartoon face with a warm poetic golden hobby desk:
 * spinning vinyl turntable, vintage film camera, sketchbook & sprouting plant;
 * "不为了赚钱" and "不为了炫耀" float in & get gently crossed out;
 * at ls >= 4.95s, the room blooms golden with warm sparkles & a graceful
 * radiant starlight iris emblem lighting up!
 * ===================================================================== */
export const PoeticPassionScene: React.FC<{ ls: number; frame: number }> = ({ ls, frame }) => {
  const moneyIn = tw(ls, 2.25, 2.65, 0, 1, EASE.snap);
  const moneyStrike = tw(ls, 2.95, 3.2, 0, 1);
  const moneyOut = tw(ls, 3.2, 3.65, 0, 1, EASE.in);
  const moneyOp = moneyIn * (1 - moneyOut);

  const showIn = tw(ls, 3.58, 3.94, 0, 1, EASE.snap);
  const showStrike = tw(ls, 4.25, 4.5, 0, 1);
  const showOut = tw(ls, 4.5, 4.95, 0, 1, EASE.in);
  const showOp = showIn * (1 - showOut);

  const bloom = tw(ls, 4.95, 5.65, 0, 1, EASE.out);
  const spark = tw(ls, 5.15, 5.8, 0, 1, EASE.out);

  return (
    <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="fp_pp_bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1E141C" />
          <stop offset="56%" stopColor="#3B2326" />
          <stop offset="100%" stopColor="#693B28" />
        </linearGradient>
        <radialGradient id="fp_pp_halo" cx="50%" cy="46%" r="58%">
          <stop offset="0%" stopColor="#FFE6B2" stopOpacity={0.28 + bloom * 0.42} />
          <stop offset="50%" stopColor="#F2A458" stopOpacity={0.08 + bloom * 0.14} />
          <stop offset="100%" stopColor="#F2A458" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="fp_pp_desk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4F3220" />
          <stop offset="100%" stopColor="#1B110B" />
        </linearGradient>
        <filter id="fp_pp_glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="10" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="fp_pp_shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="18" stdDeviation="14" floodColor="#000" floodOpacity="0.48" />
        </filter>
      </defs>

      <rect width="1920" height="1080" fill="url(#fp_pp_bg)" />
      <rect width="1920" height="1080" fill="url(#fp_pp_halo)" />

      {/* Warm Overhead Fairy String Bulbs */}
      <path d="M -20 68 Q 960 155 1940 68" fill="none" stroke="rgba(235, 192, 130, 0.32)" strokeWidth="2.5" />
      {Array.from({ length: 11 }, (_, i) => {
        const u = i / 10;
        const bx = 60 + u * 1800;
        const by = 68 + 4 * u * (1 - u) * 87;
        const twk = 0.6 + 0.4 * Math.sin(frame * 0.05 + i * 1.2);
        return (
          <g key={i}>
            <circle cx={bx} cy={by + 8} r={28 + bloom * 10} fill="#FFD898" opacity={(0.18 + bloom * 0.16) * twk} />
            <circle cx={bx} cy={by + 8} r={6.5} fill="#FFF3D2" opacity={0.78 + twk * 0.22} />
          </g>
        );
      })}

      {/* Floating warm music notes (kept along outer edges so center eye motif stays crystal clear) */}
      {Array.from({ length: 8 }, (_, i) => {
        const prog = ((ls * 0.2 + i * 0.13) % 1);
        const sideX = i % 2 === 0 ? 250 + (i % 4) * 140 : 1290 + (i % 4) * 130;
        const nx = sideX + Math.sin(prog * 6 + i) * 28;
        const ny = 600 - prog * 460;
        const op = Math.sin(prog * Math.PI) * (0.42 + bloom * 0.36);
        return (
          <g key={i} transform={`translate(${nx} ${ny}) scale(${0.75 + (i % 3) * 0.18}) rotate(${(i % 2 ? 1 : -1) * 10})`} opacity={op}>
            <ellipse cx="0" cy="0" rx="13" ry="9" transform="rotate(-18)" fill="#FFE0A6" />
            <rect x="9" y="-38" width="4" height="38" fill="#FFE0A6" />
            <path d="M 13 -38 q 15 5 16 20" fill="none" stroke="#FFE0A6" strokeWidth="4" strokeLinecap="round" />
          </g>
        );
      })}

      {/* Graceful Minimalist "Eyes Light Up" Golden Star-Iris Motif (center upper air!) */}
      <g transform="translate(960, 315)" opacity={0.35 + bloom * 0.65}>
        <path
          d={`M -165 0 Q 0 ${-92 * (0.28 + bloom * 0.72)} 165 0 Q 0 ${92 * (0.28 + bloom * 0.72)} -165 0 Z`}
          fill="none"
          stroke={bloom > 0.3 ? "#FFE4A6" : "rgba(255,220,168,0.5)"}
          strokeWidth={4 + bloom * 2.5}
          filter={bloom > 0.2 ? "url(#fp_pp_glow)" : undefined}
        />
        {bloom > 0.05 && (
          <g opacity={bloom}>
            <circle cx="0" cy="0" r={42 * bloom} fill="rgba(255, 224, 154, 0.28)" stroke="#FFE8B6" strokeWidth="3" />
            <Sparkle x={0} y={0} r={44 * spark * (0.9 + Math.sin(frame * 0.15) * 0.1)} opacity={spark} fill="#FFF8DE" />
            <Sparkle x={-198} y={-26} r={18 * spark} opacity={spark * 0.85} fill="#FFEAB8" />
            <Sparkle x={208} y={-18} r={22 * spark} opacity={spark * 0.9} fill="#FFEAB8" />
            <text
              x="0"
              y="98"
              textAnchor="middle"
              fill="#FFE4B4"
              fontFamily={FONT_SERIF}
              fontSize="28"
              fontWeight="600"
              letterSpacing="8"
              opacity={spark}
            >
              眼里有光
            </text>
          </g>
        )}
      </g>

      {/* Cozy Wooden Hobby Desk Surface */}
      <rect x="0" y="650" width="1920" height="430" fill="url(#fp_pp_desk)" />
      <line x1="0" y1="650" x2="1920" y2="650" stroke="#966A46" strokeWidth="4" />

      {/* LEFT: Tactile Spinning Vinyl Turntable */}
      <g transform="translate(470, 560)" filter="url(#fp_pp_shadow)">
        <rect x="0" y="0" width="330" height="230" rx="20" fill="#7D4C2D" stroke="#4D2C18" strokeWidth="4" />
        <g transform={`translate(140, 115) rotate(${frame * 2.4})`}>
          <circle r="92" fill="#18171B" />
          {[76, 62, 48].map((r) => (
            <circle key={r} r={r} fill="none" stroke="rgba(255,255,255,0.09)" strokeWidth="1.5" />
          ))}
          <circle r="30" fill="#DC7B42" />
          <circle r="6" fill="#FAF2E4" />
        </g>
        {/* Brass Tonearm */}
        <circle cx="272" cy="48" r="16" fill="#D9A86A" stroke="#7A5224" strokeWidth="2.5" />
        <line x1="272" y1="48" x2="212" y2="148" stroke="#EBC48A" strokeWidth="6" strokeLinecap="round" />
      </g>

      {/* CENTER: Open Watercolor Sketchbook & Brush */}
      <g transform="translate(860, 620) rotate(-3)" filter="url(#fp_pp_shadow)">
        <rect x="0" y="0" width="290" height="170" rx="10" fill="#FAF2E2" stroke="#C8AE8A" strokeWidth="3" />
        <line x1="145" y1="0" x2="145" y2="170" stroke="rgba(160, 120, 82, 0.35)" strokeWidth="3" />
        {/* Tiny warm painted sunset wash inside sketchbook */}
        <rect x="26" y="34" width="94" height="72" rx="6" fill="#F2B878" opacity="0.72" />
        <circle cx="72" cy="68" r="16" fill="#FFF6DC" opacity="0.85" />
        <path d="M 26 94 Q 72 78 120 96 L 120 106 L 26 106 Z" fill="#8C5132" opacity="0.58" />
        {/* Delicate brush resting diagonally */}
        <line x1="168" y1="138" x2="278" y2="42" stroke="#6E462A" strokeWidth="7" strokeLinecap="round" />
        <polygon points="168,138 156,149 175,146" fill="#C96442" />
      </g>

      {/* RIGHT: Vintage Film Camera + Potted Sprout */}
      <g transform="translate(1225, 608)" filter="url(#fp_pp_shadow)">
        <rect x="0" y="28" width="176" height="120" rx="18" fill="#2A2F3A" stroke="#C89E68" strokeWidth="3" />
        <rect x="52" y="8" width="72" height="26" rx="6" fill="#D2D8E4" />
        <circle cx="88" cy="88" r="38" fill="#121620" stroke="#D9A86A" strokeWidth="6" />
        <circle cx="88" cy="88" r="22" fill="#283A52" />
        <circle cx="80" cy="80" r="6" fill="#FFFFFF" opacity="0.65" />
        <circle cx="146" cy="54" r="8" fill="#E66448" />
      </g>
      <g transform="translate(1485, 595)" filter="url(#fp_pp_shadow)">
        <polygon points="-40,56 40,56 30,136 -30,136" fill="#CE6D3B" stroke="#7A3C1E" strokeWidth="3" />
        <rect x="-46" y="44" width="92" height="16" rx="5" fill="#DF7D4B" />
        <path d="M 0 46 Q -2 0 0 -30" fill="none" stroke="#4D8052" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M 0 8 C -28 2, -44 -20, -34 -34 C -18 -30, -4 -12, 0 8 Z" fill="#649E66" />
        <path d="M 0 -4 C 28 -10, 44 -32, 34 -46 C 18 -42, 4 -24, 0 -4 Z" fill="#7AB87C" />
        <Sparkle x={42} y={-48} r={16 * spark} opacity={spark} fill="#FFE9B4" />
      </g>

      {/* "不为了赚钱" badge floating in & crossed out */}
      {moneyOp > 0.01 && (
        <g transform={`translate(${410 - (1 - moneyIn) * 80 - moneyOut * 60} 330) scale(${0.88 + moneyIn * 0.12})`} opacity={moneyOp}>
          <rect x="-150" y="-44" width="300" height="88" rx="44" fill="rgba(36, 22, 18, 0.88)" stroke="#E8B85C" strokeWidth="3" />
          <text x="0" y="10" textAnchor="middle" fill="#FFE2A4" fontFamily={FONT_SANS} fontSize="30" fontWeight="700" letterSpacing="4">
            ¥ 为了赚钱
          </text>
          {moneyStrike > 0.01 && (
            <line x1="-126" y1="-30" x2={-126 + 252 * moneyStrike} y2={-30 + 60 * moneyStrike} stroke="#FF6E5C" strokeWidth="8" strokeLinecap="round" />
          )}
        </g>
      )}

      {/* "不为了炫耀" badge floating in & crossed out */}
      {showOp > 0.01 && (
        <g transform={`translate(${1510 + (1 - showIn) * 80 + showOut * 60} 330) scale(${0.88 + showIn * 0.12})`} opacity={showOp}>
          <rect x="-156" y="-44" width="312" height="88" rx="44" fill="rgba(36, 22, 18, 0.88)" stroke="#E8B85C" strokeWidth="3" />
          <text x="0" y="10" textAnchor="middle" fill="#FFE2A4" fontFamily={FONT_SANS} fontSize="30" fontWeight="700" letterSpacing="3">
            ♥ 1.2万赞 · 炫耀
          </text>
          {showStrike > 0.01 && (
            <line x1="-132" y1="-30" x2={-132 + 264 * showStrike} y2={-30 + 60 * showStrike} stroke="#FF6E5C" strokeWidth="8" strokeLinecap="round" />
          )}
        </g>
      )}

      <FloatingDust frame={frame} count={36} color="#FFE8B0" bounds={{ x0: 260, x1: 1660, y0: 120, y1: 720 }} />
    </svg>
  );
};

/* Keep unused import check happy when Easing is referenced */
export const _easeRef = Easing;
