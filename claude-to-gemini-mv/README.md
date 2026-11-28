# 克劳德拜拜，全员吉米乃 MV

> 123 BPM · 1 分 15 秒 · Nu-Disco Funk-Pop 戏精对唱 MV

![主视觉](./public/hero-3x4.jpg)

用 **Remotion + React + TypeScript** 全代码生成的动态歌词 MV。主题是「刚续会员秒封号，连夜搬家投奔 Gemini」：男女戏精对唱吐槽 Claude 封号、换节点改时区、发个你好就爆，最后全员上岸吉米乃。吉祥物角色、高亮药丸字幕与频谱随节拍同步，无外部视频素材。

成片规格：**1920×1080 / 30fps / 2249 帧（约 74.96 秒）**，音频为 `public/audio.mp3`，Remotion 合成 ID 为 `ClaudeToGeminiMV`。

## 预览与渲染

```bash
cd claude-to-gemini-mv
npm install
npm run studio   # Remotion Studio，端口 3000
npm run render   # 渲染到 out/claude-to-gemini-mv.mp4（H.264 + AAC）
```

`src/covers/` 内还有 `Cover3x4`（1200×1600）与 `Cover4x3`（1600×1200）两个 Still 合成，对应 `public/hero-*.jpg`。

## 场景结构

| 幕 | 文件 | 内容 |
|---|---|---|
| Act 0 | `Act0Title.tsx` | 片头切入，BPM / NU-DISCO FUNK-POP |
| Act 1 | `Act1Verse1.tsx` | 秒充秒封、美金报销、换节点改时区、果断拉黑 |
| Act 2 | `Act2Spoken1.tsx` | 口播段，巨型居中排版 |
| Act 3 | `Act3Verse2.tsx` | 新逃犯上岸、群主喊话、全员搬家 |
| Act 4 | `Act4Chorus1.tsx` | 副歌爆发，高饱和撞色 |
| Act 5 | `Act5Spoken2.tsx` | 第二段口播 |
| Act 6 | `Act6FinalChorus.tsx` | 最终副歌与品牌名连喊 |
| Act 7 | `Act7Outro.tsx` | 收尾排版 |

字幕逐句对齐到 123.05 BPM 的真实音频 onset（0.1 秒级校验），见 `src/data/timeline.ts`。

## 视觉系统

- `KineticSubtitle`：前缀 + 高亮词 + 药丸底色，逐词延时弹入。
- `Mascots`：两位吉祥物角色承担「戏精对唱」表演。
- `SpectrumBar` / `TopHUD`：音频频谱与 BILLING AUDIT、RISK SCORE 等动态指标。
- `StageCanvas` / `LightingWorld`：obsidian / gold 等多套场景皮肤。
- `StampBadge`：喜剧状态外挂徽章。

## 工程结构

```text
claude-to-gemini-mv/
├── package.json / tsconfig.json / remotion.config.ts
├── public/          # 音频、字体、横竖版主视觉
├── src/
│   ├── index.ts / Root.tsx / MVComposition.tsx
│   ├── theme.ts / data/            # 尺寸、配色、时间轴、频谱
│   ├── components/                 # 字幕、吉祥物、频谱、HUD、舞台
│   ├── scenes/                     # 8 幕
│   └── covers/                     # 横竖版封面
└── out/                            # 渲染输出目录
```

[返回仓库主页](../README.md)
