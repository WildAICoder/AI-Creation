import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { FONT_MONO, FONT_SANS, FONT_SERIF } from "../../fonts";
import { EASE, Sparkle, tw } from "./kit";

/**
 * 100% Pure-Code Cinematic Redesign for Cuts 02 - 03 (11.3s -> 21.1s):
 * - Cut 02 (11.3s - 16.6s): HalfwayLifeScene
 *   "它说 / 大多数人活到一半 / 才会突然反应过来"
 *   Twilight-to-amber panoramic ocean bridge (0 -> 50% -> 100%), lone traveler reaching
 *   the glowing 50% milestone arch beneath a clean semicircular brass astrolabe gauge
 *   (zero needle intersecting text!), then pausing & turning back as a soft shockwave
 *   ripples across the water illuminating the spent half of life.
 *
 * - Cut 03 (16.6s - 21.1s): StationWaitingScene
 *   Beat A (16.6s - 18.85s): "我们根本不是在过日子"
 *   Rainy evening train station where a warm golden express train ("生活 · NOW") streaks
 *   past full of glowing window silhouettes while our commuter stares down at their watch.
 *   Beat B (18.85s - 21.1s): "我们一直在等日子"
 *   Camera pushes onto the real hanging station split-flap board suspended from the
 *   vaulted ceiling above a lone traveler seated on a bench beneath a warm lamp cone,
 *   flipping "过 日 子" -> "等 日 子" ("DELAYED · 无限期候车").
 */

/* =====================================================================
 * CUT 02 (11.3s - 16.6s): 人生走到一半 —— 暮海长桥与半圆黄铜星盘
 * ===================================================================== */
export const HalfwayLifeScene: React.FC<{ ls: number; frame: number }> = ({ ls, frame }) => {
  // Audio cues (relative to 11.3s):
  // 0.18s "它说" | 1.70s "大多数人活到一半" | 3.40s "才会突然反应过来"
  // Keep gauge sweeping visibly through 13.6s (~41%) and locking cleanly at 50% right on ~14.7s!
  const sweep = tw(ls, 0.35, 3.35, 0.12, 0.5, Easing.bezier(0.28, 0.65, 0.38, 1));
  const react = tw(ls, 3.38, 3.92, 0, 1, EASE.out);
  const sinceReact = Math.max(0, ls - 3.38);
  const ripple1 = sinceReact > 0 ? Math.max(0, 1 - sinceReact / 1.45) : 0;
  const ripple2 = sinceReact > 0.22 ? Math.max(0, 1 - (sinceReact - 0.22) / 1.55) : 0;

  // Subtle camera push-in on realization ("才会突然反应过来")
  const camScale = interpolate(ls, [0, 3.2, 5.3], [1.0, 1.025, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.2, 0.85, 0.35, 1),
  });
  const camY = interpolate(ls, [3.2, 5.3], [0, -14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Traveler walks from x=520 -> x=960 (50% milestone), pauses & looks back after 3.38s
  const walkK = tw(ls, 0.0, 3.35, 0, 1, Easing.bezier(0.28, 0.65, 0.38, 1));
  const walkerX = 520 + walkK * 440;
  const walkerY = 668;
  const walking = ls < 3.32;
  const stride = walking ? Math.sin(frame * 0.22) : 0;
  const lookBack = react > 0.25;

  // Past life percentage readout (18% -> 50%)
  const pct = Math.round(sweep * 100);
  const ageYears = Math.round(sweep * 80); // gentle poetic anchor: 14 -> 40岁

  // Semicircular brass chronometer dial coordinates (positioned cleanly in upper sky!)
  const cx = 960;
  const cy = 382;
  const dialR = 232;
  // Sweep left (0%, 180deg) -> top (50%, 90deg = ZENITH!) -> right (100%, 0deg)
  const zenithRatio = sweep; // 0.18 -> 0.50 (straight up!)
  const needleAngleDeg = -90 + zenithRatio * 180; // -90deg (left) -> 0deg (straight up = 50%!)
  const pointerRad = ((180 - zenithRatio * 180) * Math.PI) / 180; // PI -> PI/2
  const arcEndX = cx + Math.cos(pointerRad) * dialR;
  const arcEndY = cy - Math.sin(pointerRad) * dialR;

  // Clean pastel glow shift when realizing halfway
  const warmth = 0.28 + react * 0.42;

  return (
    <AbsoluteFill style={{ backgroundColor: "#080D1B", overflow: "hidden" }}>
      <svg
        viewBox="0 0 1920 1080"
        style={{
          width: "100%",
          height: "100%",
          scale: `${camScale}`,
          translate: `0px ${camY}px`,
        }}
      >
        <defs>
          {/* Deep indigo twilight sky warming softly into golden horizon */}
          <linearGradient id="hw_sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#070C1B" />
            <stop offset="32%" stopColor="#121E3A" />
            <stop offset="56%" stopColor="#2A2F4F" />
            <stop offset="72%" stopColor={react > 0.2 ? "#6E4A4B" : "#4E3A4A"} />
            <stop offset="82%" stopColor={react > 0.2 ? "#D48852" : "#9E6444"} />
            <stop offset="100%" stopColor="#141828" />
          </linearGradient>

          {/* Warm solar horizon haze centered right behind the 50% milestone */}
          <radialGradient id="hw_horizon_glow" cx="50%" cy="62%" r="48%">
            <stop offset="0%" stopColor="#FFD896" stopOpacity={0.38 + react * 0.24} />
            <stop offset="36%" stopColor="#E48852" stopOpacity={0.18 + react * 0.14} />
            <stop offset="75%" stopColor="#3B3A68" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#0B1224" stopOpacity="0" />
          </radialGradient>

          {/* Calm mirror-sea gradient */}
          <linearGradient id="hw_sea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={react > 0.2 ? "#8D5642" : "#513946"} />
            <stop offset="22%" stopColor="#202840" />
            <stop offset="65%" stopColor="#0D1426" />
            <stop offset="100%" stopColor="#060A14" />
          </linearGradient>

          {/* Past spent bridge warm gold trail vs unlived cool blue-slate future */}
          <linearGradient id="hw_bridge_past" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#5C4026" stopOpacity="0.35" />
            <stop offset="60%" stopColor="#D89A4E" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#FFE1A0" stopOpacity="0.98" />
          </linearGradient>
          <linearGradient id="hw_bridge_future" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#90B0E0" stopOpacity="0.5" />
            <stop offset="55%" stopColor="#3A4C72" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#1B2642" stopOpacity="0.08" />
          </linearGradient>

          {/* Dial brass stroke & glow */}
          <linearGradient id="hw_brass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF0C8" />
            <stop offset="50%" stopColor="#E6B263" />
            <stop offset="100%" stopColor="#9C6B2C" />
          </linearGradient>
          <radialGradient id="hw_arch_bloom" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFE4A8" stopOpacity={0.58 + react * 0.28} />
            <stop offset="55%" stopColor="#F0A84E" stopOpacity={0.18 + react * 0.12} />
            <stop offset="100%" stopColor="#F0A84E" stopOpacity="0" />
          </radialGradient>

          <filter id="hw_glow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="8" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="hw_soft" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="16" />
          </filter>
          <radialGradient id="hw_sun_disc" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF6DC" stopOpacity="0.88" />
            <stop offset="45%" stopColor="#F8BE70" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F8BE70" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="hw_sub_fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#050811" stopOpacity="0" />
            <stop offset="100%" stopColor="#050811" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        {/* Full-bleed twilight sky & atmospheric dusk glow */}
        <rect width="1920" height="1080" fill="url(#hw_sky)" />
        <rect width="1920" height="1080" fill="url(#hw_horizon_glow)" />

        {/* Subtle twinkling stars in upper sky */}
        {Array.from({ length: 46 }, (_, i) => {
          const sx = (i * 197 + 41) % 1920;
          const sy = (i * 89 + 24) % 390;
          const twk = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(frame * 0.04 + i * 1.7));
          return (
            <circle
              key={`st_${i}`}
              cx={sx}
              cy={sy}
              r={i % 6 === 0 ? 2.1 : 1.2}
              fill={i % 4 === 0 ? "#FFE8C2" : "#DCEAFF"}
              opacity={twk * 0.72}
            />
          );
        })}

        {/* Layered soft twilight cloud strata */}
        {[
          { y: 465, w: 680, h: 36, x: 180 + Math.sin(ls * 0.14) * 14, op: 0.18, c: "#C98D74" },
          { y: 505, w: 820, h: 42, x: 1020 - Math.sin(ls * 0.12) * 18, op: 0.16, c: "#B87E78" },
          { y: 552, w: 940, h: 30, x: 480 + Math.sin(ls * 0.1) * 12, op: 0.2, c: "#E8A472" },
        ].map((cl, ci) => (
          <ellipse key={ci} cx={cl.x} cy={cl.y} rx={cl.w / 2} ry={cl.h} fill={cl.c} opacity={cl.op} filter="url(#hw_soft)" />
        ))}

        {/* Distant layered misty mountain ridges flanking the open ocean gap */}
        <path
          d="M -20 676 Q 190 545 430 618 Q 620 580 780 658 L 1140 658 Q 1340 568 1580 622 Q 1780 565 1940 648 L 1940 688 L -20 688 Z"
          fill="#1B213A"
          opacity="0.72"
        />
        <path
          d="M -20 682 Q 150 612 370 654 Q 530 638 690 678 L 1220 678 Q 1440 622 1690 658 Q 1840 630 1940 672 L 1940 692 L -20 692 Z"
          fill="#12162A"
          opacity="0.86"
        />

        {/* Soft setting sun hovering low on horizon behind the 50% milestone */}
        <circle cx={960} cy={656} r={145 + react * 30} fill="url(#hw_sun_disc)" opacity={0.48 + warmth * 0.28} />

        {/* === EXQUISITE SEMICIRCULAR BRASS ASTROLABE GAUGE (Upper Sky — ZERO needle over text!) === */}
        <g opacity={0.94}>
          {/* Subtle translucent back dome */}
          <path
            d={`M ${cx - dialR - 36} ${cy} A ${dialR + 36} ${dialR + 36} 0 0 1 ${cx + dialR + 36} ${cy}`}
            fill="rgba(10, 16, 30, 0.22)"
            stroke="rgba(220, 200, 168, 0.14)"
            strokeWidth="1.5"
          />
          {/* Rotating delicate dashed inner gear ring (ambient watchmaker craft) */}
          <g transform={`rotate(${frame * 0.18} ${cx} ${cy})`} opacity="0.22">
            <circle cx={cx} cy={cy} r={dialR - 58} fill="none" stroke="#EBC282" strokeWidth="1" strokeDasharray="3 11" />
          </g>
          {/* Base full 180° arc track (unlived twilight blue) */}
          <path
            d={`M ${cx - dialR} ${cy} A ${dialR} ${dialR} 0 0 1 ${cx + dialR} ${cy}`}
            fill="none"
            stroke="rgba(165, 192, 235, 0.22)"
            strokeWidth="6"
            strokeLinecap="round"
          />
          {/* Crisp radial tick marks (0% to 100%, 40 delicate divisions) */}
          {Array.from({ length: 41 }, (_, i) => {
            const angDeg = 180 - (i / 40) * 180;
            const rad = (angDeg * Math.PI) / 180;
            const isMajor = i % 5 === 0;
            const isMid = i === 20;
            const rIn = isMid ? dialR - 34 : isMajor ? dialR - 22 : dialR - 11;
            const rOut = dialR + (isMid ? 12 : 4);
            const isLit = i / 40 <= zenithRatio + 0.002;
            return (
              <line
                key={`tk_${i}`}
                x1={cx + Math.cos(rad) * rIn}
                y1={cy - Math.sin(rad) * rIn}
                x2={cx + Math.cos(rad) * rOut}
                y2={cy - Math.sin(rad) * rOut}
                stroke={isMid && react > 0.15 ? "#FFE5B0" : isLit ? "#F6C87A" : "rgba(180,200,235,0.28)"}
                strokeWidth={isMid ? 4.5 : isMajor ? 2.5 : 1.2}
                strokeLinecap="round"
              />
            );
          })}
          {/* Growing illuminated brass arc up to current life progress (50% = exact top zenith!) */}
          <path
            d={`M ${cx - dialR} ${cy} A ${dialR} ${dialR} 0 0 1 ${arcEndX.toFixed(1)} ${arcEndY.toFixed(1)}`}
            fill="none"
            stroke="url(#hw_brass)"
            strokeWidth={7.5 + react * 2}
            strokeLinecap="round"
            filter="url(#hw_glow)"
          />
          {/* Subtle glowing bead riding the exact leading tip (never crosses center text!) */}
          <circle cx={arcEndX} cy={arcEndY} r={8 + react * 3} fill="#FFF2CE" filter="url(#hw_glow)" />
          <Sparkle x={cx} y={cy - dialR} r={26 * react} opacity={react} fill="#FFE9BA" />
          <Sparkle x={cx + 22} y={cy - dialR + 12} r={10 * react} opacity={react * 0.9} fill="#FFF5E0" rot={25} />

          {/* Tiny crisp endpoint labels flanking the semicircle */}
          <text x={cx - dialR - 18} y={cy + 26} textAnchor="end" fill="rgba(222,210,192,0.58)" fontFamily={FONT_MONO} fontSize="15" letterSpacing="2">
            0% 起点
          </text>
          <text x={cx + dialR + 18} y={cy + 26} textAnchor="start" fill="rgba(160,185,225,0.48)" fontFamily={FONT_MONO} fontSize="15" letterSpacing="2">
            100% 终点
          </text>
          <text
            x={cx}
            y={cy - dialR - 26}
            textAnchor="middle"
            fill={react > 0.2 ? "#FFE5B0" : "rgba(232,220,198,0.68)"}
            fontFamily={FONT_MONO}
            fontSize="16"
            fontWeight="700"
            letterSpacing="4"
          >
            {react > 0.2 ? "50% · 已走过一半" : "HALFWAY · 50%"}
          </text>

          {/* Clean uncluttered interior readout (NO needle ever crosses this!) */}
          <text
            x={cx}
            y={cy - 44}
            textAnchor="middle"
            fill={react > 0.2 ? "#FFE4AD" : "#F5F7FC"}
            fontFamily={FONT_MONO}
            fontSize="94"
            fontWeight="700"
            letterSpacing="-2"
            filter={react > 0.15 ? "url(#hw_glow)" : undefined}
          >
            {pct}%
          </text>
          <text
            x={cx}
            y={cy - 4}
            textAnchor="middle"
            fill={react > 0.2 ? "rgba(255,228,175,0.88)" : "rgba(205,218,242,0.64)"}
            fontFamily={FONT_SANS}
            fontSize="20"
            letterSpacing="5"
          >
            {react > 0.2 ? "突然回头 · 一生已过半" : `人生刻度 · 第 ${ageYears} 年`}
          </text>
          {/* Thin decorative hairline separating upper sky dial from lower ocean bridge */}
          <line
            x1={cx - 190}
            y1={cy + 20}
            x2={cx + 190}
            y2={cy + 20}
            stroke={react > 0.2 ? "rgba(255,214,142,0.48)" : "rgba(255,255,255,0.16)"}
            strokeWidth="1.5"
          />
          {/* Short elegant needle pointing upward from bottom hub without touching text */}
          <g transform={`rotate(${needleAngleDeg} ${cx} ${cy})`} opacity="0.28">
            <line x1={cx} y1={cy - 150} x2={cx} y2={cy - dialR + 6} stroke="#FFE2AA" strokeWidth="3" strokeLinecap="round" />
          </g>
        </g>

        {/* === CALM TWILIGHT SEA WITH SILKY FEATHERED REFLECTIONS === */}
        <rect x="0" y="676" width="1920" height="404" fill="url(#hw_sea)" />
        {/* Soft feathered golden shimmer pool beneath the 50% milestone arch */}
        <ellipse cx="960" cy="742" rx={310 + react * 75} ry={66} fill="url(#hw_sun_disc)" opacity={0.18 + react * 0.14} filter="url(#hw_soft)" />
        {/* Delicate organic horizontal shimmering horizon ripples (soft, not ladder bars) */}
        {Array.from({ length: 12 }, (_, i) => {
          const ry = 696 + i * 18;
          const rw = (90 + (12 - i) * 28) * (0.78 + 0.22 * Math.sin(frame * 0.04 + i * 1.9));
          return (
            <ellipse
              key={`rf_${i}`}
              cx={960 + Math.sin(frame * 0.025 + i * 1.3) * 26}
              cy={ry}
              rx={rw / 2}
              ry={1.6 + (i % 2) * 0.6}
              fill={i < 5 ? "#FFE0A8" : "#D49B6E"}
              opacity={(0.14 - i * 0.008) * (0.85 + react * 0.45)}
            />
          );
        })}

        {/* === REALIZATION SHOCKWAVE RIPPLES ACROSS THE 50% HORIZON === */}
        {ripple1 > 0.01 && (
          <ellipse
            cx={960}
            cy={676}
            rx={110 + (1 - ripple1) * 580}
            ry={16 + (1 - ripple1) * 58}
            fill="none"
            stroke="#FFE0A4"
            strokeWidth="3.2"
            opacity={ripple1 * 0.62}
          />
        )}
        {ripple2 > 0.01 && (
          <ellipse
            cx={960}
            cy={676}
            rx={80 + (1 - ripple2) * 460}
            ry={12 + (1 - ripple2) * 44}
            fill="none"
            stroke="#F4C072"
            strokeWidth="2"
            opacity={ripple2 * 0.42}
          />
        )}

        {/* === PANORAMIC LIFE BRIDGE (0% -> 50% -> 100%) === */}
        {/* Bridge shadow piers standing in water */}
        {[240, 480, 720, 960, 1200, 1440, 1680].map((px, pi) => (
          <g key={`pier_${pi}`} opacity={px <= 960 ? 0.8 : 0.45}>
            <rect x={px - 6} y={674} width={12} height={240} fill={px <= 960 ? "#18151C" : "#101628"} />
            {/* Faint vertical water reflection */}
            <rect
              x={px - 4}
              y={684}
              width={8}
              height={120}
              fill={px <= 960 ? "rgba(255,204,126,0.16)" : "rgba(120,150,210,0.08)"}
            />
          </g>
        ))}

        {/* Spent warm gold left half of the deck */}
        <rect x="0" y="666" width={walkerX} height="12" fill="url(#hw_bridge_past)" />
        {/* Future unlived cool twilight right half of the deck */}
        <rect x={walkerX} y="666" width={1920 - walkerX} height="10" fill="url(#hw_bridge_future)" />

        {/* Subtle glowing past-life streetlamps dotting the spent half */}
        {[240, 420, 600, 780].map((lx, li) => {
          const pastLit = walkerX > lx - 20;
          return (
            <g key={`lp_${li}`} opacity={pastLit ? 0.88 : 0.25}>
              <line x1={lx} y1={666} x2={lx} y2={610} stroke="#2B2428" strokeWidth="4" />
              <circle cx={lx} cy={608} r={22} fill="url(#hw_arch_bloom)" opacity={pastLit ? 0.6 : 0} />
              <circle cx={lx} cy={608} r={4.5} fill={pastLit ? "#FFE6AE" : "#5D6E94"} />
              {/* Tiny soft water reflection */}
              <ellipse cx={lx} cy={726} rx={12 + li * 2} ry={3} fill="#FFDCA0" opacity={pastLit ? 0.24 : 0} />
            </g>
          );
        })}

        {/* Dimmer unlit future lamps */}
        {[1140, 1320, 1500, 1680].map((lx, li) => (
          <g key={`lpf_${li}`} opacity={0.34 - li * 0.05}>
            <line x1={lx} y1={666} x2={lx} y2={610} stroke="#202B48" strokeWidth="3.5" />
            <circle cx={lx} cy={608} r={3.5} fill="#88A4D8" />
          </g>
        ))}

        {/* Small poetic memory markers floating softly along the already-lived left bridge */}
        {[
          { x: 265, label: "童年", op: 0.45 },
          { x: 455, label: "毕业", op: 0.56 },
          { x: 655, label: "奔波", op: 0.66 },
          { x: 830, label: "这一年", op: 0.78 },
        ].map((mk) => (
          <g key={mk.label} opacity={mk.op * (0.6 + react * 0.4)}>
            <circle cx={mk.x} cy={672} r="3.5" fill="#FFE6B2" />
            <text x={mk.x} y={704} textAnchor="middle" fill="rgba(248,224,182,0.82)" fontFamily={FONT_SANS} fontSize="15" letterSpacing="2">
              {mk.label}
            </text>
          </g>
        ))}

        {/* Iconic Golden 50% Midpoint Archway */}
        <g>
          <circle cx={960} cy={596} r={108 + react * 36} fill="url(#hw_arch_bloom)" opacity={0.55 + react * 0.4} />
          <path
            d="M 918 668 L 918 564 A 42 42 0 0 1 1002 564 L 1002 668"
            fill="none"
            stroke="url(#hw_brass)"
            strokeWidth="5"
            filter={react > 0.1 ? "url(#hw_glow)" : undefined}
          />
          <text
            x={960}
            y={712}
            textAnchor="middle"
            fill={react > 0.2 ? "#FFE5AA" : "rgba(242,216,168,0.82)"}
            fontFamily={FONT_MONO}
            fontSize="17"
            fontWeight="700"
            letterSpacing="3"
          >
            50% 站台
          </text>
        </g>

        {/* Subtle vertical dashed golden marker linking upper dial straight to the midpoint arch */}
        <line
          x1={960}
          y1={410}
          x2={960}
          y2={516}
          stroke="#FFE2A8"
          strokeWidth="1.5"
          strokeDasharray="4 8"
          opacity={0.22 + react * 0.45}
        />

        {/* === LONE HUMAN TRAVELER SILHOUETTE (Sculpted Overcoat & Tapered Scarf) === */}
        <g transform={`translate(${walkerX}, ${walkerY})`}>
          {/* Soft floor shadow */}
          <ellipse cx="0" cy="2" rx="22" ry="4.5" fill="#090C14" opacity="0.62" />
          {/* Tapered walking boots/legs */}
          <path
            d={`M -3 -30 L ${-6 + stride * 11} -2`}
            stroke="#151929"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          <path
            d={`M 3 -30 L ${6 - stride * 11} -2`}
            stroke="#151929"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          {/* Gently fluttering tapered amber scarf ribbon */}
          <path
            d={`M ${lookBack ? 3 : -3} -74 Q ${lookBack ? 20 : -20} ${-72 + Math.sin(frame * 0.14) * 4} ${lookBack ? 40 : -42} ${-63 + Math.cos(frame * 0.12) * 5} Q ${lookBack ? 22 : -22} ${-64 + Math.sin(frame * 0.14) * 4} ${lookBack ? 2 : -2} -68 Z`}
            fill="#EAA456"
            opacity="0.92"
          />
          {/* Sculpted warm-rim-lit trench coat silhouette */}
          <path
            d={`M -5 -78 Q -13 -75 -13 -64 L -18 -20 Q 0 -17 18 -20 L 13 -64 Q 13 -75 5 -78 Z`}
            fill="#1A2034"
            stroke="rgba(255,216,146,0.38)"
            strokeWidth="1.2"
          />
          {/* Subtle travel pack peeking behind back */}
          <path
            d={lookBack ? "M 8 -70 Q 17 -68 17 -56 L 16 -43 Q 11 -42 8 -44 Z" : "M -8 -70 Q -17 -68 -17 -56 L -16 -43 Q -11 -42 -8 -44 Z"}
            fill="#2B242F"
            stroke="rgba(255,204,132,0.2)"
            strokeWidth="1"
          />
          {/* Subtle neck & gracefully tilted head looking back over spent half */}
          <rect x="-3" y="-81" width="6" height="5" fill="#181C2E" />
          <ellipse cx={lookBack ? -3 : 1} cy="-89" rx="9.5" ry="10.5" fill="#181C2E" stroke="rgba(255,224,158,0.48)" strokeWidth="1.2" />
        </g>

        {/* Quiet golden floating dust motes */}
        {Array.from({ length: 24 }, (_, i) => {
          const dx = (i * 179 + 60) % 1840;
          const dy = 120 + ((i * 113 + frame * 0.25) % 680);
          return (
            <circle
              key={`dt_${i}`}
              cx={dx + Math.sin(frame * 0.02 + i) * 18}
              cy={dy}
              r={1.6 + (i % 3) * 1.1}
              fill={i % 2 === 0 ? "#FFE4AA" : "#A2C8FF"}
              opacity={0.25 + 0.35 * (0.5 + 0.5 * Math.sin(frame * 0.05 + i))}
            />
          );
        })}

        {/* Quiet subtle bottom darkening so subtitles stay razor-sharp */}
        <rect x="0" y="830" width="1920" height="250" fill="url(#hw_sub_fade)" opacity="0.9" />
      </svg>
    </AbsoluteFill>
  );
};

/* =====================================================================
 * CUT 03 (16.6s - 21.1s): 真实黄昏站台 —— "不是在过日子" → "一直在等日子"
 * Beat A (0 -> 2.25s): 一辆暖金发光列车「生活 · NOW」呼啸掠过，站台上的你低头看表错过
 * Beat B (2.25 -> 4.5s): 镜头推至真实悬吊在穹顶下的翻牌大屏，「过」机械翻成「等」
 * ===================================================================== */
export const StationWaitingScene: React.FC<{ ls: number; frame: number }> = ({ ls, frame }) => {
  // Audio cues (relative to 16.6s):
  // 0.12s "我们根本不是在过日子" | 2.32s "我们一直在等日子"
  const flipPhase = tw(ls, 2.15, 2.55, 0, 1, Easing.bezier(0.3, 0.85, 0.35, 1));
  const flipped = ls >= 2.34;
  const focusBoard = tw(ls, 1.85, 2.55, 0, 1, Easing.bezier(0.22, 1, 0.36, 1));
  const blinkLed = Math.floor(frame / 14) % 2 === 0;

  // Express train streaking left -> right behind commuter during Beat A ("过日子" rushes past!)
  const trainX = interpolate(ls, [0, 2.05], [-1600, 2100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Keep main split-flap board clear while train rushes past, then bring it smoothly into focus for Beat B!
  const boardReveal = tw(ls, 1.45, 2.1, 0, 1, Easing.bezier(0.22, 1, 0.36, 1));
  const beatASignOp = 1 - tw(ls, 1.4, 1.85, 0, 1, EASE.out);

  // Rain streaks gently falling outside open station arch
  const rainOn = 0.28;

  return (
    <AbsoluteFill style={{ backgroundColor: "#080B13", overflow: "hidden" }}>
      <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
        <defs>
          <linearGradient id="st_sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#091020" />
            <stop offset="52%" stopColor="#1B243B" />
            <stop offset="82%" stopColor="#463340" />
            <stop offset="100%" stopColor="#1A1822" />
          </linearGradient>
          <linearGradient id="st_ceiling" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0E121C" />
            <stop offset="100%" stopColor="#1B2130" />
          </linearGradient>
          <linearGradient id="st_floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#181C28" />
            <stop offset="40%" stopColor="#10141F" />
            <stop offset="100%" stopColor="#070910" />
          </linearGradient>
          <linearGradient id="st_lamp_cone" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FFE5B2" stopOpacity="0.34" />
            <stop offset="65%" stopColor="#E6A85C" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#E6A85C" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="st_train_body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2A3244" />
            <stop offset="55%" stopColor="#1D2230" />
            <stop offset="100%" stopColor="#10131C" />
          </linearGradient>
          <radialGradient id="st_bulb_glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF0CA" stopOpacity="0.82" />
            <stop offset="45%" stopColor="#F5B460" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#F5B460" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="st_board_face" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#252B39" />
            <stop offset="100%" stopColor="#11151E" />
          </linearGradient>
          <linearGradient id="st_sub_guard" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#05070D" stopOpacity="0" />
            <stop offset="100%" stopColor="#05070D" stopOpacity="0.92" />
          </linearGradient>
          <filter id="st_glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="8" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="st_halo_blur" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="30" />
          </filter>
          <radialGradient id="st_floor_glow_amber" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F5B45C" stopOpacity="0.24" />
            <stop offset="55%" stopColor="#F0A848" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#F0A848" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="st_floor_glow_green" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#6EE2AA" stopOpacity="0.2" />
            <stop offset="55%" stopColor="#44D18E" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#44D18E" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="st_pool_light" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFE8B6" stopOpacity="0.26" />
            <stop offset="52%" stopColor="#E6B066" stopOpacity="0.09" />
            <stop offset="100%" stopColor="#E6B066" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="st_phone_glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#C8F0FF" stopOpacity="0.7" />
            <stop offset="55%" stopColor="#7AD8FF" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#7AD8FF" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Distant evening city skyline visible through station arch */}
        <rect width="1920" height="1080" fill="url(#st_sky)" />
        {Array.from({ length: 22 }, (_, i) => {
          const bx = i * 94 - 20;
          const bh = 110 + ((i * 53) % 165);
          return (
            <g key={`bd_${i}`}>
              <rect x={bx} y={630 - bh} width={76} height={bh} fill="#101728" opacity="0.85" />
              {i % 3 === 0 && (
                <rect x={bx + 18} y={630 - bh + 28} width={10} height={8} fill="#F5C078" opacity="0.45" />
              )}
              {i % 2 === 1 && (
                <rect x={bx + 44} y={630 - bh + 52} width={8} height={8} fill="#9BC4FF" opacity="0.32" />
              )}
            </g>
          );
        })}

        {/* Diagonal fine evening drizzle outside arch */}
        <g opacity={rainOn}>
          {Array.from({ length: 34 }, (_, i) => {
            const rx = ((i * 137 + frame * 1.4) % 1920);
            const ry = ((i * 97 + frame * 11) % 660);
            return (
              <line
                key={`rn_${i}`}
                x1={rx}
                y1={ry}
                x2={rx - 10}
                y2={ry + 36}
                stroke="#B8CEEE"
                strokeWidth="1.1"
                opacity="0.4"
              />
            );
          })}
        </g>

        {/* === STATION ARCHITECTURE: Arched Ceiling, Structural Columns, Suspended Lamps === */}
        <path d="M 0 0 L 1920 0 L 1920 285 Q 960 185 0 285 Z" fill="url(#st_ceiling)" />
        {/* Recessed glowing ceiling light strips fading in perspective */}
        {[240, 620, 1300, 1680].map((lx, li) => (
          <g key={`cl_${li}`} opacity="0.72">
            <rect x={lx - 58} y={135 + (li === 1 || li === 2 ? 22 : 0)} width={116} height={8} rx="4" fill="#FFE6BA" />
            <ellipse cx={lx} cy={140 + (li === 1 || li === 2 ? 22 : 0)} rx="115" ry="26" fill="url(#st_bulb_glow)" opacity="0.48" />
          </g>
        ))}

        {/* Two Symmetrical Flanking Industrial Pendant Lamps (Motivated Warm Station Lighting!) */}
        {[292, 1628].map((lx, li) => (
          <g key={`pdl_${li}`}>
            <line x1={lx} y1="0" x2={lx} y2="270" stroke="#181D2B" strokeWidth="4" />
            <polygon points={`${lx - 14},270 ${lx + 14},270 ${lx + 38},294 ${lx - 38},294`} fill="#2A3042" stroke="rgba(255,216,154,0.28)" strokeWidth="1.2" />
            <ellipse cx={lx} cy="296" rx="18" ry="6" fill="#FFE9BC" />
            <polygon points={`${lx - 34},296 ${lx + 34},296 ${lx + 185},730 ${lx - 185},730`} fill="url(#st_lamp_cone)" opacity="0.52" />
          </g>
        ))}

        {/* Flanking industrial steel platform columns */}
        {[175, 1745].map((px, pi) => (
          <g key={`col_${pi}`}>
            <rect x={px - 22} y={110} width={44} height={630} fill="#141824" stroke="rgba(255,255,255,0.06)" strokeWidth="2" />
            <rect x={px - 30} y={110} width={60} height={18} rx="3" fill="#232A3C" />
            <rect x={px - 32} y={718} width={64} height={24} rx="4" fill="#1F2534" />
          </g>
        ))}

        {/* Steel platform railing behind tracks */}
        <line x1="0" y1="628" x2="1920" y2="628" stroke="#2D364A" strokeWidth="4" />
        {Array.from({ length: 24 }, (_, i) => (
          <line key={`rl_${i}`} x1={i * 84} y1={628} x2={i * 84} y2={676} stroke="#232A3C" strokeWidth="3" />
        ))}

        {/* === EXPRESS TRAIN "生活 · NOW" STREAKING PAST DURING BEAT A === */}
        {ls < 2.25 && (
          <g transform={`translate(${trainX}, 0)`} opacity={interpolate(ls, [1.68, 2.18], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
            {/* Long warm horizontal motion-blur bokeh streaks trailing across train */}
            <rect x="-420" y="476" width="2240" height="126" fill="rgba(255, 206, 128, 0.07)" />
            {/* Dark recessed undercarriage & wheels grounding train solidly behind platform edge */}
            <rect x="20" y="646" width="1720" height="32" fill="#0B0E17" />
            {[160, 320, 740, 900, 1320, 1480].map((whx, wi) => (
              <circle key={`wh_${wi}`} cx={whx} cy="662" r="14" fill="#1E2432" stroke="#363E52" strokeWidth="2.5" />
            ))}
            {/* Sleek train carriage shell */}
            <rect x="0" y="452" width="1760" height="198" rx="16" fill="url(#st_train_body)" stroke="rgba(255,220,160,0.22)" strokeWidth="2" />
            {/* Car-to-car dark articulated coupling seam (cleanly below nameplate!) */}
            <rect x="868" y="484" width="24" height="164" fill="#0A0D14" />
            {/* Signature glowing amber racing stripe */}
            <rect x="0" y="596" width="1760" height="8" fill="#F2B45A" filter="url(#st_glow)" />
            {/* Glowing warm train windows with natural connected human silhouettes (NO floating eyes!) */}
            {[82, 276, 470, 664, 922, 1116, 1310, 1504].map((wx, wi) => (
              <g key={`tw_${wi}`}>
                <rect x={wx} y={486} width={154} height={92} rx="11" fill="#FFE8B8" opacity="0.92" filter="url(#st_glow)" />
                {/* Natural connected silhouettes seated cleanly at the bottom window sill */}
                {wi % 3 === 0 ? (
                  <g fill="#5C3B24" opacity="0.62">
                    {/* Left passenger leaning in smiling */}
                    <path d={`M ${wx + 24} 578 L ${wx + 28} 548 Q ${wx + 32} 537 ${wx + 44} 537 L ${wx + 47} 528 Q ${wx + 47} 512 ${wx + 58} 512 Q ${wx + 69} 512 ${wx + 69} 526 Q ${wx + 69} 534 ${wx + 62} 537 Q ${wx + 70} 540 ${wx + 72} 578 Z`} />
                    {/* Right passenger silhouette with softly raised shoulder */}
                    <path d={`M ${wx + 92} 578 L ${wx + 95} 550 Q ${wx + 98} 540 ${wx + 106} 538 Q ${wx + 99} 533 ${wx + 99} 524 Q ${wx + 99} 513 ${wx + 111} 513 Q ${wx + 123} 513 ${wx + 122} 527 Q ${wx + 122} 535 ${wx + 116} 538 Q ${wx + 128} 542 ${wx + 132} 578 Z`} />
                  </g>
                ) : wi % 3 === 1 ? (
                  <g fill="#613D25" opacity="0.58">
                    {/* Passenger peacefully reading a book under warm cabin light */}
                    <path d={`M ${wx + 32} 578 L ${wx + 35} 548 Q ${wx + 40} 538 ${wx + 50} 537 Q ${wx + 44} 531 ${wx + 44} 522 Q ${wx + 44} 511 ${wx + 56} 511 Q ${wx + 68} 511 ${wx + 68} 524 Q ${wx + 68} 533 ${wx + 62} 537 Q ${wx + 76} 542 ${wx + 82} 578 Z`} />
                    <path d={`M ${wx + 78} 562 L ${wx + 98} 552 L ${wx + 102} 578 L ${wx + 74} 578 Z`} opacity="0.72" />
                    {/* Subtle warm hanging cabin hand-strap */}
                    <line x1={wx + 126} y1={486} x2={wx + 126} y2={514} stroke="#8D5D38" strokeWidth="2.5" opacity="0.45" />
                    <circle cx={wx + 126} cy={520} r="5.5" fill="none" stroke="#8D5D38" strokeWidth="2" opacity="0.45" />
                  </g>
                ) : (
                  <g fill="#664028" opacity="0.58">
                    {/* Quiet silhouette gazing out window alongside cozy cabin seatback */}
                    <path d={`M ${wx + 24} 578 L ${wx + 24} 532 Q ${wx + 24} 522 ${wx + 34} 522 L ${wx + 46} 522 L ${wx + 50} 578 Z`} opacity="0.34" />
                    <path d={`M ${wx + 78} 578 L ${wx + 82} 549 Q ${wx + 88} 539 ${wx + 97} 538 Q ${wx + 91} 533 ${wx + 91} 523 Q ${wx + 91} 512 ${wx + 103} 512 Q ${wx + 115} 512 ${wx + 115} 525 Q ${wx + 115} 534 ${wx + 109} 538 Q ${wx + 122} 543 ${wx + 128} 578 Z`} />
                  </g>
                )}
                {/* Horizontal speed-blur light streak passing across glass */}
                <rect x={wx + 10} y={502 + (wi % 2) * 14} width={118} height={2.5} rx="2" fill="#FFFFFF" opacity="0.32" />
              </g>
            ))}
            {/* Train destination nameplate */}
            <rect x="650" y="458" width="440" height="22" rx="6" fill="#141822" />
            <text x="870" y="474" textAnchor="middle" fill="#FFE2A8" fontFamily={FONT_MONO} fontSize="13" fontWeight="700" letterSpacing="4">
              EXPRESS · 过日子 · NOW
            </text>
            {/* Bright headlight cone at front right */}
            <polygon points="1760,545 1980,470 1980,645 1760,610" fill="rgba(255,235,180,0.22)" />
          </g>
        )}

        {/* Wet Terrazzo Platform Floor with Feathered Radial Golden Reflections */}
        <rect x="0" y="676" width="1920" height="404" fill="url(#st_floor)" />
        {/* Warm yellow tactile safety strip */}
        <rect x="0" y="676" width="1920" height="10" fill="#CFA14C" opacity="0.52" />
        {/* Soft feathered wet-floor reflections (ZERO hard oval edges!) */}
        <ellipse cx="960" cy="798" rx={480} ry={76} fill={flipped ? "url(#st_floor_glow_amber)" : "url(#st_floor_glow_green)"} />
        <ellipse cx="960" cy="778" rx={290} ry={46} fill="url(#st_pool_light)" opacity={0.78 + focusBoard * 0.22} />
        {/* Subtle vanishing floor tile joints */}
        {[240, 560, 960, 1360, 1680].map((fx, fi) => (
          <line key={`tj_${fi}`} x1={fx} y1="686" x2={960 + (fx - 960) * 1.65} y2="1080" stroke="rgba(255,255,255,0.04)" strokeWidth="2" />
        ))}

        {/* Compact elevated platform sign visible during Beat A while train rushes unobstructed below */}
        {beatASignOp > 0.01 && (
          <g opacity={beatASignOp}>
            <rect x="740" y="198" width="440" height="72" rx="14" fill="#131826" stroke="rgba(255,222,162,0.34)" strokeWidth="2" />
            <text x="960" y="232" textAnchor="middle" fill="#FFE2A8" fontFamily={FONT_SANS} fontSize="22" fontWeight="600" letterSpacing="4">
              过日子 · 正在驶过
            </text>
            <text x="960" y="255" textAnchor="middle" fill="rgba(195,212,240,0.62)" fontFamily={FONT_MONO} fontSize="13" letterSpacing="3">
              PASSING BY · DO NOT MISS
            </text>
          </g>
        )}

        {/* === HANGING MECHANICAL SPLIT-FLAP BOARD (Mounted in Real Station Space!) === */}
        <g
          opacity={boardReveal}
          transform={`translate(0, ${(1 - boardReveal) * -36})`}
        >
        {/* Heavy dark steel suspension rods hanging from vaulted ceiling */}
        <rect x="520" y="0" width="12" height="260" fill="#181D2B" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
        <rect x="1388" y="0" width="12" height="260" fill="#181D2B" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

        {/* Seamless Gaussian-feathered glow bloom behind hanging board (NO sticker rect!) */}
        <rect
          x="430"
          y="224"
          width="1060"
          height="336"
          rx="28"
          fill={flipped ? "rgba(242,168,72,0.22)" : "rgba(68,209,142,0.16)"}
          filter="url(#st_halo_blur)"
        />

        {/* Outer Brushed Steel Board Housing */}
        <g transform={`translate(960, 392) scale(${0.92 + focusBoard * 0.08}) translate(-960, -392)`}>
          <rect
            x="420"
            y="214"
            width="1080"
            height="356"
            rx="22"
            fill="url(#st_board_face)"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="2.5"
          />
          {/* Tiny corner brass rivets for real hardware craft */}
          {[
            [442, 236],
            [1478, 236],
            [442, 548],
            [1478, 548],
          ].map(([rx, ry], ri) => (
            <circle key={ri} cx={rx} cy={ry} r="4.5" fill="#464E63" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
          ))}

          {/* Header Bar */}
          <text x="468" y="264" fill="rgba(195,212,240,0.62)" fontFamily={FONT_MONO} fontSize="18" letterSpacing="4">
            PLATFORM 01 · DEPARTURES
          </text>
          <circle
            cx="1264"
            cy="257"
            r="6.5"
            fill={flipped ? "#F2A848" : "#44D18E"}
            opacity={flipped && !blinkLed ? 0.35 : 1}
            filter="url(#st_glow)"
          />
          <text
            x="1282"
            y="264"
            fill={flipped ? "#F7C478" : "#70E8B0"}
            fontFamily={FONT_MONO}
            fontSize="18"
            fontWeight="700"
            letterSpacing="2"
          >
            {flipped ? "DELAYED · 候车中" : "BOARDING · 检票中"}
          </text>

          {/* 3 Iconic Mechanical Split-Flap Tiles ("过 日 子" -> "等 日 子") */}
          {["过", "日", "子"].map((baseCh, idx) => {
            const tileX = 594 + idx * 256;
            const tileY = 294;
            const tileW = 220;
            const tileH = 204;
            const ch = idx === 0 && flipped ? "等" : baseCh;
            const flipScaleY =
              idx === 0 && flipPhase > 0 && flipPhase < 1
                ? Math.max(0.06, Math.abs(Math.cos(flipPhase * Math.PI)))
                : 1;
            const tileCenterY = tileY + tileH / 2;

            return (
              <g key={idx}>
                {/* Deep inner mechanical recess */}
                <rect x={tileX} y={tileY} width={tileW} height={tileH} rx="14" fill="#07090F" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
                <g transform={`translate(0, ${tileCenterY}) scale(1, ${flipScaleY}) translate(0, ${-tileCenterY})`}>
                  <text
                    x={tileX + tileW / 2}
                    y={tileY + 144}
                    textAnchor="middle"
                    fill={idx === 0 && flipped ? "#F8C87A" : "#F2F5FC"}
                    fontFamily={FONT_SERIF}
                    fontSize="126"
                    fontWeight="700"
                    filter={idx === 0 && flipped ? "url(#st_glow)" : undefined}
                  >
                    {ch}
                  </text>
                </g>
                {/* Center mechanical hinge slit + tiny side axle pins */}
                <rect x={tileX} y={tileCenterY - 2} width={tileW} height={4} fill="#040508" />
                <rect x={tileX} y={tileCenterY + 2} width={tileW} height={1.2} fill="rgba(255,255,255,0.1)" />
                <rect x={tileX - 4} y={tileCenterY - 7} width={8} height={14} rx="2" fill="#3B4254" />
                <rect x={tileX + tileW - 4} y={tileCenterY - 7} width={8} height={14} rx="2" fill="#3B4254" />
              </g>
            );
          })}

          {/* Bottom Station Row */}
          <text x="468" y="538" fill="rgba(186,204,234,0.58)" fontFamily={FONT_MONO} fontSize="17" letterSpacing="2">
            {flipped ? "目的地：真正的生活" : "DESTINATION: REAL LIFE"}
          </text>
          <text
            x="1452"
            y="538"
            textAnchor="end"
            fill={flipped ? "rgba(248,196,120,0.78)" : "rgba(186,204,234,0.58)"}
            fontFamily={FONT_MONO}
            fontSize="17"
            letterSpacing="2"
          >
            {flipped ? "预计发车：以后再说 · --:--" : "EST. TIME: RIGHT NOW"}
          </text>
        </g>
        </g>

        {/* === FOREGROUND PLATFORM WAITING BENCH & LONE COMMUTER === */}
        <g transform="translate(960, 742)">
          {/* Wooden bench slats & dark iron legs */}
          <rect x="-152" y="-12" width="304" height="12" rx="3" fill="#4A3426" />
          <rect x="-152" y="-30" width="304" height="11" rx="3" fill="#3B291E" />
          <rect x="-132" y="-4" width="12" height="58" fill="#181C26" />
          <rect x="120" y="-4" width="12" height="58" fill="#181C26" />
          {/* Bench ground shadow */}
          <ellipse cx="0" cy="54" rx="170" ry="11" fill="#040508" opacity="0.65" />

          {/* Small waiting suitcase resting beside bench */}
          <rect x="46" y="12" width="52" height="40" rx="6" fill="#2A2F42" stroke="rgba(255,220,165,0.22)" strokeWidth="1.5" />
          <path d="M 62 12 L 62 4 L 82 4 L 82 12" fill="none" stroke="#6E7890" strokeWidth="3" />

          {/* Lone commuter silhouette seated waiting, coat sculpted & softly looking down at glowing phone */}
          <g transform="translate(-32, 0)">
            {/* Seated legs & boots */}
            <path d="M -8 -2 L -11 48 M 10 -2 L 12 48" stroke="#141825" strokeWidth="8.5" strokeLinecap="round" />
            {/* Natural sculpted overcoat shoulders & back */}
            <path
              d="M -6 -56 Q -20 -52 -21 -34 L -18 2 Q 0 5 18 2 L 21 -34 Q 20 -52 6 -56 Z"
              fill="#1C2236"
              stroke="rgba(255,222,162,0.34)"
              strokeWidth="1.3"
            />
            {/* Gently draped arm holding small phone in front */}
            <path d="M 14 -40 Q 22 -24 14 -16" fill="none" stroke="#222A40" strokeWidth="6" strokeLinecap="round" />
            {/* Neck & slightly bowed head watching phone */}
            <rect x="-3" y="-60" width="6" height="5" fill="#181C2E" />
            <ellipse cx="2" cy="-70" rx="11" ry="12" fill="#171B2C" stroke="rgba(255,224,164,0.42)" strokeWidth="1.3" transform="rotate(14 2 -70)" />
            {/* Soft cool phone glow illuminating lap/hands (natural tiny rectangle, not a bullseye!) */}
            <circle cx="15" cy="-18" r="22" fill="url(#st_phone_glow)" opacity={flipped ? 0.45 : 0.78} />
            <rect x="11" y="-22" width="8" height="12" rx="2" fill="#D8F4FF" transform="rotate(-18 15 -16)" opacity={flipped ? 0.65 : 0.92} />
          </g>
        </g>

        {/* Quiet subtitle safety fade at bottom edge */}
        <rect x="0" y="845" width="1920" height="235" fill="url(#st_sub_guard)" />
      </svg>
    </AbsoluteFill>
  );
};
