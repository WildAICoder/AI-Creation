# AI-Creation

个人 AI 创作项目合集。每个项目一个目录，入口见下表。

![暴风雨中的海上灯塔](./lighthouse-storm/captures/exterior.png)

## 项目

| 项目 | 简介 | 技术栈 | 入口 |
|---|---|---|---|
| 暴风雨中的海上灯塔 | 外面是末日，屋里是归处。可交互实时 3D 电影场景，含 45 秒自动导览、鼠标自由视角与场景互动。 | Three.js · Blender · Vite | [项目说明](./lighthouse-storm/README.md) |
| 宵雨小巷 | 雨夜街角微缩场景：L 形町屋围合、后巷细节与拆顶室内，支持拖拽环绕、雨效与预设视角。 | Blender · Three.js | [项目说明](./ramen-diorama/README.md) · [渲染图](./ramen-diorama/renders/yoi-ame.png) |

## 运行

- 灯塔：`cd lighthouse-storm && npm install && npm run dev`
- 宵雨小巷：双击 `ramen-diorama/preview.cmd`，浏览器访问 `http://127.0.0.1:4175/`（或在该目录运行 `node serve.mjs`）

> 新增项目时，在根目录新建同名文件夹，并在上表添加一行即可。
