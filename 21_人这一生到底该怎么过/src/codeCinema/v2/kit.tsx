import React from "react";
import { Easing, interpolate } from "remotion";
import { FONT_MONO, FONT_SERIF } from "../../fonts";

type EaseFn = (t: number) => number;

export const EASE = {
  out: Easing.bezier(0.16, 1, 0.3, 1),
  inOut: Easing.bezier(0.65, 0, 0.35, 1),
  snap: Easing.bezier(0.34, 1.56, 0.64, 1),
  soft: Easing.bezier(0.22, 1, 0.36, 1),
  in: Easing.bezier(0.55, 0, 1, 0.45),
  linear: ((t: number) => t) as EaseFn,
};

/** Clamped tween from `a`..`b` (in localSec) to `from`..`to` */
export const tw = (
  ls: number,
  a: number,
  b: number,
  from = 0,
  to = 1,
  easing: EaseFn = EASE.out
): number =>
  interpolate(ls, [a, b], [from, to], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

/** Multi-keyframe tween: [[localSec, value], ...] */
export const keys = (
  ls: number,
  ks: [number, number][],
  easing: EaseFn = EASE.inOut
): number => {
  if (ls <= ks[0][0]) return ks[0][1];
  for (let i = 0; i < ks.length - 1; i++) {
    const [t0, v0] = ks[i];
    const [t1, v1] = ks[i + 1];
    if (ls <= t1) {
      const p = easing(Math.min(1, Math.max(0, (ls - t0) / Math.max(0.0001, t1 - t0))));
      return v0 + (v1 - v0) * p;
    }
  }
  return ks[ks.length - 1][1];
};

export const mix = (a: number, b: number, k: number): number => a + (b - a) * k;
export const clamp01 = (v: number): number => Math.min(1, Math.max(0, v));

/** Deterministic pseudo random 0..1 */
export const rnd = (i: number, salt = 1): number => {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** 4-point soft sparkle path centred on 0,0 */
export const starPath = (r: number, inner = 0.2): string =>
  `M 0 ${-r} Q ${r * inner} ${-r * inner} ${r} 0 Q ${r * inner} ${r * inner} 0 ${r} Q ${-r * inner} ${r * inner} ${-r} 0 Q ${-r * inner} ${-r * inner} 0 ${-r} Z`;

export const Sparkle: React.FC<{
  x: number;
  y: number;
  r: number;
  fill?: string;
  opacity?: number;
  rot?: number;
}> = ({ x, y, r, fill = "#FFF0C8", opacity = 1, rot = 0 }) => {
  if (r <= 0.2 || opacity <= 0.01) return null;
  return (
    <path
      d={starPath(r)}
      fill={fill}
      opacity={opacity}
      transform={`translate(${x} ${y}) rotate(${rot})`}
    />
  );
};

/** Small floating label chip (pill) used inside SVG scenes */
export const SvgChip: React.FC<{
  x: number;
  y: number;
  text: string;
  opacity?: number;
  size?: number;
  fg?: string;
  bg?: string;
  border?: string;
  weight?: number;
  mono?: boolean;
  padX?: number;
}> = ({
  x,
  y,
  text,
  opacity = 1,
  size = 30,
  fg = "#F8D8A6",
  bg = "rgba(10, 14, 24, 0.78)",
  border = "rgba(248, 200, 140, 0.45)",
  weight = 600,
  mono = false,
  padX = 26,
}) => {
  if (opacity <= 0.01) return null;
  const w = text.length * size * (mono ? 0.62 : 1.02) + padX * 2;
  const h = size + 26;
  return (
    <g opacity={opacity} transform={`translate(${x} ${y})`}>
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={h / 2}
        fill={bg}
        stroke={border}
        strokeWidth={1.6}
      />
      <text
        x={0}
        y={size * 0.36}
        textAnchor="middle"
        fill={fg}
        fontFamily={mono ? FONT_MONO : FONT_SERIF}
        fontSize={size}
        fontWeight={weight}
        letterSpacing={mono ? 2 : 3}
      >
        {text}
      </text>
    </g>
  );
};

/** Hand-drawn style outline title (SVG) */
export const SvgTitle: React.FC<{
  x: number;
  y: number;
  text: string;
  size?: number;
  fill?: string;
  opacity?: number;
  anchor?: "start" | "middle" | "end";
  weight?: number;
}> = ({ x, y, text, size = 30, fill = "#EAD9BD", opacity = 1, anchor = "middle", weight = 600 }) => {
  if (opacity <= 0.01) return null;
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fill={fill}
      opacity={opacity}
      fontFamily={FONT_SERIF}
      fontSize={size}
      fontWeight={weight}
      letterSpacing={4}
    >
      {text}
    </text>
  );
};
