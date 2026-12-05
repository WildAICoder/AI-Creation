import React from "react";
import { AbsoluteFill, interpolate, spring } from "remotion";
import { KineticFullScreen } from "../components/KineticFullScreen";
import { ClaudeMascot, DevMascot, GeminiStar } from "../components/Mascots";
import { StampBadge } from "../components/StampBadge";
import { FPS, getBeatPulse } from "../theme";

/**
 * Scene 9 (1236..1344): 哦，拜，拜拜拜，封号狂魔请走开
 * Exact syllable delays verified from 0.1s vocal peaks: f=1242, 1257, 1263, 1278
 */
export const C1Scene9Bye: React.FC<{ frame: number }> = ({ frame }) => {
  return (
    <KineticFullScreen
      frame={frame}
      startFrame={1236}
      corners={["拜", "拜", "拜", "拜"]}
      cornerDelays={[6, 21, 27, 42]}
      tickerText="BYE BYE CLAUDE · 封号狂魔请走开 · ACCOUNT DISABLED ·"
      medallionBg="#1A1514"
      medallionRing="#FFFFFF"
      badgeText="封号狂魔 · 请走开 👋"
    >
      <ClaudeMascot size={180} mood="banned" />
    </KineticFullScreen>
  );
};

/**
 * Scene 10 (1344..1464): 哦，唉，唉唉唉，早该投奔吉米乃
 * Exact syllable delays: f=1344, 1359, 1380, 1404 (乃)
 */
export const C1Scene10Ai: React.FC<{ frame: number }> = ({ frame }) => {
  return (
    <KineticFullScreen
      frame={frame}
      startFrame={1344}
      corners={["唉", "唉", "唉", "乃"]}
      cornerDelays={[0, 15, 36, 60]}
      tickerText="HELLO GEMINI · 早该投奔吉米乃 · 100% SILKY SMOOTH ·"
      medallionBg="#0B0D1D"
      medallionRing="#93C5FD"
      badgeText="✦ 早该投奔吉米乃"
    >
      <GeminiStar size={186} />
    </KineticFullScreen>
  );
};

/**
 * Scene 11 (1464..1584):
 * Half 1 (1464..1524): 那边封号把你踹 -> Official Claude logo + animated kicking boot literally knocking Dev flying!
 * Half 2 (1524..1584): 这边丝滑真痛快 -> Official Gemini sparkle + gliding glowing silk ribbon & 0.2s racing bar!
 */
export const C1Scene11Combo: React.FC<{ frame: number }> = ({ frame }) => {
  const sLeft = spring({ frame: Math.max(0, frame - 1464), fps: FPS, config: { damping: 14, stiffness: 250 } });
  const kickProgress = spring({ frame: Math.max(0, frame - 1488), fps: FPS, config: { damping: 10, stiffness: 320 } });
  const devKnockX = interpolate(kickProgress, [0, 1], [0, 42]);
  const devKnockRot = interpolate(kickProgress, [0, 1], [0, 26]);

  const rightActive = frame >= 1524;
  const sRight = spring({ frame: Math.max(0, frame - 1524), fps: FPS, config: { damping: 14, stiffness: 250 } });
  const speedPct = interpolate(frame, [1524, 1578], [12, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const silkShift = ((frame - 1524) * 9) % 360;

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        paddingBottom: 60,
        gap: 38,
      }}
    >
      {/* Left Card: 那边封号把你踹 */}
      <div
        style={{
          position: "relative",
          width: 512,
          height: 396,
          padding: "28px 34px",
          borderRadius: 24,
          backgroundColor: "#1B1217",
          border: "2px solid rgba(239, 68, 68, 0.7)",
          boxShadow: "0 24px 60px rgba(239, 68, 68, 0.24)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          overflow: "hidden",
          transform: `translateX(${interpolate(sLeft, [0, 1], [-80, 0])}px)`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: "CascadiaCode, monospace", fontSize: 15, fontWeight: 800, color: "#FCA5A5" }}>
            OLD · CLAUDE
          </span>
          <span style={{ padding: "4px 12px", borderRadius: 999, backgroundColor: "rgba(239,68,68,0.22)", color: "#F87171", fontSize: 14, fontWeight: 800 }}>
            403 BANNED
          </span>
        </div>

        {/* Literal animated kick action */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 18 }}>
          <ClaudeMascot size={108} mood="angry" />
          <span
            style={{
              fontSize: 56,
              transform: `translateX(${interpolate(kickProgress, [0, 1], [-12, 14])}px) rotate(${interpolate(kickProgress, [0, 1], [-22, 8])}deg)`,
            }}
          >
            🥾
          </span>
          <DevMascot
            size={92}
            mood="panic"
            style={{ transform: `translate(${devKnockX}px, -10px) rotate(${devKnockRot}deg)` }}
          />
        </div>

        <div style={{ fontSize: 34, fontWeight: 900, color: "#FFFFFF", textAlign: "center" }}>
          那边封号把你踹
        </div>

        <div style={{ position: "absolute", top: 64, right: 22 }}>
          <StampBadge
            text="一脚踹飞"
            color="#EF4444"
            bg="rgba(239, 68, 68, 0.18)"
            rotate={10}
            frame={frame}
            fps={FPS}
            delay={1488}
            fontSize={26}
          />
        </div>
      </div>

      {/* VS Pill */}
      <div
        style={{
          width: 72,
          height: 72,
          borderRadius: "50%",
          backgroundColor: "#141620",
          border: "2px solid rgba(255,255,255,0.22)",
          color: "#FFFFFF",
          fontFamily: "CascadiaCode, monospace",
          fontSize: 24,
          fontWeight: 900,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        VS
      </div>

      {/* Right Card: 这边丝滑真痛快 */}
      <div
        style={{
          position: "relative",
          width: 512,
          height: 396,
          padding: "28px 34px",
          borderRadius: 24,
          background: "linear-gradient(150deg, #101633 0%, #1B153A 100%)",
          border: "2px solid rgba(66, 133, 244, 0.78)",
          boxShadow: "0 24px 70px rgba(66, 133, 244, 0.35)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          overflow: "hidden",
          opacity: rightActive ? 1 : 0.25,
          transform: `translateX(${rightActive ? interpolate(sRight, [0, 1], [80, 0]) : 40}px)`,
        }}
      >
        {/* Silky flowing aurora wave behind Gemini logo */}
        {rightActive && (
          <svg
            width="900"
            height="120"
            viewBox="0 0 900 120"
            style={{ position: "absolute", top: 120, left: -silkShift, opacity: 0.42, pointerEvents: "none" }}
          >
            <path
              d="M0 60 Q90 10 180 60 T360 60 T540 60 T720 60 T900 60"
              fill="none"
              stroke="#4285F4"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <path
              d="M0 76 Q90 26 180 76 T360 76 T540 76 T720 76 T900 76"
              fill="none"
              stroke="#D96570"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </svg>
        )}

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 2 }}>
          <span style={{ fontFamily: "CascadiaCode, monospace", fontSize: 15, fontWeight: 800, color: "#93C5FD" }}>
            NEW · GEMINI
          </span>
          <span style={{ padding: "4px 12px", borderRadius: 999, backgroundColor: "rgba(34,197,94,0.22)", color: "#4ADE80", fontSize: 14, fontWeight: 800 }}>
            200 OK · 188 t/s
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 26, zIndex: 2 }}>
          <GeminiStar size={118} framed />
          <DevMascot size={94} mood="joy" />
        </div>

        <div style={{ zIndex: 2 }}>
          <div style={{ height: 12, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.12)", overflow: "hidden", marginBottom: 14 }}>
            <div
              style={{
                width: `${speedPct}%`,
                height: "100%",
                background: "linear-gradient(90deg, #4285F4, #9B72CB, #D96570)",
              }}
            />
          </div>
          <div style={{ fontSize: 34, fontWeight: 900, color: "#FFFFFF", textAlign: "center" }}>
            这边丝滑真痛快 ✨
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 12 (1584..1704):
 * Half 1 (1584..1665): 别再天天把号买 -> 4 pricey black-market Claude account price tags crossed out!
 * Half 2 (1665..1704): 排队冲向吉米乃 -> Exact 55.6s duet drop! Animated crowd queue rushing into radiant Gemini Express!
 */
export const C1Scene12Station: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 1584;
  const beatPulse = getBeatPulse(frame);
  const duetDrop = frame >= 1665;
  const dropPop = spring({ frame: Math.max(0, frame - 1665), fps: FPS, config: { damping: 12, stiffness: 260 } });

  const spareTags = [
    { label: "独享成品号", price: "¥180" },
    { label: "海外手工号", price: "¥350" },
    { label: "顶配代充号", price: "$200" },
    { label: "闲鱼拼车号", price: "¥99" },
  ];

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        paddingBottom: 58,
        gap: 42,
      }}
    >
      {/* Diagonal speed lines */}
      <svg width="1920" height="1080" style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.35 }}>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const offset = ((local * 20 + i * 320) % 2200) - 200;
          return (
            <line
              key={i}
              x1={offset}
              y1={120 + i * 155}
              x2={offset + 240}
              y2={90 + i * 155}
              stroke="#4285F4"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          );
        })}
      </svg>

      {/* Left: 4 Black-Market Claude Account Price Tags (别再天天把号买) */}
      <div style={{ position: "relative", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {spareTags.map((t, idx) => (
          <div
            key={idx}
            style={{
              width: 210,
              padding: "18px 18px",
              borderRadius: 16,
              backgroundColor: "rgba(25, 19, 28, 0.9)",
              border: "1.5px solid rgba(239, 68, 68, 0.48)",
              opacity: duetDrop ? 0.36 : 0.95,
              transform: `rotate(${idx % 2 === 0 ? -3 : 3}deg)`,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: "CascadiaCode, monospace", fontSize: 12, color: "#D97757", fontWeight: 800 }}>CLAUDE</span>
              <span style={{ fontFamily: "CascadiaCode, monospace", fontSize: 16, color: "#FBBF24", fontWeight: 900 }}>{t.price}</span>
            </div>
            <div style={{ fontSize: 21, fontWeight: 900, color: "#F8FAFC", marginTop: 6 }}>{t.label}</div>
            <div style={{ marginTop: 6, fontSize: 13, fontWeight: 800, color: "#EF4444" }}>✕ 买完又封</div>
          </div>
        ))}
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <StampBadge
            text="别再买号啦"
            subtext="STOP BUYING"
            color="#F97316"
            bg="rgba(11, 12, 16, 0.88)"
            rotate={-10}
            frame={frame}
            fps={FPS}
            delay={1605}
            fontSize={28}
          />
        </div>
      </div>

      {/* Arrow */}
      <div
        style={{
          fontFamily: "CascadiaCode, monospace",
          fontSize: 56,
          fontWeight: 900,
          color: "#38BDF8",
          transform: `scale(${1 + beatPulse * 0.14})`,
        }}
      >
        ➜
      </div>

      {/* Right: Radiant Gemini Express Boarding Portal + Dev Queue (排队冲向吉米乃) */}
      <div
        style={{
          width: 536,
          padding: "30px 36px",
          borderRadius: 28,
          background: "linear-gradient(145deg, rgba(28, 62, 148, 0.94), rgba(88, 28, 135, 0.94))",
          border: "2px solid rgba(147, 197, 253, 0.78)",
          boxShadow: duetDrop ? "0 0 90px rgba(66, 133, 244, 0.6)" : "0 20px 50px rgba(0,0,0,0.45)",
          transform: `scale(${duetDrop ? interpolate(dropPop, [0, 1], [0.85, 1.04]) : 0.92})`,
          opacity: duetDrop ? 1 : 0.52,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: "CascadiaCode, monospace", fontSize: 15, fontWeight: 800, color: "#93C5FD", letterSpacing: "0.14em" }}>
            GEMINI EXPRESS · 极光专列
          </span>
          <span style={{ padding: "4px 14px", borderRadius: 999, backgroundColor: "#FBBF24", color: "#111827", fontFamily: "CascadiaCode, monospace", fontSize: 16, fontWeight: 900 }}>
            #001 排队上车
          </span>
        </div>

        <div style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 22 }}>
          <GeminiStar size={104} framed />
          <div>
            <div style={{ fontSize: 44, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.15 }}>
              排队冲向吉米乃
            </div>
            <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 8 }}>
              {[0, 1, 2, 3].map((i) => (
                <DevMascot key={i} size={42} mood="joy" />
              ))}
              <span style={{ fontSize: 18, fontWeight: 900, color: "#93C5FD", marginLeft: 4 }}>+999 冲呀!</span>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
