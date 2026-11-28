# 英伟达逼空大阳线 MV

> 123 BPM · 1 分 30 秒 · 股市戏精对唱 MV

![K 线场景静帧](./out/prev_candle.png)

用 **Remotion + React + TypeScript** 全代码生成的动态歌词 MV。主题是 NVDA 逼空大戏：从 $125 做空、财报暴跌、十一天翻脸，到 $165 垂直大阳线、近万亿市值化成烟、大空头彻底栽——男女对唱把盘面做成一支洗脑短视频。

成片规格：**1920×1080 / 30fps / 2690 帧（约 89.66 秒）**，音频为 `public/audio.mp3`，Remotion 合成 ID 为 `NvdaShortMV`。

## 预览与渲染

```bash
cd nvda-short-mv
npm install
npm run studio       # Remotion Studio 预览
npm run typecheck    # TypeScript 检查
```

项目未内置 render 脚本，可用 Remotion CLI 渲染：

```bash
npx remotion render src/index.ts NvdaShortMV out/nvda-short-mv.mp4 --codec=h264 --crf=18
```

`out/prev_*.png` 是渲染前的静帧质检图（K 线 / 副歌 / 尾声）。

## 场景结构

| 段落 | 场景 ID | 内容 |
|---|---|---|
| 片头 | `intro` | SHORT SQUEEZE 开场 |
| 主歌 1 | `v1_drop125` / `v1_board_hunt` / `v1_earnings_crash` / `v1_short_allin` | 一二五、董事会、财报崩、空单全押 |
| 口播 1 | `spoken1` | 干声段，巨型居中排版 |
| 主歌 2 | `v2_11days` / `v2_jacket_flip` / `v2_vertical_candle` / `v2_trillion_smoke` | 十一天、夹克翻面、垂直大阳线、近万亿化成烟 |
| 副歌 1 | `c1_hai_pop` / `c1_ai_pop` / `c1_double_kill` / `c1_rooftop_queue` | 嗨/AI 双杀、天台排队 |
| 口播 2 | `spoken2` | 第二段口播 |
| 最终副歌 | `fc_3d_cube` / `fc_charity_award` / `fc_neon_tunnel` | 3D 积木、慈善奖、霓虹隧道 |
| 尾声 | `outro` | 空头收尾定格 |

逐句歌词、场景配色与 HUD 遥测见 `src/data/timeline.ts`，音频逐帧频谱见 `src/data/audioSpectrum.json`。

## 视觉系统

- 多套 `WorldTheme`：`obsidian`、`cream`、`lightPastel`、`deepAurora`、`popGreen`、`popCrimson`、`arcticMood`，随叙事在冷暗盘面与高饱和喜剧段落间切换。
- `KineticSubtitle` / `KineticFullScreen`：歌词整句高亮与口播巨型字。
- `SpectrumBar` 支持自定义渐变，`TopHUD` 显示 SHORT SQUEEZE 与股价指标。
- `Mascots` / `StageCanvas`：角色表演与舞台层次。

## 工程结构

```text
nvda-short-mv/
├── package.json / tsconfig.json / remotion.config.ts
├── public/          # 音频、字体
├── src/
│   ├── index.ts / Root.tsx / MainMV.tsx
│   ├── theme.ts / fonts.css / data/
│   ├── components/  # 字幕、吉祥物、频谱、HUD、舞台
│   └── scenes/      # 8 幕
└── out/             # 静帧质检图
```

[返回仓库主页](../README.md)
