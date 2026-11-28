import React from "react";
import { AbsoluteFill, interpolate, spring } from "remotion";
import { ClaudeMascot, DevMascot, GeminiStar } from "../components/Mascots";
import { StampBadge } from "../components/StampBadge";
import { FPS } from "../theme";

/**
 * Scene 5 (765..882):
 * Half 1 (765..825): 哎呀欢迎新逃犯 -> Warm Cream reception tearing off striped "逃犯" tag with official Gemini welcome!
 * Half 2 (825..882): 怎么现在才上岸 -> Literal animated boat rowing from dark-red 封号苦海 onto sunny 吉米乃上岸码头!
 */
export const V2Scene5Harbor: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 765;
  const pop = spring({ frame: Math.max(0, local), fps: FPS, config: { damping: 14, stiffness: 230 } });
  const boatProgress = interpolate(frame, [816, 868], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const boatX = interpolate(boatProgress, [0, 1], [55, 295]);
  const boatBob = Math.sin(local * 0.28) * 5;

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        paddingBottom: 60,
        gap: 36,
      }}
    >
      {/* Left: Warm Welcome Desk (哎呀欢迎新逃犯) */}
      <div
        style={{
          width: 530,
          padding: "34px 36px",
          borderRadius: 26,
          backgroundColor: "#FFFFFF",
          border: "2px solid rgba(26, 29, 36, 0.1)",
          boxShadow: "0 24px 60px rgba(26, 29, 36, 0.09)",
          transform: `translateY(${interpolate(pop, [0, 1], [28, 0])}px)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <GeminiStar size={78} framed />
          <div>
            <div style={{ fontFamily: "CascadiaCode, monospace", fontSize: 14, color: "#4285F4", fontWeight: 800 }}>
              GEMINI HARBOR RECEPTION
            </div>
            <div style={{ fontSize: 36, fontWeight: 900, color: "#1A1D24", marginTop: 2 }}>
              哎呀，欢迎新逃犯~
            </div>
          </div>
        </div>

        {/* Striped Fugitive Tag -> Replaced by VIP Free Pass */}
        <div style={{ marginTop: 24, display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              flex: 1,
              padding: "14px 18px",
              borderRadius: 14,
              background: "repeating-linear-gradient(-45deg, #1E293B, #1E293B 10px, #334155 10px, #334155 20px)",
              color: "#FCA5A5",
              fontSize: 20,
              fontWeight: 900,
              textAlign: "center",
              textDecoration: "line-through",
              opacity: 0.72,
            }}
          >
            克劳德逃犯 #99999
          </div>
          <span style={{ fontSize: 28, fontWeight: 900, color: "#4285F4" }}>➜</span>
          <div
            style={{
              flex: 1,
              padding: "14px 18px",
              borderRadius: 14,
              background: "linear-gradient(90deg, #4285F4, #9B72CB)",
              color: "#FFFFFF",
              fontSize: 20,
              fontWeight: 900,
              textAlign: "center",
            }}
          >
            ✦ 吉米乃贵宾
          </div>
        </div>
      </div>

      {/* Right: Literal Sea-to-Shore Harbor Scene (怎么现在才上岸) */}
      <div
        style={{
          position: "relative",
          width: 470,
          height: 292,
          borderRadius: 26,
          background: "linear-gradient(180deg, #E0F2FE 0%, #BAE6FD 56%, #0284C7 56%, #0369A1 100%)",
          border: "2px solid rgba(66, 133, 244, 0.35)",
          boxShadow: "0 24px 60px rgba(3, 105, 161, 0.18)",
          overflow: "hidden",
          transform: `translateY(${interpolate(pop, [0, 1], [36, 0])}px)`,
        }}
      >
        <div style={{ position: "absolute", top: 18, left: 24, fontSize: 24, fontWeight: 900, color: "#0F172A" }}>
          ⚓ 怎么现在才上岸？
        </div>

        {/* Left stormy label */}
        <div
          style={{
            position: "absolute",
            bottom: 18,
            left: 20,
            padding: "4px 12px",
            borderRadius: 999,
            backgroundColor: "rgba(239, 68, 68, 0.9)",
            color: "#FFF",
            fontSize: 13,
            fontWeight: 800,
          }}
        >
          封号苦海
        </div>

        {/* Sunny Golden Shore on Right */}
        <div
          style={{
            position: "absolute",
            right: 0,
            bottom: 0,
            width: 175,
            height: 152,
            borderTopLeftRadius: 72,
            background: "linear-gradient(180deg, #FDE68A 0%, #F59E0B 100%)",
            borderTop: "4px solid #FFFBEB",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            paddingTop: 18,
          }}
        >
          <GeminiStar size={48} glow={false} />
          <span style={{ fontSize: 16, fontWeight: 900, color: "#78350F", marginTop: 4 }}>吉米乃码头</span>
        </div>

        {/* Animated Boat + Dev Mascot Rowing Ashore! */}
        <div
          style={{
            position: "absolute",
            left: boatX,
            bottom: 92 + boatBob,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <DevMascot size={58} mood="joy" />
          <div
            style={{
              marginTop: -8,
              width: 82,
              height: 24,
              borderRadius: "6px 6px 24px 24px",
              backgroundColor: "#1E293B",
              border: "2px solid #F8FAFC",
            }}
          />
        </div>

        <div style={{ position: "absolute", top: 56, right: 20 }}>
          <StampBadge
            text="成功上岸"
            subtext="SAFE SHORE"
            color="#059669"
            bg="rgba(255,255,255,0.9)"
            rotate={-10}
            frame={frame}
            fps={FPS}
            delay={846}
            fontSize={24}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 6 (882..1002):
 * Half 1 (882..942): 昨天群主刚一喊 -> Megaphone Group Owner alert pops big
 * Half 2 (942..1002): 全群早就把家搬 -> Visual migration bridge from empty Claude (0人) -> packed Gemini (499人) with moving boxes!
 */
export const V2Scene6Group: React.FC<{ frame: number }> = ({ frame }) => {
  const ownerPop = spring({ frame: Math.max(0, frame - 882), fps: FPS, config: { damping: 13, stiffness: 260 } });
  const moving = frame >= 936;
  const localMove = Math.max(0, frame - 936);

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        paddingBottom: 58,
        gap: 24,
      }}
    >
      {/* Top: 昨天群主刚一喊 */}
      <div
        style={{
          width: 1000,
          padding: "22px 32px",
          borderRadius: 22,
          background: "linear-gradient(90deg, #1D4ED8 0%, #4285F4 45%, #9B72CB 100%)",
          color: "#FFFFFF",
          boxShadow: "0 20px 50px rgba(66, 133, 244, 0.25)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          transform: `scale(${interpolate(ownerPop, [0, 1], [0.82, 1])})`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span style={{ fontSize: 44 }}>📢</span>
          <div>
            <div style={{ fontSize: 15, fontWeight: 800, color: "#DBEAFE" }}>👑 群主 · 昨天 23:40 @所有人</div>
            <div style={{ fontSize: 32, fontWeight: 900, marginTop: 2 }}>
              “全体撤离克劳德！立刻搬家去吉米乃！”
            </div>
          </div>
        </div>
        <span style={{ padding: "8px 18px", borderRadius: 999, backgroundColor: "#FBBF24", color: "#111827", fontSize: 18, fontWeight: 900 }}>
          +499 已收到
        </span>
      </div>

      {/* Bottom: Visual Migration Bridge (全群早就把家搬) */}
      <div
        style={{
          position: "relative",
          width: 1000,
          padding: "28px 34px",
          borderRadius: 24,
          backgroundColor: "#FFFFFF",
          border: "1.5px solid rgba(66, 133, 244, 0.22)",
          boxShadow: "0 20px 54px rgba(15, 23, 42, 0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
        }}
      >
        {/* Left: Empty Claude Ghost Town */}
        <div style={{ width: 230, display: "flex", flexDirection: "column", alignItems: "center", gap: 8, opacity: 0.65 }}>
          <ClaudeMascot size={82} mood="banned" />
          <div style={{ fontSize: 20, fontWeight: 900, color: "#64748B" }}>克劳德旧群</div>
          <div style={{ fontFamily: "CascadiaCode, monospace", fontSize: 16, fontWeight: 800, color: "#EF4444" }}>
            在线: 0 人 (已搬空)
          </div>
        </div>

        {/* Center Highway with Animated Moving Boxes & Avatars */}
        <div
          style={{
            position: "relative",
            flex: 1,
            height: 130,
            borderRadius: 18,
            backgroundColor: "#F1F5F9",
            border: "2px dashed #93C5FD",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
          }}
        >
          {[0, 1, 2, 3].map((i) => {
            const x = moving ? ((localMove * 10 + i * 130) % 520) - 60 : 30 + i * 95;
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: x,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <span style={{ fontSize: 34 }}>📦</span>
                <span style={{ fontSize: 14, fontWeight: 900, color: "#2563EB", whiteSpace: "nowrap" }}>+1 搬家</span>
              </div>
            );
          })}
        </div>

        {/* Right: Packed Gemini New Home */}
        <div style={{ width: 240, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <GeminiStar size={84} framed />
          <div style={{ fontSize: 22, fontWeight: 900, color: "#1E293B" }}>吉米乃新家</div>
          <div
            style={{
              padding: "4px 14px",
              borderRadius: 999,
              backgroundColor: "#DCFCE7",
              color: "#15803D",
              fontFamily: "CascadiaCode, monospace",
              fontSize: 16,
              fontWeight: 900,
            }}
          >
            已入住 499/500 ✓
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 7 (1002..1119):
 * Half 1 (1002..1062): 不用天天写申诉 -> Appeal docs dropping into Trash Bin 🗑️
 * Half 2 (1062..1119): 代码贴上接着干 -> Glowing Ctrl+V drops into authentic Gemini Code Canvas streaming at 188 tok/s!
 */
export const V2Scene7Code: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 1002;
  const dropY = interpolate(frame, [1006, 1042], [-18, 92], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const dropped = frame >= 1042;
  const pasted = frame >= 1062;
  const pastePop = spring({ frame: Math.max(0, frame - 1062), fps: FPS, config: { damping: 12, stiffness: 270 } });

  const codeLines = [
    "// Ctrl+V 直接把半截代码贴进 Gemini",
    "export async function launchOnTime() {",
    "  const res = await gemini.fixAndShip(code);",
    "  return { status: '200 OK', speed: '188 t/s' };",
    "}",
  ];
  const visibleChars = pasted ? Math.floor((frame - 1062) * 4.5) : 0;
  const shownCode = codeLines.join("\n").slice(0, visibleChars);

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        paddingBottom: 60,
        gap: 36,
      }}
    >
      {/* Left: Appeal Letter Falling Into Trash Bin (不用天天写申诉) */}
      <div
        style={{
          position: "relative",
          width: 390,
          height: 368,
          padding: "24px",
          borderRadius: 24,
          backgroundColor: "rgba(24, 26, 40, 0.85)",
          border: "1.5px solid rgba(148, 163, 184, 0.25)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          overflow: "hidden",
        }}
      >
        <div style={{ fontFamily: "CascadiaCode, monospace", fontSize: 14, color: "#94A3B8", fontWeight: 800 }}>
          ❌ 告别千字申诉信
        </div>

        {/* Falling appeal paper */}
        <div
          style={{
            width: 240,
            padding: "14px 16px",
            borderRadius: 12,
            backgroundColor: "#E2E8F0",
            color: "#334155",
            fontSize: 14,
            fontWeight: 700,
            transform: `translateY(${dropY}px) rotate(${dropped ? 18 : -6}deg) scale(${dropped ? 0.62 : 1})`,
            opacity: dropped ? 0.35 : 1,
          }}
        >
          📄 申诉信_v9.docx
          <div style={{ fontSize: 12, color: "#64748B", marginTop: 4 }}>Dear Claude Support, please unban me...</div>
        </div>

        {/* Trash Bin */}
        <div
          style={{
            width: 240,
            padding: "16px 20px",
            borderRadius: 18,
            backgroundColor: "#1E293B",
            border: "2px solid #EF4444",
            textAlign: "center",
            zIndex: 4,
          }}
        >
          <span style={{ fontSize: 42 }}>🗑️</span>
          <div style={{ fontSize: 20, fontWeight: 900, color: "#FCA5A5", marginTop: 4 }}>
            {dropped ? "已清空 · 再也不写申诉" : "直接扔进垃圾桶"}
          </div>
        </div>
      </div>

      {/* Right: Authentic Gemini Code Workspace with Ctrl+V Drop (代码贴上接着干) */}
      <div
        style={{
          position: "relative",
          width: 620,
          height: 368,
          padding: "24px 28px",
          borderRadius: 24,
          backgroundColor: "#0F1429",
          border: pasted ? "2px solid #4285F4" : "1.5px solid rgba(66, 133, 244, 0.35)",
          boxShadow: pasted ? "0 24px 70px rgba(66, 133, 244, 0.32)" : "none",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <GeminiStar size={34} />
            <span style={{ fontFamily: "CascadiaCode, monospace", fontSize: 17, fontWeight: 800, color: "#FFFFFF" }}>
              Gemini Code Canvas
            </span>
          </div>
          {pasted && (
            <span
              style={{
                padding: "5px 14px",
                borderRadius: 999,
                background: "linear-gradient(90deg, #4285F4, #9B72CB)",
                color: "#FFF",
                fontFamily: "CascadiaCode, monospace",
                fontSize: 14,
                fontWeight: 900,
                transform: `scale(${interpolate(pastePop, [0, 1], [1.4, 1])})`,
              }}
            >
              ⌘V 代码已贴上 · 接着干!
            </span>
          )}
        </div>

        <pre
          style={{
            margin: "14px 0",
            fontFamily: "CascadiaCode, monospace",
            fontSize: 19,
            lineHeight: 1.65,
            color: "#93C5FD",
            whiteSpace: "pre-wrap",
            minHeight: 195,
          }}
        >
          {shownCode || "// 等待粘贴半截代码..."}
          {local % 12 < 7 ? "▊" : ""}
        </pre>

        <div style={{ height: 9, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.1)", overflow: "hidden" }}>
          <div
            style={{
              width: `${interpolate(frame, [1062, 1116], [8, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}%`,
              height: "100%",
              background: "linear-gradient(90deg, #4285F4, #9B72CB, #D96570)",
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 8 (1119..1236):
 * Half 1 (1119..1188): 你看旁边工位满 -> 6 glowing Gemini monitors light up seat-by-seat (6/6 坐满)
 * Half 2 (1188..1236): 全是熟人来作伴 -> Cheerful speech bubbles pop from familiar coworkers right as beat snaps back!
 */
export const V2Scene8Desks: React.FC<{ frame: number }> = ({ frame }) => {
  const friendsWave = frame >= 1188;
  const seats = [
    { label: "01 · 群主", bubble: "工位早给你留好了！", delay: 1122 },
    { label: "02 · 老王", bubble: "终于来啦哈哈！", delay: 1130 },
    { label: "03 · 小李", bubble: "真香警告 ✨", delay: 1138 },
    { label: "04 · 设计", bubble: "再也不怕封号啦", delay: 1146 },
    { label: "05 · 运维", bubble: "全组都在这儿呢", delay: 1154 },
    { label: "06 · 你的工位", bubble: "✦ 欢迎熟人归队！", delay: 1164, hero: true },
  ];

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        paddingBottom: 60,
        gap: 20,
      }}
    >
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 330px)", gap: 22 }}>
        {seats.map((s, idx) => {
          const p =
            frame >= s.delay
              ? spring({ frame: frame - s.delay, fps: FPS, config: { damping: 13, stiffness: 250 } })
              : 0;
          const bPop = friendsWave
            ? spring({ frame: Math.max(0, frame - 1188 - idx * 3), fps: FPS, config: { damping: 12, stiffness: 280 } })
            : 0;

          return (
            <div
              key={idx}
              style={{
                padding: "20px 22px",
                borderRadius: 20,
                backgroundColor: s.hero ? "#1E1B4B" : "#FFFFFF",
                border: s.hero ? "2.5px solid #4285F4" : "1.5px solid rgba(66, 133, 244, 0.22)",
                boxShadow: s.hero ? "0 20px 50px rgba(66, 133, 244, 0.35)" : "0 14px 36px rgba(15, 23, 42, 0.06)",
                display: "flex",
                flexDirection: "column",
                gap: 12,
                opacity: frame >= s.delay ? 1 : 0,
                transform: `scale(${interpolate(p, [0, 1], [0.76, 1])})`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <DevMascot size={54} mood="joy" />
                  <span style={{ fontSize: 21, fontWeight: 900, color: s.hero ? "#FFFFFF" : "#1E293B" }}>
                    {s.label}
                  </span>
                </div>
                <GeminiStar size={30} glow={false} />
              </div>

              <div
                style={{
                  padding: "8px 14px",
                  borderRadius: 12,
                  backgroundColor: friendsWave
                    ? s.hero
                      ? "rgba(66,133,244,0.35)"
                      : "#EEF2FF"
                    : s.hero
                      ? "rgba(255,255,255,0.08)"
                      : "#F1F5F9",
                  color: friendsWave ? (s.hero ? "#FFFFFF" : "#4338CA") : "#64748B",
                  fontSize: 16,
                  fontWeight: 800,
                  transform: `scale(${friendsWave ? interpolate(bPop, [0, 1], [0.85, 1]) : 1})`,
                }}
              >
                {friendsWave ? `💬 ${s.bubble}` : "💻 工位已坐满 · Gemini 运行中"}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
