---
name: remotion-social-covers
description: >-
  Generate a complete high-CTR social media publishing kit: lossless 3:4 vertical (1200x1600)
  and 4:3 horizontal (1600x1200) cover posters (combining text-free 3D hero artwork with
  Remotion <Still> vector typography, local CJK fonts, frosted glass KPI docks, kinetic ribbons,
  and tilted rubber stamps) PLUS an eye-catching post title (<20 chars), concise description
  (<=50 chars), and exactly 5 hashtags. Use whenever the user asks to create social media cover
  images (3:4 & 4:3) and/or matching viral post title, short bio/description, and hashtags.
---

# Social Media Publishing Kit (3:4 & 4:3 Covers + Title / Bio / Hashtags)

Use this skill to deliver a complete, ready-to-publish social media package in one workflow:
1. **3:4 Vertical Cover (`1200×1600` PNG)** — for Xiaohongshu / Douyin / WeChat Channels.
2. **4:3 Horizontal Cover (`1600×1200` PNG)** — for Bilibili / Zhihu / WeChat / X.
3. **Viral Post Copy Bundle** — Title (`< 20` chars), Description (`≤ 50` chars), and exactly `5` hashtags.

---

## Part 1: High-CTR Cover Poster Pipeline (3:4 & 4:3)

### Step 1: Generate Text-Free 3D Hero Artwork (Max CTR!)
Pure dark data cards often look flat/corporate in social feeds. Default to the **Hybrid 3D Hero Illustration + Remotion Vector Typography** pipeline:
1. Launch `image-generator` subagents in parallel to create **glossy, stylized 3D hero illustrations** specifically framed with clean dark negative space for poster typography:
   - **3:4 Vertical (`hero-3x4.jpg`)**: Clean, uncluttered dark atmospheric top `34%` sky for giant headline typography; expressive 3D hero character/focal props centered in the lower `66%`.
   - **4:3 Horizontal (`hero-4x3.jpg`)**: Clean, uncluttered dark atmospheric left `46%` negative space for stacked editorial headline; expressive 3D hero subject + dynamic props on the right `54%`.
   - **Strict prompt guardrail**: Explicitly forbid ANY text, Chinese characters, letters, numbers, or watermarks inside the generated image — all typography and numbers are rendered crisply by Remotion!
2. Visually inspect the generated artwork via `read_file` and copy the chosen assets into `<project>/public/`.

### Step 2: Compose Dedicated 3:4 & 4:3 `<Still>` Posters (Never Lazily Crop!)
Consult [layout-blueprints.md](./references/layout-blueprints.md) for exact margins, font scales, and safe-zone geometry:
1. **Top Eyebrow Pills**: Vibe/series tag (`🎵 126 BPM 甜妹放克洗脑 MV`) + topic badge (`● 2026 黄金大跳水`).
2. **Massive Hero Headline + Sub-Hook Pill**: `106–122px` ultra-bold title + tilted coral-pink hook pill (`还敢算账吗？`) + tilted bold red rubber stamp (`回撤 -37%`).
3. **Unobstructed 3D Hero Zone**: Leave the center (3:4) or right half (4:3) open so the character's face and focal props pop at 100% impact.
4. **Compact Frosted Glass KPI Dock**: Translucent `backdropFilter: 'blur(16px)'` strip carrying only the 2–3 killer verified numbers + 1 signature golden quote.
5. **Bottom Catchphrase Ribbon + Spectrum Strip**: Electric yellow `#FACC15` banner + fire-to-cyan equalizer bars.

**Critical Rendering Rules**:
- Load local `NotoSansSC-VF.ttf` and `CascadiaCode.ttf` via `@font-face` (`staticFile('fonts/...')`, `font-display: block`).
- **Chromium `background-clip: text` Gotcha**: NEVER allow a gradient-text element (`WebkitBackgroundClip: 'text'`, `WebkitTextFillColor: 'transparent'`) to inherit `textShadow` from its parent — Chromium paints inherited `textShadow` *over* the transparent fill, turning bright gold text muddy/dark! Always set `textShadow: 'none'` on the gradient text element and apply depth via `filter: 'drop-shadow(...)'` instead.
- Add `whiteSpace: 'nowrap'` on hero headline lines to prevent awkward mid-word wrapping.

### Step 3: Render & Visually Verify Both PNGs
```bash
npx tsc --noEmit
npx remotion still src/index.ts Cover3x4 out/cover-3x4.png --image-format=png --browser-executable="<local_edge_or_chrome>"
npx remotion still src/index.ts Cover4x3 out/cover-4x3.png --image-format=png --browser-executable="<local_edge_or_chrome>"
```
**Mandatory QA**: Open BOTH rendered PNGs via `read_file` and check:
- [ ] Gradient headlines blaze bright with zero dark `textShadow` bleed.
- [ ] Zero single-character or awkward headline line wraps.
- [ ] Zero badges, stamps, or KPI cards obscuring the 3D hero's face or key props.
- [ ] Strong thumbnail punch even at small mobile feed size.

---

## Part 2: Viral Publishing Copy Bundle

Always deliver the following copy alongside the two cover links, strictly obeying character and count limits (count **every** character including digits and punctuation):

### 1. 发布标题（严格 `< 20` 字）
- **Formula**: `[核心冲击数据/热点词]` + `[强情绪/反问钩子]` (aim for `14–18` chars so it never truncates on Xiaohongshu/Douyin/Bilibili).
- Provide **1 primary recommendation** + **2 alternate angles** (all strictly `< 20` chars, exact char count verified!).

### 2. 发布简介（严格 `≤ 50` 字）
- **Formula**: `[1句核心数据反差]` + `[形式/亮点卖点]` + `[1句评论互动钩子或扎心金句]` (aim for `40–48` chars total, including all numbers and punctuation).
- Verify factual accuracy (e.g., do not say "跌破1080" when the verified low is 1080; say "砸至1080").
- Provide **1 primary interactive version** + **1 optional punchy quote backup** (both strictly `≤ 50` chars).

### 3. 话题标签（严格 `5` 个）
- Format on one copy-paste line: `#核心热点 #现象词 #大类流量词 #形式标签 #系列或态度标签`
- Balance **2 trending topic tags** + **1 broad category tag** + **1 format/tech tag** (e.g. `#AI音乐MV`) + **1 branded/hook tag**.

---

## Final Delivery Checklist
- [ ] `out/cover-3x4.png` (`1200×1600`) rendered and visually inspected via `read_file`.
- [ ] `out/cover-4x3.png` (`1600×1200`) rendered and visually inspected via `read_file`.
- [ ] Title verified strictly `< 20` characters (including punctuation & numbers).
- [ ] Description verified strictly `≤ 50` characters (including punctuation & numbers).
- [ ] Exactly `5` hashtags provided in a clean copy-paste block.
