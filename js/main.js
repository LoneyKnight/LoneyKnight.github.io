/**
 * LoneyKnight — Hi-Bit Pixel Craft Workbench Controller
 * - Fjord Dark / Snow Light theme switcher (synced with article pages via lk_theme)
 * - ZH / EN i18n switcher (lk_lang)
 * - 5-Mode Interactive Shader & Engine Workbench Monitor + Draggable HD/208p Comparator
 * - Personal 16x16 Pixel Knight Avatar micro-interaction & city-game Palette Swatch copy
 * - Topic Filter Inspector + Data-Driven Devlog Feed + Optional Future Repositories Hook
 * - Full-Screen Pixel Lightbox with 1:1 Nearest / Smooth toggle
 */
(function () {
  const DATA = window.LONEYKNIGHT_DATA;
  if (!DATA) return;

  let currentTheme = localStorage.getItem('lk_theme') === 'light' ? 'light' : 'dark';
  let currentLang = localStorage.getItem('lk_lang') === 'en' ? 'en' : 'zh';
  let currentModeId = (DATA.workbenchModes && DATA.workbenchModes[0] && DATA.workbenchModes[0].id) || 'compare';
  let activeTopic = 'ALL';
  let splitPct = 50;
  let quipIdx = 0;
  let toastTimer = null;

  const toastEl = document.getElementById('wb-toast');
  const lightboxEl = document.getElementById('px-lightbox');
  const lightboxImg = document.getElementById('px-lightbox-img');
  const lightboxTitle = document.getElementById('px-lightbox-title');
  const lightboxPixelBtn = document.getElementById('px-lightbox-pixel');
  const lightboxCloseBtn = document.getElementById('px-lightbox-close');

  function t(key) {
    const dict = (DATA.i18n && DATA.i18n[currentLang]) || (DATA.i18n && DATA.i18n.zh) || {};
    return dict[key] || key;
  }

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2200);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg),
        () => showToast(successMsg)
      );
    } else {
      showToast(successMsg);
    }
  }

  function sunMoonSvg(isDark) {
    return isDark
      ? '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="8" cy="8" r="3.1"/><path d="M8 1.5V3M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M12.6 3.4l-1.1 1.1M4.5 11.5l-1.1 1.1" stroke-linecap="square"/></svg>'
      : '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M13.2 9.8A5.5 5.5 0 0 1 6.2 2.8 5.6 5.6 0 1 0 13.2 9.8Z" stroke-linejoin="round"/></svg>';
  }

  /* ------------------------------------------------------------------------
     Theme & Language Application
     ------------------------------------------------------------------------ */
  function applyTheme(theme, announce) {
    currentTheme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('lk_theme', currentTheme);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', currentTheme === 'light' ? '#ebe6db' : '#131b22');

    const iconEl = document.getElementById('theme-icon');
    const labelEl = document.getElementById('theme-label');
    if (iconEl) iconEl.innerHTML = sunMoonSvg(currentTheme === 'dark');
    if (labelEl) labelEl.textContent = currentTheme === 'dark' ? t('themeToLight') : t('themeToDark');

    if (announce) {
      showToast(currentTheme === 'light' ? t('toastThemeLight') : t('toastThemeDark'));
    }
  }

  function applyI18n() {
    document.documentElement.setAttribute('lang', currentLang === 'zh' ? 'zh-CN' : 'en');
    document.title = t('pageTitle');

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });

    const langLabel = document.getElementById('lang-label');
    if (langLabel) langLabel.textContent = currentLang === 'zh' ? 'EN' : '中文';

    const themeLabel = document.getElementById('theme-label');
    if (themeLabel) themeLabel.textContent = currentTheme === 'dark' ? t('themeToLight') : t('themeToDark');
  }

  /* ------------------------------------------------------------------------
     Workbench Monitor (5 Real Captures + Draggable HD/208p Comparator)
     ------------------------------------------------------------------------ */
  function renderWorkbench() {
    const tabsEl = document.getElementById('wb-mode-tabs');
    const stageHost = document.getElementById('wb-stage-host');
    const readoutEl = document.getElementById('wb-readout');
    const ctaEl = document.getElementById('wb-monitor-cta');
    if (!tabsEl || !stageHost) return;

    const modes = DATA.workbenchModes || [];
    const mode = modes.find((m) => m.id === currentModeId) || modes[0];
    if (!mode) return;

    tabsEl.innerHTML = modes
      .map(
        (m) => `
        <button type="button" class="wb-mode-tab ${m.id === mode.id ? 'is-active' : ''}" data-mode="${m.id}">
          ${currentLang === 'zh' ? m.tabZh : m.tabEn}
        </button>`
      )
      .join('');

    tabsEl.querySelectorAll('[data-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentModeId = btn.getAttribute('data-mode');
        renderWorkbench();
      });
    });

    if (mode.type === 'compare') {
      stageHost.innerHTML = `
        <div class="wb-stage" id="wb-compare-stage" style="--split: ${splitPct}%;">
          <img class="wb-stage-img is-pixelated" src="${mode.rightSrc}" alt="208p Pixelated Real-Time Render" decoding="async" fetchpriority="high">
          <div class="wb-compare-overlay">
            <img class="wb-stage-img" src="${mode.leftSrc}" alt="Native 3D HD Render" decoding="async" fetchpriority="high">
          </div>
          <div class="wb-compare-line" aria-hidden="true"></div>
          <div class="wb-compare-handle" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M6.5 4.5 L2.5 9 L6.5 13.5 M11.5 4.5 L15.5 9 L11.5 13.5" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter"/>
            </svg>
          </div>
          <input type="range" min="4" max="96" value="${splitPct}" class="wb-compare-range" id="wb-split-range" aria-label="${currentLang === 'zh' ? '拖拽对比原生 3D 与 208p 实时像素化渲染' : 'Drag to compare Native 3D HD and 208p pixelated render'}">
          <span class="wb-stage-tag wb-stage-tag--left">${mode.leftLabel}</span>
          <span class="wb-stage-tag wb-stage-tag--right">${mode.rightLabel}</span>
          <button type="button" class="wb-zoom-btn" id="wb-zoom-trigger">[+] ${t('zoomBtn')}</button>
        </div>
      `;

      const range = document.getElementById('wb-split-range');
      const stage = document.getElementById('wb-compare-stage');
      if (range && stage) {
        range.addEventListener('input', (e) => {
          splitPct = Number(e.target.value);
          stage.style.setProperty('--split', `${splitPct}%`);
        });
      }
    } else {
      const badgeText = currentLang === 'zh' ? mode.badgeZh : mode.badgeEn;
      stageHost.innerHTML = `
        <div class="wb-stage">
          <img class="wb-stage-img ${mode.pixelated ? 'is-pixelated' : ''}" src="${mode.src}" alt="${badgeText}" decoding="async">
          <span class="wb-stage-tag wb-stage-tag--left">${badgeText}</span>
          <button type="button" class="wb-zoom-btn" id="wb-zoom-trigger">[+] ${t('zoomBtn')}</button>
        </div>
      `;
    }

    const zoomBtn = document.getElementById('wb-zoom-trigger');
    if (zoomBtn) {
      zoomBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const src = mode.type === 'compare' ? mode.zoomSrc : mode.src;
        const pix = mode.type === 'compare' ? mode.zoomPixelated : Boolean(mode.pixelated);
        const title = currentLang === 'zh' ? mode.tabZh : mode.tabEn;
        openLightbox(src, title, pix);
      });
    }

    if (readoutEl) {
      readoutEl.innerHTML = currentLang === 'zh' ? mode.readoutZh : mode.readoutEn;
    }
    if (ctaEl) {
      ctaEl.href = mode.url;
      ctaEl.textContent = t('monitorCta');
    }
  }

  /* ------------------------------------------------------------------------
     Inspector: Stack Chips + Interactive city-game Palette Swatches + Topics
     ------------------------------------------------------------------------ */
  function renderInspectorExtras() {
    const stackEl = document.getElementById('stack-chips');
    if (stackEl && DATA.profile && DATA.profile.stack) {
      stackEl.innerHTML = DATA.profile.stack.map((s) => `<span class="stack-chip">${s}</span>`).join('');
    }

    const palEl = document.getElementById('palette-strip');
    if (palEl && DATA.palette) {
      palEl.innerHTML = DATA.palette
        .map((sw) => {
          const name = currentLang === 'zh' ? sw.zh : sw.en;
          return `<button type="button" class="palette-swatch" style="background:${sw.hex}" data-hex="${sw.hex}" data-name="${name}" title="${name} · ${sw.hex}" aria-label="${name} ${sw.hex}"></button>`;
        })
        .join('');

      palEl.querySelectorAll('.palette-swatch').forEach((btn) => {
        btn.addEventListener('click', () => {
          const hex = btn.getAttribute('data-hex');
          const name = btn.getAttribute('data-name');
          copyText(hex, `${t('toastCopiedHex')}${hex} (${name})`);
        });
      });
    }
  }

  function renderTopicsAndFeed() {
    const topicListEl = document.getElementById('topic-list');
    const topicRatioEl = document.getElementById('topic-ratio');
    const feedEl = document.getElementById('devlog-list');
    const feedCountEl = document.getElementById('feed-count');
    if (!topicListEl || !feedEl) return;

    const articles = DATA.articles || [];
    const counts = new Map();
    articles.forEach((a) => {
      const label = currentLang === 'zh' ? a.tag : a.tagEn || a.tag;
      counts.set(label, (counts.get(label) || 0) + 1);
    });

    // Reset filter if language switched and activeTopic no longer exists
    if (activeTopic !== 'ALL' && !counts.has(activeTopic)) {
      activeTopic = 'ALL';
    }

    const filtered =
      activeTopic === 'ALL'
        ? articles
        : articles.filter((a) => (currentLang === 'zh' ? a.tag : a.tagEn || a.tag) === activeTopic);

    topicListEl.innerHTML = [
      `<button type="button" class="topic-btn ${activeTopic === 'ALL' ? 'is-active' : ''}" data-topic="ALL">
        <span>${t('allTopics')}</span><span class="topic-count">${articles.length}</span>
      </button>`,
      ...Array.from(counts.entries()).map(
        ([label, count]) => `
        <button type="button" class="topic-btn ${activeTopic === label ? 'is-active' : ''}" data-topic="${label}">
          <span>${label}</span><span class="topic-count">${count}</span>
        </button>`
      ),
    ].join('');

    topicListEl.querySelectorAll('[data-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTopic = btn.getAttribute('data-topic');
        renderTopicsAndFeed();
      });
    });

    if (topicRatioEl) topicRatioEl.textContent = `${filtered.length}/${articles.length}`;
    if (feedCountEl) {
      feedCountEl.textContent =
        currentLang === 'zh'
          ? `共 ${filtered.length} ${t('feedCountSuffix')}`
          : `${filtered.length} ${t('feedCountSuffix')}`;
    }

    const total = articles.length;
    feedEl.innerHTML = filtered
      .map((art) => {
        const origIdx = articles.indexOf(art);
        const logNum = String(total - origIdx).padStart(2, '0');
        const title = currentLang === 'zh' ? art.title : art.titleEn || art.title;
        const summary = currentLang === 'zh' ? art.summary : art.summaryEn || art.summary;
        const tag = currentLang === 'zh' ? art.tag : art.tagEn || art.tag;
        const readTime = currentLang === 'zh' ? art.readTime : art.readTimeEn || art.readTime;
        const codeLabel = art.code || 'ENGINEERING NOTE';

        let mediaHtml = '';
        if (art.thumb) {
          mediaHtml = `
            <div class="devlog-media">
              <img src="${art.thumb}" alt="" class="${art.pixelated ? 'is-pixelated' : ''}" loading="lazy" decoding="async">
            </div>`;
        } else if (art.schematic) {
          mediaHtml = `
            <div class="devlog-media">
              <div class="devlog-schematic">
                ${renderSchematicSvg(art.schematic)}
                <span>${codeLabel}</span>
              </div>
            </div>`;
        }

        return `
          <li>
            <a class="devlog-card ${mediaHtml ? 'devlog-card--media' : ''}" href="${art.url}">
              ${mediaHtml}
              <div class="devlog-body">
                <div>
                  <div class="devlog-meta">
                    <span class="devlog-num">LOG #${logNum}</span>
                    <span class="px-badge">${tag}</span>
                    <time datetime="${art.date.replace(/\./g, '-')}">${art.date}</time>
                    <span>· ${readTime}</span>
                  </div>
                  <h3 class="devlog-title">${title}</h3>
                  <p class="devlog-summary">${summary}</p>
                </div>
                <div class="devlog-foot">
                  <span>${codeLabel}</span>
                  <span class="devlog-cta">${t('readMore')}</span>
                </div>
              </div>
            </a>
          </li>`;
      })
      .join('');
  }

  function renderSchematicSvg(kind) {
    if (kind === 'jet') {
      return `<svg viewBox="0 0 144 54" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
        <rect x="4" y="14" width="34" height="26"/><rect x="55" y="14" width="34" height="26"/><rect x="106" y="14" width="34" height="26"/>
        <path d="M38 27 H55 M89 27 H106" stroke-dasharray="3 3"/>
        <rect x="17" y="23" width="8" height="8" fill="var(--rust)" stroke="none"/>
        <path d="M66 27 L78 21 V33 Z" fill="currentColor" stroke="none"/>
        <path d="M114 27 H132" stroke="var(--rust)" stroke-width="2"/>
      </svg>`;
    }
    if (kind === 'hud') {
      return `<svg viewBox="0 0 144 54" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
        <circle cx="72" cy="27" r="17" stroke-dasharray="4 3"/>
        <rect x="68" y="23" width="8" height="8" stroke="var(--rust)"/>
        <path d="M26 10 H16 V44 H26 M118 10 H128 V44 H118"/>
        <path d="M44 27 H60 M84 27 H100"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 144 54" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
      <rect x="8" y="15" width="32" height="24"/>
      <path d="M40 27 H62"/>
      <polygon points="62,22 71,27 62,32" fill="var(--rust)" stroke="none"/>
      <rect x="76" y="11" width="60" height="32"/>
      <path d="M84 34 L94 20 L104 31 L116 17 L128 28" stroke="var(--pine)" stroke-width="2"/>
    </svg>`;
  }

  /* ------------------------------------------------------------------------
     Optional Future Repositories Hook (hidden while repositories[] is empty)
     ------------------------------------------------------------------------ */
  function renderRepositories() {
    const repos = DATA.repositories || [];
    const sec = document.getElementById('repos-section');
    const navSlot = document.getElementById('optional-nav-links');
    const grid = document.getElementById('repos-grid');
    if (!sec || !grid) return;

    if (!repos.length) {
      sec.hidden = true;
      if (navSlot) {
        navSlot.hidden = true;
        navSlot.innerHTML = '';
      }
      return;
    }

    sec.hidden = false;
    if (navSlot) {
      navSlot.hidden = false;
      navSlot.innerHTML = `<a class="header-nav-link" href="#repos-section">${t('navRepos')}</a>`;
    }
    grid.innerHTML = repos
      .map(
        (r) => `
        <a class="repo-card" href="${r.url}" target="_blank" rel="noopener noreferrer">
          <div>
            <h3 class="repo-name">${r.name}</h3>
            <p class="repo-desc">${r.description || ''}</p>
          </div>
          <div class="devlog-foot">
            <span class="px-badge">${r.craft || 'Code'}</span>
            <span class="devlog-cta">GitHub ↗</span>
          </div>
        </a>`
      )
      .join('');
  }

  /* ------------------------------------------------------------------------
     Full-Screen Pixel Lightbox
     ------------------------------------------------------------------------ */
  function openLightbox(src, title, pixelated) {
    if (!lightboxEl || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = title || '';
    lightboxImg.classList.toggle('is-pixelated', Boolean(pixelated));
    if (lightboxTitle) lightboxTitle.textContent = title || src;
    if (lightboxPixelBtn) {
      lightboxPixelBtn.textContent = pixelated ? 'FILTER: NEAREST (1:1)' : 'FILTER: SMOOTH';
    }
    lightboxEl.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightboxEl) return;
    lightboxEl.hidden = true;
    document.body.style.overflow = '';
  }

  if (lightboxPixelBtn && lightboxImg) {
    lightboxPixelBtn.addEventListener('click', () => {
      const next = !lightboxImg.classList.contains('is-pixelated');
      lightboxImg.classList.toggle('is-pixelated', next);
      lightboxPixelBtn.textContent = next ? 'FILTER: NEAREST (1:1)' : 'FILTER: SMOOTH';
    });
  }
  if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeLightbox);
  if (lightboxEl) {
    lightboxEl.addEventListener('click', (e) => {
      if (e.target === lightboxEl) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightboxEl && !lightboxEl.hidden) closeLightbox();
  });

  /* ------------------------------------------------------------------------
     Bind Controls & Personal Knight Sprite Micro-Interaction
     ------------------------------------------------------------------------ */
  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      applyTheme(currentTheme === 'dark' ? 'light' : 'dark', true);
    });
  }

  const langBtn = document.getElementById('lang-toggle');
  if (langBtn) {
    langBtn.addEventListener('click', () => {
      currentLang = currentLang === 'zh' ? 'en' : 'zh';
      localStorage.setItem('lk_lang', currentLang);
      applyI18n();
      renderWorkbench();
      renderInspectorExtras();
      renderTopicsAndFeed();
      renderRepositories();
    });
  }

  document.querySelectorAll('[data-copy-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      copyText(DATA.profile.handle || 'LoneyKnight', t('toastCopiedId'));
    });
  });

  const knightBtn = document.getElementById('knight-sprite-btn');
  if (knightBtn) {
    knightBtn.addEventListener('click', () => {
      const list = (DATA.devQuips && DATA.devQuips[currentLang]) || [];
      const line = list[quipIdx % list.length] || '// LoneyKnight · 60 FPS';
      quipIdx += 1;
      knightBtn.classList.add('is-glint');
      setTimeout(() => knightBtn.classList.remove('is-glint'), 220);
      showToast(line);
    });
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */
  applyTheme(currentTheme, false);
  applyI18n();
  renderWorkbench();
  renderInspectorExtras();
  renderTopicsAndFeed();
  renderRepositories();
})();
