# 3:4 & 4:3 Social Cover & Copy Blueprints

## Part A: Hybrid 3D Hero + Remotion Vector Typography Layouts

### Shared Visual System
- **Hero Artwork Layer**: Full-bleed `<Img src={staticFile('hero-3x4.jpg' | 'hero-4x3.jpg')} style={{ objectFit: 'cover' }} />` generated text-free via `image-generator` (Octane/Pop-Art 3D style, vibrant rim lights, intentional dark negative space for typography).
- **Readability Vignette**: Smooth linear gradient darkening ONLY the typography safe zones while keeping the 3D focal subject at 100% vibrancy.
- **Typography**: `NotoSansSC` (`800–900` weight) + `CascadiaCode` (`700–900` weight for KPIs and badges).
- **Liquid-Gold Gradient Headline Pattern (Chromium Safe)**:
  ```tsx
  style={{
    display: 'inline-block',
    whiteSpace: 'nowrap',
    background: 'linear-gradient(180deg, #FFFCE0 0%, #FFE066 38%, #F59E0B 78%, #F97316 100%)',
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    textShadow: 'none', // CRITICAL: prevents dark shadow bleed over transparent fill!
    filter: 'drop-shadow(0 5px 0 rgba(10,12,22,0.95)) drop-shadow(0 0 28px rgba(250,204,21,0.65))',
  }}
  ```
- **High-Contrast Bottom Ribbon**: `#FDE047 → #FACC15 → #F59E0B` banner with `#0F172A` ultra-bold catchphrase + 24–28 bar spectrum strip.

---

### Layout 1: Vertical 3:4 (`1200 × 1600` — Xiaohongshu / Douyin / Channels)
- **Outer Padding**: `48px 56px 38px 56px`
- **Top Safe Zone (`top 34%`)**:
  - Top row: Glowing music/series pill (left) + topic alert pill (right).
  - Line 1 headline: `122px` bold white + blazing gold highlight (`whiteSpace: 'nowrap'`).
  - Line 2 row: `50px` prefix + tilted (`-2deg`) vibrant coral-pink hook pill + right-aligned tilted (`+7deg`) red rubber stamp (`回撤 -37%`).
- **Center Hero Showcase (`middle 44%`)**: 100% open for 3D character face, props, and dynamic effects.
- **Bottom Frosted Glass Dock**:
  - 1 compact translucent dark glass card (`backdropFilter: 'blur(18px)'`) containing 2 verified before→after metrics + 1 shield rule badge.
  - Electric yellow catchphrase ribbon (`height: 58px`) + `28px`-tall 24-bar spectrum strip.

---

### Layout 2: Horizontal 4:3 (`1600 × 1200` — Bilibili / Zhihu / WeChat / X)
- **Outer Padding**: `48px 64px 36px 64px`
- **Top Strip**: Left glowing music/MV pills + top-right tilted (`+7deg`) red rubber stamp (`回撤 -37%`).
- **Left Editorial Power Column (`width: 720px`, Right `50%` unobstructed for 3D Hero)**:
  - 2-line stacked headline: Line 1 `118px` pure white + Line 2 `106px` blazing liquid gold (`whiteSpace: 'nowrap'`).
  - Cheeky sub-hook row (`44px` + tilted `-2deg` coral-pink pill).
  - Dual compact frosted glass KPI cards (`width: 676px`, `gap: 18px`) showing exact before→after metrics without touching right-side hero props.
  - Aurora shield takeaway quote pill (`28px`).
- **Bottom Full-Width Anchor**: Electric yellow catchphrase ribbon (`height: 54px`) + `26px`-tall 28-bar spectrum strip.

---

## Part B: Viral Copy Constraints & Templates

| Field | Hard Limit | Recommended Target | Composition Formula |
| :--- | :--- | :--- | :--- |
| **发布标题** | `< 20` 字（含数字标点） | `14–18` 字 | 冲击数据/热点 + 反问/悬念钩子（主推 1 条 + 备选 2 条） |
| **发布简介** | `≤ 50` 字（含数字标点） | `40–48` 字 | 核心数据反差 + 内容亮点 + 互动提问或金句（主推 1 条 + 备选 1 条） |
| **话题标签** | 严格 `5` 个 | `5` 个 | `2` 热点词 + `1` 大类流量词 + `1` 创作形式词 + `1` 态度/系列词 |
