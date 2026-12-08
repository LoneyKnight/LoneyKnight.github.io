/**
 * LoneyKnight — Site Copy, Articles & Future Repository Hook
 *
 * 【新增文章方式】
 * 1. 在 posts/ 目录下新建文章页面（可参考 posts/verse-project-hud-rendering.html）。
 * 2. 在下方 articles 数组顶部追加一条记录即可，首页「文章」板块会自动渲染。
 *
 * 【后续展示仓库方式】
 * repositories 当前为空数组，页面不会显示任何仓库模块；填入条目后将自动显现。
 */

window.LONEYKNIGHT_DATA = {
  profile: {
    handle: 'LoneyKnight',
    githubUrl: 'https://github.com/LoneyKnight',
    mottoLatin: 'SOLUS SED INVICTUS',
  },

  i18n: {
    zh: {
      pageTitle: 'LoneyKnight · 个人主页',
      skipToContent: '跳至正文',
      navArticles: '文章',
      vigilHearth: '炉火',
      vigilMoon: '寒月',
      vigilToggleLabel: '切换炉火/寒月光影模式',
      langToggleLabel: 'Switch to English',
      githubNav: 'GitHub',

      heroKickerPrefix: 'ANNO DOMINI',
      heroKickerSuffix: 'LONEYKNIGHT',
      heroEpithet: 'LONEYKNIGHT · 个人笔记与居所',
      heroQuote: '在暗夜与炉火之间，记录技术拆解、造物心得与随想。',
      heroEnter: '阅读文章',
      heroGithub: 'GitHub',
      scrollCue: '文章列表',

      chroniclesKicker: 'CHRONICLES',
      chroniclesTitle: '文章',
      chroniclesLead: '关于图形渲染、游戏机制与工程实践的拆解记录，不定期更新。',
      readMore: '阅读全文',
      armoryCaptionTitle: 'LONEYKNIGHT · ARMORY',
      armoryCaptionSub: '孤星与新月纹章',

      sigillumKicker: 'SIGILLUM ET HOROLOGIUM',
      sigillumTitle: '天象与火漆印记',
      moonLabel: '今夜月相',
      watchLabel: '中世纪圣时',
      yearLabel: '纪年',
      sealHint: '轻触火漆印章，切换一则古典拉丁格言',
      sealAria: '切换下一则古典拉丁格言',

      gateKicker: 'PORTA',
      gateTitle: '更多与联系',
      gateSubtitle: '日常代码实验与开源足迹，皆收录于 GitHub 主页。',
      gateGithubBtn: '前往 GitHub',
      gateCopyBtn: '复制 ID',
      toastCopied: '已复制：LoneyKnight',
      toastModeHearth: '已切换至炉火氛围',
      toastModeMoon: '已切换至寒月氛围',

      reposKicker: 'ARMAMENTARIUM',
      reposTitle: '项目与仓库',
      navRepos: '仓库',
    },

    en: {
      pageTitle: 'LoneyKnight · Personal Keep',
      skipToContent: 'Skip to main content',
      navArticles: 'Chronicles',
      vigilHearth: 'Hearth',
      vigilMoon: 'Moonlit',
      vigilToggleLabel: 'Toggle hearth or moonlit lighting',
      langToggleLabel: '切换为中文',
      githubNav: 'GitHub',

      heroKickerPrefix: 'ANNO DOMINI',
      heroKickerSuffix: 'LONEYKNIGHT',
      heroEpithet: 'THE PERSONAL KEEP OF LONEYKNIGHT',
      heroQuote: 'A quiet dark-medieval home for graphics breakdowns, engineering notes, and craft.',
      heroEnter: 'Read Chronicles',
      heroGithub: 'GitHub',
      scrollCue: 'Chronicles',

      chroniclesKicker: 'CHRONICLES',
      chroniclesTitle: 'Articles',
      chroniclesLead: 'Technical notes on rendering, game systems, and engineering craft — updated over time.',
      readMore: 'Read Article',
      armoryCaptionTitle: 'LONEYKNIGHT · ARMORY',
      armoryCaptionSub: 'Lone Star & Crescent Crest',

      sigillumKicker: 'SIGILLUM ET HOROLOGIUM',
      sigillumTitle: 'Watchtower & Wax Seal',
      moonLabel: 'Lunar Phase',
      watchLabel: 'Canonical Hour',
      yearLabel: 'Era',
      sealHint: 'Press the crimson wax seal to reveal another classical maxim',
      sealAria: 'Reveal next classical maxim',

      gateKicker: 'PORTA',
      gateTitle: 'Elsewhere',
      gateSubtitle: 'Code experiments and open-source work live on GitHub.',
      gateGithubBtn: 'Visit GitHub',
      gateCopyBtn: 'Copy Handle',
      toastCopied: 'Copied: LoneyKnight',
      toastModeHearth: 'Switched to Hearth lighting',
      toastModeMoon: 'Switched to Moonlit lighting',

      reposKicker: 'ARMAMENTARIUM',
      reposTitle: 'Repositories',
      navRepos: 'Repos',
    },
  },

  /**
   * 文章列表（首页第二板块直接渲染）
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
      summary:
        '从 @Medivhus 的暗黑像素 ARPG 演示考证实时 3D 骨骼与像素化渲染管线，并在 Godot 4.7.2 中实机复现低分辨率 SubViewport、正交 Texel Snapping、Bayer 4×4 色阶抖动、3D 深度/法线描边与 Verlet 实时布料披风。',
      summaryEn:
        'Dissecting @Medivhus’s fluid pixel-3D ARPG clip and rebuilding the full pipeline in Godot 4.7.2: low-res SubViewport, orthographic texel snapping, Bayer 4×4 quantization, depth/normal outlines, and real-time Verlet cloth capes.',
      url: './posts/pixel-3d-arpg-godot-pipeline.html',
    },
  ],

  /**
   * 古典拉丁格言（点击绯红火漆蜡印轮换）
   */
  maxims: [
    {
      latin: 'Festina lente.',
      zh: '缓步致远，欲速不达。',
      en: 'Make haste slowly.',
    },
    {
      latin: 'Per aspera ad astra.',
      zh: '循此苦旅，以达星辰。',
      en: 'Through hardships to the stars.',
    },
    {
      latin: 'Fortis in arduis.',
      zh: '身处逆境，愈加坚毅。',
      en: 'Strong in difficulties.',
    },
    {
      latin: 'Faber est suae quisque fortunae.',
      zh: '每个人都是自己命运的铁匠。',
      en: 'Every person is the smith of their own fortune.',
    },
    {
      latin: 'Lux in tenebris.',
      zh: '微光自暗夜生。',
      en: 'Light within darkness.',
    },
    {
      latin: 'Non progredi est regredi.',
      zh: '不进则退，行而不辍。',
      en: 'Not to advance is to fall back.',
    },
    {
      latin: 'Solus sed invictus.',
      zh: '独行亦不屈。',
      en: 'Alone, yet unconquered.',
    },
  ],

  /**
   * 仓库列表：留空则页面完全不展示任何仓库模块
   * {
   *   name: 'repo-name',
   *   description: '项目简介...',
   *   url: 'https://github.com/LoneyKnight/repo-name',
   *   craft: 'Godot / Rust'
   * }
   */
  repositories: [],
};
