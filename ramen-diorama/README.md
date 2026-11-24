# 宵雨小巷

以参考图为依据的雨夜街角微缩场景。西侧和后侧的四间町屋组成 L 形围合，双坡瓦顶、山墙和侧面木窗覆盖完整的建筑进深。顺着街角走入后巷能看到自行车、后门雨篷、送货箱、长凳和壁灯。人物为固定姿态的风格化模型。

## 打开场景

- **Blender** — 打开 `blender/yoi-ame.blend`。模型、灯光、相机和打包材质均包含在文件内。场景按底座、店铺、屋顶、吧台与厨房、人物、街巷道具、樱树分组。隐藏 `03 ROOF` 可查看室内。
- **Three.js** — 双击 `preview.cmd` 启动本地预览，需要 Node.js。窗口保持打开时可在浏览器访问 `http://127.0.0.1:4175/`。支持拖拽环绕、缩放、拆顶、雨效和三个预设视角。
- **GLB** — `web/assets/yoi-ame.glb` 含模型分组及基础材质，可导入 Blender 或其他支持 glTF 2.0 的工具。
- **渲染图** — `renders/yoi-ame.png` 是街角成图，`renders/rear.png` 为后巷横幅视角，`renders/interior.png` 是拆顶细节图。

## 源文件与检查

`blender/build_scene.py` 是场景生成入口，几何构造在同目录的 Python 模块中。预览的 Three.js 源码在 `web/viewer.js`。

`qa/geometry.json` 记录关键部位检查，覆盖邻铺实际进深和屋顶净空、樱树与檐口、架空线、衣物与柜台、碗底、自行车位置和车轮高度。檩条、家具节点、容器内容物和表面装饰有装配需要的接触区域。

如需在 Windows 上重新生成场景，可在项目根目录运行下列命令。命令使用随项目提供的贴图、Windows 宋体字库及可通过 PATH 访问的 Blender。招牌在保存前已转为网格，因此打开现有模型时无需安装字体。

```powershell
blender -b --python-exit-code 1 -P ./blender/build_scene.py -- --size 1440 --samples 47
```
