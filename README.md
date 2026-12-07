# LoneyKnight · 个人主页

为 **LoneyKnight** 定制的暗黑中世纪哥特骑士风格个人主页与文章站（托管于 [loneyknight.github.io](https://loneyknight.github.io/)）。

## 站点结构

- **首屏视觉**：暗黑哥特板甲孤骑油画主视觉 + 矢量孤星新月徽章 + Canvas 余烬 / 月华粒子氛围。
- **文章列表（Chronicles）**：哥特尖拱铠甲圣龛配数据驱动的文章列表，已收录首篇文章《Verse Project 物理化 HUD 与太空硬写实渲染拆解》。
- **天象与火漆印记**：实时推算月相（SVG 几何明暗面）与中世纪圣时更漏，点击绯红火漆蜡印可切换古典拉丁格言。
- **双氛围 & 双语**：支持「炉火 / 寒月」光影氛围与 `中 / EN` 切换。
- **不展示仓库**：`repositories` 默认留空，页面不显示任何仓库模块。

## 如何新增文章

1. 在 `posts/` 目录下参考 [`posts/verse-project-hud-rendering.html`](./posts/verse-project-hud-rendering.html) 新建文章页面。
2. 在 [`js/site-data.js`](./js/site-data.js) 的 `articles` 数组顶部添加一条条目，首页文章列表会自动更新：

```js
{
  title: '文章标题',
  titleEn: 'English Title (Optional)',
  date: '2026.12.08',
  tag: '分类标签',
  tagEn: 'Category',
  readTime: '6 分钟',
  readTimeEn: '6 min read',
  summary: '简短摘要……',
  summaryEn: 'Short summary...',
  url: './posts/your-article.html',
}
```

## 后续如何展示仓库

打开 [`js/site-data.js`](./js/site-data.js)，向 `repositories` 数组中填入条目即可自动呈现对应板块；留空则保持隐藏。
