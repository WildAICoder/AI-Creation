import React, { useEffect, useRef } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { getPianoEnergy } from "../audioUtils";

/**
 * Pure-code out-of-focus night city bokeh & glass raindrops backdrop (zero external images).
 */
export const PureCodeNightBokeh: React.FC<{ warmDawn?: number }> = ({ warmDawn = 0 }) => {
  const frame = useCurrentFrame();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = 960;
    const h = 540;
    ctx.clearRect(0, 0, w, h);

    // Rich midnight -> dawn sky gradient
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    if (warmDawn > 0.3) {
      sky.addColorStop(0, "#0E1324");
      sky.addColorStop(0.55, "#282236");
      sky.addColorStop(0.85, "#6E433B");
      sky.addColorStop(1, "#18131A");
    } else {
      sky.addColorStop(0, "#050811");
      sky.addColorStop(0.55, "#0D1528");
      sky.addColorStop(1, "#070A13");
    }
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Soft distant city building silhouettes
    ctx.fillStyle = "rgba(6, 9, 16, 0.72)";
    const bldgs = [
      [30, 260, 75], [120, 210, 68], [210, 290, 90], [320, 195, 82],
      [430, 250, 100], [560, 200, 76], [660, 270, 92], [780, 185, 85], [875, 260, 75],
    ];
    for (const [bx, by, bw] of bldgs) {
      ctx.fillRect(bx, by, bw, h - by);
    }

    // Out-of-focus luminous circular bokeh orbs
    for (let i = 0; i < 34; i++) {
      const bx = ((i * 137 + 43) % (w - 80)) + 40;
      const by = ((i * 89 + 95) % (h - 140)) + 80;
      const r = 14 + (i % 5) * 9;
      const pulse = 0.65 + 0.35 * Math.sin(frame * 0.03 + i * 1.4);
      const isWarm = warmDawn > 0.3 || i % 2 === 0;
      const grad = ctx.createRadialGradient(bx, by, 1, bx, by, r);
      grad.addColorStop(0, isWarm ? `rgba(255, 202, 130, ${0.42 * pulse})` : `rgba(128, 178, 255, ${0.36 * pulse})`);
      grad.addColorStop(0.55, isWarm ? `rgba(235, 148, 72, ${0.14 * pulse})` : `rgba(82, 134, 240, ${0.12 * pulse})`);
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(bx, by, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle raindrops sliding down windowpane (night mode)
    if (warmDawn < 0.5) {
      ctx.strokeStyle = "rgba(195, 220, 255, 0.16)";
      ctx.lineWidth = 1.2;
      for (let i = 0; i < 28; i++) {
        const rx = ((i * 97 + 19) % w);
        const ry = ((frame * (1.8 + (i % 4) * 0.7) + i * 71) % (h + 60)) - 30;
        const len = 14 + (i % 4) * 10;
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - 3, ry + len);
        ctx.stroke();
      }
    }
  }, [frame, warmDawn]);

  return (
    <AbsoluteFill>
      <canvas
        ref={canvasRef}
        width={960}
        height={540}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    </AbsoluteFill>
  );
};

/**
 * Real-time procedural Canvas: Long-Exposure Night City Highway Light Trails & Lit Skyline
 */
export const ProceduralNightHighway: React.FC<{ globalFrame: number }> = ({ globalFrame }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = 1280;
    const h = 720;
    const horizonY = h * 0.5;
    const vpX = w * 0.5;

    // Deep midnight urban sky with subtle horizon haze
    const sky = ctx.createLinearGradient(0, 0, 0, horizonY + 30);
    sky.addColorStop(0, "#050812");
    sky.addColorStop(0.65, "#0F1930");
    sky.addColorStop(1, "#272338");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Warm atmospheric city horizon glow (soft, wide, natural)
    const cityGlow = ctx.createRadialGradient(vpX, horizonY, 20, vpX, horizonY, 540);
    cityGlow.addColorStop(0, "rgba(255, 174, 96, 0.32)");
    cityGlow.addColorStop(0.45, "rgba(175, 92, 92, 0.16)");
    cityGlow.addColorStop(1, "rgba(10, 14, 24, 0)");
    ctx.fillStyle = cityGlow;
    ctx.fillRect(0, 0, w, h);

    // Layered skyscraper skyline with lit office windows
    const buildings = [
      { x: 18, y: 120, bw: 92 }, { x: 122, y: 180, bw: 76 }, { x: 208, y: 95, bw: 108 },
      { x: 326, y: 165, bw: 86 }, { x: 422, y: 225, bw: 74 }, { x: 506, y: 270, bw: 62 },
      { x: 712, y: 265, bw: 66 }, { x: 788, y: 210, bw: 80 }, { x: 878, y: 155, bw: 94 },
      { x: 982, y: 105, bw: 106 }, { x: 1098, y: 175, bw: 84 }, { x: 1192, y: 130, bw: 88 },
    ];
    for (let bi = 0; bi < buildings.length; bi++) {
      const b = buildings[bi];
      const bh = horizonY - b.y + 18;
      ctx.fillStyle = "#080D1A";
      ctx.fillRect(b.x, b.y, b.bw, bh);
      // Edge rim light
      ctx.strokeStyle = "rgba(128, 166, 232, 0.12)";
      ctx.lineWidth = 1;
      ctx.strokeRect(b.x, b.y, b.bw, bh);

      // Sparkling lit office windows
      const cols = Math.floor((b.bw - 14) / 11);
      const rows = Math.floor((bh - 22) / 14);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const hash = (bi * 73 + r * 31 + c * 17) % 19;
          if (hash > 6) continue;
          const isWarm = hash % 3 !== 0;
          ctx.fillStyle = isWarm
            ? `rgba(255, 214, 146, ${0.22 + (hash % 4) * 0.14})`
            : `rgba(148, 198, 255, ${0.18 + (hash % 3) * 0.12})`;
          ctx.fillRect(b.x + 8 + c * 11, b.y + 12 + r * 14, 6, 7);
        }
      }
      // Red rooftop aviation beacon on tall towers
      if (b.y < 140) {
        const blink = 0.45 + 0.55 * Math.sin(globalFrame * 0.12 + bi);
        ctx.fillStyle = `rgba(255, 76, 68, ${blink})`;
        ctx.beginPath();
        ctx.arc(b.x + b.bw * 0.5, b.y - 4, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Dark asphalt highway perspective deck
    const roadGrad = ctx.createLinearGradient(0, horizonY, 0, h);
    roadGrad.addColorStop(0, "#141824");
    roadGrad.addColorStop(0.45, "#0E121C");
    roadGrad.addColorStop(1, "#07090F");
    ctx.fillStyle = roadGrad;
    ctx.beginPath();
    ctx.moveTo(vpX - 74, horizonY);
    ctx.lineTo(vpX + 74, horizonY);
    ctx.lineTo(w + 180, h);
    ctx.lineTo(-180, h);
    ctx.closePath();
    ctx.fill();

    // Subtle guardrails & center concrete median
    ctx.strokeStyle = "rgba(180, 200, 236, 0.16)";
    ctx.lineWidth = 2;
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(vpX + dir * 74, horizonY);
      ctx.lineTo(vpX + dir * (w * 0.64), h);
      ctx.stroke();
    }
    ctx.strokeStyle = "rgba(255, 204, 130, 0.2)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(vpX, horizonY);
    ctx.lineTo(vpX, h);
    ctx.stroke();

    // Additive long-exposure glowing headlight & taillight ribbons
    ctx.save();
    ctx.globalCompositeOperation = "lighter";

    const lanes = [
      { offset: -0.78, color: "255, 68, 56", dir: 1 },
      { offset: -0.52, color: "255, 92, 66", dir: 1 },
      { offset: -0.26, color: "255, 58, 52", dir: 1 },
      { offset: 0.26, color: "255, 224, 166", dir: -1 },
      { offset: 0.52, color: "242, 234, 212", dir: -1 },
      { offset: 0.78, color: "255, 210, 140", dir: -1 },
    ];

    for (let li = 0; li < lanes.length; li++) {
      const lane = lanes[li];
      // Continuous faint base light-stream glow along each lane
      const baseG = ctx.createLinearGradient(vpX + lane.offset * 66, horizonY, vpX + lane.offset * 760, h);
      baseG.addColorStop(0, `rgba(${lane.color}, 0.06)`);
      baseG.addColorStop(0.5, `rgba(${lane.color}, 0.24)`);
      baseG.addColorStop(1, `rgba(${lane.color}, 0.08)`);
      ctx.strokeStyle = baseG;
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(vpX + lane.offset * 66, horizonY + 2);
      ctx.lineTo(vpX + lane.offset * 760, h);
      ctx.stroke();

      // 4 rushing long-exposure light streaks per lane
      for (let s = 0; s < 4; s++) {
        const speed = 0.011 + ((li + s) % 3) * 0.004;
        const raw = (globalFrame * speed + s * 0.25 + li * 0.13) % 1;
        const headK = lane.dir === 1 ? raw : 1 - raw;
        const tailK = Math.max(0.01, Math.min(0.99, headK - lane.dir * 0.26));

        const pHead = Math.pow(headK, 1.55);
        const pTail = Math.pow(tailK, 1.55);
        const x1 = vpX + lane.offset * (66 + pTail * 694);
        const y1 = horizonY + pTail * (h - horizonY);
        const x2 = vpX + lane.offset * (66 + pHead * 694);
        const y2 = horizonY + pHead * (h - horizonY);

        const streakG = ctx.createLinearGradient(x1, y1, x2, y2);
        streakG.addColorStop(0, `rgba(${lane.color}, 0)`);
        streakG.addColorStop(0.75, `rgba(${lane.color}, ${0.55 + pHead * 0.4})`);
        streakG.addColorStop(1, "rgba(255, 250, 236, 0.95)");

        // Soft outer halo
        ctx.strokeStyle = streakG;
        ctx.lineWidth = 5 + pHead * 11;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        // Crisp glowing core
        ctx.strokeStyle = "rgba(255, 248, 235, 0.78)";
        ctx.lineWidth = 1.6 + pHead * 3.2;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
    }

    // Receding warm highway streetlamps along both flanks
    for (let i = 0; i < 6; i++) {
      const k = ((i / 6) + (globalFrame * 0.006)) % 1;
      const pk = Math.pow(k, 1.7);
      const ly = horizonY - 12 - pk * 140;
      const span = 88 + pk * 620;
      const rad = 8 + pk * 34;
      for (const dir of [-1, 1]) {
        const lx = vpX + dir * span;
        const lg = ctx.createRadialGradient(lx, ly, 1, lx, ly, rad);
        lg.addColorStop(0, `rgba(255, 232, 186, ${0.75 * k})`);
        lg.addColorStop(0.4, `rgba(255, 178, 92, ${0.28 * k})`);
        lg.addColorStop(1, "rgba(255, 160, 80, 0)");
        ctx.fillStyle = lg;
        ctx.beginPath();
        ctx.arc(lx, ly, rad, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }, [globalFrame]);

  return (
    <AbsoluteFill>
      <canvas ref={canvasRef} width={1280} height={720} style={{ width: "100%", height: "100%" }} />
    </AbsoluteFill>
  );
};

/**
 * Real-time procedural Canvas: Atmospheric Layered Sunset Sky, Wispy Cirrus Strata & Mountain Ridges
 * (Zero circular bubble artifacts — uses blurred horizontal cloud strata & golden underlighting!)
 */
export const ProceduralSunsetSky: React.FC<{ globalFrame: number }> = ({ globalFrame }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = 1280;
    const h = 720;

    // Rich photographic twilight-to-apricot sky gradient
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#1A2448");
    sky.addColorStop(0.24, "#3E4372");
    sky.addColorStop(0.48, "#945C6C");
    sky.addColorStop(0.72, "#E3946B");
    sky.addColorStop(0.90, "#FAD08C");
    sky.addColorStop(1, "#FFECC2");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Radiant low sun glow at horizon
    const sunX = w * 0.54;
    const sunY = h * 0.80;
    const sunG = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, 560);
    sunG.addColorStop(0, "rgba(255, 253, 236, 0.95)");
    sunG.addColorStop(0.22, "rgba(255, 224, 158, 0.62)");
    sunG.addColorStop(0.55, "rgba(244, 158, 104, 0.24)");
    sunG.addColorStop(1, "rgba(244, 148, 100, 0)");
    ctx.fillStyle = sunG;
    ctx.fillRect(0, 0, w, h);

    // Subtle twilight stars in upper deep indigo sky
    for (let i = 0; i < 24; i++) {
      const sx = (i * 173 + 47) % w;
      const sy = (i * 59 + 18) % (h * 0.34);
      const tw = 0.2 + 0.45 * (0.5 + 0.5 * Math.sin(globalFrame * 0.04 + i * 2.1));
      ctx.fillStyle = `rgba(255, 248, 234, ${tw})`;
      ctx.beginPath();
      ctx.arc(sx, sy, 1.1 + (i % 2) * 0.6, 0, Math.PI * 2);
      ctx.fill();
    }

    // Soft elongated horizontal cloud strata (blurred so edges blend organically like painted sky!)
    const drift = globalFrame * 0.28;
    const drawCloudStratum = (
      cx: number,
      cy: number,
      rx: number,
      ry: number,
      topColor: string,
      rimColor: string,
      blurPx: number
    ) => {
      ctx.save();
      ctx.filter = `blur(${blurPx}px)`;
      // Upper shadowed cloud deck
      ctx.fillStyle = topColor;
      ctx.beginPath();
      ctx.ellipse(cx, cy - ry * 0.12, rx, ry, 0, 0, Math.PI * 2);
      ctx.ellipse(cx - rx * 0.42, cy + ry * 0.08, rx * 0.62, ry * 0.72, 0, 0, Math.PI * 2);
      ctx.ellipse(cx + rx * 0.45, cy + ry * 0.14, rx * 0.58, ry * 0.68, 0, 0, Math.PI * 2);
      ctx.fill();

      // Sunlit golden underside rim
      ctx.fillStyle = rimColor;
      ctx.beginPath();
      ctx.ellipse(cx + rx * 0.06, cy + ry * 0.45, rx * 0.84, ry * 0.36, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    // High-altitude wispy pink-gold cirrus streaks
    drawCloudStratum(w * 0.24 + drift * 0.2, h * 0.28, 340, 26, "rgba(182, 118, 134, 0.32)", "rgba(255, 218, 178, 0.38)", 16);
    drawCloudStratum(w * 0.78 - drift * 0.18, h * 0.24, 380, 24, "rgba(164, 108, 132, 0.3)", "rgba(255, 212, 172, 0.36)", 18);

    // Mid-altitude rich twilight cumulus strata
    drawCloudStratum(w * 0.66 + drift * 0.35, h * 0.44, 360, 52, "rgba(116, 76, 104, 0.48)", "rgba(255, 198, 138, 0.58)", 22);
    drawCloudStratum(w * 0.22 + drift * 0.28, h * 0.52, 320, 46, "rgba(128, 82, 102, 0.44)", "rgba(255, 208, 152, 0.56)", 20);
    drawCloudStratum(w * 0.52 - drift * 0.24, h * 0.60, 420, 34, "rgba(162, 102, 102, 0.34)", "rgba(255, 232, 182, 0.65)", 18);

    // Far misty violet mountain range
    ctx.fillStyle = "rgba(62, 50, 78, 0.68)";
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, h * 0.77);
    ctx.bezierCurveTo(w * 0.16, h * 0.71, w * 0.28, h * 0.79, w * 0.44, h * 0.74);
    ctx.bezierCurveTo(w * 0.62, h * 0.69, w * 0.78, h * 0.77, w, h * 0.72);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    // Near deep dusk silhouette hills
    ctx.fillStyle = "#191928";
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, h * 0.83);
    ctx.bezierCurveTo(w * 0.22, h * 0.78, w * 0.36, h * 0.87, w * 0.56, h * 0.84);
    ctx.bezierCurveTo(w * 0.74, h * 0.81, w * 0.88, h * 0.79, w, h * 0.84);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    // Faint warm distant valley lights nestled along hillside
    for (let i = 0; i < 28; i++) {
      const lx = (i * 47 + 22) % w;
      const ly = h * 0.855 + ((i * 19) % 36);
      ctx.fillStyle = `rgba(255, 214, 148, ${0.22 + (i % 3) * 0.15})`;
      ctx.beginPath();
      ctx.arc(lx, ly, 1.3 + (i % 2) * 0.7, 0, Math.PI * 2);
      ctx.fill();
    }
  }, [globalFrame]);

  return (
    <AbsoluteFill>
      <canvas ref={canvasRef} width={1280} height={720} style={{ width: "100%", height: "100%" }} />
    </AbsoluteFill>
  );
};

/**
 * Real-time procedural Canvas: Lush Additive Golden Willow Fireworks Over Lit City Skyline
 */
export const ProceduralFireworks: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = 1280;
    const h = 720;
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#050712");
    bg.addColorStop(0.68, "#0E142A");
    bg.addColorStop(1, "#1C1A2A");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Rich bursts timed across the 3.9s scene
    const bursts = [
      { cx: 340, cy: 235, start: 2, color: "255, 206, 118", count: 72, scale: 1.08 },
      { cx: 910, cy: 205, start: 18, color: "255, 148, 118", count: 76, scale: 1.15 },
      { cx: 635, cy: 175, start: 38, color: "255, 232, 164", count: 84, scale: 1.24 },
      { cx: 1030, cy: 270, start: 60, color: "178, 212, 255", count: 62, scale: 0.95 },
    ];

    ctx.save();
    ctx.globalCompositeOperation = "lighter";

    for (const b of bursts) {
      const age = (localFrame - b.start) / 30;
      if (age < 0 || age > 3.6) continue;
      const life = Math.max(0, 1 - age / 3.4);

      // Wide atmospheric burst bloom illuminating night sky
      const bloomR = (140 + age * 110) * b.scale;
      const fg = ctx.createRadialGradient(b.cx, b.cy, 4, b.cx, b.cy, bloomR);
      fg.addColorStop(0, `rgba(${b.color}, ${life * 0.42})`);
      fg.addColorStop(0.45, `rgba(${b.color}, ${life * 0.14})`);
      fg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.arc(b.cx, b.cy, bloomR, 0, Math.PI * 2);
      ctx.fill();

      // Multi-segment curved golden willow trails
      for (let i = 0; i < b.count; i++) {
        const ring = i % 2 === 0 ? 1.0 : 0.62;
        const angle = (i / b.count) * Math.PI * 2 + (i % 5) * 0.04;
        const speed = (90 + ((i * 37) % 92)) * ring * b.scale;

        const posAt = (t: number) => {
          const drag = 1 - Math.exp(-t * 1.65);
          return {
            x: b.cx + Math.cos(angle) * speed * drag * 1.45,
            y: b.cy + Math.sin(angle) * speed * drag * 1.45 + 48 * t * t,
          };
        };

        const head = posAt(age);
        const tail = posAt(Math.max(0, age - 0.34));
        const mid = posAt(Math.max(0, age - 0.17));

        const grad = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
        grad.addColorStop(0, `rgba(${b.color}, 0)`);
        grad.addColorStop(0.65, `rgba(${b.color}, ${life * 0.68})`);
        grad.addColorStop(1, `rgba(255, 253, 244, ${life * 0.96})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = (2.6 * life + 0.6) * ring;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(tail.x, tail.y);
        ctx.quadraticCurveTo(mid.x, mid.y, head.x, head.y);
        ctx.stroke();

        // Shimmering spark head
        const twinkle = 0.55 + 0.45 * Math.sin(localFrame * 0.7 + i * 3.1);
        ctx.fillStyle = `rgba(255, 252, 238, ${life * twinkle})`;
        ctx.beginPath();
        ctx.arc(head.x, head.y, (2.3 * life + 0.5) * ring, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    // Quiet illuminated city skyline along bottom
    for (let i = 0; i < 24; i++) {
      const bx = i * 55;
      const bw = 46 + (i % 4) * 14;
      const bh = 62 + ((i * 37) % 108);
      const by = h - bh;
      ctx.fillStyle = "#080B14";
      ctx.fillRect(bx, by, bw, bh);
      // Warm distant apartment windows
      for (let r = 0; r < Math.floor((bh - 14) / 14); r++) {
        for (let c = 0; c < Math.floor((bw - 10) / 11); c++) {
          if ((i * 13 + r * 7 + c * 5) % 5 !== 0) continue;
          ctx.fillStyle = "rgba(255, 214, 146, 0.28)";
          ctx.fillRect(bx + 6 + c * 11, by + 10 + r * 14, 5, 6);
        }
      }
    }
  }, [localFrame]);

  return (
    <AbsoluteFill>
      <canvas ref={canvasRef} width={1280} height={720} style={{ width: "100%", height: "100%" }} />
    </AbsoluteFill>
  );
};

/**
 * Real-time procedural Canvas: Volumetric Golden Afternoon Venetian-Blind Sunbeams & Floating Dust
 */
export const ProceduralSunblinds: React.FC<{ globalFrame: number }> = ({ globalFrame }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const energy = getPianoEnergy(globalFrame);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = 1280;
    const h = 720;

    // Warm cream-amber oak afternoon wall gradient
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "#E7C48B");
    bg.addColorStop(0.45, "#C78E54");
    bg.addColorStop(1, "#5C3A22");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle slatted Venetian-blind shadow bands with soft diagonal light shafts
    ctx.save();
    ctx.translate(w * 0.12 + Math.sin(globalFrame * 0.01) * 14, -120);
    ctx.rotate(-0.34);
    for (let i = 0; i < 8; i++) {
      const y = i * 96;
      const beamG = ctx.createLinearGradient(0, y, 1300, y);
      beamG.addColorStop(0, `rgba(255, 248, 224, ${0.56 + energy * 0.14})`);
      beamG.addColorStop(0.55, `rgba(255, 224, 158, ${0.32 + energy * 0.08})`);
      beamG.addColorStop(1, "rgba(255, 200, 120, 0)");
      ctx.fillStyle = beamG;
      ctx.filter = "blur(10px)";
      ctx.fillRect(0, y, 1350, 44);
    }
    ctx.restore();
    ctx.filter = "none";

    // Luminous warm dust motes drifting lazily in sunbeams
    for (let i = 0; i < 55; i++) {
      const x = ((i * 113 + globalFrame * (0.28 + (i % 3) * 0.1)) % w);
      const y = ((i * 79 - globalFrame * (0.18 + (i % 4) * 0.08) + h * 4) % h);
      const r = 1.4 + (i % 4) * 1.1;
      const tw = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(globalFrame * 0.04 + i * 1.7));
      ctx.fillStyle = `rgba(255, 250, 226, ${tw})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }, [globalFrame, energy]);

  return (
    <AbsoluteFill>
      <canvas ref={canvasRef} width={1280} height={720} style={{ width: "100%", height: "100%" }} />
    </AbsoluteFill>
  );
};

/**
 * Real-time procedural Canvas: Radiant Golden Ocean Sunset Horizon & Sparkling Water Path
 */
export const ProceduralGoldenSea: React.FC<{
  globalFrame: number;
  stepProgress?: number;
  showFootprints?: boolean;
  warmth?: number;
}> = ({ globalFrame, stepProgress = 0, showFootprints = true, warmth = 0 }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const energy = getPianoEnergy(globalFrame);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = 1280;
    const h = 720;
    const horizon = h * 0.52;

    // Sky
    const sky = ctx.createLinearGradient(0, 0, 0, horizon);
    sky.addColorStop(0, "#2D3D66");
    sky.addColorStop(0.42, "#B47A68");
    sky.addColorStop(0.78, "#F5BA74");
    sky.addColorStop(1, "#FFF2CA");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, horizon);

    // Radiant low sun
    const sunX = w * 0.5;
    const sunY = horizon - 14;
    const sunAura = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 460 + warmth * 190);
    sunAura.addColorStop(0, "rgba(255, 255, 248, 0.98)");
    sunAura.addColorStop(0.22, `rgba(255, 232, 168, ${Math.min(1, 0.8 + energy * 0.14 + warmth * 0.1)})`);
    sunAura.addColorStop(0.58, `rgba(245, 168, 86, ${0.28 + warmth * 0.16})`);
    sunAura.addColorStop(1, "rgba(245, 168, 86, 0)");
    ctx.fillStyle = sunAura;
    ctx.fillRect(0, 0, w, h);

    // Shimmering Ocean Surface
    const sea = ctx.createLinearGradient(0, horizon, 0, h);
    sea.addColorStop(0, "#F7CA84");
    sea.addColorStop(0.32, "#A6725B");
    sea.addColorStop(0.75, "#3E2C30");
    sea.addColorStop(1, "#1D161A");
    ctx.fillStyle = sea;
    ctx.fillRect(0, horizon, w, h - horizon);

    // Soft additive sun-path water reflection & crisp glints
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < 58; i++) {
      const depth = i / 57;
      const y = horizon + 4 + Math.pow(depth, 1.48) * (h - horizon - 24);
      const spread = 18 + depth * 190;
      const waveX = sunX + Math.sin(globalFrame * 0.045 + i * 1.35) * (8 + depth * 20);
      const rw = 24 + depth * 82 + Math.cos(globalFrame * 0.065 + i) * 12;
      ctx.fillStyle = `rgba(255, 234, 178, ${0.42 - depth * 0.28})`;
      ctx.beginPath();
      ctx.ellipse(waveX + ((i % 3) - 1) * spread * 0.22, y, rw, 1.4 + depth * 2.1, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Soft wet shoreline gradient
    const shore = ctx.createLinearGradient(0, h * 0.72, 0, h);
    shore.addColorStop(0, "rgba(44, 30, 22, 0)");
    shore.addColorStop(0.35, "rgba(32, 22, 18, 0.82)");
    shore.addColorStop(1, "#120C0A");
    ctx.fillStyle = shore;
    ctx.fillRect(0, h * 0.72, w, h * 0.28);

    // 收尾"就值了"：整片海面被暖金光线浸透
    if (warmth > 0.01) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const flood = ctx.createRadialGradient(sunX, sunY, 20, sunX, sunY, 900);
      flood.addColorStop(0, `rgba(255, 226, 168, ${0.34 * warmth})`);
      flood.addColorStop(0.5, `rgba(255, 186, 110, ${0.16 * warmth})`);
      flood.addColorStop(1, "rgba(255, 176, 100, 0)");
      ctx.fillStyle = flood;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }

    // Luminous soft-halo footsteps stepping forward toward the sunrise ("一步一步，自己走完的")
    if (!showFootprints) return;
    const totalSteps = 8;
    for (let i = 0; i < totalSteps; i++) {
      const threshold = i / totalSteps;
      if (stepProgress < threshold) continue;
      const appear = Math.min(1, (stepProgress - threshold) * 9);
      const depth = i / (totalSteps - 1);
      const fy = h * 0.94 - depth * (h * 0.19);
      const fx = sunX + (i % 2 === 0 ? -1 : 1) * (28 - depth * 14);
      const r = 18 - depth * 8;

      const stepG = ctx.createRadialGradient(fx, fy, 1, fx, fy, r * 1.9);
      stepG.addColorStop(0, `rgba(255, 240, 194, ${0.78 * appear * (1 - depth * 0.3)})`);
      stepG.addColorStop(0.45, `rgba(248, 198, 122, ${0.34 * appear * (1 - depth * 0.3)})`);
      stepG.addColorStop(1, "rgba(248, 198, 122, 0)");
      ctx.fillStyle = stepG;
      ctx.beginPath();
      ctx.ellipse(fx, fy, r * 1.9, r * 0.95, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }, [globalFrame, stepProgress, showFootprints, warmth]);

  return (
    <AbsoluteFill>
      <canvas ref={canvasRef} width={1280} height={720} style={{ width: "100%", height: "100%" }} />
    </AbsoluteFill>
  );
};
