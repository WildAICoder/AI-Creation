import React from "react";
import { AbsoluteFill, Easing } from "remotion";
import { getPianoEnergy } from "../../audioUtils";
import { FloatingDust, SteamPlumes } from "../../cinema/CinemaHelpers";
import { FONT_MONO, FONT_SANS, FONT_SERIF } from "../../fonts";
import { EASE, mix, tw } from "./kit";

/* =====================================================================
 * CUT 09 (35.4s - 43.3s): 真实电影片场与场记板 —— "总把今天当彩排"
 * 0.0 - 2.35s: 摄影棚灯光、旋转35mm胶片盘、天鹅绒帷幕与张开的木质场记板
 * 2.35s ("当彩排"): 啪地合板、闪光轻震、盖下「彩排 · 第 01 条」红章
 * 5.15s ("等哪天突然闲下来才发现"): 幕布后点亮一直滚过的胶片回忆帧 + REC 提示
 * ===================================================================== */
export const RehearsalStageScene: React.FC<{ ls: number; frame: number }> = ({ ls, frame }) => {
  // Audio cues relative to 35.4s:
  // 0.45s "人这辈子最冤的事" | 2.35s "就是总把今天当彩排" | 5.15s "等哪天突然闲下来才发现"
  const snap = tw(ls, 2.32, 2.46, 0, 1, Easing.bezier(0.65, 0, 0.9, 0.5));
  const hitT = ls - 2.46;
  const bounce = hitT > 0 ? Math.sin(hitT * 24) * Math.exp(-hitT * 8) * 5.5 : 0;
  const armDeg = mix(-18 + Math.sin(frame * 0.045) * 1.4, 0, snap) + bounce;
  const shake = hitT > 0 ? Math.sin(hitT * 46) * Math.exp(-hitT * 7.5) * 8 : 0;
  const flash = hitT > 0 && hitT < 0.35 ? Math.max(0, 1 - hitT / 0.28) : 0;

  const stamped = ls >= 2.46;
  const stampK = tw(ls, 2.46, 2.7, 1.72, 1, EASE.snap);
  const stampOp = tw(ls, 2.46, 2.58, 0, 1);
  const reveal = tw(ls, 5.05, 6.25, 0, 1, EASE.inOut);
  const found = ls >= 5.25;
  const tallyOn = Math.floor(frame / 14) % 2 === 0;

  const memories = ["童年", "校园", "加班夜", "晚风", "回家", "这一年"];

  return (
    <AbsoluteFill style={{ backgroundColor: "#0A0C14", overflow: "hidden" }}>
      {/* Atmospheric Film Studio Set SVG Backdrop */}
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <defs>
          <linearGradient id="rs_wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#090D18" />
            <stop offset="56%" stopColor={found ? "#1F171A" : "#121826"} />
            <stop offset="100%" stopColor="#0B0C12" />
          </linearGradient>
          <linearGradient id="rs_floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#261D1C" />
            <stop offset="38%" stopColor="#171212" />
            <stop offset="100%" stopColor="#09080A" />
          </linearGradient>
          <linearGradient id="rs_spot_warm" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FFF0C8" stopOpacity={0.38 + reveal * 0.22} />
            <stop offset="58%" stopColor="#F0B158" stopOpacity={0.14 + reveal * 0.1} />
            <stop offset="100%" stopColor="#F0B158" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="rs_spot_cool" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#A8CCFF" stopOpacity={0.22 * (1 - reveal * 0.5)} />
            <stop offset="68%" stopColor="#5884C4" stopOpacity={0.07 * (1 - reveal * 0.5)} />
            <stop offset="100%" stopColor="#5884C4" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="rs_amber_bloom" cx="50%" cy="46%" r="48%">
            <stop offset="0%" stopColor="#FFD892" stopOpacity={0.12 + reveal * 0.34} />
            <stop offset="52%" stopColor="#E49642" stopOpacity={0.05 + reveal * 0.14} />
            <stop offset="100%" stopColor="#E49642" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="rs_curtain_l" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2D0B14" />
            <stop offset="55%" stopColor="#461320" />
            <stop offset="100%" stopColor="#1A060C" />
          </linearGradient>
          <linearGradient id="rs_curtain_r" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0%" stopColor="#2D0B14" />
            <stop offset="55%" stopColor="#461320" />
            <stop offset="100%" stopColor="#1A060C" />
          </linearGradient>
          <linearGradient id="rs_sub_fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#07080D" stopOpacity="0" />
            <stop offset="100%" stopColor="#07080D" stopOpacity="0.92" />
          </linearGradient>
          <filter id="rs_soft" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="22" />
          </filter>
        </defs>

        <rect width="1920" height="1080" fill="url(#rs_wall)" />
        <rect width="1920" height="1080" fill="url(#rs_amber_bloom)" />

        {/* Overhead studio lighting truss & Fresnel spotlight cans */}
        <rect x="0" y="34" width="1920" height="12" fill="#181C26" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
        {/* Left cool standby Fresnel light */}
        <g transform="translate(460, 46)">
          <rect x="-18" y="0" width="36" height="28" rx="4" fill="#232938" />
          <polygon points="-24,28 24,28 38,54 -38,54" fill="#1B202C" stroke="rgba(160,196,255,0.28)" strokeWidth="1.5" />
          <ellipse cx="0" cy="54" rx="22" ry="6" fill="#C4DEFF" opacity={0.75 - reveal * 0.35} />
          <polygon points="-24,56 24,56 420,860 -240,860" fill="url(#rs_spot_cool)" />
        </g>
        {/* Right warm cinema key light */}
        <g transform="translate(1460, 46)">
          <rect x="-18" y="0" width="36" height="28" rx="4" fill="#232938" />
          <polygon points="-24,28 24,28 38,54 -38,54" fill="#1B202C" stroke="rgba(255,214,142,0.34)" strokeWidth="1.5" />
          <ellipse cx="0" cy="54" rx="22" ry="6" fill="#FFE6B2" />
          <polygon points="-24,56 24,56 260,860 -420,860" fill="url(#rs_spot_warm)" />
        </g>
        {/* Center backlight spotlight igniting right on reveal */}
        <g transform="translate(960, 46)">
          <polygon points="-28,26 28,26 460,780 -460,780" fill="url(#rs_spot_warm)" opacity={0.38 + reveal * 0.55} />
          <rect x="-24" y="0" width="48" height="26" rx="5" fill="#252B38" />
          <ellipse cx="0" cy="28" rx="20" ry="6" fill="#FFF2CE" opacity={0.45 + reveal * 0.55} />
        </g>

        {/* Horizontal 35mm Life Film Strip cleanly visible above the clapperboard (illuminates on "才发现"!) */}
        <g opacity={0.18 + reveal * 0.66} transform={`translate(${-((frame * 1.15) % 340)}, 112)`}>
          <rect x="-120" y="0" width="2600" height="162" fill="#0B0B10" stroke="rgba(255,214,144,0.28)" strokeWidth="1.5" />
          {Array.from({ length: 28 }, (_, i) => (
            <g key={`sp_${i}`}>
              <rect x={i * 88 - 80} y="10" width="38" height="16" rx="4" fill="#1D1A18" stroke="rgba(255,220,160,0.2)" strokeWidth="1" />
              <rect x={i * 88 - 80} y="136" width="38" height="16" rx="4" fill="#1D1A18" stroke="rgba(255,220,160,0.2)" strokeWidth="1" />
            </g>
          ))}
          {memories.concat(memories).map((m, mi) => (
            <g key={`mf_${mi}`} transform={`translate(${mi * 340 - 60}, 34)`}>
              <rect x="0" y="0" width="296" height="94" rx="6" fill={mi % 2 === 0 ? "#3A2B22" : "#26283A"} stroke="rgba(255,220,160,0.26)" strokeWidth="1.2" />
              <circle cx="148" cy="47" r="32" fill="rgba(255,216,146,0.16)" />
              <text x="148" y="55" textAnchor="middle" fill="rgba(255,232,188,0.88)" fontFamily={FONT_SERIF} fontSize="25" letterSpacing="4">
                {m}
              </text>
            </g>
          ))}
        </g>

        {/* Dark polished hardwood studio stage floor */}
        <rect x="0" y="740" width="1920" height="340" fill="url(#rs_floor)" />
        <line x1="0" y1="740" x2="1920" y2="740" stroke="rgba(255,214,148,0.16)" strokeWidth="2.5" />
        {/* Warm stage light reflection pool beneath clapper */}
        <ellipse cx="960" cy="792" rx="460" ry="62" fill="#FFE0A4" opacity={0.1 + reveal * 0.14} filter="url(#rs_soft)" />
        {/* Yellow gaffer-tape "X" standing mark on stage floor */}
        <g transform="translate(960, 822) scale(1, 0.36)" opacity="0.52">
          <line x1="-38" y1="-38" x2="38" y2="38" stroke="#E5B94C" strokeWidth="12" />
          <line x1="38" y1="-38" x2="-38" y2="38" stroke="#E5B94C" strokeWidth="12" />
        </g>

        {/* Left & Right Draped Heavy Burgundy Velvet Curtains framing stage */}
        <path d="M 0 0 L 210 0 Q 178 460 238 1080 L 0 1080 Z" fill="url(#rs_curtain_l)" />
        <path d="M 72 0 Q 52 460 92 1080" fill="none" stroke="rgba(0,0,0,0.42)" strokeWidth="26" />
        <path d="M 148 0 Q 124 460 168 1080" fill="none" stroke="rgba(255,190,140,0.08)" strokeWidth="10" />
        <path d="M 1920 0 L 1710 0 Q 1742 460 1682 1080 L 1920 1080 Z" fill="url(#rs_curtain_r)" />
        <path d="M 1848 0 Q 1868 460 1828 1080" fill="none" stroke="rgba(0,0,0,0.42)" strokeWidth="26" />
        <path d="M 1772 0 Q 1796 460 1752 1080" fill="none" stroke="rgba(255,190,140,0.08)" strokeWidth="10" />

        {/* Left Studio Prop: Cinema Camera Tripod Silhouette with Red Tally Light */}
        <g transform="translate(310, 610)" opacity="0.86">
          <line x1="0" y1="20" x2="-46" y2="178" stroke="#181C26" strokeWidth="9" strokeLinecap="round" />
          <line x1="0" y1="20" x2="46" y2="178" stroke="#181C26" strokeWidth="9" strokeLinecap="round" />
          <line x1="0" y1="20" x2="0" y2="188" stroke="#12151E" strokeWidth="8" strokeLinecap="round" />
          {/* Camera body & lens */}
          <rect x="-34" y="-32" width="76" height="52" rx="8" fill="#1C212E" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />
          <polygon points="42,-20 68,-30 68,12 42,4" fill="#23293A" />
          {/* Dual film reels on top of camera */}
          <circle cx="-12" cy="-50" r="22" fill="#1A1E2A" stroke="#42495E" strokeWidth="3" />
          <circle cx="28" cy="-46" r="18" fill="#1A1E2A" stroke="#42495E" strokeWidth="3" />
          {/* Tiny glowing red LIVE REC tally LED */}
          <circle cx="22" cy="-22" r="4.5" fill="#FF4B3E" opacity={found || tallyOn ? 1 : 0.28} />
        </g>

        {/* Right Studio Prop: Large Vintage Brass Film Reel slowly spinning */}
        <g transform={`translate(1612, 650) rotate(${frame * 0.7})`} opacity="0.72">
          <circle cx="0" cy="0" r="88" fill="#18161A" stroke="#A67E44" strokeWidth="6" />
          <circle cx="0" cy="0" r="70" fill="none" stroke="rgba(255,220,152,0.22)" strokeWidth="12" strokeDasharray="12 10" />
          {[0, 72, 144, 216, 288].map((deg) => (
            <circle
              key={deg}
              cx={Math.cos((deg * Math.PI) / 180) * 44}
              cy={Math.sin((deg * Math.PI) / 180) * 44}
              r="18"
              fill="#0A0C14"
              stroke="rgba(232,190,118,0.28)"
              strokeWidth="2"
            />
          ))}
          <circle cx="0" cy="0" r="14" fill="#C99B52" />
        </g>

        <FloatingDust frame={frame} count={34} color="#FFE8B6" bounds={{ x0: 360, x1: 1560, y0: 90, y1: 720 }} />
        <rect x="0" y="845" width="1920" height="235" fill="url(#rs_sub_fade)" />
      </svg>

      {/* Camera Viewfinder HUD Overlay */}
      <div
        style={{
          position: "absolute",
          top: 66,
          left: 248,
          right: 248,
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: FONT_MONO,
          fontSize: 18,
          letterSpacing: "0.14em",
          zIndex: 8,
        }}
      >
        <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: found ? "#FF5B4A" : "#64A8FF",
              boxShadow: found ? "0 0 12px #FF5B4A" : "0 0 10px #64A8FF",
              opacity: found && !tallyOn ? 0.35 : 1,
            }}
          />
          <span style={{ color: found ? "#FFD8A0" : "rgba(210,224,248,0.68)" }}>
            {found ? "REC · 原来一直在录" : stamped ? "REHEARSAL · TAKE 01" : "STANDBY · REHEARSAL"}
          </span>
        </div>
        <span style={{ color: "rgba(210,224,248,0.52)" }}>35MM · 24FPS · ISO 800</span>
      </div>

      {/* Hero Authentic Tactile Film Clapperboard */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          paddingBottom: 74,
          zIndex: 10,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: 760,
            translate: `${shake}px ${shake * 0.4}px`,
            position: "relative",
          }}
        >
          {/* Hinge Clapper Arm */}
          <div
            style={{
              width: 760,
              height: 66,
              borderRadius: "12px 12px 2px 2px",
              background: "repeating-linear-gradient(-54deg, #F0ECE4 0 42px, #161820 42px 84px)",
              transformOrigin: "left bottom",
              rotate: `${armDeg}deg`,
              boxShadow: "0 14px 36px rgba(0,0,0,0.7)",
              border: "2px solid rgba(255,255,255,0.12)",
            }}
          />
          {/* Steel corner hinge plate */}
          <div
            style={{
              position: "absolute",
              top: 48,
              left: -8,
              width: 48,
              height: 44,
              borderRadius: 6,
              background: "linear-gradient(135deg, #626A7C, #2A2F3D)",
              border: "1px solid rgba(255,255,255,0.22)",
              zIndex: 4,
            }}
          />

          {/* Matte Slate Board Body */}
          <div
            style={{
              width: 760,
              height: 382,
              borderRadius: "2px 2px 16px 16px",
              background: "linear-gradient(180deg, #1B1F2B 0%, #10131C 100%)",
              border: `2px solid ${found ? "rgba(248,206,140,0.62)" : "rgba(255,255,255,0.18)"}`,
              boxShadow: `0 42px 100px rgba(0,0,0,0.86), 0 0 ${72 * reveal}px rgba(248,196,120,${0.38 * reveal})`,
              padding: "30px 44px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              position: "relative",
            }}
          >
            {/* Top row */}
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "flex-end",
                borderBottom: "1px solid rgba(255,255,255,0.14)",
                paddingBottom: 16,
              }}
            >
              <div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: "rgba(186,200,228,0.5)", letterSpacing: "0.14em" }}>
                  PRODUCTION · 剧目
                </div>
                <div style={{ fontFamily: FONT_SERIF, fontSize: 46, fontWeight: 700, color: found ? "#FFE6B6" : "#F2F5FC", marginTop: 4, letterSpacing: "0.08em" }}>
                  {found ? "人生 · 正片" : "今日 · 彩排"}
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: "rgba(186,200,228,0.5)", letterSpacing: "0.12em" }}>
                  {stamped ? "TAKE" : "STANDBY"}
                </div>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 56,
                    fontWeight: 700,
                    color: stamped ? "#F8C87A" : "#9BB8FF",
                    scale: stamped ? `${1 + Math.max(0, 1 - stampK) * 0.55}` : "1",
                    lineHeight: 1.05,
                  }}
                >
                  {stamped ? "01" : "00"}
                </div>
              </div>
            </div>

            {/* Middle row: Clean A/B/C/D + crisp single-line NOTE */}
            <div style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", flexDirection: "row", gap: 14 }}>
                {["A", "B", "C", "D"].map((c, i) => (
                  <div
                    key={c}
                    style={{
                      width: 102,
                      height: 86,
                      borderRadius: 9,
                      border: stamped && i === 0 ? "1.5px solid rgba(248,200,122,0.58)" : "1px solid rgba(255,255,255,0.12)",
                      backgroundColor: stamped && i === 0 ? "rgba(248,196,120,0.16)" : "rgba(255,255,255,0.03)",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      fontFamily: FONT_MONO,
                      fontSize: 40,
                      color: stamped && i === 0 ? "#F8C87A" : "rgba(200,214,238,0.34)",
                    }}
                  >
                    {c}
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6, alignItems: "flex-end", minWidth: 196 }}>
                <span style={{ fontFamily: FONT_MONO, fontSize: 13, color: "rgba(182,196,225,0.48)", letterSpacing: "0.14em" }}>
                  DIRECTOR NOTE
                </span>
                <span
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 22,
                    fontWeight: 600,
                    color: found ? "#FFD894" : "rgba(220,230,248,0.8)",
                    whiteSpace: "nowrap",
                  }}
                >
                  {found ? "原来 · 没有重拍" : stamped ? "以为还能重来" : "先别急着开拍"}
                </span>
              </div>
            </div>

            {/* Bottom status row */}
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "flex-start",
                fontFamily: FONT_MONO,
                fontSize: 16,
                color: "rgba(195,208,235,0.56)",
                whiteSpace: "nowrap",
                paddingRight: 230,
              }}
            >
              <span>SCENE: ORDINARY DAY</span>
              <span style={{ marginLeft: 28, color: found ? "#F8C87A" : undefined }}>
                {found ? "STATUS: REAL FILM" : stamped ? "STATUS: REHEARSAL" : "STATUS: WAITING"}
              </span>
            </div>

            {/* Semi-translucent red ink rubber stamp */}
            {stamped && (
              <div
                style={{
                  position: "absolute",
                  right: -28,
                  bottom: -24,
                  padding: "8px 22px",
                  border: "4px solid rgba(232, 86, 68, 0.92)",
                  borderRadius: 10,
                  color: found ? "#FFE0A4" : "#FF7F6B",
                  fontFamily: FONT_SERIF,
                  fontWeight: 700,
                  fontSize: 31,
                  letterSpacing: "0.1em",
                  rotate: "-7deg",
                  scale: `${stampK}`,
                  opacity: stampOp,
                  backgroundColor: found ? "rgba(62, 34, 16, 0.85)" : "rgba(28, 12, 12, 0.85)",
                  borderColor: found ? "rgba(248, 198, 120, 0.85)" : "rgba(232, 86, 68, 0.9)",
                  boxShadow: "0 12px 28px rgba(0,0,0,0.48)",
                  zIndex: 5,
                }}
              >
                {found ? "其实 · 已开拍" : "彩排 · 第 01 条"}
              </div>
            )}
          </div>
        </div>
      </AbsoluteFill>

      {/* Crisp clap flash */}
      {flash > 0.01 && (
        <AbsoluteFill style={{ backgroundColor: "#FFF4DC", opacity: flash * 0.28, pointerEvents: "none", zIndex: 20 }} />
      )}
    </AbsoluteFill>
  );
};

/* =====================================================================
 * CUT 10 (43.3s - 49.8s): 黄金年代影院 —— "原来当年以为的彩排 / 其实就是正片本身"
 * 告别空白灰框与扁平座椅！真实放映光束、天鹅绒大幕、壁灯、观众席剪影，
 * 银幕内 0-2.3s 播放胶片回忆花絮，2.35s 起暖金绽放「正片 · 正在放映」。
 * ===================================================================== */
export const RealFilmCinemaScene: React.FC<{ ls: number; frame: number }> = ({ ls, frame }) => {
  // Audio cues relative to 43.3s:
  // 0.30s "原来当年以为的彩排" | 2.48s "其实就是正片本身"
  const ignite = tw(ls, 2.15, 3.05, 0, 1, Easing.bezier(0.22, 1, 0.36, 1));
  const recDot = Math.floor(frame / 14) % 2 === 0;
  const curtainPart = tw(ls, 2.1, 3.4, 0, 44, EASE.inOut);
  const flicker = 0.96 + 0.04 * Math.sin(frame * 0.45);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B070B", overflow: "hidden" }}>
      <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
        <defs>
          <linearGradient id="rc_hall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#12090F" />
            <stop offset="68%" stopColor="#1B0D14" />
            <stop offset="100%" stopColor="#090508" />
          </linearGradient>
          <linearGradient id="rc_screen_cool" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3B4258" />
            <stop offset="58%" stopColor="#262B3A" />
            <stop offset="100%" stopColor="#1D1E28" />
          </linearGradient>
          <linearGradient id="rc_screen_gold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFF6DC" />
            <stop offset="55%" stopColor="#FCD894" />
            <stop offset="100%" stopColor="#E49F54" />
          </linearGradient>
          <linearGradient id="rc_beam" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FFF6D6" stopOpacity={0.58 * flicker} />
            <stop offset="48%" stopColor="#F5C072" stopOpacity={(0.18 + ignite * 0.14) * flicker} />
            <stop offset="100%" stopColor="#F5C072" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="rc_screen_glow" cx="50%" cy="40%" r="55%">
            <stop offset="0%" stopColor="#FFE6A8" stopOpacity={0.2 + ignite * 0.34} />
            <stop offset="55%" stopColor="#E69648" stopOpacity={0.08 + ignite * 0.14} />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="rc_sconce_glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFD28E" stopOpacity="0.46" />
            <stop offset="55%" stopColor="#C87C38" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#C87C38" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="rc_curt_l" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#260810" />
            <stop offset="65%" stopColor="#521524" />
            <stop offset="100%" stopColor="#2B0912" />
          </linearGradient>
          <linearGradient id="rc_curt_r" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0%" stopColor="#260810" />
            <stop offset="65%" stopColor="#521524" />
            <stop offset="100%" stopColor="#2B0912" />
          </linearGradient>
          <clipPath id="rc_scr_clip">
            <rect x="380" y="138" width="1160" height="534" rx="10" />
          </clipPath>
          <linearGradient id="rc_sub_fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#070407" stopOpacity="0" />
            <stop offset="100%" stopColor="#070407" stopOpacity="0.92" />
          </linearGradient>
          <filter id="rc_soft" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="24" />
          </filter>
        </defs>

        <rect width="1920" height="1080" fill="url(#rc_hall)" />
        {/* Warm bounce light flooding the auditorium walls from the movie screen */}
        <rect width="1920" height="1080" fill="url(#rc_screen_glow)" />

        {/* Architectural theater side arch moldings & warm brass sconces */}
        {[155, 1765].map((sx, si) => (
          <g key={`sc_${si}`}>
            <path d={`M ${sx - 68} 680 L ${sx - 68} 200 A 68 68 0 0 1 ${sx + 68} 200 L ${sx + 68} 680`} fill="none" stroke="rgba(232,182,118,0.12)" strokeWidth="3" />
            <circle cx={sx} cy="360" r="145" fill="url(#rc_sconce_glow)" />
            <path d={`M ${sx - 18} 342 L ${sx + 18} 342 L ${sx + 12} 388 L ${sx - 12} 388 Z`} fill="#6A3E24" stroke="#F0BD72" strokeWidth="2" />
            <ellipse cx={sx} cy="340" rx="16" ry="5" fill="#FFF0C8" opacity="0.88" />
          </g>
        ))}

        {/* Screen Outer Frame & Soft Bloom */}
        <rect x="364" y="122" width="1192" height="566" rx="14" fill="#180D10" stroke="rgba(238,188,120,0.34)" strokeWidth="4" />

        {/* === LIVING CINEMA SCREEN CONTENT (ZERO blank box!) === */}
        <g clipPath="url(#rc_scr_clip)">
          {/* Base sepia film reel montage visible right from ls=0 */}
          <rect x="380" y="138" width="1160" height="534" fill="url(#rc_screen_cool)" />
          {/* Three softly tinted memory film frames gliding along screen */}
          <g opacity={1 - ignite * 0.86}>
            {["童年 · 纸飞机", "书桌 · 熬夜刷题", "站台 · 等下一班"].map((label, mi) => {
              const fx = 420 + mi * 372;
              return (
                <g key={label} transform={`translate(${fx}, 228)`}>
                  <rect x="0" y="0" width="336" height="270" rx="12" fill="#2A2833" stroke="rgba(248,216,162,0.28)" strokeWidth="2" />
                  {/* Sprocket strips */}
                  {[22, 68, 114, 160, 206, 252, 298].map((px) => (
                    <g key={px} fill="#14131A">
                      <rect x={px} y="12" width="18" height="10" rx="2" />
                      <rect x={px} y="248" width="18" height="10" rx="2" />
                    </g>
                  ))}
                  {/* Soft sepia vignette inside frame */}
                  <rect x="18" y="34" width="300" height="202" rx="6" fill={mi === 1 ? "#3C322A" : "#2D3346"} />
                  {mi === 0 && (
                    <polygon points="102,158 228,112 184,186 154,158" fill="#E8D8BC" opacity="0.72" />
                  )}
                  {mi === 1 && (
                    <>
                      <polygon points="168,78 232,188 104,188" fill="rgba(255,220,148,0.22)" />
                      <rect x="148" y="72" width="40" height="16" rx="4" fill="#A68256" />
                      <rect x="118" y="168" width="100" height="14" rx="3" fill="#E2D2BA" opacity="0.8" />
                    </>
                  )}
                  {mi === 2 && (
                    <>
                      {/* Miniature twilight train platform & warm headlight */}
                      <rect x="38" y="156" width="260" height="8" rx="2" fill="#8C99B8" opacity="0.7" />
                      <line x1="92" y1="84" x2="92" y2="156" stroke="#A6B4D0" strokeWidth="4" />
                      <polygon points="78,84 106,84 114,96 70,96" fill="#3E4860" />
                      <polygon points="76,96 108,96 136,156 48,156" fill="rgba(255,216,142,0.22)" />
                      <rect x="142" y="114" width="128" height="40" rx="6" fill="#232A3C" stroke="rgba(248,200,122,0.45)" strokeWidth="1.5" />
                      <rect x="156" y="124" width="28" height="18" rx="3" fill="#FFE6B0" opacity="0.82" />
                      <rect x="194" y="124" width="28" height="18" rx="3" fill="#FFE6B0" opacity="0.82" />
                      <rect x="232" y="124" width="26" height="18" rx="3" fill="#FFE6B0" opacity="0.82" />
                    </>
                  )}
                  <text x="168" y="216" textAnchor="middle" fill="rgba(248,236,214,0.88)" fontFamily={FONT_SANS} fontSize="22" letterSpacing="2">
                    {label}
                  </text>
                </g>
              );
            })}
            <rect x="706" y="166" width="508" height="40" rx="20" fill="rgba(14,16,24,0.52)" />
            <text x="960" y="193" textAnchor="middle" fill="rgba(246,230,200,0.82)" fontFamily={FONT_MONO} fontSize="20" letterSpacing="5">
              REHEARSAL ? · 当年以为只是彩排
            </text>
          </g>

          {/* Radiant Golden Real-Film Reveal ("其实就是正片本身") */}
          <g opacity={ignite}>
            <rect x="380" y="138" width="1160" height="534" fill="url(#rc_screen_gold)" />
            {/* Warm subtle horizon hills painted inside the cinema screen */}
            <circle cx="960" cy="495" r="185" fill="#FFFDF0" opacity="0.52" filter="url(#rc_soft)" />
            <path d="M 380 568 Q 700 470 1010 538 T 1540 508 L 1540 672 L 380 672 Z" fill="rgba(182, 110, 48, 0.25)" />
            <path d="M 380 604 Q 780 540 1160 594 T 1540 572 L 1540 672 L 380 672 Z" fill="rgba(128, 66, 28, 0.34)" />

            {/* Subtle top/bottom film sprocket trims inside glowing screen */}
            <rect x="380" y="138" width="1160" height="24" fill="rgba(86,44,18,0.16)" />
            <rect x="380" y="648" width="1160" height="24" fill="rgba(86,44,18,0.16)" />

            {/* Crisp Cinema LIVE badge */}
            <circle cx="448" cy="204" r="9.5" fill="#D93D30" opacity={recDot ? 1 : 0.35} />
            <text x="470" y="212" fill="#8C2A1E" fontFamily={FONT_MONO} fontSize="22" fontWeight="700" letterSpacing="3">
              REC · NOW SHOWING
            </text>
            <text x="1484" y="212" textAnchor="end" fill="rgba(120,62,26,0.68)" fontFamily={FONT_MONO} fontSize="19" letterSpacing="2">
              {`00:${String(Math.floor(43 + ls)).padStart(2, "0")}:18`}
            </text>

            {/* Majestic Centered Hero Title */}
            <text
              x="960"
              y="404"
              textAnchor="middle"
              fill="#6E3516"
              fontFamily={FONT_SERIF}
              fontSize="94"
              fontWeight="700"
              letterSpacing="16"
            >
              正片 · 正在放映
            </text>
            <text
              x="960"
              y="464"
              textAnchor="middle"
              fill="rgba(110,53,22,0.72)"
              fontFamily={FONT_MONO}
              fontSize="23"
              letterSpacing="6"
            >
              NO REHEARSAL · THIS IS YOUR LIFE
            </text>
          </g>
        </g>

        {/* Overhead Projection Beam subtly grazing top of screen (no harsh opaque triangle over text!) */}
        <polygon points="944,0 976,0 1560,672 360,672" fill="url(#rc_beam)" opacity="0.42" style={{ pointerEvents: "none" }} />

        {/* Parting Left & Right Velvet Curtains */}
        <g transform={`translate(${-curtainPart}, 0)`}>
          <path d="M 0 0 L 420 0 Q 388 320 426 692 L 0 692 Z" fill="url(#rc_curt_l)" />
          <path d="M 326 0 Q 304 340 338 692" fill="none" stroke="rgba(0,0,0,0.45)" strokeWidth="22" />
          <path d="M 392 0 Q 368 340 398 692" fill="none" stroke="rgba(255,196,142,0.12)" strokeWidth="8" />
        </g>
        <g transform={`translate(${curtainPart}, 0)`}>
          <path d="M 1920 0 L 1500 0 Q 1532 320 1494 692 L 1920 692 Z" fill="url(#rc_curt_r)" />
          <path d="M 1594 0 Q 1616 340 1582 692" fill="none" stroke="rgba(0,0,0,0.45)" strokeWidth="22" />
          <path d="M 1528 0 Q 1552 340 1522 692" fill="none" stroke="rgba(255,196,142,0.12)" strokeWidth="8" />
        </g>

        {/* Theater floor step aisle warm LEDs */}
        {[752, 836, 926].map((ay, idx) => (
          <g key={idx}>
            <circle cx="806" cy={ay} r="4.5" fill="#F8C87A" opacity="0.72" />
            <circle cx="1114" cy={ay} r="4.5" fill="#F8C87A" opacity="0.72" />
          </g>
        ))}

        {/* Plush Velvet Cinema Seating Rows + Lone Viewer Rim-Lit by Golden Screen */}
        {[736, 822, 916].map((sy, ri) => (
          <g key={ri}>
            {Array.from({ length: 12 }, (_, si) => {
              if (si === 5 || si === 6) return null;
              const sx = si * 160 + 18;
              const seatFill = ri === 2 ? "#421523" : ri === 1 ? "#33101B" : "#240B13";
              const hiFill = ri === 2 ? "#6B253A" : ri === 1 ? "#541C2E" : "#3E1422";
              const isViewerSeat = ri === 1 && si === 4;
              return (
                <g key={si}>
                  <rect x={sx} y={sy} width={128} height={112} rx="18" fill={seatFill} />
                  {/* Warm screen bounce rim along top headrest */}
                  <rect
                    x={sx + 10}
                    y={sy + 4}
                    width={108}
                    height={22}
                    rx="10"
                    fill={hiFill}
                    opacity={0.55 + ignite * 0.25}
                  />
                  <rect x={sx + 14} y={sy + 2} width={100} height={3} rx="2" fill="#FFE0A4" opacity={0.14 + ignite * 0.26} />
                  {/* Armrests */}
                  <rect x={sx - 6} y={sy + 34} width={14} height={64} rx="6" fill="#16060B" />
                  <rect x={sx + 120} y={sy + 34} width={14} height={64} rx="6" fill="#16060B" />
                  {/* Natural human moviegoer silhouette viewed from behind (top-rim light only!) */}
                  {isViewerSeat && (
                    <g transform={`translate(${sx + 64}, ${sy})`}>
                      {/* Connected shoulders, neck & softly sculpted hair head */}
                      <path
                        d="M -38 30 Q -36 -8 -16 -14 L -8 -17 Q -18 -23 -18 -37 Q -18 -56 0 -56 Q 18 -56 18 -37 Q 18 -23 8 -17 L 16 -14 Q 36 -8 38 30 Z"
                        fill="#14080C"
                      />
                      {/* Soft warm golden screen bounce rim ONLY along top hair & shoulder crest */}
                      <path
                        d="M -16 -43 A 18 18 0 0 1 16 -43"
                        fill="none"
                        stroke={`rgba(255, 228, 172, ${0.34 + ignite * 0.52})`}
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                      <path
                        d="M -33 2 Q -28 -11 -13 -14"
                        fill="none"
                        stroke={`rgba(255, 220, 158, ${0.24 + ignite * 0.42})`}
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M 13 -14 Q 28 -11 33 2"
                        fill="none"
                        stroke={`rgba(255, 220, 158, ${0.24 + ignite * 0.42})`}
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </g>
                  )}
                </g>
              );
            })}
          </g>
        ))}

        <FloatingDust frame={frame} count={44} color="#FFEAB8" bounds={{ x0: 420, x1: 1500, y0: 40, y1: 660 }} />
        <rect x="0" y="845" width="1920" height="235" fill="url(#rc_sub_fade)" />
      </svg>
    </AbsoluteFill>
  );
};

/* =====================================================================
 * CUT 11 (49.8s - 56.9s): 深夜 02:14 舍不得睡 —— 真实卧室剪影 + 窗外熄灭万家灯火
 * "你有没有发现 / 很多人深夜舍不得睡 / 根本不是手机有多好玩"
 * 左侧：半开窗帘的深夜卧室，有人靠在床头被微弱蓝光映亮脸庞，窗外城市灯火一格格熄灭
 * 右侧：与视线呼应的手机界面，先缓慢无聊滑屏，4.15s 后停住变暗并浮现「0条消息/无更新/刷到底」
 * ===================================================================== */
export const MidnightUnwillingScene: React.FC<{ ls: number; frame: number }> = ({ ls, frame }) => {
  const energy = getPianoEnergy(frame);
  // Audio cues relative to 49.8s:
  // 0.70s "你有没有发现" | 2.08s "很多人深夜舍不得睡" | 4.32s "根本不是手机有多好玩"
  const dimK = tw(ls, 4.15, 6.2, 0, 1, EASE.inOut);
  const stopScroll = tw(ls, 3.85, 4.55, 1, 0, EASE.out);
  const scrollOffset = ((frame * 1.45 * stopScroll) % 90);
  const blinkLights = tw(ls, 0.8, 5.8, 0, 1, EASE.linear);

  const emptyRows = [
    { t: "微信 · 0 条新消息", at: 4.25 },
    { t: "朋友圈 · 没有新动态", at: 4.65 },
    { t: "短视频 · 已经刷到底了", at: 5.05 },
  ];

  // City windows outside bedroom window gradually turning off through the night
  const cityWin = [
    [160, 415, 0.12], [202, 415, 0.65], [160, 460, 0.35], [202, 460, 0.88],
    [280, 360, 0.2], [322, 360, 0.72], [280, 405, 0.45], [322, 405, 0.28],
    [280, 450, 0.92], [388, 390, 0.16], [430, 390, 0.56], [472, 390, 0.8],
    [388, 438, 0.38], [430, 438, 0.95], [472, 438, 0.24], [552, 418, 0.62],
    [594, 418, 0.14], [552, 464, 0.82], [594, 464, 0.42],
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#060913", overflow: "hidden" }}>
      {/* Atmospheric Late-Night Bedroom & Window Scene */}
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <defs>
          <linearGradient id="mn_wall" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#091020" />
            <stop offset="60%" stopColor="#0C1324" />
            <stop offset="100%" stopColor="#060811" />
          </linearGradient>
          <linearGradient id="mn_sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#060C1E" />
            <stop offset="60%" stopColor="#12203E" />
            <stop offset="100%" stopColor="#1E2C4C" />
          </linearGradient>
          <radialGradient id="mn_face_glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#8AC4FF" stopOpacity={Math.max(0.1, 0.48 + energy * 0.08 - dimK * 0.22)} />
            <stop offset="48%" stopColor="#4676C8" stopOpacity={Math.max(0.04, 0.16 - dimK * 0.08)} />
            <stop offset="100%" stopColor="#4676C8" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="mn_moon_halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E4EEFF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#E4EEFF" stopOpacity="0" />
          </radialGradient>
          <clipPath id="mn_win_clip">
            <rect x="128" y="128" width="548" height="438" rx="10" />
          </clipPath>
          <linearGradient id="mn_sub_fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#04060D" stopOpacity="0" />
            <stop offset="100%" stopColor="#04060D" stopOpacity="0.92" />
          </linearGradient>
        </defs>

        <rect width="1920" height="1080" fill="url(#mn_wall)" />

        {/* === LEFT WINDOW: Sleeping City Turning Off Lights One by One === */}
        <g clipPath="url(#mn_win_clip)">
          <rect x="128" y="128" width="548" height="438" fill="url(#mn_sky)" />
          {/* True SVG Crescent Moon (zero overlapping dark cutout disc!) */}
          <circle cx="534" cy="212" r="72" fill="url(#mn_moon_halo)" />
          <path
            d="M 544 190 A 24 24 0 1 0 554 228 A 19 19 0 1 1 544 190 Z"
            fill="#F2F6FF"
          />
          {/* Faint twinkling stars */}
          {[[210, 190], [320, 168], [410, 224], [250, 250], [608, 178]].map(([sx, sy], si) => (
            <circle key={si} cx={sx} cy={sy} r="1.8" fill="#DCE9FF" opacity={0.45 + 0.35 * Math.sin(frame * 0.05 + si)} />
          ))}
          {/* Distant skyline apartment blocks */}
          <rect x="138" y="388" width="102" height="190" fill="#0B1324" />
          <rect x="258" y="330" width="96" height="248" fill="#091020" />
          <rect x="368" y="362" width="136" height="216" fill="#0C1426" />
          <rect x="528" y="388" width="112" height="190" fill="#0A1122" />
          {/* Apartment windows slowly switching off through the night */}
          {cityWin.map(([wx, wy, offAt], wi) => {
            const on = blinkLights < offAt;
            return (
              <rect
                key={wi}
                x={wx}
                y={wy}
                width="16"
                height="20"
                rx="2"
                fill={on ? "#F8CC80" : "#141D32"}
                opacity={on ? 0.68 : 0.45}
              />
            );
          })}
          {/* Tiny glowing window that refuses to turn off */}
          <rect x="472" y="486" width="16" height="20" rx="2" fill="#8CC4FF" opacity="0.72" />
        </g>

        {/* Window frame, sill & gently breathing sheer curtain */}
        <rect x="128" y="128" width="548" height="438" rx="10" fill="none" stroke="#222C42" strokeWidth="12" />
        <line x1="402" y1="128" x2="402" y2="566" stroke="#222C42" strokeWidth="8" />
        <rect x="108" y="564" width="588" height="18" rx="4" fill="#2A3348" />
        {/* Soft sheer curtains swaying faintly in night breeze */}
        <path
          d={`M 122 122 L 222 122 Q ${204 + Math.sin(frame * 0.03) * 8} 348 ${232 + Math.sin(frame * 0.03) * 14} 618 L 122 618 Z`}
          fill="rgba(165, 190, 232, 0.09)"
        />
        <path
          d={`M 682 122 L 586 122 Q ${604 - Math.sin(frame * 0.03) * 7} 348 ${578 - Math.sin(frame * 0.03) * 12} 618 L 682 618 Z`}
          fill="rgba(165, 190, 232, 0.09)"
        />

        {/* Quiet Nightstand with Unlit Lamp, Steaming Late-Night Tea Mug & Clock */}
        <g transform="translate(838, 608)">
          <rect x="0" y="0" width="164" height="180" rx="8" fill="#181F30" stroke="rgba(255,255,255,0.06)" strokeWidth="2" />
          <line x1="16" y1="56" x2="148" y2="56" stroke="rgba(255,255,255,0.06)" strokeWidth="2" />
          <rect x="64" y="24" width="36" height="6" rx="3" fill="#3B465E" />
          {/* Unlit bedside lamp */}
          <rect x="74" y="-82" width="12" height="82" fill="#2E3648" />
          <polygon points="48,-126 112,-126 126,-78 34,-78" fill="#283146" stroke="rgba(180,204,242,0.16)" strokeWidth="1.5" />
          <ellipse cx="80" cy="-2" rx="34" ry="8" fill="#242C3D" />
          {/* Digital bedside alarm clock faintly glowing 02:14 */}
          <rect x="12" y="-32" width="66" height="30" rx="5" fill="#0B0F1A" stroke="rgba(140,180,255,0.22)" strokeWidth="1.2" />
          <text x="45" y="-11" textAnchor="middle" fill="rgba(142,196,255,0.72)" fontFamily={FONT_MONO} fontSize="15">
            02:14
          </text>
          {/* Quiet ceramic mug */}
          <rect x="118" y="-34" width="28" height="32" rx="4" fill="#2E3A4E" />
          <SteamPlumes frame={frame} cx={132} cy={-42} spread={12} height={38} color="rgba(186,214,255,0.3)" count={2} />
        </g>

        {/* === FOREGROUND BED & PERSON LEANING AGAINST PILLOWS HOLDING PHONE === */}
        <g transform="translate(150, 626)">
          {/* Soft wooden headboard */}
          <rect x="0" y="-42" width="664" height="190" rx="16" fill="#181F2F" stroke="rgba(255,255,255,0.06)" strokeWidth="2" />
          {/* Soft cool cyan-blue glow cone illuminating the person's face & hands */}
          <circle cx="318" cy="24" r="240" fill="url(#mn_face_glow)" />

          {/* Plump pillows */}
          <rect x="26" y="-22" width="166" height="92" rx="28" fill="#252E44" stroke="rgba(155,190,255,0.16)" strokeWidth="1.5" />

          {/* Person reclining calmly against pillow (connected silhouette + directional phone rim light!) */}
          <g transform="translate(168, 36)">
            {/* Connected torso, neck & gently tilted head */}
            <path
              d="M -28 78 Q -32 18 -6 -2 L -2 -10 Q -15 -22 -12 -40 Q -8 -66 18 -66 Q 40 -64 42 -42 Q 43 -22 30 -10 L 32 -2 Q 52 10 62 34 L 68 78 Z"
              fill="#192136"
            />
            {/* Soft hair curve along back of head */}
            <path
              d="M -12 -40 Q -12 -72 22 -68 Q 38 -65 40 -48 Q 22 -58 4 -50 Z"
              fill="#0E1320"
            />
            {/* Directional cool cyan-blue phone rim glow ONLY along the right face & chest edge */}
            <path
              d="M 38 -46 Q 44 -28 32 -12"
              fill="none"
              stroke={`rgba(168, 222, 255, ${0.68 - dimK * 0.28})`}
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <path
              d="M 36 2 Q 50 14 58 32"
              fill="none"
              stroke={`rgba(148, 206, 255, ${0.46 - dimK * 0.2})`}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            {/* Extended forearm & hand cradling phone */}
            <path
              d="M 46 28 Q 92 30 132 -4"
              fill="none"
              stroke="#242E46"
              strokeWidth="15"
              strokeLinecap="round"
            />
            {/* Held glowing smartphone */}
            <rect
              x="128"
              y="-38"
              width="12"
              height="48"
              rx="3"
              fill="#D4ECFF"
              transform="rotate(18 134 -14)"
              opacity={0.94 - dimK * 0.35}
            />
          </g>

          {/* Soft curved duvet blanket draping over bent knees */}
          <path
            d="M 86 112 Q 230 72 380 42 Q 498 18 594 82 L 664 118 L 664 252 L 0 252 L 0 132 Z"
            fill="#1D263B"
            stroke={`rgba(130, 178, 255, ${0.22 - dimK * 0.1})`}
            strokeWidth="2"
          />
          {/* Blanket soft fold sheen */}
          <path d="M 240 124 Q 390 88 532 108" fill="none" stroke="rgba(165,204,255,0.12)" strokeWidth="6" strokeLinecap="round" />
        </g>

        {/* Subtle connecting dotted gaze beam leading right to hero phone closeup */}
        <line
          x1="466"
          y1="628"
          x2="1186"
          y2="420"
          stroke={`rgba(148, 204, 255, ${0.18 - dimK * 0.08})`}
          strokeWidth="1.5"
          strokeDasharray="5 9"
        />

        <rect x="0" y="845" width="1920" height="235" fill="url(#mn_sub_fade)" />
      </svg>

      {/* Subtle right-hand glowing aura behind Hero Phone Closeup */}
      <div
        style={{
          position: "absolute",
          right: 210,
          top: 90,
          width: 580,
          height: 760,
          borderRadius: "50%",
          background: `radial-gradient(ellipse, rgba(102, 162, 255, ${Math.max(
            0.08,
            0.22 + energy * 0.08 - dimK * 0.12
          )}) 0%, transparent 68%)`,
          pointerEvents: "none",
        }}
      />

      {/* RIGHT HERO: Sleek Realistic Phone Screen (Scrolls Aimlessly -> Stops & Reveals Empty Night!) */}
      <div
        style={{
          position: "absolute",
          right: 296,
          top: 112,
          width: 372,
          height: 716,
          borderRadius: 54,
          padding: 12,
          background: "linear-gradient(145deg, #3A4358 0%, #151926 52%, #2B3346 100%)",
          boxShadow: `0 44px 110px rgba(0,0,0,0.88), 0 0 ${82 - dimK * 36}px rgba(108,162,255,${0.24 - dimK * 0.1})`,
          zIndex: 4,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: 44,
            background: "linear-gradient(180deg, #101A32 0%, #090E1D 100%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "20px 24px 18px 24px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Status bar & Dynamic Island */}
          <div style={{ width: "100%", display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: FONT_MONO, fontSize: 13, color: "rgba(210,224,252,0.68)" }}>02:14</span>
            <div style={{ width: 98, height: 26, borderRadius: 99, backgroundColor: "#040508" }} />
            <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 4 }}>
              <span style={{ fontFamily: FONT_MONO, fontSize: 12, color: "#FF8B7A" }}>11%</span>
              <div style={{ width: 20, height: 10, borderRadius: 2.5, border: "1px solid rgba(255,139,122,0.7)", padding: 1 }}>
                <div style={{ width: "22%", height: "100%", backgroundColor: "#FF8B7A", borderRadius: 1 }} />
              </div>
            </div>
          </div>

          <span style={{ marginTop: 32, fontFamily: FONT_SANS, fontSize: 17, color: "rgba(195,214,250,0.62)", letterSpacing: "0.08em" }}>
            星期三 · 凌晨
          </span>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 80,
              fontWeight: 300,
              color: "#EDF3FF",
              letterSpacing: "0.02em",
              lineHeight: 1.05,
              marginTop: 4,
              opacity: 1 - dimK * 0.14,
            }}
          >
            02:14
          </span>

          {/* Aimlessly scrolling hollow feed cards -> fade away as truth settles in */}
          {stopScroll > 0.02 && (
            <div
              style={{
                width: "100%",
                marginTop: 28,
                height: 292,
                overflow: "hidden",
                position: "relative",
                opacity: stopScroll * 0.85,
              }}
            >
              <div style={{ translate: `0px ${-scrollOffset}px`, display: "flex", flexDirection: "column", gap: 14 }}>
                {[0, 1, 2, 3, 4].map((ci) => (
                  <div
                    key={ci}
                    style={{
                      height: 76,
                      borderRadius: 16,
                      backgroundColor: "rgba(255,255,255,0.045)",
                      border: "1px solid rgba(155,184,240,0.12)",
                      padding: "14px 16px",
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 12,
                    }}
                  >
                    <div style={{ width: 40, height: 40, borderRadius: 10, backgroundColor: "rgba(130,166,232,0.18)" }} />
                    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
                      <div style={{ height: 8, width: `${58 + (ci % 3) * 14}%`, borderRadius: 99, backgroundColor: "rgba(195,214,252,0.2)" }} />
                      <div style={{ height: 7, width: `${38 + (ci % 2) * 18}%`, borderRadius: 99, backgroundColor: "rgba(195,214,252,0.1)" }} />
                    </div>
                  </div>
                ))}
              </div>
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: 92,
                  background: "linear-gradient(180deg, rgba(9,14,29,0) 0%, rgba(9,14,29,0.88) 54%, #090E1D 100%)",
                }}
              />
              <span
                style={{
                  position: "absolute",
                  bottom: 10,
                  left: 0,
                  right: 0,
                  textAlign: "center",
                  fontFamily: FONT_MONO,
                  fontSize: 13.5,
                  color: "rgba(182,206,246,0.68)",
                  letterSpacing: "0.14em",
                }}
              >
                无意识划动中 · 舍不得睡
              </span>
            </div>
          )}

          {/* Quiet "nothing is happening" realization list fading in right on 54.0s */}
          {ls >= 4.0 && (
            <div
              style={{
                position: "absolute",
                top: 236,
                left: 26,
                right: 26,
                display: "flex",
                flexDirection: "column",
                gap: 13,
              }}
            >
              {emptyRows.map((r, i) => {
                const op = tw(ls, r.at, r.at + 0.34, 0, 1, EASE.out);
                return (
                  <div
                    key={i}
                    style={{
                      opacity: op,
                      translate: `0px ${(1 - op) * 12}px`,
                      padding: "13px 16px",
                      borderRadius: 15,
                      backgroundColor: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(168,194,242,0.18)",
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 10,
                    }}
                  >
                    <div style={{ width: 7, height: 7, borderRadius: "50%", backgroundColor: "rgba(168,194,242,0.58)" }} />
                    <span style={{ fontFamily: FONT_SANS, fontSize: 17, color: "rgba(218,228,248,0.88)" }}>{r.t}</span>
                  </div>
                );
              })}

              <div
                style={{
                  opacity: tw(ls, 5.45, 5.9, 0, 1, EASE.out),
                  marginTop: 18,
                  textAlign: "center",
                  fontFamily: FONT_SERIF,
                  fontSize: 20,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  color: "#FFE0A4",
                  textShadow: "0 0 22px rgba(255,206,128,0.34)",
                }}
              >
                不是手机好玩 · 只是不想睡
              </div>
            </div>
          )}

          {/* Subtle home indicator */}
          <div
            style={{
              marginTop: "auto",
              width: 122,
              height: 5,
              borderRadius: 99,
              backgroundColor: "rgba(255,255,255,0.4)",
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
