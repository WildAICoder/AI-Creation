import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { sec, SUBTITLE_CUES } from "../data/timeline";
import { FONT_SANS } from "../fonts";

/**
 * Clean theatrical film subtitles:
 * - Strictly ONE short sentence/clause per cue
 * - Zero punctuation marks
 * - Crisp legibility over any photographic scene via soft bottom cinema scrim
 */
export const CinemaSubtitle: React.FC = () => {
  const frame = useCurrentFrame();

  const activeCue = SUBTITLE_CUES.find(
    (c) => frame >= sec(c.startSec) && frame <= sec(c.endSec)
  );

  if (!activeCue) {
    return null;
  }

  const startF = sec(activeCue.startSec);
  const endF = sec(activeCue.endSec);
  const duration = Math.max(8, endF - startF);
  const localFrame = frame - startF;

  const fadeInEnd = Math.min(7, Math.floor(duration * 0.25));
  const fadeOutStart = Math.max(fadeInEnd + 1, duration - 5);

  const opacity = interpolate(
    localFrame,
    [0, fadeInEnd, fadeOutStart, duration],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    }
  );

  const translateY = interpolate(localFrame, [0, fadeInEnd], [8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const renderText = () => {
    const { text, highlight } = activeCue;
    if (!highlight || !text.includes(highlight)) {
      return <span>{text}</span>;
    }
    const idx = text.indexOf(highlight);
    return (
      <>
        <span>{text.slice(0, idx)}</span>
        <span style={{ color: "#FFE0A3", fontWeight: 600 }}>{highlight}</span>
        <span>{text.slice(idx + highlight.length)}</span>
      </>
    );
  };

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* Soft cinematic bottom gradient */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 220,
          background:
            "linear-gradient(180deg, rgba(4, 6, 10, 0) 0%, rgba(4, 6, 10, 0.45) 55%, rgba(4, 6, 10, 0.82) 100%)",
          opacity,
        }}
      />

      {/* Centered Single-Line Movie Subtitle */}
      <div
        style={{
          position: "absolute",
          bottom: 54,
          left: 120,
          right: 120,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          opacity,
          translate: `0px ${translateY}px`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 44,
            fontWeight: 500,
            lineHeight: 1.35,
            letterSpacing: "0.08em",
            color: "rgba(255, 253, 248, 0.97)",
            whiteSpace: "nowrap",
            textShadow:
              "0 3px 16px rgba(0, 0, 0, 0.92), 0 1px 4px rgba(0, 0, 0, 0.98)",
          }}
        >
          {renderText()}
        </div>
      </div>
    </AbsoluteFill>
  );
};
