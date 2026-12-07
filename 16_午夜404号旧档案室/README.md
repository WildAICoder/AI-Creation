# 16 · 午夜 404 号旧档案室

![16 午夜404号旧档案室 · 横版预览](./outputs/午夜404号旧档案室-横版4比3.png)

零构建、完全离线的第一人称 3D 密室逃脱。1998 年红星无线电厂 404 档案室，8 步机关、双室结构、零贴脸惊吓；关灯现码、紫光显影、柜后暗房，天亮前把门打开。

- **技术**：原生 HTML · CSS · JavaScript · Three.js（本地 vendor）
- **运行**：双击 `start-game.bat`，或 `npm start` 后访问 `http://localhost:8040`
- **测试**：`npm test`（机关流程 + 碰撞检测）
- **操作**：WASD 移动 · 点击锁定视角 · 点击物体交互 · F 紫外灯 · J 手记 · H 提示 · M 静音
- **详细**：[发布文案](./outputs/午夜404号旧档案室-发布文案.md)

## 工程结构

```
16_午夜404号旧档案室/
├── index.html            入口与 HUD
├── css/style.css         界面样式
├── js/
│   ├── main.js           主循环
│   ├── engine/           场景 / 相机 / 碰撞 / 交互 / UV 着色 / 音频
│   ├── game/             状态 / 道具 / 机关 / UI
│   └── assets/           房间构建 / 程序化贴图
├── vendor/three/         本地 Three.js（离线可用）
├── tests/                机关流程与碰撞测试
├── promo/                封面 / 预告片渲染脚本
├── outputs/              封面图与发布文案
└── start-game.bat        Windows 一键启动
```

[返回主页](../README.md)
