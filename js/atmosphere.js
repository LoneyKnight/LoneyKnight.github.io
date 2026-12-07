/**
 * LoneyKnight — Atmospheric Canvas & Candlelight Parallax Engine
 * Renders rising hearth embers (hearth mode) or drifting moonlit ash (moon mode),
 * plus burst sparks when stamping the royal crimson wax seal.
 */
(function () {
  const canvas = document.getElementById('atmosphere-canvas');
  if (!canvas) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ctx = canvas.getContext('2d');
  if (!ctx || reducedMotion) return;

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let mode = document.documentElement.getAttribute('data-vigil') || 'hearth';
  let rafId = null;
  let running = true;

  const ambientParticles = [];
  const burstParticles = [];

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetCount = Math.min(Math.max(Math.floor(width / 26), 28), 64);
    while (ambientParticles.length < targetCount) {
      ambientParticles.push(createParticle(true));
    }
    if (ambientParticles.length > targetCount) {
      ambientParticles.length = targetCount;
    }
  }

  function createParticle(randomY) {
    const isHearth = mode === 'hearth';
    const isEmber = Math.random() > 0.32;
    return {
      x: rand(0, width || 1200),
      y: randomY ? rand(0, height || 800) : isHearth ? (height || 800) + rand(8, 60) : -rand(8, 60),
      vx: rand(-0.22, 0.22),
      vy: isHearth ? -rand(0.24, 0.92) : rand(0.18, 0.56),
      size: isEmber ? rand(1.1, 2.7) : rand(0.8, 1.7),
      alpha: rand(0.22, 0.85),
      flickerSpeed: rand(0.015, 0.045),
      phase: rand(0, Math.PI * 2),
      swayAmp: rand(0.18, 0.65),
      swayFreq: rand(0.008, 0.022),
      warmth: Math.random(),
    };
  }

  function drawGlowDot(x, y, size, colorCore, colorHalo, alpha) {
    const grad = ctx.createRadialGradient(x, y, 0, x, y, size * 4.2);
    grad.addColorStop(0, colorCore);
    grad.addColorStop(0.35, colorHalo);
    grad.addColorStop(1, 'rgba(0,0,0,0)');

    ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, size * 4.2, 0, Math.PI * 2);
    ctx.fill();
  }

  function step() {
    if (!running) return;
    ctx.clearRect(0, 0, width, height);

    const isHearth = mode === 'hearth';

    for (let i = 0; i < ambientParticles.length; i++) {
      const p = ambientParticles[i];
      p.phase += p.flickerSpeed;
      p.x += p.vx + Math.sin(p.phase * 1.4) * p.swayAmp * 0.45;
      p.y += p.vy;

      const flicker = 0.62 + 0.38 * Math.sin(p.phase * 2.2);
      const edgeFade = Math.min(
        1,
        Math.min(p.y / 120, (height - p.y) / 90)
      );
      const alpha = p.alpha * flicker * Math.max(0.15, edgeFade);

      if (isHearth) {
        const core = p.warmth > 0.45 ? 'rgba(255, 224, 152, 0.95)' : 'rgba(244, 165, 76, 0.9)';
        const halo = p.warmth > 0.45 ? 'rgba(218, 134, 52, 0.45)' : 'rgba(182, 74, 34, 0.38)';
        drawGlowDot(p.x, p.y, p.size, core, halo, alpha);
      } else {
        const core = p.warmth > 0.5 ? 'rgba(232, 240, 255, 0.9)' : 'rgba(198, 212, 236, 0.85)';
        const halo = 'rgba(130, 158, 206, 0.34)';
        drawGlowDot(p.x, p.y, p.size, core, halo, alpha * 0.85);
      }

      const outOfBounds =
        (isHearth && p.y < -30) ||
        (!isHearth && p.y > height + 30) ||
        p.x < -40 ||
        p.x > width + 40;

      if (outOfBounds) {
        ambientParticles[i] = createParticle(false);
      }
    }

    // Localized Wax-Seal Stamp Ember Bursts
    for (let i = burstParticles.length - 1; i >= 0; i--) {
      const b = burstParticles[i];
      b.x += b.vx;
      b.y += b.vy;
      b.vx *= 0.975;
      b.vy = b.vy * 0.975 - 0.025; // rise gently like embers
      b.life -= b.decay;

      if (b.life <= 0) {
        burstParticles.splice(i, 1);
        continue;
      }

      const core = isHearth ? 'rgba(255, 234, 174, 1)' : 'rgba(236, 244, 255, 1)';
      const halo = isHearth ? 'rgba(220, 128, 48, 0.55)' : 'rgba(154, 184, 236, 0.5)';
      drawGlowDot(b.x, b.y, b.size * b.life, core, halo, b.life);
    }

    ctx.globalAlpha = 1;
    rafId = requestAnimationFrame(step);
  }

  // Smooth Cursor Candlelight & Subtle Hero Parallax
  let targetX = window.innerWidth * 0.5;
  let targetY = window.innerHeight * 0.35;

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      targetX = e.clientX;
      targetY = e.clientY;
      const nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      const ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      document.documentElement.style.setProperty('--cursor-x', `${targetX}px`);
      document.documentElement.style.setProperty('--cursor-y', `${targetY}px`);
      document.documentElement.style.setProperty('--tilt-x', nx.toFixed(3));
      document.documentElement.style.setProperty('--tilt-y', ny.toFixed(3));
    },
    { passive: true }
  );

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
    } else {
      running = true;
      rafId = requestAnimationFrame(step);
    }
  });

  window.addEventListener('resize', resize, { passive: true });
  resize();
  rafId = requestAnimationFrame(step);

  window.LoneyAtmosphere = {
    setMode(nextMode) {
      mode = nextMode;
      for (let i = 0; i < ambientParticles.length; i++) {
        const p = ambientParticles[i];
        p.vy = mode === 'hearth' ? -Math.abs(p.vy) : Math.abs(p.vy) * 0.72;
      }
    },
    burst(clientX, clientY) {
      for (let i = 0; i < 24; i++) {
        const angle = (Math.PI * 2 * i) / 24 + rand(-0.18, 0.18);
        const speed = rand(1.1, 3.6);
        burstParticles.push({
          x: clientX,
          y: clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.8,
          size: rand(1.4, 2.8),
          life: 1,
          decay: rand(0.015, 0.028),
        });
      }
    },
  };
})();
