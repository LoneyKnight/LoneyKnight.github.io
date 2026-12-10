/**
 * LoneyKnight — Site Copy, Workbench Captures, Devlogs & Future Repo Hook
 *
 * 【新增文章方式】
 * 1. 在 posts/ 目录下新建文章页面（可参考 posts/godot4-3d-pixel-jet-pipeline.html）。
 * 2. 在下方 articles 数组顶部追加一条记录即可，首页工坊日志流会自动渲染与计数。
 *
 * 【后续展示仓库方式】
 * repositories 当前为空数组，页面不会显示仓库模块；填入条目后将自动显现。
 */

window.LONEYKNIGHT_DATA = {
  profile: {
    handle: 'LoneyKnight',
    githubUrl: 'https://github.com/LoneyKnight',
    stack: ['Godot 4.7', '3D→Pixel', 'HD-2D', 'GLSL', 'VFX'],
  },

  /**
   * 采样自 city-game 北欧水粉大世界 V5.1 的真实调色板（点击可复制色值）
   */
  palette: [
    { hex: '#161E26', zh: '峡湾深海', en: 'Fjord Sea' },
    { hex: '#36495A', zh: '铁冠城岩', en: 'Ironcrown Stone' },
    { hex: '#6D9864', zh: '雪松叶簇', en: 'Pine Foliage' },
    { hex: '#E0B45A', zh: '篝火暖金', en: 'Torch Gold' },
    { hex: '#D95D4A', zh: '琥珀村瓦', en: 'Amber Roof' },
  ],

  /**
   * 点击像素骑士头像时的开发日常彩蛋（克制、非中二）
   */
  devQuips: {
    zh: [
      '// 60 FPS · Pure Nearest · 0 MSAA',
      '// 铁冠堡巡逻中 · city-game V5.1',
      '// Bayer 4×4 抖动矩阵已就绪',
      '// SubViewport 370×208 · 整数倍率输出',
    ],
    en: [
      '// 60 FPS · Pure Nearest · 0 MSAA',
      '// Patrolling Ironcrown · city-game V5.1',
      '// Bayer 4×4 ordered dithering armed',
      '// SubViewport 370×208 · Integer Upscale',
    ],
  },

  /**
   * 首页顶部交互式实机监视台（100% 真实引擎画面，零 AI 概念图）
   */
  workbenchModes: [
    {
      id: 'compare',
      type: 'compare',
      tabZh: 'HD ↔ 208p 对比',
      tabEn: 'HD ↔ 208P SPLIT',
      leftSrc: './assets/pixel-3d-arpg/native-hd.png',
      rightSrc: './assets/pixel-3d-arpg/pixel-208p.png',
      leftLabel: '◀ NATIVE 3D HD (1280×720)',
      rightLabel: '208P PIXELATED + BAYER 4×4 ▶',
      readoutZh: '<strong>缓冲</strong> 370×208 vs 原生 HD · <strong>采样</strong> Nearest · <strong>抖动</strong> Bayer 4×4 · <strong>引擎</strong> Godot 4.7.2',
      readoutEn: '<strong>BUFFER</strong> 370×208 vs Native HD · <strong>FILTER</strong> Nearest · <strong>DITHER</strong> Bayer 4×4 · <strong>GODOT</strong> 4.7.2',
      zoomSrc: './assets/pixel-3d-arpg/pixel-208p.png',
      zoomPixelated: true,
      url: './posts/pixel-3d-arpg-godot-pipeline.html',
    },
    {
      id: 'evolution',
      type: 'single',
      tabZh: 'V1→V5.1 演进',
      tabEn: 'V1→V5.1 GIF',
      src: './assets/city-game/overworld-evolution.gif',
      pixelated: false,
      badgeZh: 'TIMELAPSE · V1 → V5.1 六轮演进',
      badgeEn: 'TIMELAPSE · V1 → V5.1 EVOLUTION',
      readoutZh: '<strong>city-game</strong> 北欧水粉大世界 V1→V5.1 六轮视觉演进实录（1 秒/阶段）',
      readoutEn: '<strong>city-game</strong> Nordic pixel overworld V1 → V5.1 six-round visual evolution (1s/stage)',
      url: './posts/city-game-hd2d-overworld-workflow.html',
    },
    {
      id: 'overworld',
      type: 'single',
      tabZh: '1080p 大世界',
      tabEn: '1080P OVERWORLD',
      src: './assets/city-game/overworld-final-1080p.webp',
      pixelated: false,
      badgeZh: 'CITY-GAME · 琥珀村与峡湾海岸',
      badgeEn: 'CITY-GAME · AMBER VILLAGE & FJORD',
      readoutZh: '<strong>分辨率</strong> 1920×1080 · <strong>森林</strong> t3ssel8r 体积叶簇 · <strong>尾波</strong> 开尔文 V 字波',
      readoutEn: '<strong>RES</strong> 1920×1080 · <strong>TREES</strong> t3ssel8r Leaf-Puffs · <strong>WAKE</strong> Kelvin V-Wave',
      url: './posts/city-game-hd2d-overworld-workflow.html',
    },
    {
      id: 'battle',
      type: 'single',
      tabZh: '50v50 战场',
      tabEn: '50V50 BATTLE',
      src: './assets/city-game/battlefield-1080p.webp',
      pixelated: false,
      badgeZh: 'CITY-GAME · 50v50 HD-2D 荒野战场',
      badgeEn: 'CITY-GAME · 50V50 HD-2D BATTLEFIELD',
      readoutZh: '<strong>模式</strong> 亲自作战 / 战术指挥双切 · <strong>动画</strong> 2-Bone IK 步态 + 重骑俯枪冲锋',
      readoutEn: '<strong>MODE</strong> Action / Tactical Command · <strong>ANIM</strong> 2-Bone IK + Shock Cavalry',
      url: './posts/city-game-hd2d-overworld-workflow.html',
    },
    {
      id: 'outline',
      type: 'single',
      tabZh: '正交 3D 描边',
      tabEn: 'ORTHO OUTLINE',
      src: './assets/pixel-3d-arpg/ortho-outline.png',
      pixelated: true,
      badgeZh: 'SHADER LAB · 正交 Texel Snap + 3D 轮廓',
      badgeEn: 'SHADER LAB · ORTHO SNAP + 3D OUTLINE',
      readoutZh: '<strong>相机</strong> 正交亚像素对齐 · <strong>描边</strong> 深度/法线边缘检测 · <strong>布料</strong> Verlet 实时披风',
      readoutEn: '<strong>CAM</strong> Ortho Texel Snapping · <strong>EDGE</strong> Depth/Normal Outline · <strong>CLOTH</strong> Verlet Cape',
      url: './posts/pixel-3d-arpg-godot-pipeline.html',
    },
  ],

  i18n: {
    zh: {
      pageTitle: 'LoneyKnight · 像素渲染与独立游戏工坊',
      skipToContent: '跳至正文',
      brandSub: '像素渲染与独立游戏工坊',
      navDevlogs: '工程日志',
      navRepos: '仓库',
      themeToLight: '雪原浅色',
      themeToDark: '峡湾深色',
      monitorTitle: '实机渲染监视台（支持滑块拖拽对比）',
      monitorCta: '阅读对应拆解 →',
      zoomBtn: '放大检视',
      inspectorAbout: 'INSPECTOR // 关于',
      tagline: '图形渲染 · 独立游戏',
      bio: '独立游戏与实时图形折腾者。专注 Godot 4、3D 转像素渲染管线、HD-2D 视觉工作流与声明式 VFX 工具链，这里记录每一帧的拆解与实机复现。',
      paletteLabel: 'CITY-GAME 实机色板',
      paletteHint: '点击复制',
      copyId: '复制 ID',
      inspectorFilter: 'FILTER // 主题分类',
      allTopics: '全部日志',
      feedTitle: 'DEVLOG & 技术拆解',
      feedCountSuffix: '篇工程实录',
      readMore: '阅读全文 →',
      reposTitle: 'OPEN SOURCE // 开源与实验仓库',
      footerTagline: '2026',
      toastCopiedId: '已复制 ID：LoneyKnight',
      toastCopiedHex: '已复制色值：',
      toastThemeLight: '已切换至雪原浅色',
      toastThemeDark: '已切换至峡湾深色',
    },
    en: {
      pageTitle: 'LoneyKnight · Pixel Rendering & Indie Dev Workbench',
      skipToContent: 'Skip to main content',
      brandSub: 'PIXEL RENDERING & DEVLOG',
      navDevlogs: 'Devlogs',
      navRepos: 'Repos',
      themeToLight: 'SNOW',
      themeToDark: 'FJORD',
      monitorTitle: 'LIVE RENDER VIEWPORT (DRAG TO COMPARE)',
      monitorCta: 'READ BREAKDOWN →',
      zoomBtn: 'INSPECT',
      inspectorAbout: 'INSPECTOR // ABOUT',
      tagline: 'Graphics & Indie Dev',
      bio: 'Indie gamedev & real-time graphics engineer. Building 3D-to-pixel pipelines, HD-2D worlds, and declarative VFX tooling in Godot 4 — frame by frame.',
      paletteLabel: 'CITY-GAME PALETTE',
      paletteHint: 'CLICK TO COPY',
      copyId: 'Copy ID',
      inspectorFilter: 'FILTER // TOPICS',
      allTopics: 'All Entries',
      feedTitle: 'DEVLOGS & BREAKDOWNS',
      feedCountSuffix: 'ENTRIES',
      readMore: 'READ ARTICLE →',
      reposTitle: 'OPEN SOURCE // REPOSITORIES',
      footerTagline: '2026',
      toastCopiedId: 'Copied handle: LoneyKnight',
      toastCopiedHex: 'Copied swatch: ',
      toastThemeLight: 'Switched to Snow Light',
      toastThemeDark: 'Switched to Fjord Dark',
    },
  },

  /**
   * 文章列表（首页自动渲染，倒序编号 LOG #N → LOG #01）
   */
  articles: [
    {
      title: 'Godot 4 实时 3D 像素风战机渲染拆解：三个硬开关与工程边界',
      titleEn: 'Godot 4 3D-to-Pixel-Art Jet Pipeline: Three Sharp Switches & Trade-offs',
      date: '2026.12.08',
      tag: '像素渲染',
      tagEn: 'Pixel Rendering',
      readTime: '7 分钟',
      readTimeEn: '7 min read',
      code: '640×360 / 3-BAND CEL',
      schematic: 'jet',
      summary:
        '抛弃 MSAA / Mipmap 模糊去闪与 8 方向锁帧：逐帧拆解 640×360 亚像素相机对齐、纯 Nearest + 3 阶街机光照、只包金属机身的二值 1px 描边与马赫激波环尾焰，以及实战落地的 4 个真实边界。',
      summaryEn:
        'Skip MSAA blur and angle-locking: a frame-by-frame breakdown of 640×360 sub-pixel camera snapping, pure Nearest + 3-band arcade cel lighting, hull-only binary 1px outlines, Mach shock-diamond afterburners, and 4 real production trade-offs.',
      url: './posts/godot4-3d-pixel-jet-pipeline.html',
    },
    {
      title: '从横版原型到 1080p 北欧水粉大世界与 50v50 HD-2D 战场：人机协同视觉演进实录',
      titleEn: 'From Side-Scroller to 1080p Nordic Pixel Overworld & 50v50 HD-2D Battlefield',
      date: '2026.12.08',
      tag: '游戏开发与渲染',
      tagEn: 'Gamedev & Art',
      readTime: '10 分钟',
      readTimeEn: '10 min read',
      code: 'CITY-GAME / HD-2D 1080P',
      thumb: './assets/city-game/overworld-final-1080p.webp',
      pixelated: false,
      summary:
        '完整记录 Godot 4.7.2 项目 city-game 的人机协同制作流：50v50 HD-2D 亲自作战/指挥双模式战场、IK 步态与骑兵冲锋修复，以及北欧水粉像素大世界 V1→V5.1 六轮演进（含 1 秒演进动图、t3ssel8r 体积叶簇森林、零锯齿海岸与防跑偏文档固化）。',
      summaryEn:
        'Full production log of city-game in Godot 4.7.2: 50v50 HD-2D Action/Command battlefield, IK walk & cavalry gallop fixes, and 6-round Nordic pixel-diorama overworld evolution (1s evolution GIF, t3ssel8r normal-transferred foliage, pixel terrain atlas, and AGENTS.md style lock).',
      url: './posts/city-game-hd2d-overworld-workflow.html',
    },
    {
      title: '《Verse Project》物理化 HUD 与太空硬写实渲染拆解',
      titleEn: 'Dissecting Verse Project: Physicalized HUD & Space Photorealism',
      date: '2026.12.08',
      tag: '图形与渲染',
      tagEn: 'Rendering',
      readTime: '8 分钟',
      readTimeEn: '8 min read',
      code: 'HUD / RAY-PLANE MATH',
      schematic: 'hud',
      summary:
        '从一段 17 秒实机演示逐帧拆解：3D 组合玻璃平显的三层叠加渲染、准直投影与射线求交去视差数学、手持平板 AR 通道，以及“零假补光”下的 NASA 级太空光学摄影管线。',
      summaryEn:
        'A frame-by-frame engineering breakdown of Verse Project: 3-layer physicalized combiner HUDs, collimation & ray-plane target projection, handheld AR capture, and zero-fill-light NASA-style space optics.',
      url: './posts/verse-project-hud-rendering.html',
    },
    {
      title: 'maneki-vfx 架构拆解：声明式 JSON→GLSL 特效与 AI 视觉闭环',
      titleEn: 'Dissecting maneki-vfx: Declarative JSON-to-GLSL VFX & AI Visual Loop',
      date: '2026.12.07',
      tag: 'VFX 与工具链',
      tagEn: 'VFX & Tooling',
      readTime: '7 分钟',
      readTimeEn: '7 min read',
      code: 'JSON → GLSL COMPILER',
      schematic: 'vfx',
      summary:
        '深度剖析面向 Godot 4 的开源特效系统 maneki-vfx：单一事实源的 JSON→GLSL 编译管线、零模拟纯时间函数粒子数学模型、接触表驱动的多模态 Agent 视觉自检闭环，以及生产级工程细节与边界。',
      summaryEn:
        'An architectural teardown of maneki-vfx for Godot 4: single-source JSON-to-GLSL compilation, simulation-free analytic vertex-shader particles, contact-sheet multimodal agent loops, and production trade-offs.',
      url: './posts/maneki-vfx-architecture.html',
    },
    {
      title: '实时 3D 转像素 ARPG 渲染拆解与 Godot 4.7 实机复现',
      titleEn: 'Real-Time 3D-to-Pixel ARPG Rendering & Godot 4.7 Reproduction',
      date: '2026.12.08',
      tag: '图形与渲染',
      tagEn: 'Rendering',
      readTime: '7 分钟',
      readTimeEn: '7 min read',
      code: '370×208 / BAYER 4×4',
      thumb: './assets/pixel-3d-arpg/pixel-208p.png',
      pixelated: true,
      summary:
        '从 @Medivhus 的暗黑像素 ARPG 演示考证实时 3D 骨骼与像素化渲染管线，并在 Godot 4.7.2 中实机复现低分辨率 SubViewport、正交 Texel Snapping、Bayer 4×4 色阶抖动、3D 深度/法线描边与 Verlet 实时布料披风。',
      summaryEn:
        'Dissecting @Medivhus’s fluid pixel-3D ARPG clip and rebuilding the full pipeline in Godot 4.7.2: low-res SubViewport, orthographic texel snapping, Bayer 4×4 quantization, depth/normal outlines, and real-time Verlet cloth capes.',
      url: './posts/pixel-3d-arpg-godot-pipeline.html',
    },
  ],

  /**
   * 仓库列表：留空则页面完全不展示仓库模块；填入条目后将自动呈现
   * {
   *   name: 'repo-name',
   *   description: '项目简介...',
   *   url: 'https://github.com/LoneyKnight/repo-name',
   *   craft: 'Godot / GLSL'
   * }
   */
  repositories: [],
};
