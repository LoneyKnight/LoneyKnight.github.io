/**
 * LoneyKnight — Site Copy, Codex & Future Extension Data
 *
 * 【后续扩展说明】
 * 当前 ARTICLES（文章）与 REPOSITORIES（仓库）均为空数组，页面不会渲染任何文章或仓库模块。
 * 日后若需展示，只需按下方注释格式填入条目，页面会自动以配套的中世纪哥特风格呈现对应板块与导航。
 */

window.LONEYKNIGHT_DATA = {
  profile: {
    handle: 'LoneyKnight',
    githubUrl: 'https://github.com/LoneyKnight',
    mottoLatin: 'SOLUS SED INVICTUS',
  },

  i18n: {
    zh: {
      pageTitle: 'LoneyKnight · 孤骑圣殿',
      skipToContent: '跳至正文',
      vigilHearth: '炉火守望',
      vigilMoon: '寒月孤守',
      vigilToggleLabel: '切换守望光影模式',
      langToggleLabel: 'Switch to English',
      githubNav: 'GitHub',
      heroKickerPrefix: 'ANNO DOMINI',
      heroKickerSuffix: 'SOLUS IN VIGILIA',
      heroEpithet: '孤骑圣殿 · 独行骑士之境',
      heroQuote: '孤骑独行，铁甲未冷；于暗夜守望，向星火长征。',
      heroEnter: '步入圣殿',
      heroGithub: '前往 GitHub 领地',
      scrollCue: '向下览阅',

      codexKicker: 'CODEX MILITIS',
      codexTitle: '孤骑三誓',
      codexLead: '以沉默铸甲，以笃志磨锋。无需喧哗加冕，独行本身即是骑士的徽记。',
      armoryCaptionTitle: '盾与长剑 · SCUTUM ET GLADIUS',
      armoryCaptionSub: '黑钢纹章 · 孤星与新月之下',

      oaths: [
        {
          numeral: 'I',
          latin: 'VIGILIA',
          title: '孤守 · 清明之境',
          body: '独行并非遗世，而是站在高墙与霜夜之间，于喧嚣之外守住一颗不被风雪动摇的剑心。',
        },
        {
          numeral: 'II',
          latin: 'FERRUM',
          title: '淬炼 · 百锻成锋',
          body: '如黑钢历暗火反复折叠锻打，不求浮华速成，唯以时间、克制与笃志雕琢每一寸造物。',
        },
        {
          numeral: 'III',
          latin: 'LUMEN',
          title: '秉烛 · 长夜微光',
          body: '纵使前路漫漫如无垠黑夜，亦愿于案前燃起一盏不灭之烛，照亮行者与后来者的方向。',
        },
      ],

      sigillumKicker: 'SIGILLUM ET HOROLOGIUM',
      sigillumTitle: '守望台与骑士蜡印',
      moonLabel: '今夜月相',
      watchLabel: '圣时更漏',
      yearLabel: '纪年',
      sealHint: '轻触绯红火漆印章，启封下一则骑士箴言',
      sealAria: '启封下一则骑士箴言',

      gateKicker: 'PORTA ARCIUM',
      gateTitle: '孤骑之门',
      gateSubtitle: '城门常掩，唯火光不熄。若欲寻踪，可至北方星野之 GitHub 领地。',
      gateGithubBtn: '踏入 GitHub 领地',
      gateCopyBtn: '拓印骑士名号',
      toastCopied: '已拓印名号：LoneyKnight',
      toastModeHearth: '已燃起炉火守望',
      toastModeMoon: '已切换至寒月孤守',

      articlesKicker: 'CHRONICA',
      articlesTitle: '编年史 · 纪事',
      reposKicker: 'ARMAMENTARIUM',
      reposTitle: '兵工厂 · 器物',
      navCodex: '信条',
      navSigillum: '箴言',
      navArticles: '纪事',
      navRepos: '兵工厂',
    },

    en: {
      pageTitle: 'LoneyKnight · The Solitary Keep',
      skipToContent: 'Skip to main content',
      vigilHearth: 'Hearth Vigil',
      vigilMoon: 'Moonlit Watch',
      vigilToggleLabel: 'Toggle vigil lighting atmosphere',
      langToggleLabel: '切换为中文',
      githubNav: 'GitHub',
      heroKickerPrefix: 'ANNO DOMINI',
      heroKickerSuffix: 'SOLUS IN VIGILIA',
      heroEpithet: 'THE SOLITARY KEEP OF LONEYKNIGHT',
      heroQuote: 'Alone upon the parapet, steel unbroken — keeping vigil through the long night.',
      heroEnter: 'Enter the Keep',
      heroGithub: 'Visit GitHub Realm',
      scrollCue: 'Descend',

      codexKicker: 'CODEX MILITIS',
      codexTitle: 'The Three Oaths',
      codexLead: 'Tempered in silence, bound by craft. No banner of clamor is needed where quiet resolve stands watch.',
      armoryCaptionTitle: 'SCUTUM ET GLADIUS',
      armoryCaptionSub: 'Blackened Steel · Beneath the Lone Star & Crescent',

      oaths: [
        {
          numeral: 'I',
          latin: 'VIGILIA',
          title: 'Vigil · Clarity in Solitude',
          body: 'To walk alone is not exile; it is the quiet parapet where focus remains unclouded by the noise below.',
        },
        {
          numeral: 'II',
          latin: 'FERRUM',
          title: 'Iron · Tempered by Fire',
          body: 'Like folded steel shaped by patient blows, enduring craft is forged through discipline, restraint, and fire.',
        },
        {
          numeral: 'III',
          latin: 'LUMEN',
          title: 'Lantern · Ember in the Dark',
          body: 'Though the night stretches vast and cold, one steady flame held aloft is enough to defy the shadow.',
        },
      ],

      sigillumKicker: 'SIGILLUM ET HOROLOGIUM',
      sigillumTitle: 'The Watchtower & Royal Seal',
      moonLabel: 'Lunar Phase',
      watchLabel: 'Canonical Hour',
      yearLabel: 'Era',
      sealHint: 'Press the crimson wax seal to unseal another maxim',
      sealAria: 'Unseal next knight maxim',

      gateKicker: 'PORTA ARCIUM',
      gateTitle: 'Gate of the Keep',
      gateSubtitle: 'The iron gate rests quiet, yet the hearth never dies. Find the knight’s banner upon GitHub.',
      gateGithubBtn: 'Enter GitHub Realm',
      gateCopyBtn: 'Inscribe Handle',
      toastCopied: 'Sigil inscribed: LoneyKnight',
      toastModeHearth: 'Hearth Vigil kindled',
      toastModeMoon: 'Moonlit Watch awakened',

      articlesKicker: 'CHRONICA',
      articlesTitle: 'Chronicles',
      reposKicker: 'ARMAMENTARIUM',
      reposTitle: 'The Armory',
      navCodex: 'Codex',
      navSigillum: 'Sigil',
      navArticles: 'Chronicles',
      navRepos: 'Armory',
    },
  },

  maxims: [
    {
      latin: 'Solus sed invictus; in silentio acuitur ferrum.',
      zh: '孤身独行，永不屈服；利刃常于静默中淬锋。',
      en: 'Alone yet unconquered; it is in silence that iron finds its edge.',
    },
    {
      latin: 'Per umbram ad stellas, vigilans usque ad auroram.',
      zh: '穿行幽暗而赴星辰，秉剑长守直至破晓。',
      en: 'Through shadow toward the stars, keeping watch until the dawn.',
    },
    {
      latin: 'Non clamor, sed constantia turrim servat.',
      zh: '守护高塔者非喧嚣之声，唯恒常不移之志。',
      en: 'It is not clamor, but steadfastness, that guards the tower.',
    },
    {
      latin: 'Ignis probat aurum, solitudo probat equitem.',
      zh: '烈火试真金，孤夜试骑士。',
      en: 'Fire proves the gold; solitude proves the knight.',
    },
    {
      latin: 'Sub luna frigida, cor ardens numquam dormit.',
      zh: '寒月如霜，唯胸中余火未曾熄灭。',
      en: 'Beneath a frostbound moon, a watchful hearth never sleeps.',
    },
    {
      latin: 'Manus super capulum, oculi ad horizontem.',
      zh: '手按剑柄而心无波澜，目望远方以候黎明。',
      en: 'Hand calm upon the hilt, eyes fixed upon the distant horizon.',
    },
    {
      latin: 'Parva lucerna noctem immensam non timet.',
      zh: '一豆微灯，何惧漫漫长夜。',
      en: 'A single steady lantern does not fear the boundless night.',
    },
  ],

  /**
   * 未来添加文章时在此填入对象（留空则页面完全不展示任何文章模块）：
   * {
   *   title: '文章标题',
   *   date: '2026-12-08',
   *   summary: '简短摘要...',
   *   url: './posts/example.html',
   *   tag: 'Chronicle'
   * }
   */
  articles: [],

  /**
   * 未来添加仓库时在此填入对象（留空则页面完全不展示任何仓库模块）：
   * {
   *   name: 'repo-name',
   *   description: '项目简介...',
   *   url: 'https://github.com/LoneyKnight/repo-name',
   *   craft: 'Rust / Godot'
   * }
   */
  repositories: [],
};
