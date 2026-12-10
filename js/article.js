/**
 * LoneyKnight — Shared Article Reader Controller
 * - Synced Fjord Dark / Snow Light theme toggle (localStorage.lk_theme)
 * - Reading progress bar
 * - Auto-generated compact TOC from .prose h2 headings
 * - Copy button auto-injected into every .code-plaque-bar
 * - Click-to-zoom Full-Screen Lightbox with Nearest/Smooth pixel toggle
 */
(function () {
  let theme = localStorage.getItem('lk_theme') === 'light' ? 'light' : 'dark';

  function sunMoonSvg(isDark) {
    return isDark
      ? '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="8" cy="8" r="3.1"/><path d="M8 1.5V3M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M12.6 3.4l-1.1 1.1M4.5 11.5l-1.1 1.1" stroke-linecap="square"/></svg>'
      : '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M13.2 9.8A5.5 5.5 0 0 1 6.2 2.8 5.6 5.6 0 1 0 13.2 9.8Z" stroke-linejoin="round"/></svg>';
  }

  function applyTheme(next) {
    theme = next === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('lk_theme', theme);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', theme === 'light' ? '#ebe6db' : '#131b22');

    const icon = document.getElementById('article-theme-icon');
    const label = document.getElementById('article-theme-label');
    if (icon) icon.innerHTML = sunMoonSvg(theme === 'dark');
    if (label) label.textContent = theme === 'dark' ? '雪原浅色' : '峡湾深色';
  }

  const themeBtn = document.getElementById('article-theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => applyTheme(theme === 'dark' ? 'light' : 'dark'));
  }
  applyTheme(theme);

  /* Reading Progress Bar */
  const bar = document.getElementById('reading-progress');
  function updateProgress() {
    if (!bar) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    bar.style.width = pct.toFixed(2) + '%';
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  /* Auto-Generated Compact Table of Contents */
  const prose = document.querySelector('.prose');
  if (prose) {
    const headings = Array.from(prose.querySelectorAll('h2'));
    if (headings.length >= 2) {
      const nav = document.createElement('nav');
      nav.className = 'article-toc';
      nav.setAttribute('aria-label', '文章目录');

      const itemsHtml = headings
        .map((h2, idx) => {
          const id = h2.id || `sec-${idx + 1}`;
          h2.id = id;
          const numEl = h2.querySelector('.sec-num');
          const rawText = h2.textContent.replace(numEl ? numEl.textContent : '', '').trim();
          const numText = String(idx + 1).padStart(2, '0');
          return `<li><a href="#${id}"><span class="article-toc-num">${numText}</span><span>${rawText}</span></a></li>`;
        })
        .join('');

      nav.innerHTML = `
        <div class="article-toc-head">INDEX // 目录导航 (${headings.length})</div>
        <ol class="article-toc-list">${itemsHtml}</ol>
      `;
      prose.parentNode.insertBefore(nav, prose);
    }

    /* Copy Buttons for Code Plaques */
    prose.querySelectorAll('.code-plaque').forEach((plaque) => {
      const barEl = plaque.querySelector('.code-plaque-bar');
      const codeEl = plaque.querySelector('pre code');
      if (!barEl || !codeEl) return;

      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'code-copy-btn';
      copyBtn.textContent = 'COPY';
      copyBtn.addEventListener('click', () => {
        const text = codeEl.textContent || '';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).catch(() => {});
        }
        copyBtn.textContent = 'COPIED ✓';
        setTimeout(() => {
          copyBtn.textContent = 'COPY';
        }, 1600);
      });
      barEl.appendChild(copyBtn);
    });
  }

  /* Click-to-Zoom Lightbox for All Article Figures */
  const zoomImgs = Array.from(document.querySelectorAll('.media-figure img, .media-plate img'));
  if (zoomImgs.length) {
    const lb = document.createElement('div');
    lb.className = 'px-lightbox';
    lb.hidden = true;
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.innerHTML = `
      <div class="px-lightbox-bar">
        <span id="art-lb-title"></span>
        <div class="px-lightbox-actions">
          <button type="button" class="px-btn" id="art-lb-pixel">FILTER: NEAREST</button>
          <button type="button" class="px-btn px-btn--rust" id="art-lb-close">ESC · 关闭</button>
        </div>
      </div>
      <div class="px-lightbox-frame">
        <img id="art-lb-img" alt="">
      </div>
    `;
    document.body.appendChild(lb);

    const lbImg = document.getElementById('art-lb-img');
    const lbTitle = document.getElementById('art-lb-title');
    const lbPixBtn = document.getElementById('art-lb-pixel');
    const lbCloseBtn = document.getElementById('art-lb-close');

    function closeLb() {
      lb.hidden = true;
      document.body.style.overflow = '';
    }

    zoomImgs.forEach((img) => {
      img.title = '点击放大检视';
      img.addEventListener('click', () => {
        const isPix =
          img.classList.contains('is-pixelated') ||
          (img.closest('.media-figure') && img.closest('.media-figure').classList.contains('is-pixel'));
        lbImg.src = img.src;
        lbImg.alt = img.alt || '';
        lbImg.classList.toggle('is-pixelated', Boolean(isPix));
        lbTitle.textContent = img.alt || 'Image Preview';
        lbPixBtn.textContent = isPix ? 'FILTER: NEAREST (1:1)' : 'FILTER: SMOOTH';
        lb.hidden = false;
        document.body.style.overflow = 'hidden';
      });
    });

    lbPixBtn.addEventListener('click', () => {
      const next = !lbImg.classList.contains('is-pixelated');
      lbImg.classList.toggle('is-pixelated', next);
      lbPixBtn.textContent = next ? 'FILTER: NEAREST (1:1)' : 'FILTER: SMOOTH';
    });
    lbCloseBtn.addEventListener('click', closeLb);
    lb.addEventListener('click', (e) => {
      if (e.target === lb) closeLb();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !lb.hidden) closeLb();
    });
  }
})();
