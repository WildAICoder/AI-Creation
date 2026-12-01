# 普通人的一生

![示意图：拖动透镜走过 0 岁到 80 岁](./preview.svg)

由 **SuperMataFly** 制作的交互式像素艺术。拖动水晶透镜，在「现实 Reality」与「透镜 Lens」之间切换，走过一个普通人从 0 岁到 80 岁的一生：出生、上学、高考、打工、恋爱、成家、育儿、中年、送娃、退休、晚年——同一段人生，两种看法。

> 上图是概念示意图，实际画面请直接打开 HTML 文件。

## 打开方式

单文件作品，零依赖，无需安装：

```bash
# 直接双击 life-switch-supermatafly.html
# 或在目录内启动一个静态服务：
python -m http.server 8000
# 浏览器访问 http://localhost:8000/life-switch-supermatafly.html
```

## 交互

- **拖动透镜**：左右移动，在当前年龄的现实与另一面之间切换
- **滚轮 / 方向键**：切换人生阶段
- **空格**：自动播放一生；可开启循环播放
- **声音开关**：切换程序化环境音效

## 14 个人生阶段

| 年龄 | 阶段 |
|---|---|
| 0岁 | 出生 Birth |
| 7岁 | 小学 Childhood |
| 14岁 | 初中 Teen Bike |
| 18岁 | 高考 Gaokao |
| 22岁 | 毕业 Graduate |
| 25岁 | 打工 Hustle |
| 26岁 | 恋爱 In Love |
| 28岁 | 结婚 Wedding |
| 30岁 | 生子 Newborn |
| 38岁 | 育儿 Family |
| 45岁 | 中年 Midlife |
| 55岁 | 送娃 Farewell |
| 68岁 | 退休 Retire |
| 80岁 | 晚年 Starlight |

## 文件

```text
普通人的一生/
├── life-switch-supermatafly.html  # 全部 HTML/CSS/JS 与像素场景
├── preview.svg                    # 本页示意图
└── README.md
```

[返回仓库主页](../README.md)
