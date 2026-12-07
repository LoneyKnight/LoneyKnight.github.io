/**
 * LoneyKnight — Main Interactive Controller
 * - Roman numeral year
 * - Mathematical lunar phase dial (SVG terminator)
 * - Medieval canonical hour watch
 * - Interactive Royal Crimson Wax Seal maxim cycler
 * - Hearth Vigil / Moonlit Watch switcher & ZH/EN i18n
 * - Strictly hidden optional future archive renderer (renders nothing while empty)
 */
(function () {
  const DATA = window.LONEYKNIGHT_DATA;
  if (!DATA) return;

  const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];

  let currentLang = localStorage.getItem('lk_lang') === 'en' ? 'en' : 'zh';
  let currentVigil = localStorage.getItem('lk_vigil') === 'moon' ? 'moon' : 'hearth';
  let currentMaximIndex = 0;
  let toastTimer = null;

  /* ------------------------------------------------------------------------
     Utility: Year -> Roman Numerals
     ------------------------------------------------------------------------ */
  function toRoman(num) {
    const map = [
      [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'],
      [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'],
      [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
    ];
    let n = Math.max(1, Math.floor(num));
    let out = '';
    for (const [val, sym] of map) {
      while (n >= val) {
        out += sym;
        n -= val;
      }
    }
    return out;
  }

  function updateRomanYears() {
    const romanYear = toRoman(new Date().getFullYear());
    document.querySelectorAll('.roman-year').forEach((el) => {
      el.textContent = romanYear;
    });
    document.querySelectorAll('.roman-year-full').forEach((el) => {
      el.textContent = `ANNO ${romanYear}`;
    });
  }

  /* ------------------------------------------------------------------------
     Astronomical Lunar Phase Computation + Geometric SVG Path
     ------------------------------------------------------------------------ */
  function getLunarPhase(date) {
    const synodic = 29.53058867;
    const knownNewMoon = Date.UTC(2000, 0, 6, 18, 14, 0);
    const diffDays = (date.getTime() - knownNewMoon) / 86400000;
    let age = diffDays % synodic;
    if (age < 0) age += synodic;
    const phase = age / synodic; // 0..1

    const phases = [
      { max: 0.03, zh: '朔月 · 新夜', en: 'New Moon' },
      { max: 0.22, zh: '蛾眉初月', en: 'Waxing Crescent' },
      { max: 0.28, zh: '上弦月', en: 'First Quarter' },
      { max: 0.47, zh: '盈凸月', en: 'Waxing Gibbous' },
      { max: 0.53, zh: '望月 · 满轮', en: 'Full Moon' },
      { max: 0.72, zh: '亏凸月', en: 'Waning Gibbous' },
      { max: 0.78, zh: '下弦月', en: 'Last Quarter' },
      { max: 0.97, zh: '残月孤钩', en: 'Waning Crescent' },
      { max: 1.01, zh: '朔月 · 新夜', en: 'New Moon' },
    ];

    const info = phases.find((p) => phase <= p.max) || phases[0];
    return { phase, zh: info.zh, en: info.en };
  }

  function renderMoonDial() {
    const pathEl = document.getElementById('moon-lit-path');
    const nameEl = document.getElementById('moon-phase-name');
    if (!pathEl || !nameEl) return;

    const { phase, zh, en } = getLunarPhase(new Date());
    nameEl.textContent = currentLang === 'zh' ? zh : en;

    const cx = 22;
    const cy = 22;
    const r = 13.4;
    const topY = (cy - r).toFixed(2);
    const botY = (cy + r).toFixed(2);

    if (phase < 0.02 || phase > 0.98) {
      pathEl.setAttribute('d', '');
      return;
    }

    if (Math.abs(phase - 0.5) < 0.02) {
      pathEl.setAttribute(
        'd',
        `M ${cx} ${topY} A ${r} ${r} 0 1 1 ${cx} ${botY} A ${r} ${r} 0 1 1 ${cx} ${topY} Z`
      );
      return;
    }

    const rx = Math.max(0.2, Math.abs(Math.cos(phase * Math.PI * 2)) * r).toFixed(2);
    let d = '';

    if (phase < 0.5) {
      // Waxing: right limb lit (sweep 1 from top to bottom)
      const termSweep = phase < 0.25 ? 0 : 1;
      d = `M ${cx} ${topY} A ${r} ${r} 0 0 1 ${cx} ${botY} A ${rx} ${r} 0 0 ${termSweep} ${cx} ${topY} Z`;
    } else {
      // Waning: left limb lit (sweep 0 from top to bottom)
      const termSweep = phase < 0.75 ? 0 : 1;
      d = `M ${cx} ${topY} A ${r} ${r} 0 0 0 ${cx} ${botY} A ${rx} ${r} 0 0 ${termSweep} ${cx} ${topY} Z`;
    }

    pathEl.setAttribute('d', d);
  }

  /* ------------------------------------------------------------------------
     Medieval Canonical Hour Watch
     ------------------------------------------------------------------------ */
  function renderCanonicalHour() {
    const el = document.getElementById('canonical-hour');
    if (!el) return;
    const h = new Date().getHours();

    const hours = [
      { from: 0, to: 3, latin: 'MATINS', zh: '子夜守望', en: 'Midnight Vigil' },
      { from: 3, to: 6, latin: 'LAUDS', zh: '破晓晨祷', en: 'Before Dawn' },
      { from: 6, to: 9, latin: 'PRIME', zh: '辰刻披甲', en: 'First Hour' },
      { from: 9, to: 12, latin: 'TERCE', zh: '巳刻巡城', en: 'Third Hour' },
      { from: 12, to: 15, latin: 'SEXT', zh: '午刻执剑', en: 'High Noon' },
      { from: 15, to: 18, latin: 'NONE', zh: '申刻望远', en: 'Ninth Hour' },
      { from: 18, to: 21, latin: 'VESPERS', zh: '暮祷燃灯', en: 'Evening Watch' },
      { from: 21, to: 24, latin: 'COMPLINE', zh: '宵禁孤守', en: 'Night Watch' },
    ];

    const slot = hours.find((s) => h >= s.from && h < s.to) || hours[0];
    el.textContent =
      currentLang === 'zh'
        ? `${slot.latin} · ${slot.zh}`
        : `${slot.latin} · ${slot.en}`;
  }

  /* ------------------------------------------------------------------------
     Bilingual Copy & Oaths Rendering
     ------------------------------------------------------------------------ */
  function renderOaths() {
    const list = document.getElementById('oath-list');
    if (!list) return;
    const oaths = DATA.i18n[currentLang].oaths;
    list.innerHTML = oaths
      .map(
        (oath) => `
        <li class="oath-tablet reveal is-visible">
          <div class="oath-numeral" aria-hidden="true"><span>${oath.numeral}</span></div>
          <div class="oath-copy">
            <div class="oath-meta">
              <span class="oath-latin">${oath.latin}</span>
              <span class="oath-rule" aria-hidden="true"></span>
            </div>
            <h3 class="oath-title">${oath.title}</h3>
            <p class="oath-body">${oath.body}</p>
          </div>
        </li>`
      )
      .join('');
  }

  function renderMaxim(animate) {
    const quoteWrap = document.getElementById('maxim-quote');
    const latinEl = document.getElementById('maxim-latin');
    const transEl = document.getElementById('maxim-translation');
    const counterEl = document.getElementById('maxim-counter');
    if (!quoteWrap || !latinEl || !transEl || !counterEl) return;

    const item = DATA.maxims[currentMaximIndex];
    const totalRoman = ROMAN_NUMERALS[DATA.maxims.length - 1] || String(DATA.maxims.length);
    const curRoman = ROMAN_NUMERALS[currentMaximIndex] || String(currentMaximIndex + 1);

    const applyText = () => {
      latinEl.textContent = item.latin;
      transEl.textContent = currentLang === 'zh' ? item.zh : item.en;
      counterEl.textContent = `${curRoman} / ${totalRoman}`;
    };

    if (!animate) {
      applyText();
      return;
    }

    quoteWrap.classList.add('is-switching');
    window.setTimeout(() => {
      applyText();
      quoteWrap.classList.remove('is-switching');
    }, 240);
  }

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('lk_lang', lang);

    const dict = DATA.i18n[lang];
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (dict[key]) el.setAttribute('aria-label', dict[key]);
    });

    const langLabel = document.getElementById('lang-label');
    if (langLabel) langLabel.textContent = lang === 'zh' ? 'EN' : '中';

    updateVigilLabel();
    renderOaths();
    renderMaxim(false);
    renderMoonDial();
    renderCanonicalHour();
    renderOptionalArchives();
  }

  /* ------------------------------------------------------------------------
     Vigil Ambience Switcher (Hearth Vigil vs Moonlit Watch)
     ------------------------------------------------------------------------ */
  function updateVigilLabel() {
    const label = document.getElementById('vigil-label');
    const btn = document.getElementById('vigil-toggle');
    const icon = document.getElementById('vigil-icon');
    const dict = DATA.i18n[currentLang];

    if (label) {
      label.textContent = currentVigil === 'hearth' ? dict.vigilHearth : dict.vigilMoon;
    }
    if (btn) {
      btn.setAttribute('aria-pressed', String(currentVigil === 'moon'));
    }
    if (icon) {
      icon.innerHTML =
        currentVigil === 'hearth'
          ? '<svg viewBox="0 0 20 20" fill="none"><path d="M10 2.2 C10.8 5.4 13.8 7.1 13.8 10.7 C13.8 13.2 12.1 15.2 10 15.2 C7.9 15.2 6.2 13.2 6.2 10.7 C6.2 8.7 7.3 7.3 8.3 5.9 C8.5 7.4 9.5 7.8 9.8 6.6 C10.1 5.3 9.6 3.8 10 2.2 Z" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"/><path d="M6.5 17.4 H13.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>'
          : '<svg viewBox="0 0 20 20" fill="none"><path d="M13.8 12.8 A6.4 6.4 0 1 1 8.4 3.4 A5.2 5.2 0 1 0 13.8 12.8 Z" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"/></svg>';
    }
  }

  function applyVigil(mode, notify) {
    currentVigil = mode;
    localStorage.setItem('lk_vigil', mode);
    document.documentElement.setAttribute('data-vigil', mode);
    updateVigilLabel();

    if (window.LoneyAtmosphere) {
      window.LoneyAtmosphere.setMode(mode);
    }

    if (notify) {
      const dict = DATA.i18n[currentLang];
      showToast(mode === 'hearth' ? dict.toastModeHearth : dict.toastModeMoon);
    }
  }

  /* ------------------------------------------------------------------------
     Optional Future Archives (Strictly Hidden While Arrays Are Empty)
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderOptionalArchives() {
    const container = document.getElementById('optional-archives');
    const navSlot = document.getElementById('optional-nav-links');
    if (!container || !navSlot) return;

    const articles = Array.isArray(DATA.articles) ? DATA.articles : [];
    const repos = Array.isArray(DATA.repositories) ? DATA.repositories : [];

    // Do NOT render anything while both arrays are empty
    if (articles.length === 0 && repos.length === 0) {
      container.innerHTML = '';
      container.hidden = true;
      navSlot.innerHTML = '';
      navSlot.hidden = true;
      return;
    }

    const dict = DATA.i18n[currentLang];
    const sections = [];
    const navLinks = [];

    if (articles.length > 0) {
      navLinks.push(`<a href="#chronicles">${escapeHtml(dict.navArticles)}</a>`);
      sections.push(`
        <section class="section" id="chronicles" aria-labelledby="chronicles-heading">
          <div class="container">
            <header class="section-header section-header--center">
              <p class="section-kicker">${escapeHtml(dict.articlesKicker)}</p>
              <h2 class="section-title" id="chronicles-heading">${escapeHtml(dict.articlesTitle)}</h2>
            </header>
            <div class="archive-grid">
              ${articles
                .map(
                  (a) => `
                  <a class="archive-card" href="${escapeHtml(a.url || '#')}">
                    <span class="archive-meta">${escapeHtml(a.date || '')}${a.tag ? ` · ${escapeHtml(a.tag)}` : ''}</span>
                    <h3 class="archive-title">${escapeHtml(a.title || '')}</h3>
                    ${a.summary ? `<p class="archive-desc">${escapeHtml(a.summary)}</p>` : ''}
                  </a>`
                )
                .join('')}
            </div>
          </div>
        </section>
      `);
    }

    if (repos.length > 0) {
      navLinks.push(`<a href="#armory-repos">${escapeHtml(dict.navRepos)}</a>`);
      sections.push(`
        <section class="section" id="armory-repos" aria-labelledby="armory-repos-heading">
          <div class="container">
            <header class="section-header section-header--center">
              <p class="section-kicker">${escapeHtml(dict.reposKicker)}</p>
              <h2 class="section-title" id="armory-repos-heading">${escapeHtml(dict.reposTitle)}</h2>
            </header>
            <div class="archive-grid">
              ${repos
                .map(
                  (r) => `
                  <a class="archive-card" href="${escapeHtml(r.url || '#')}" target="_blank" rel="noopener noreferrer">
                    <span class="archive-meta">${escapeHtml(r.craft || 'FORGED')}</span>
                    <h3 class="archive-title">${escapeHtml(r.name || '')}</h3>
                    ${r.description ? `<p class="archive-desc">${escapeHtml(r.description)}</p>` : ''}
                  </a>`
                )
                .join('')}
            </div>
          </div>
        </section>
      `);
    }

    container.innerHTML = sections.join('');
    container.hidden = false;
    navSlot.innerHTML = navLinks.join('');
    navSlot.hidden = false;
  }

  /* ------------------------------------------------------------------------
     Toast Notification
     ------------------------------------------------------------------------ */
  function showToast(message) {
    const toast = document.getElementById('parchment-toast');
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    requestAnimationFrame(() => toast.classList.add('is-open'));

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('is-open');
      window.setTimeout(() => {
        toast.hidden = true;
      }, 360);
    }, 2600);
  }

  /* ------------------------------------------------------------------------
     Event Bindings & Scroll Reveals
     ------------------------------------------------------------------------ */
  function initInteractions() {
    // Header scroll polish
    const header = document.getElementById('site-header');
    const syncHeader = () => {
      if (!header) return;
      header.classList.toggle('is-scrolled', window.scrollY > 36);
    };
    window.addEventListener('scroll', syncHeader, { passive: true });
    syncHeader();

    // Language switch
    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        applyLanguage(currentLang === 'zh' ? 'en' : 'zh');
      });
    }

    // Vigil atmosphere switch
    const vigilBtn = document.getElementById('vigil-toggle');
    if (vigilBtn) {
      vigilBtn.addEventListener('click', () => {
        applyVigil(currentVigil === 'hearth' ? 'moon' : 'hearth', true);
      });
    }

    // Interactive Royal Crimson Wax Seal
    const sealBtn = document.getElementById('wax-seal-btn');
    if (sealBtn) {
      sealBtn.addEventListener('click', () => {
        sealBtn.classList.add('is-stamped');
        window.setTimeout(() => sealBtn.classList.remove('is-stamped'), 220);

        const rect = sealBtn.getBoundingClientRect();
        if (window.LoneyAtmosphere) {
          window.LoneyAtmosphere.burst(rect.left + rect.width / 2, rect.top + rect.height / 2);
        }

        currentMaximIndex = (currentMaximIndex + 1) % DATA.maxims.length;
        renderMaxim(true);
      });
    }

    // Copy handle button
    const copyBtn = document.getElementById('copy-handle-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const text = DATA.profile.handle;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(text);
          } else {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
          }
          showToast(DATA.i18n[currentLang].toastCopied);
        } catch (_err) {
          showToast(DATA.i18n[currentLang].toastCopied);
        }
      });
    }

    // Scroll reveal choreography (with bottom-of-page safety reveal)
    const revealEls = Array.from(document.querySelectorAll('.reveal'));
    const revealRemainingNearBottom = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 140) {
        revealEls.forEach((el) => el.classList.add('is-visible'));
      }
    };

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.04, rootMargin: '0px 0px 40px 0px' }
      );
      revealEls.forEach((el) => io.observe(el));
      window.addEventListener('scroll', revealRemainingNearBottom, { passive: true });
      revealRemainingNearBottom();
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  updateRomanYears();
  applyVigil(currentVigil, false);
  applyLanguage(currentLang);
  initInteractions();

  // Refresh canonical hour & moon dial gently every 5 minutes
  window.setInterval(() => {
    renderCanonicalHour();
    renderMoonDial();
  }, 300000);
})();
