# 2027 国考上岸好运曲 MV

> 120 BPM · 1 分 30 秒 · 红金喜庆上岸祝福 MV

![竖版封面](./out/cover-3x4.png)

![横版封面](./out/cover-4x3.png)

用 **Remotion + React + TypeScript** 全代码生成的祝福向动态歌词 MV。以「听完这首歌，国考就上岸」为核心，红金喜庆视觉配 120 BPM 高燃节奏：鸿运当头、神笔加持、逢考必过、笔试 NO.1，把考试焦虑转成一段可转发的好运仪式。

成片规格：**1920×1080 / 30fps / 2687 帧（约 89.56 秒）**，音频为 `public/audio.mp3`，Remotion 合成 ID 为 `Guokao2027MV`。

## 预览与渲染

```bash
cd guokao-2027-mv
npm install
npm run studio       # Remotion Studio 预览
npm run typecheck    # TypeScript 检查
```

项目未内置 render 脚本，可用 Remotion CLI 渲染：

```bash
npx remotion render src/index.ts Guokao2027MV out/guokao-2027-mv.mp4 --codec=h264 --crf=18
```

## 场景结构

| 段落 | 场景 ID | 内容 |
|---|---|---|
| 片头 | `title` | GUOKAO 2027 · 上岸祝福企划 · LUCK STATUS 大吉 |
| 主歌 1 | `v1_hongyun` / `v1_score` / `v1_pen` / `v1_bell` | 鸿运、分数、神笔、钟声，红金开局 |
| 口播 1 | `spoken1` | 巨型居中祝福排版 |
| 主歌 2 | `v2_harbor` / `v2_easy` / `v2_shenlun` / `v2_pass` | 港湾、轻松、神论、通关 |
| 副歌 1 | `c1_lai` / `c1_hai` / `c1_bloom` / `c1_glory` | 来、海、绽放、荣耀，情绪推高 |
| 口播 2 | `spoken2` | 第二段口播 |
| 最终副歌 | `fc_top` / `fc_kuai` | 榜首、快，冲刺收尾 |
| 尾声 | `outro` | 上岸喜讯与祝福定格 |

逐句歌词与 HUD 状态见 `src/data/timeline.ts`，音频逐帧频谱见 `src/data/audioSpectrum.json`。

## 视觉系统

- 多套 `WorldTheme`：`imperialCrimson` 红金主视觉、`lightPastel`、`deepAurora` 等情绪反差。
- `TopHUD` 显示「LUCK STATUS 大吉 / 欧气 +999% / 答题手感 会猜全对 / 笔试 NO.1」等指标。
- `KineticSubtitle` 支持整句完整呈现 + 重点词高亮，`KineticFullScreen` 负责口播段大字。
- `Mascots` 与 `StageCanvas` 承担角色表演与舞台层次。
- 字体随项目打包：`NotoSansSC`、`NotoSerifSC`、`CascadiaCode`，离线可渲染。

## 工程结构

```text
guokao-2027-mv/
├── package.json / tsconfig.json / remotion.config.ts
├── public/          # 音频、三套字体、横竖版主视觉
├── src/
│   ├── index.ts / Root.tsx / GuokaoMV.tsx
│   ├── theme.ts / styles.css / data/
│   ├── components/  # 字幕、吉祥物、频谱、HUD、舞台
│   ├── scenes/      # Act0–7 场景模块
│   └── covers/      # 横竖版封面合成
└── out/             # 已渲染封面
```

[返回仓库主页](../README.md)
