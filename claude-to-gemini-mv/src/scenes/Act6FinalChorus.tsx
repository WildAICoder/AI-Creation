import React from "react";
import { AbsoluteFill, interpolate, spring } from "remotion";
import { ClaudeMascot, GeminiStar } from "../components/Mascots";
import { FPS, getBassEnergy, getBeatPulse } from "../theme";

/**
 * Scene 13 (1974..2097):
 * Beat 1 (1974..2034, 65.8s-67.8s): 哦，拜，拜拜拜 -> Isometric 3D Rotating Cube + Claude official logo wearing golden $ shades!
 * Beat 2 (2034..2097, 67.8s-69.9s): 祝你风控发大财 -> Gold Trophy Award + 4-Column Evidence Grid!
 */
export const FCScene13CubeAward: React.FC<{ frame: number }> = ({ frame }) => {
  const isAward = frame >= 2034;
  const beatPulse = getBeatPulse(frame);

  if (!isAward) {
    const local = frame - 1974;
    const rotY = -28 + local * 3.8;
    const jumpY = -Math.abs(Math.sin(local * 0.22)) * 28;
    const faceBase: React.CSSProperties = {
      position: "absolute",
      width: 220,
      height: 220,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      border: "3px solid rgba(255,255,255,0.45)",
      borderRadius: 20,
      fontWeight: 900,
      backfaceVisibility: "hidden",
    };

    return (
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          paddingBottom: 70,
          perspective: 1000,
        }}
      >
        <div style={{ transform: `translateY(${jumpY - 14}px) scale(${1 + beatPulse * 0.08})`, zIndex: 5 }}>
          <ClaudeMascot size={114} mood="cash" />
        </div>

        <div
          style={{
            width: 220,
            height: 220,
            position: "relative",
            transformStyle: "preserve-3d",
            transform: `translateY(${jumpY}px) rotateX(-20deg) rotateY(${rotY}deg)`,
          }}
        >
          <div style={{ ...faceBase, background: "linear-gradient(135deg, #D97757, #B84228)", color: "#FFF", transform: "translateZ(110px)" }}>
            <span style={{ fontSize: 106, lineHeight: 1 }}>拜</span>
            <span style={{ fontFamily: "CascadiaCode, monospace", fontSize: 20, marginTop: 8 }}>BYE BYE</span>
          </div>
          <div style={{ ...faceBase, background: "linear-gradient(135deg, #F59E0B, #D97706)", color: "#111827", transform: "rotateY(90deg) translateZ(110px)" }}>
            <span style={{ fontSize: 96, lineHeight: 1 }}>封</span>
            <span style={{ fontFamily: "CascadiaCode, monospace", fontSize: 20, marginTop: 8 }}>BANNED</span>
          </div>
          <div style={{ ...faceBase, background: "linear-gradient(135deg, #DC2626, #991B1B)", color: "#FFF", transform: "rotateY(180deg) translateZ(110px)" }}>
            <span style={{ fontSize: 106, lineHeight: 1 }}>拜</span>
            <span style={{ fontFamily: "CascadiaCode, monospace", fontSize: 20, marginTop: 8 }}>-$200</span>
          </div>
          <div style={{ ...faceBase, background: "linear-gradient(135deg, #EA580C, #C2410C)", color: "#FFF", transform: "rotateY(-90deg) translateZ(110px)" }}>
            <span style={{ fontSize: 92, lineHeight: 1 }}>财</span>
            <span style={{ fontFamily: "CascadiaCode, monospace", fontSize: 20, marginTop: 8 }}>NO REFUND</span>
          </div>
          <div style={{ ...faceBase, background: "#FDE68A", color: "#111827", transform: "rotateX(90deg) translateZ(110px)" }}>
            <span style={{ fontFamily: "CascadiaCode, monospace", fontSize: 28 }}>CLAUDE</span>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  const awardPop = spring({ frame: Math.max(0, frame - 2034), fps: FPS, config: { damping: 13, stiffness: 250 } });
  const evidences = [
    { idx: "EVIDENCE #01", title: "秒充秒封", sub: "0.3s 极速风控" },
    { idx: "EVIDENCE #02", title: "你好就爆", sub: "换节点也照封" },
    { idx: "EVIDENCE #03", title: "呼吸超标", sub: "供着祖宗也封" },
    { idx: "EVIDENCE #04", title: "绝不退款", sub: "二百美金发大财" },
  ];

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        paddingBottom: 66,
        gap: 28,
      }}
    >
      <div
        style={{
          width: 1040,
          padding: "26px 38px",
          borderRadius: 24,
          background: "linear-gradient(135deg, #271E0B 0%, #1C160C 100%)",
          border: "2px solid #FBBF24",
          boxShadow: "0 20px 60px rgba(251, 191, 36, 0.25)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          transform: `scale(${interpolate(awardPop, [0, 1], [0.8, 1])})`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <span style={{ fontSize: 66 }}>🏆</span>
          <div>
            <div style={{ fontFamily: "CascadiaCode, monospace", fontSize: 15, fontWeight: 800, color: "#FDE68A", letterSpacing: "0.14em" }}>
              ANNUAL RISK-CONTROL PHILANTHROPY AWARD 2026
            </div>
            <div style={{ fontSize: 52, fontWeight: 900, color: "#FFFFFF", marginTop: 4 }}>
              💸 祝你风控发大财 💸
            </div>
          </div>
        </div>
        <ClaudeMascot size={96} mood="cash" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 245px)", gap: 20 }}>
        {evidences.map((ev, i) => {
          const d = 2038 + i * 7;
          const p = frame >= d ? spring({ frame: frame - d, fps: FPS, config: { damping: 13, stiffness: 270 } }) : 0;
          return (
            <div
              key={i}
              style={{
                padding: "22px 20px",
                borderRadius: 18,
                backgroundColor: "#151722",
                border: "1.5px solid rgba(251, 191, 36, 0.38)",
                opacity: frame >= d ? 1 : 0,
                transform: `translateY(${interpolate(p, [0, 1], [24, 0])}px)`,
              }}
            >
              <div style={{ fontFamily: "CascadiaCode, monospace", fontSize: 13, color: "#FBBF24", fontWeight: 800 }}>
                {ev.idx}
              </div>
              <div style={{ fontSize: 28, fontWeight: 900, color: "#FFFFFF", marginTop: 8 }}>{ev.title}</div>
              <div style={{ fontSize: 15, color: "#94A3B8", marginTop: 6 }}>{ev.sub}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 14 (2097..2189):
 * Exact a-cappella Male staccato hits: f=2106(哦), 2115(嗨), 2121(嗨), 2136(嗨), 2150(全员锁死吉米乃!)
 */
export const FCScene14Tunnel: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 2097;
  const bass = getBassEnergy(frame);
  const beatPulse = getBeatPulse(frame);
  const locked = frame >= 2150;
  const lockPop = spring({ frame: Math.max(0, frame - 2150), fps: FPS, config: { damping: 12, stiffness: 260 } });

  const cornerDefs: Array<{ ch: string; delay: number; pos: React.CSSProperties; color: string }> = [
    { ch: "嗨", delay: 9, pos: { top: 156, left: 82 }, color: "#4285F4" },
    { ch: "嗨", delay: 18, pos: { top: 156, right: 82 }, color: "#818CF8" },
    { ch: "嗨", delay: 24, pos: { bottom: 148, left: 82 }, color: "#9B72CB" },
    { ch: "乃", delay: 53, pos: { bottom: 148, right: 82 }, color: "#D96570" },
  ];

  const tunnelColors = ["#4285F4", "#6366F1", "#9B72CB", "#D96570"];

  return (
    <AbsoluteFill style={{ overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
      {Array.from({ length: 8 }).map((_, i) => {
        const phase = (local * 0.045 + i / 8) % 1;
        const size = 210 + phase * 1450 + bass * 42;
        const rot = (i % 2 === 0 ? 12 : -12) + phase * 14;
        const color = tunnelColors[i % tunnelColors.length];
        const opacity = interpolate(phase, [0, 0.15, 0.85, 1], [0, 0.85, 0.45, 0]);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              width: size,
              height: size,
              borderRadius: 42,
              border: `4px solid ${color}`,
              boxShadow: `0 0 26px ${color}88, inset 0 0 18px ${color}44`,
              transform: `rotate(${rot}deg)`,
              opacity,
              pointerEvents: "none",
            }}
          />
        );
      })}

      {cornerDefs.map((c, idx) => {
        const cf = local - c.delay;
        const pop = cf >= 0 ? spring({ frame: cf, fps: FPS, config: { damping: 11, stiffness: 300 } }) : 0;
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              ...c.pos,
              fontSize: 178,
              fontWeight: 900,
              lineHeight: 1,
              color: c.color,
              textShadow: `0 0 40px ${c.color}99`,
              opacity: cf >= 0 ? 1 : 0,
              transform: `scale(${interpolate(pop, [0, 1], [0.35, 1 + beatPulse * 0.08])})`,
            }}
          >
            {c.ch}
          </div>
        );
      })}

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
          marginBottom: 40,
          zIndex: 10,
        }}
      >
        <div
          style={{
            width: 292,
            height: 292,
            borderRadius: "50%",
            backgroundColor: "rgba(11, 13, 29, 0.94)",
            border: "6px solid #9B72CB",
            boxShadow: "0 0 84px rgba(66, 133, 244, 0.65)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${1 + beatPulse * 0.08})`,
          }}
        >
          <GeminiStar size={190} />
        </div>

        {locked && (
          <div
            style={{
              padding: "12px 34px",
              borderRadius: 999,
              background: "linear-gradient(90deg, #4285F4 0%, #9B72CB 52%, #D96570 100%)",
              color: "#FFFFFF",
              fontSize: 32,
              fontWeight: 900,
              letterSpacing: "0.08em",
              boxShadow: "0 14px 40px rgba(217, 101, 112, 0.55)",
              transform: `scale(${interpolate(lockPop, [0, 1], [1.5, 1])})`,
            }}
          >
            🔒 全员锁死 · 吉米乃 100%
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
