# LoneyKnight · 像素渲染与独立游戏工坊

**LoneyKnight** 的个人技术工坊与工程拆解站（托管于 [loneyknight.github.io](https://loneyknight.github.io/)），采用 **Hi-Bit Pixel Craft / 北欧水粉工作台** 风格，全站零 AI 概念插图，所有视觉均由真实引擎实机画面与手工像素矢量构成。

## 站点特性

- **交互式实机监视台**：内置 **Native 3D HD ↔ 208p 像素化** 拖拽对比滑块，以及 `city-game` V1→V5.1 演进动图、1080p 北欧大世界、50v50 HD-2D 战场、正交 3D 轮廓描边 5 组实机切换与全屏 1:1 像素检视灯箱。
- **个人工坊侧栏（Inspector）**：手工 16×16 红披风像素骑士头像（取材自 `city-game` 主角）、可点击复制的 `city-game` 五色实机调色板、主题分类实时筛选。
- **统一文章阅读系统**：全部文章页共享 `css/article.css` 与 `js/article.js`，支持自动目录导航、代码块一键复制、图片点击放大与 `NEAREST / SMOOTH` 过滤切换、以及随深浅色主题自适应的 SVG 管线架构图。
- **深浅色 & 双语**：默认「峡湾深色」，支持一键切换「雪原浅色」与 `中 / EN`（跨首页与文章页同步持久化）。
- **零构建维护**：纯静态 HTML / CSS / JS，无打包依赖。

## 如何新增文章

1. 在 `posts/` 目录下参考 [`posts/godot4-3d-pixel-jet-pipeline.html`](./posts/godot4-3d-pixel-jet-pipeline.html) 新建文章页面。
2. 在 [`js/site-data.js`](./js/site-data.js) 的 `articles` 数组顶部添加一条记录，首页日志流与分类计数会自动更新：

```js
{
  title: '文章标题',
  titleEn: 'English Title (Optional)',
  date: '2026.12.10',
  tag: '像素渲染',
  tagEn: 'Pixel Rendering',
  readTime: '6 分钟',
  readTimeEn: '6 min read',
  code: 'SHADER / PIPELINE',
  thumb: './assets/your-capture.webp', // 可选：真实实机图路径
  pixelated: false,                    // 可选：低分辨率像素图设为 true
  summary: '简短摘要……',
  summaryEn: 'Short summary...',
  url: './posts/your-article.html',
}
```

## 后续如何展示仓库

打开 [`js/site-data.js`](./js/site-data.js)，向 `repositories` 数组填入条目即可自动呈现对应板块；留空则保持隐藏。
