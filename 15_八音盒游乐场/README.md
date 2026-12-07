# 15 · 八音盒游乐场

![15 八音盒游乐场 · 横版预览](./musicbox-park/out/八音盒圣诞游园-横版4比3.png)

拧动发条，打开一只胡桃木八音盒——盒中是一座飘着雪的微缩圣诞游乐园。Three.js + Blender 全代码生成：旋转木马、摩天轮、过山车、海盗船与蒸汽小火车，雪夜暖光与八音盒旋律同步驱动。

- **技术**：Three.js · Blender · Vite · Web Audio
- **一键启动**：双击 `一键启动_Windows.cmd` 或 `一键启动_Mac.command`，自动打开浏览器
- **开发运行**：`cd musicbox-park && npm install && npm run dev`
- **交互**：拧发条启动 · 鼠标拖拽环绕 · 滚轮缩放 · 点击设施触发动画

## 工程结构

```
15_八音盒游乐场/
├── 一键启动_Windows.cmd     Windows 一键启动（免安装）
├── 一键启动_Mac.command     Mac 一键启动（免安装）
├── vibe_images/             原始参考图
└── musicbox-park/
    ├── index.html / dist/   入口与预构建产物
    ├── web/src/             Three.js 场景 / 动画 / 音频 / 交互
    ├── blender/             Blender 建模脚本
    ├── tools/               封面 / 截图 / QA / 音频渲染脚本
    ├── public/              模型与照片资源
    ├── shots/               过程截图与 QA 图
    └── out/                 封面图
```

[返回主页](../README.md)
