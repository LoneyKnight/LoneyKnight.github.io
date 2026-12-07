# LoneyKnight · 孤骑圣殿

**`Solus Sed Invictus`** — 为 **LoneyKnight** 定制的暗黑哥特中世纪骑士风格个人主页（托管于 [loneyknight.github.io](https://loneyknight.github.io/)）。

## 视觉与交互特色

- **专属暗黑中世纪油画视觉**：黑钢哥特板甲孤骑、残月尖拱教堂与烛光铠甲盾牌静物插画。
- **双守望氛围模式**：支持在「炉火守望（暖金余烬）」与「寒月孤守（冷银月华）」之间一键切换。
- **中英双语文案**：内置 `中 / EN` 切换，完整保留拉丁文骑士格言。
- **实时中世纪天象守望台**：纯前端实时推算当前月相（SVG 几何明暗面）与中世纪圣时更漏（Canonical Hours）。
- **绯红火漆蜡印交互**：点击骑士火漆蜡印可伴随金火星屑启封下一则骑士箴言。
- **纯粹留白，零文章/零仓库展示**：当前严格不展示任何文章或仓库。

## 后续如何添加文章或仓库

打开 [`js/site-data.js`](./js/site-data.js)，向 `articles` 或 `repositories` 数组中填入内容即可。留空时页面完全不显示对应板块；填入条目后会自动以同款哥特风格渲染板块及顶部导航：

```js
articles: [
  {
    title: '孤骑札记 · 第一章',
    date: '2026-12-08',
    summary: '简短摘要……',
    url: './posts/first-note.html',
    tag: 'Chronicle',
  },
],

repositories: [
  {
    name: 'my-project',
    description: '项目简介……',
    url: 'https://github.com/LoneyKnight/my-project',
    craft: 'Godot / Rust',
  },
],
```

## 本地预览

```bash
python -m http.server 8080
```

在浏览器访问 `http://localhost:8080` 即可预览。
