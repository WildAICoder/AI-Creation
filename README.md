# AI-Creation

个人 AI 创作项目合集。每个项目一个目录，下面是当前作品。

## 暴风雨中的海上灯塔

![暴风雨中的海上灯塔 · 外景](./lighthouse-storm/captures/exterior.png)

外面是末日，屋里是归处。用 Three.js + Blender 构建的可交互实时 3D 电影场景：雷暴孤岛、灯塔与守塔人小屋位于同一空间，穿过木门即可从狂暴外景进入炉火温暖的室内，而窗外翻涌的仍是同一片海。

- **技术**：Three.js · Blender · Vite
- **运行**：`cd lighthouse-storm && npm install && npm run dev`
- **详细**：[项目 README](./lighthouse-storm/README.md)

## 宵雨小巷

![宵雨小巷 · 街角](./ramen-diorama/renders/yoi-ame.png)

雨夜街角拉面店微缩场景。四间町屋组成 L 形围合，双坡瓦顶、后巷自行车与樱树构成完整街景；拆掉屋顶可看到吧台、厨房和固定姿态的人物。网页支持拖拽环绕、缩放、雨效与预设视角。

- **技术**：Blender · Three.js
- **运行**：双击 `ramen-diorama/preview.cmd`，浏览器访问 `http://127.0.0.1:4175/`
- **详细**：[项目 README](./ramen-diorama/README.md) · [场景设计](./ramen-diorama/qa/scene-spec.md)

## 黄金狂掉 MV

![黄金狂掉 MV · 竖版封面](./gold-crash-mv/out/cover-3x4.png)

用 Remotion + React 全代码生成的动态歌词 MV。126 BPM、1 分 52 秒，画面随音频频谱与节拍脉冲变化，逐句歌词字幕、场景皮肤和 HUD 指标都由代码驱动，主题是黄金价格暴跌与风险提示。

- **技术**：Remotion · React · TypeScript
- **运行**：`cd gold-crash-mv && npm install && npm run dev`
- **详细**：[项目 README](./gold-crash-mv/README.md)

## 克劳德拜拜，全员吉米乃 MV

![克劳德拜拜 MV · 主视觉](./claude-to-gemini-mv/public/hero-3x4.jpg)

123 BPM 戏精对唱 MV：吐槽 Claude 秒封号、换节点改时区，最后全员搬家投奔 Gemini。吉祥物角色、高亮字幕与频谱全部由代码生成，约 1 分 15 秒。

- **技术**：Remotion · React · TypeScript
- **运行**：`cd claude-to-gemini-mv && npm install && npm run studio`
- **详细**：[项目 README](./claude-to-gemini-mv/README.md)

## 2027 国考上岸好运曲 MV

![国考 MV · 竖版封面](./guokao-2027-mv/out/cover-3x4.png)

120 BPM 红金喜庆祝福 MV：鸿运当头、神笔加持、逢考必过，把考试焦虑做成一段可转发的上岸好运仪式，约 1 分 30 秒。

- **技术**：Remotion · React · TypeScript
- **运行**：`cd guokao-2027-mv && npm install && npm run studio`
- **详细**：[项目 README](./guokao-2027-mv/README.md)

## 英伟达逼空大阳线 MV

![英伟达 MV · K 线静帧](./nvda-short-mv/out/prev_candle.png)

123 BPM 股市戏精对唱 MV：从 $125 做空到 $165 垂直大阳线，十一天翻脸、大空头彻底栽，把盘面做成洗脑短视频，约 1 分 30 秒。

- **技术**：Remotion · React · TypeScript
- **运行**：`cd nvda-short-mv && npm install && npm run studio`
- **详细**：[项目 README](./nvda-short-mv/README.md)

## Viral MV Studio

![Viral MV Studio](./viral-mv-studio/assets/logo.svg)

爆款短视频 MV 创作插件：把 Suno 洗脑提示词、0.1 秒级卡点 Remotion MV、3:4 / 4:3 封面图与发布文案打包成一条流水线。仓库内保留了解压后的插件源码与原始 zip 安装包。

- **技术**：Agent Skills · Python · Remotion
- **安装**：解压 zip 后放入 `~/.gemini/config/plugins/`（详见插件 README）
- **详细**：[插件 README](./viral-mv-studio/README.md) · [下载 v1.2.1](./viral-mv-studio-v1.2.1.zip)

## 雨夜前川站 · 龙猫

![龙猫雨夜站台 · 竖版封面](./longmao/outputs/龙猫雨夜站台-竖版3比4.png)

吉卜力风 Three.js 雨夜公交站微缩场景：龙猫撑伞陪小梅等车，路灯暖光、伞沿雨珠、水洼涟漪、萤火虫与公交进站动画全部实时生成，支持自由视角与物件点击互动。

- **技术**：Three.js · TypeScript · Vite
- **运行**：`cd longmao && npm install && npm run dev`
- **详细**：[项目 README](./longmao/README.md)

---

新增项目时，在根目录新建同名文件夹，并在本页按同样格式加一段：标题、示意图、简介、运行方式、详细链接。
