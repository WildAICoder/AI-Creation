# 黄金狂掉 MV

> 126 BPM · 1 分 52 秒 · 全代码生成的动态歌词 MV

![竖版封面](./out/cover-3x4.png)

![横版封面](./out/cover-4x3.png)

基于 **Remotion + React + TypeScript** 的程序化音乐视频。整支片子的画面、节拍脉冲、频谱、逐句歌词字幕与场景切换全部由代码生成，不使用外部视频素材。主题是黄金价格剧烈回撤：从 `5598 → 3502` 的断崖下跌，到「别追高、守住仓位」的风险提示，用快节奏 Nu-Disco 曲风配高密度动态排版。

成片规格：**1920×1080 / 30fps / 3358 帧（约 111.92 秒）**，音频随项目提供。

## 预览与渲染

环境要求：Node.js 18+。依赖包不入库，首次运行需安装。

```bash
cd gold-crash-mv
npm install
npm run dev      # 启动 Remotion Studio 预览
npm run build    # 渲染到 out/gold-crash-mv.mp4（H.264, CRF 18）
```

`src/Root.tsx` 还注册了两个 Still 合成：`Cover3x4`（1200×1600）与 `Cover4x3`（1600×1200），`out/cover-*.png` 是已渲染好的封面图。

## 场景结构

| 场景 | 时间 | 内容 |
|---|---|---|
| `ColdOpen` | 0–6.1s | 暴跌现场直击，回撤数字跳动 |
| `Chorus1` | 6.1–21.75s | 副歌「掉掉掉 / 跳跳跳 / 飙飙飙」密集字幕 |
| `Verse1` | 21.75–37.2s | 高点 5598、回撤 37%、单周跌近 9 个点 |
| `Spoken1` | 37.2–43.95s | 口播段，巨型居中动态排版 |
| `Chorus2` | 43.95–59.75s | 副歌再现，配色与光效变奏 |
| `Verse2` | 59.75–75.15s | 联储放鹰、美元美债走强、抛金补仓 |
| `Spoken2` | 75.15–86.1s | 第二段口播 |
| `FinalChorus` | 86.1–95.1s | 最后副歌「守住仓位第一条」 |
| `Outro` | 95.1–111.92s | 收尾排版与渐出 |

逐句字幕在 `src/data/timeline.ts`，为按上传 MP3 做词级对齐的 Whisper 校验文案；口播段关闭底部字幕，由中央大字承担画面。

## 视觉系统

- **音频驱动**：`src/data/audioSpectrum.json` 逐帧记录 beats / bass / rms / 频段能量，`theme.ts` 提供 `getBeatPulse`、`getBassEnergy`、`getSpectrumBands` 等接口，画面随节拍与低频脉冲。
- **动态排版**：`KineticSubtitle` 支持前缀 + 高亮药丸、逐词延时、`spring` 弹入；`KineticFX` 负责场景切换闪光。
- **场景皮肤**：`GridBackground` 提供 dark / coral / light / cream 多套底色与网格，`TopHUD` 显示 XAU/USD 回撤指标、章节代码和进度条。
- **频谱条**：`SpectrumBar` 支持 fire / white / aurora 等配色，随音乐能量变化。
- **字体**：`public/fonts/` 内置 Noto Sans SC 可变字体与 Cascadia Code，离线可渲染。

## 工程结构

```text
gold-crash-mv/
├── package.json / tsconfig.json / remotion.config.ts
├── src/
│   ├── index.ts / Root.tsx        # Remotion 注册与合成定义
│   ├── GoldCrashMV.tsx            # 主时间轴、场景元数据与 HUD 调度
│   ├── theme.ts                   # 尺寸、帧率、配色、音频能量工具
│   ├── data/                      # 时间轴/歌词、逐帧频谱数据
│   ├── components/                # 网格背景、HUD、频谱、字幕、特效、徽章
│   ├── scenes/                    # 9 个分场景
│   └── covers/                    # 横竖版封面合成
├── public/                        # 音频、字体、预览图
└── out/                           # 已渲染封面
```

[返回仓库主页](../README.md)
