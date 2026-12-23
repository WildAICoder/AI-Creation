import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import { CinemaSubtitle } from "./cinema/CinemaSubtitle";
import { GptComputerShot } from "./cinema/GptComputerShot";
import { ScenesPart1 } from "./codeCinema/ScenesPart1";
import { ScenesPart2 } from "./codeCinema/ScenesPart2";
import { ScenesPart3 } from "./codeCinema/ScenesPart3";
import { TOTAL_FRAMES } from "./data/timeline";
import "./fonts";

export type LifeEssayProps = {
  readonly title: string;
};

const SubtleFilmFrame: React.FC = () => {
  const frame = useCurrentFrame();
  const progressPct = Math.min(100, Math.max(0, (frame / TOTAL_FRAMES) * 100));

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* Soft Cinematic Lens Corner Vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 60%, rgba(4, 6, 12, 0.42) 100%)",
        }}
      />
      {/* Whisper-Thin Bottom Film Progress Line */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 3,
          backgroundColor: "rgba(255, 255, 255, 0.08)",
        }}
      >
        <div
          style={{
            width: `${progressPct}%`,
            height: "100%",
            background: "linear-gradient(90deg, rgba(175, 204, 255, 0.65), rgba(255, 212, 146, 0.88))",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

export const LifeEssayVideo: React.FC<LifeEssayProps> = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#05070D" }}>
      {/* Master Suno Voiceover + Felt Piano Audio */}
      <Audio src={staticFile("audio.mp3")} />

      {/* Opening Realistic Glowing GPT-6.3 Computer Screen (0:00 -> 11.3s) */}
      <GptComputerShot mode="opening" startSec={0} endSec={11.3} />

      {/* 37 Rapid-Cut 100% Pure-Code Realistic 16:9 Scenes */}
      <ScenesPart1 />
      <ScenesPart2 />
      <ScenesPart3 />

      {/* Full-Circle Closing Realistic GPT-6.3 Computer Screen (4:00.8 -> 4:12.2) */}
      <GptComputerShot mode="closing" startSec={240.8} endSec={252.2} />

      {/* Subtle Cinema Vignette & Progress Hairline */}
      <SubtleFilmFrame />

      {/* Crisp Zero-Punctuation Single-Clause Movie Subtitles */}
      <CinemaSubtitle />
    </AbsoluteFill>
  );
};
