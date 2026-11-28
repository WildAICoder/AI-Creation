import React from "react";
import { AbsoluteFill, interpolate, spring } from "remotion";
import { ClaudeMascot, DevMascot } from "../components/Mascots";
import { StampBadge } from "../components/StampBadge";
import { FPS } from "../theme";

/**
 * Scene 1 (57..177):
 * Half 1 (57..120): 刚续会员秒封号 -> Claude Pro/Max checkout -$200 clicks PAID -> 0.3s later Claude logo turns BANNED!
 * Half 2 (120..177): 美金瞬间全报销 -> Balance rolls $200 -> $0.00 + $100 bills burn & wash down the drain!
 */
export const V1Scene1Bill: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 57;
  const banned = frame >= 88;
  const phase2 = frame >= 120;
  const enter = spring({ frame: Math.max(0, local), fps: FPS, config: { damping: 15, stiffness: 230 } });
  const remainingDollars = phase2
    ? Math.max(0, Math.round(interpolate(frame, [120, 152], [200, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })))
    : 200;
  const waveShift = (local * 5.2) % 240;

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        paddingBottom: 60,
        gap: 26,
      }}
    >
      {/* Top Dual Story Cards: 续费扣款 -> 秒封号 */}
      <div style={{ display: "flex", alignItems: "stretch", gap: 36 }}>
        {/* Left: Claude Max Checkout Receipt */}
        <div
          style={{
            width: 476,
            padding: "26px 32px",
            borderRadius: 22,
            backgroundColor: "#14161F",
            border: phase2 ? "1.5px solid rgba(239, 68, 68, 0.55)" : "1.5px solid rgba(217, 119, 87, 0.5)",
            boxShadow: "0 20px 50px rgba(0,0,0,0.45)",
            transform: `translateY(${interpolate(enter, [0, 1], [24, 0])}px)`,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <ClaudeMascot size={36} mood="normal" />
              <span style={{ fontFamily: "CascadiaCode, monospace", fontSize: 15, color: "#E2E8F0", fontWeight: 800 }}>
                Claude Max 续费账单
              </span>
            </div>
            <span
              style={{
                padding: "4px 12px",
                borderRadius: 999,
                backgroundColor: phase2 ? "rgba(239, 68, 68, 0.2)" : "rgba(34, 197, 94, 0.18)",
                color: phase2 ? "#F87171" : "#4ADE80",
                fontSize: 14,
                fontWeight: 800,
              }}
            >
              {phase2 ? "🔥 已瞬间报销" : "✓ 刚扣款成功"}
            </span>
          </div>

          <div style={{ marginTop: 18, display: "flex", alignItems: "baseline", gap: 14 }}>
            <span
              style={{
                fontFamily: "CascadiaCode, monospace",
                fontSize: 58,
                fontWeight: 900,
                color: phase2 ? "#EF4444" : "#FB923C",
                textDecoration: phase2 ? "line-through" : "none",
              }}
            >
              -$200.00
            </span>
            {phase2 && (
              <span style={{ fontFamily: "CascadiaCode, monospace", fontSize: 28, fontWeight: 900, color: "#94A3B8" }}>
                余 ${remainingDollars}
              </span>
            )}
          </div>
          <div style={{ marginTop: 10, fontSize: 15, color: "#94A3B8" }}>
            扣款耗时 0.01s · 账号存活耗时 0.30s
          </div>
        </div>

        {/* Right: Official Claude App Icon slammed with BANNED */}
        <div
          style={{
            position: "relative",
            width: 476,
            padding: "26px 32px",
            borderRadius: 22,
            backgroundColor: banned ? "#211216" : "#14161F",
            border: banned ? "2px solid #EF4444" : "1.5px solid rgba(255,255,255,0.14)",
            boxShadow: banned ? "0 20px 56px rgba(239, 68, 68, 0.26)" : "0 20px 44px rgba(0,0,0,0.4)",
            display: "flex",
            alignItems: "center",
            gap: 20,
            transform: `translateY(${interpolate(enter, [0, 1], [32, 0])}px)`,
          }}
        >
          <ClaudeMascot size={92} mood={banned ? "banned" : "normal"} />
          <div>
            <div style={{ fontFamily: "CascadiaCode, monospace", fontSize: 14, color: banned ? "#FCA5A5" : "#94A3B8", fontWeight: 800 }}>
              {banned ? "ACCOUNT SUSPENDED" : "ACTIVATING MAX..."}
            </div>
            <div style={{ fontSize: 28, fontWeight: 900, color: "#FFFFFF", marginTop: 4 }}>
              {banned ? "您的账号已秒封" : "会员正在生效"}
            </div>
            <div style={{ fontSize: 15, color: "#94A3B8", marginTop: 4 }}>
              {banned ? "风控拦截 · 会员费不予退还" : "欢迎回到 Claude"}
            </div>
          </div>

          <div style={{ position: "absolute", right: 20, bottom: 14 }}>
            <StampBadge
              text="秒封号·不退钱"
              subtext="NO REFUND"
              color="#EF4444"
              bg="rgba(239, 68, 68, 0.18)"
              rotate={-11}
              frame={frame}
              fps={FPS}
              delay={88}
              fontSize={28}
            />
          </div>
        </div>
      </div>

      {/* Bottom Literal Visual Pun: 美金瞬间全报销 (Bills burning & floating away on waves!) */}
      <div
        style={{
          position: "relative",
          width: 988,
          height: 162,
          borderRadius: 22,
          backgroundColor: "#0E172A",
          border: phase2 ? "2px solid rgba(249, 115, 22, 0.55)" : "1.5px solid rgba(56, 189, 248, 0.28)",
          overflow: "hidden",
          opacity: interpolate(frame, [114, 124], [0.22, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 12,
            left: 22,
            fontFamily: "CascadiaCode, monospace",
            fontSize: 15,
            fontWeight: 800,
            color: phase2 ? "#FB923C" : "#38BDF8",
            zIndex: 5,
          }}
        >
          {phase2 ? "🔥 💸 美金瞬间全报销 · 打水漂实况" : "WAITING FOR BILLING..."}
        </div>

        {[0, 1, 2, 3].map((i) => {
          const drift = phase2 ? (frame - 120) * 6.5 : 0;
          const x = ((120 + i * 235 + drift) % 1120) - 90;
          const y = 52 + Math.sin(local * 0.18 + i * 1.4) * 14;
          const rot = Math.sin(local * 0.14 + i) * 14;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: x,
                top: y,
                padding: "9px 20px",
                borderRadius: 10,
                backgroundColor: "#14532D",
                border: "2px solid #4ADE80",
                color: "#DCFCE7",
                fontFamily: "CascadiaCode, monospace",
                fontSize: 24,
                fontWeight: 900,
                transform: `rotate(${rot}deg)`,
                display: "flex",
                alignItems: "center",
                gap: 6,
                boxShadow: "0 8px 20px rgba(0,0,0,0.4)",
              }}
            >
              <span>$100</span>
              {phase2 && <span style={{ fontSize: 20 }}>🔥</span>}
            </div>
          );
        })}

        <svg
          width="1240"
          height="72"
          viewBox="0 0 1240 72"
          style={{ position: "absolute", bottom: -4, left: -waveShift, opacity: 0.82 }}
        >
          <path
            d="M0 30 Q60 6 120 30 T240 30 T360 30 T480 30 T600 30 T720 30 T840 30 T960 30 T1080 30 T1200 30 L1240 72 L0 72 Z"
            fill="rgba(56, 189, 248, 0.35)"
          />
          <path
            d="M0 44 Q60 22 120 44 T240 44 T360 44 T480 44 T600 44 T720 44 T840 44 T960 44 T1080 44 T1200 44 L1240 72 L0 72 Z"
            fill="rgba(37, 99, 235, 0.48)"
          />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 2 (177..297):
 * Half 1 (177..240): 换完节点改时区 -> Node route cycles Tokyo -> Singapore -> LA + Clock flips Shanghai -> New York 03:12 AM
 * Half 2 (240..297): 发个你好直接爆 -> Official Claude chat types "你好" -> hits Enter -> FULL CRACKED RED EXPLOSION on "爆" (f=276)!
 */
export const V1Scene2Spy: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 177;
  const nodes = ["🇯🇵 东京住宅节点", "🇸🇬 新加坡专线", "🇺🇸 洛杉矶纯净家宽"];
  const nodeIdx = Math.min(2, Math.floor(Math.max(0, local) / 18));

  const typedChars = Math.min(2, Math.max(0, Math.floor((frame - 242) / 9)));
  const typed = "你好".slice(0, typedChars);
  const exploded = frame >= 274;
  const boomPop = spring({ frame: Math.max(0, frame - 274), fps: FPS, config: { damping: 10, stiffness: 300 } });

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        paddingBottom: 62,
        gap: 26,
      }}
    >
      {/* Top Half: 换完节点改时区 */}
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        {/* Animated Node Switcher */}
        <div
          style={{
            width: 356,
            padding: "20px 24px",
            borderRadius: 18,
            backgroundColor: "#131620",
            border: "1.5px solid rgba(56, 189, 248, 0.45)",
          }}
        >
          <div style={{ fontFamily: "CascadiaCode, monospace", fontSize: 13, color: "#38BDF8", fontWeight: 800 }}>
            ① 换完节点 · PROXY SWITCH
          </div>
          <div style={{ marginTop: 10, fontSize: 25, fontWeight: 900, color: "#FFFFFF" }}>
            {nodes[nodeIdx]}
          </div>
          <div style={{ marginTop: 8, display: "flex", gap: 8 }}>
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  flex: 1,
                  height: 6,
                  borderRadius: 999,
                  backgroundColor: i <= nodeIdx ? "#38BDF8" : "rgba(255,255,255,0.12)",
                }}
              />
            ))}
          </div>
        </div>

        {/* Center Spy 007 */}
        <div
          style={{
            width: 220,
            padding: "16px",
            borderRadius: 20,
            backgroundColor: "#171B27",
            border: "1.5px solid rgba(245, 158, 11, 0.45)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
          }}
        >
          <DevMascot size={78} mood={exploded ? "panic" : "spy"} />
          <span style={{ fontFamily: "CascadiaCode, monospace", fontSize: 13, fontWeight: 800, color: "#FBBF24" }}>
            AGENT 007 养号中
          </span>
        </div>

        {/* Timezone Flipper */}
        <div
          style={{
            width: 370,
            padding: "20px 24px",
            borderRadius: 18,
            backgroundColor: "#131620",
            border: "1.5px solid rgba(168, 85, 247, 0.45)",
          }}
        >
          <div style={{ fontFamily: "CascadiaCode, monospace", fontSize: 13, color: "#C084FC", fontWeight: 800 }}>
            ② 改完时区 · TIMEZONE SPOOF
          </div>
          <div style={{ marginTop: 8, fontFamily: "CascadiaCode, monospace", fontSize: 16, color: "#64748B", textDecoration: "line-through" }}>
            Asia/Shanghai · 15:12
          </div>
          <div style={{ marginTop: 4, fontFamily: "CascadiaCode, monospace", fontSize: 22, fontWeight: 900, color: "#E879F9" }}>
            → America/New_York 03:12
          </div>
        </div>
      </div>

      {/* Bottom Half: Official Claude Chat Window typing "你好" -> BOOM EXPLOSION! */}
      <div
        style={{
          position: "relative",
          width: 994,
          padding: "26px 34px",
          borderRadius: 24,
          backgroundColor: exploded ? "#2D0E14" : "#181617",
          border: exploded ? "3px solid #FF3B30" : "1.5px solid rgba(217, 119, 87, 0.45)",
          boxShadow: exploded ? "0 0 80px rgba(239, 68, 68, 0.52)" : "0 20px 48px rgba(0,0,0,0.45)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          overflow: "hidden",
        }}
      >
        {/* Shattered glass crack lines on explosion */}
        {exploded && (
          <svg
            width="994"
            height="160"
            viewBox="0 0 994 160"
            style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.7 }}
          >
            <path d="M510 80 L430 10 M510 80 L610 14 M510 80 L760 40 M510 80 L640 150 M510 80 L380 145 M510 80 L220 95" stroke="#FF6B6B" strokeWidth="3" />
          </svg>
        )}

        <div style={{ display: "flex", alignItems: "center", gap: 20, zIndex: 2 }}>
          <ClaudeMascot size={74} mood={exploded ? "banned" : "normal"} />
          <div>
            <div style={{ fontFamily: "CascadiaCode, monospace", fontSize: 14, color: "#D97757", fontWeight: 800 }}>
              CLAUDE CHAT · 发送第一句话测试
            </div>
            <div style={{ marginTop: 8, fontSize: 46, fontWeight: 900, color: "#FFFFFF", display: "flex", alignItems: "center", gap: 6 }}>
              <span>{typed || "…"}</span>
              {!exploded && local % 12 < 7 && (
                <span style={{ display: "inline-block", width: 4, height: 42, backgroundColor: "#D97757" }} />
              )}
            </div>
          </div>
        </div>

        {!exploded ? (
          <div
            style={{
              padding: "14px 32px",
              borderRadius: 14,
              backgroundColor: "#D97757",
              color: "#FFFFFF",
              fontSize: 24,
              fontWeight: 900,
              zIndex: 2,
            }}
          >
            发送 ↵
          </div>
        ) : (
          <div style={{ display: "flex", alignItems: "center", gap: 16, zIndex: 2, transform: `scale(${interpolate(boomPop, [0, 1], [1.6, 1])})` }}>
            <span style={{ fontSize: 64 }}>💥</span>
            <StampBadge
              text="直接封爆!"
              subtext="403 TERMINATED"
              color="#FF3B30"
              bg="rgba(239, 68, 68, 0.24)"
              rotate={-8}
              frame={frame}
              fps={FPS}
              delay={274}
              fontSize={34}
            />
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 3 (297..414):
 * Half 1 (297..357): 每天捧着克劳德 -> Velvet royal pedestal + gentle hands cradling official Claude starburst logo
 * Half 2 (357..414): 生怕呼吸声太高 -> Comic breath puff "呼—" -> Oscilloscope spikes crimson -> 98 dB BREATH ALARM!
 */
export const V1Scene3Fragile: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 297;
  const danger = frame >= 357;
  const dbVal = Math.round(
    interpolate(frame, [297, 355, 410], [16, 32, 98], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );
  const floatY = Math.sin(local * 0.14) * 5;
  const wobbleX = danger ? Math.sin(local * 1.8) * 5 : 0;

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        paddingBottom: 60,
        gap: 40,
      }}
    >
      {/* Left: Gently Cradling Claude on a Velvet Cushion */}
      <div
        style={{
          width: 520,
          padding: "30px 34px",
          borderRadius: 24,
          backgroundColor: "#14161F",
          border: danger ? "2px solid #EF4444" : "1.5px solid rgba(217, 119, 87, 0.55)",
          boxShadow: danger ? "0 0 60px rgba(239, 68, 68, 0.28)" : "0 24px 60px rgba(0,0,0,0.5)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
        }}
      >
        <div
          style={{
            padding: "6px 18px",
            borderRadius: 999,
            backgroundColor: "rgba(217, 119, 87, 0.16)",
            color: "#F28B6B",
            fontFamily: "CascadiaCode, monospace",
            fontSize: 15,
            fontWeight: 800,
          }}
        >
          👑 每日供奉 · 轻拿轻放
        </div>

        {/* Claude Starburst perched on velvet cushion */}
        <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ transform: `translate(${wobbleX}px, ${floatY}px)` }}>
            <ClaudeMascot size={136} mood={danger ? "angry" : "normal"} />
          </div>
          {/* Royal velvet pillow base */}
          <div
            style={{
              marginTop: -10,
              width: 240,
              height: 36,
              borderRadius: "50% / 100%",
              background: "linear-gradient(180deg, #991B1B 0%, #450A0A 100%)",
              border: "2px solid #FBBF24",
              boxShadow: "0 10px 24px rgba(0,0,0,0.55)",
            }}
          />
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 6 }}>
          <DevMascot size={58} mood="panic" />
          <div style={{ fontSize: 22, fontWeight: 900, color: "#E2E8F0" }}>
            {danger ? "💨 刚轻轻吸了口气…" : "🙏 双手捧着克劳德供着"}
          </div>
        </div>
      </div>

      {/* Right: Live Breath Oscilloscope + Vertical Decibel Thermometer */}
      <div
        style={{
          width: 440,
          padding: "28px 32px",
          borderRadius: 24,
          backgroundColor: danger ? "#241016" : "#14161F",
          border: danger ? "2px solid #EF4444" : "1.5px solid rgba(255,255,255,0.12)",
          display: "flex",
          alignItems: "center",
          gap: 28,
        }}
      >
        <div
          style={{
            width: 48,
            height: 296,
            borderRadius: 999,
            backgroundColor: "rgba(255,255,255,0.08)",
            border: "2px solid rgba(255,255,255,0.16)",
            padding: 6,
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
          }}
        >
          <div
            style={{
              width: "100%",
              height: `${Math.min(100, dbVal)}%`,
              borderRadius: 999,
              background: danger
                ? "linear-gradient(180deg, #FF3B30 0%, #F97316 100%)"
                : "linear-gradient(180deg, #FBBF24 0%, #22C55E 100%)",
              boxShadow: danger ? "0 0 24px rgba(239, 68, 68, 0.75)" : "none",
            }}
          />
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: "CascadiaCode, monospace", fontSize: 14, color: "#94A3B8" }}>
            BREATH DECIBEL · 呼吸监测
          </div>
          <div
            style={{
              marginTop: 8,
              fontFamily: "CascadiaCode, monospace",
              fontSize: 64,
              fontWeight: 900,
              color: danger ? "#EF4444" : "#4ADE80",
              lineHeight: 1,
            }}
          >
            {dbVal}
            <span style={{ fontSize: 24, marginLeft: 6 }}>dB</span>
          </div>

          {/* Animated Breath Soundwave SVG */}
          <svg width="260" height="58" viewBox="0 0 260 58" style={{ marginTop: 14 }}>
            <polyline
              fill="none"
              stroke={danger ? "#FF3B30" : "#4ADE80"}
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={Array.from({ length: 26 })
                .map((_, i) => {
                  const amp = danger ? 22 : 5;
                  const y = 29 + Math.sin(i * 0.9 + local * 0.55) * amp * (0.4 + 0.6 * Math.sin((i / 25) * Math.PI));
                  return `${i * 10},${y.toFixed(1)}`;
                })
                .join(" ")}
            />
          </svg>

          <div
            style={{
              marginTop: 12,
              padding: "10px 14px",
              borderRadius: 12,
              backgroundColor: danger ? "rgba(239, 68, 68, 0.24)" : "rgba(255,255,255,0.06)",
              color: danger ? "#FCA5A5" : "#CBD5E1",
              fontSize: 16,
              fontWeight: 800,
            }}
          >
            {danger ? "🚨 呼吸声太高！触发封号红警！" : "安全阈值 < 30 dB · 屏气凝神"}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 4 (414..528): 3-Beat Staccato Band-Hit Climax!
 * Hit 1 (414): 果断拉黑 -> Cursor clicks red Block Claude button
 * Hit 2 (444): 不奉陪 -> Unsubscribe stamped
 * Hit 3 (471): 连夜搬家把你炒 -> Moonlit moving pack + FIRED stamp over Claude!
 */
export const V1Scene4Fired: React.FC<{ frame: number }> = ({ frame }) => {
  const b1 = frame >= 414;
  const b2 = frame >= 444;
  const b3 = frame >= 471;

  const s1 = spring({ frame: Math.max(0, frame - 414), fps: FPS, config: { damping: 12, stiffness: 290 } });
  const s2 = spring({ frame: Math.max(0, frame - 444), fps: FPS, config: { damping: 12, stiffness: 290 } });
  const s3 = spring({ frame: Math.max(0, frame - 471), fps: FPS, config: { damping: 12, stiffness: 250 } });

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        paddingBottom: 60,
        gap: 28,
      }}
    >
      <div style={{ display: "flex", gap: 32 }}>
        <div
          style={{
            width: 456,
            padding: "26px 32px",
            borderRadius: 22,
            backgroundColor: "#1A1318",
            border: "2.5px solid #EF4444",
            boxShadow: "0 18px 46px rgba(239, 68, 68, 0.28)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: b1 ? 1 : 0,
            transform: `scale(${interpolate(s1, [0, 1], [0.68, 1])})`,
          }}
        >
          <div>
            <div style={{ fontFamily: "CascadiaCode, monospace", fontSize: 14, color: "#FCA5A5", fontWeight: 800 }}>
              HIT 01 · BLOCKED
            </div>
            <div style={{ fontSize: 48, fontWeight: 900, color: "#FFFFFF", marginTop: 4 }}>果断拉黑</div>
          </div>
          <ClaudeMascot size={78} mood="banned" />
        </div>

        <div
          style={{
            width: 456,
            padding: "26px 32px",
            borderRadius: 22,
            backgroundColor: "#1C1612",
            border: "2.5px solid #F97316",
            boxShadow: "0 18px 46px rgba(249, 115, 22, 0.28)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: b2 ? 1 : 0,
            transform: `scale(${interpolate(s2, [0, 1], [0.68, 1])})`,
          }}
        >
          <div>
            <div style={{ fontFamily: "CascadiaCode, monospace", fontSize: 14, color: "#FDBA74", fontWeight: 800 }}>
              HIT 02 · UNSUBSCRIBED
            </div>
            <div style={{ fontSize: 48, fontWeight: 900, color: "#FFFFFF", marginTop: 4 }}>不奉陪！</div>
          </div>
          <DevMascot size={78} mood="rage" />
        </div>
      </div>

      {b3 && (
        <div
          style={{
            width: 944,
            padding: "28px 40px",
            borderRadius: 24,
            background: "linear-gradient(90deg, #DC2626 0%, #EA580C 52%, #D97706 100%)",
            boxShadow: "0 24px 64px rgba(220, 38, 38, 0.45)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `scale(${interpolate(s3, [0, 1], [0.76, 1])})`,
          }}
        >
          <div>
            <div style={{ fontFamily: "CascadiaCode, monospace", fontSize: 16, fontWeight: 800, color: "#FEF3C7" }}>
              🌙 🚚 PACKING CODE.ZIP · YOU ARE FIRED!
            </div>
            <div style={{ fontSize: 58, fontWeight: 900, color: "#FFFFFF", marginTop: 4 }}>
              连夜搬家把你炒！
            </div>
          </div>
          <StampBadge
            text="把你炒了"
            subtext="FIRED!"
            color="#FFFFFF"
            bg="rgba(0,0,0,0.28)"
            rotate={-10}
            frame={frame}
            fps={FPS}
            delay={476}
            fontSize={32}
          />
        </div>
      )}
    </AbsoluteFill>
  );
};
