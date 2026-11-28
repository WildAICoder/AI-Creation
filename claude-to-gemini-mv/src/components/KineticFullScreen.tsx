import React from "react";
import { AbsoluteFill, interpolate, spring } from "remotion";
import { FPS, getBeatPulse } from "../theme";

export interface KineticFullScreenProps {
  frame: number;
  startFrame: number;
  corners: [string, string, string, string];
  cornerDelays?: [number, number, number, number];
  tickerText: string;
  medallionBg?: string;
  medallionRing?: string;
  badgeText?: string;
  children: React.ReactNode;
}

/**
 * Iconic full-bleed Chorus pop centerpiece:
 * ONE tilted black diagonal ticker tape (-6deg), 4 giant bold corner characters
 * popping on staccato syllables, and a clean centered circular mascot medallion.
 */
export const KineticFullScreen: React.FC<KineticFullScreenProps> = ({
  frame,
  startFrame,
  corners,
  cornerDelays = [0, 8, 16, 24],
  tickerText,
  medallionBg = "rgba(15, 17, 26, 0.94)",
  medallionRing = "rgba(255, 255, 255, 0.92)",
  badgeText,
  children,
}) => {
  const local = frame - startFrame;
  const beatPulse = getBeatPulse(frame);
  const tickerX = -((local * 7) % 1400);

  const cornerPos: React.CSSProperties[] = [
    { top: 156, left: 78 },
    { top: 156, right: 78 },
    { bottom: 148, left: 78 },
    { bottom: 148, right: 78 },
  ];

  const medPop = spring({
    frame: Math.max(0, local),
    fps: FPS,
    config: { damping: 13, stiffness: 220, mass: 0.7 },
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* ONE tilted black diagonal ticker tape behind center medallion */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "-12%",
          width: "124%",
          height: 82,
          backgroundColor: "#0B0C10",
          borderTop: "2px solid rgba(255,255,255,0.22)",
          borderBottom: "2px solid rgba(255,255,255,0.22)",
          transform: "translateY(-50%) rotate(-6deg)",
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
          boxShadow: "0 16px 40px rgba(0,0,0,0.35)",
        }}
      >
        <div
          style={{
            display: "flex",
            whiteSpace: "nowrap",
            gap: 48,
            transform: `translateX(${tickerX}px)`,
            fontFamily: "CascadiaCode, NotoSansSC, sans-serif",
            fontSize: 30,
            fontWeight: 900,
            letterSpacing: "0.08em",
            color: "#FFFFFF",
          }}
        >
          {Array.from({ length: 8 }).map((_, idx) => (
            <span key={idx}>{tickerText}</span>
          ))}
        </div>
      </div>

      {/* 4 Giant Bold Corner Characters popping sequentially on staccato beats */}
      {corners.map((ch, i) => {
        const cLocal = local - cornerDelays[i];
        const pop =
          cLocal >= 0
            ? spring({
                frame: cLocal,
                fps: FPS,
                config: { damping: 12, stiffness: 290, mass: 0.55 },
              })
            : 0;
        const scale = interpolate(pop, [0, 1], [0.3, 1 + beatPulse * 0.06]);
        const opacity = cLocal >= 0 ? interpolate(cLocal, [0, 3], [0, 1], { extrapolateRight: "clamp" }) : 0;

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              ...cornerPos[i],
              fontSize: 176,
              fontWeight: 900,
              lineHeight: 1,
              color: "#FFFFFF",
              textShadow: "0 14px 36px rgba(0, 0, 0, 0.34)",
              transform: `scale(${scale})`,
              opacity,
              userSelect: "none",
            }}
          >
            {ch}
          </div>
        );
      })}

      {/* Clean Centered Circular Mascot Medallion */}
      <div
        style={{
          position: "absolute",
          top: "49%",
          left: "50%",
          transform: `translate(-50%, -50%) scale(${interpolate(medPop, [0, 1], [0.55, 1 + beatPulse * 0.055])})`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
        }}
      >
        <div
          style={{
            width: 286,
            height: 286,
            borderRadius: "50%",
            backgroundColor: medallionBg,
            border: `7px solid ${medallionRing}`,
            boxShadow: "0 24px 64px rgba(0, 0, 0, 0.42)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {children}
        </div>
        {badgeText && (
          <div
            style={{
              padding: "8px 22px",
              borderRadius: 999,
              backgroundColor: "#0B0C10",
              border: "2px solid rgba(255,255,255,0.28)",
              color: "#FFFFFF",
              fontSize: 22,
              fontWeight: 900,
              letterSpacing: "0.06em",
              boxShadow: "0 10px 26px rgba(0,0,0,0.35)",
            }}
          >
            {badgeText}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
