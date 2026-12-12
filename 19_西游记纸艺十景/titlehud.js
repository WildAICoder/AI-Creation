// titlehud.js — Razor-sharp WebGL-composited Traditional Chinese Paper Scroll Chapter Cartouche
// Composited directly onto the WebGL canvas right after PaperPost.render() so it stays 100% sharp
// (zero tilt-shift blur) and is natively captured at 60fps by capture.py's WebCodecs GPU encoder.
import * as THREE from 'three';
import { C } from './palette.js';

export const SCENE_CHAPTERS = [
  { seal: '壹', title: '五庄观 · 人参果树',   sub: '镇元大仙迎客 · 清风明月献仙果' },
  { seal: '贰', title: '白骨岭 · 三打白骨精', sub: '白骨夫人化村姑 · 悟空挥棒识妖影' },
  { seal: '叁', title: '平顶山 · 紫金红葫芦', sub: '金角银角召宝葫芦 · 巡山小妖擂锣' },
  { seal: '肆', title: '车迟国 · 三仙祈雨台', sub: '虎鹿羊三仙登台斗法 · 国王观礼' },
  { seal: '伍', title: '通天河 · 千年老鼋渡', sub: '陈家庄老少挥手送别 · 老鼋稳渡河' },
  { seal: '陆', title: '女儿国 · 画桥惜别离', sub: '女儿国王执扇惜别 · 太师奉通关牒' },
  { seal: '柒', title: '火焰山 · 三借芭蕉扇', sub: '铁扇公主挥扇灭火 · 牛魔王助威' },
  { seal: '捌', title: '盘丝洞 · 镂空蛛丝网', sub: '四蛛女舞袖结网 · 悟空八戒破蛛阵' },
  { seal: '玖', title: '天竺国 · 彩楼抛绣球', sub: '玉兔假公主抛绣球 · 国王乐女欢庆' },
  { seal: '拾', title: '大雷音寺 · 灵山取经', sub: '如来授经 · 阿傩迦叶奉卷 · 观音赐福' },
  { seal: '圆', title: '西游记 · 十景取经长卷', sub: '师徒四人历经十难 · 纸艺十景功德圆满' },
];

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const easeOutCubic = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);

export function createTitleHud() {
  // High-DPI offscreen 2D canvas for crisp 1080p KaiTi calligraphy & archival rice-paper texture
  const CW = 760, CH = 188;
  const cv = document.createElement('canvas');
  cv.width = CW; cv.height = CH;
  const g = cv.getContext('2d');

  // Pre-bake deterministic warm rice-paper fiber speckles so painting takes < 0.3 ms on chapter switches
  const speckles = [];
  let s = 42019;
  const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  for (let i = 0; i < 160; i++) {
    speckles.push([28 + rnd() * (CW - 56), 16 + rnd() * (CH - 32), 1 + rnd() * 5, 0.8 + rnd() * 1.4, rnd() > 0.5 ? 'rgba(130,96,56,0.10)' : 'rgba(255,252,240,0.22)']);
  }

  function paintCartouche(chapterIdx, progressCount) {
    const ch = SCENE_CHAPTERS[chapterIdx] || SCENE_CHAPTERS[0];
    const isFinale = chapterIdx === 10;
    g.clearRect(0, 0, CW, CH);

    // 1. Soft warm sepia drop shadow beneath paper scroll
    g.save();
    g.shadowColor = 'rgba(48, 28, 12, 0.28)';
    g.shadowBlur = 18;
    g.shadowOffsetX = 4;
    g.shadowOffsetY = 7;

    // 2. Archival handmade cream rice-paper scroll body
    const px = 28, py = 14, pw = CW - 56, ph = CH - 30;
    const gr = g.createLinearGradient(px, py, px, py + ph);
    gr.addColorStop(0, '#fcf6e6');
    gr.addColorStop(0.55, '#f6ebd0');
    gr.addColorStop(1, '#ebd9b6');
    g.fillStyle = gr;
    g.beginPath();
    g.roundRect(px, py, pw, ph, 6);
    g.fill();
    g.restore();

    // Subtle paper fiber flecks
    for (const [fx, fy, fw, fh, col] of speckles) {
      g.fillStyle = col;
      g.fillRect(fx, fy, fw, fh);
    }

    // 3. Left & right carved mahogany + gilded scroll end-rods (卷轴木杆)
    for (const rx of [px - 10, px + pw - 6]) {
      const rgr = g.createLinearGradient(rx, 0, rx + 16, 0);
      rgr.addColorStop(0, '#4f3320');
      rgr.addColorStop(0.45, '#8a5d3b');
      rgr.addColorStop(1, '#3d2516');
      g.fillStyle = rgr;
      g.beginPath(); g.roundRect(rx, py - 5, 16, ph + 10, 4); g.fill();
      // Golden scroll rod finials top & bottom
      g.fillStyle = C.goldLight;
      g.fillRect(rx + 2, py - 9, 12, 6);
      g.fillRect(rx + 2, py + ph + 3, 12, 6);
    }

    // 4. Double traditional Chinese cartouche inner frame (朱红+鎏金双线框)
    g.strokeStyle = 'rgba(184, 71, 46, 0.72)';
    g.lineWidth = 2.4;
    g.strokeRect(px + 14, py + 10, pw - 28, ph - 20);
    g.strokeStyle = 'rgba(209, 154, 66, 0.65)';
    g.lineWidth = 1.2;
    g.strokeRect(px + 20, py + 16, pw - 40, ph - 32);

    // 5. Vermilion Chinese chop seal stamp (朱文印章) on left
    const sx = px + 40, sy = py + 31, ss = 74;
    g.save();
    g.fillStyle = isFinale ? '#c24634' : C.vermilion;
    g.beginPath(); g.roundRect(sx, sy, ss, ss, 7); g.fill();
    g.strokeStyle = '#fcf4e0';
    g.lineWidth = 2.2;
    g.strokeRect(sx + 5, sy + 5, ss - 10, ss - 10);
    g.font = '700 44px "KaiTi", "STKaiti", "FangSong", "SimSun", serif';
    g.fillStyle = '#fcf6e6';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(ch.seal, sx + ss / 2, sy + ss / 2 + 2);
    g.restore();

    // Vertical hairline ink divider beside seal
    g.strokeStyle = 'rgba(122, 82, 46, 0.28)';
    g.lineWidth = 1.4;
    g.beginPath(); g.moveTo(sx + ss + 20, py + 26); g.lineTo(sx + ss + 20, py + ph - 34); g.stroke();

    // 6. Main KaiTi Chinese Calligraphic Title + Subtitle
    const tx = sx + ss + 38;
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.fillStyle = '#26150a';
    g.font = '700 42px "KaiTi", "STKaiti", "FangSong", "SimSun", serif';
    g.fillText(ch.title, tx, py + 56);

    g.fillStyle = '#734a27';
    g.font = '600 22px "KaiTi", "STKaiti", "FangSong", "SimSun", serif';
    g.fillText(ch.sub, tx, py + 104);

    // 7. Miniature 10-scene progress ink beads along bottom right of scroll
    const dotY = py + ph - 25;
    const dotStartX = tx + 6;
    const dotStep = 24;
    for (let i = 0; i < 10; i++) {
      const active = i === chapterIdx;
      const done = isFinale || i < progressCount;
      g.beginPath();
      g.arc(dotStartX + i * dotStep, dotY, active ? 5.2 : 3.5, 0, Math.PI * 2);
      g.fillStyle = active ? C.vermilion : (done ? C.gold : 'rgba(130, 100, 68, 0.28)');
      g.fill();
      if (active) {
        g.strokeStyle = C.goldLight;
        g.lineWidth = 1.6;
        g.stroke();
      }
    }
    // Tiny chapter counter text
    g.fillStyle = 'rgba(115, 74, 39, 0.82)';
    g.font = '600 17px "KaiTi", "STKaiti", "SimSun", serif';
    g.fillText(isFinale ? '十景圆满' : `第 ${chapterIdx + 1} / 10 景`, dotStartX + 10 * dotStep + 10, dotY + 1);
  }

  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;

  const mat = new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    toneMapped: false,
    opacity: 0,
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat);
  quad.frustumCulled = false;

  let curChapter = -1;
  let lastSwitchTime = -10;
  let hooked = false;
  const _sz = new THREE.Vector2();

  function update(t, chapterIdx) {
    // Keep cartouche visible cleanly from t >= 0.45s onward; smooth slide/fade on every chapter transition!
    if (chapterIdx !== curChapter) {
      curChapter = chapterIdx;
      lastSwitchTime = t;
      paintCartouche(chapterIdx, Math.min(10, chapterIdx));
      tex.needsUpdate = true;
    }
    const introAlpha = clamp((t - 0.35) / 0.45, 0, 1);
    const transU = easeOutCubic((t - lastSwitchTime) / 0.34);
    mat.opacity = introAlpha * (0.28 + 0.72 * transU);
    // Subtle crisp top-down unroll settle (14px -> 0px) when switching scenes
    quad.userData.slidePx = (1 - transU) * 14;
  }

  function reset() {
    curChapter = -1;
    lastSwitchTime = -10;
    mat.opacity = 0;
  }

  /**
   * Hook cleanly onto PaperPost.render() ONCE (without touching harness.js!) using post.quadCam directly
   * with depthTest=false & NO clearDepth() (avoids D3D11 depth-stencil flush stalls!).
   */
  function attach(renderer, post) {
    if (hooked || !renderer || !post) return;
    hooked = true;
    const origRender = post.render.bind(post);
    post.render = (time = 0) => {
      origRender(time);
      if (mat.opacity <= 0.005) return;
      renderer.getSize(_sz);
      const W = Math.max(1, _sz.x), H = Math.max(1, _sz.y);

      // Position single quad directly in NDC [-1..+1] using post.quadCam (zero camera matrix rebuilds, zero clearDepth!)
      const scale = Math.min(W / 1920, H / 1080);
      const drawW = 588 * scale;
      const drawH = drawW * (CH / CW);
      const marginX = 36 * scale;
      const marginY = 30 * scale;
      const slide = (quad.userData.slidePx || 0) * scale;

      const ndcW = drawW / W; // half-scale of PlaneGeometry(2, 2)
      const ndcH = drawH / H;
      const ndcX = -1 + (marginX * 2 + drawW) / W;
      const ndcY =  1 - (marginY * 2 + drawH - slide * 2) / H;

      quad.scale.set(ndcW, ndcH, 1);
      quad.position.set(ndcX, ndcY, 0);

      const prevAutoClear = renderer.autoClear;
      const prevShadow = renderer.shadowMap.enabled;
      renderer.autoClear = false;
      renderer.shadowMap.enabled = false;
      renderer.render(quad, post.quadCam);
      renderer.shadowMap.enabled = prevShadow;
      renderer.autoClear = prevAutoClear;
    };
  }

  return { update, reset, attach };
}
