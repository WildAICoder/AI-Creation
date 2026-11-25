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

---

新增项目时，在根目录新建同名文件夹，并在本页按同样格式加一段：标题、示意图、简介、运行方式、详细链接。
