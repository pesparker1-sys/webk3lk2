/* UI: menu mobile/tablet, scroll halus, progres, parallax roda, hitung angka */
(function () {
  const root = document.documentElement;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const header = document.querySelector('header');

  /* ---------- Menu hamburger ---------- */
  function initNav() {
    const btn = document.getElementById('mobile-menu');
    const list = document.getElementById('nav-links');
    if (!btn || !list) return;
    btn.setAttribute('role', 'button');
    btn.setAttribute('tabindex', '0');
    btn.setAttribute('aria-label', 'Buka menu');
    btn.setAttribute('aria-controls', 'nav-links');
    btn.setAttribute('aria-expanded', 'false');

    const set = (open) => {
      list.classList.toggle('active-mobile', open);
      btn.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    };
    const toggle = (e) => { e.stopPropagation(); set(!list.classList.contains('active-mobile')); };
    btn.addEventListener('click', toggle);
    btn.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(e); } });
    list.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
    document.addEventListener('click', (e) => { if (!e.target.closest('.navbar')) set(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
    matchMedia('(min-width: 769px)').addEventListener('change', (m) => { if (m.matches) set(false); });
  }

  /* ---------- Scroll halus ---------- */
  let target = scrollY, cur = scrollY, raf = 0;
  const maxY = () => Math.max(0, root.scrollHeight - innerHeight);
  const jump = (y) => scrollTo({ top: y, left: 0, behavior: 'instant' });
  const locked = () => getComputedStyle(document.body).overflow === 'hidden';

  function loop() {
    cur += (target - cur) * 0.11;
    if (Math.abs(target - cur) < 0.4) { cur = target; jump(cur); raf = 0; return; }
    jump(cur);
    raf = requestAnimationFrame(loop);
  }
  const glideTo = (y) => {
    target = Math.max(0, Math.min(maxY(), y));
    if (!raf) { cur = scrollY; raf = requestAnimationFrame(loop); }
  };

  function initSmooth() {
    if (still) return;
    root.classList.add('smooth-on');

    // roda mouse (desktop) dibuat meluncur; layar sentuh tetap memakai scroll bawaan yang sudah halus
    if (fine) {
      addEventListener('wheel', (e) => {
        if (e.ctrlKey || e.defaultPrevented || locked()) return;
        if (e.target.closest && e.target.closest('.big-bubble-box, .modal-container, .nav-links, textarea')) return;
        e.preventDefault();
        if (!raf) cur = target = scrollY;
        const dy = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
        target = Math.max(0, Math.min(maxY(), target + dy));
        if (!raf) raf = requestAnimationFrame(loop);
      }, { passive: false });
    }
    // keyboard / drag scrollbar / sentuhan: sinkronkan posisi
    addEventListener('scroll', () => { if (!raf) cur = target = scrollY; }, { passive: true });
    addEventListener('touchstart', () => { if (raf) { cancelAnimationFrame(raf); raf = 0; } cur = target = scrollY; }, { passive: true });
  }

  // tautan #anchor: meluncur dengan offset header
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || a.getAttribute('href').length < 2) return;
    const el = document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)));
    if (!el) return;
    e.preventDefault();
    const y = el.getBoundingClientRect().top + scrollY - (header ? header.offsetHeight : 70) - 12;
    if (still) jump(y); else glideTo(y);
    history.replaceState(null, '', a.getAttribute('href'));
  });

  /* ---------- Progres + header + parallax roda (satu rAF per frame) ---------- */
  function initScrollFx() {
    const bar = document.createElement('div');
    bar.className = 'scroll-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);

    let ticking = false;
    const apply = () => {
      ticking = false;
      const y = scrollY, m = maxY();
      bar.style.transform = 'scaleX(' + (m ? Math.min(1, y / m) : 0).toFixed(4) + ')';
      if (header) header.classList.toggle('scrolled', y > 12);
      if (!still) {
        const half = document.querySelector('.k3-wheel .k3-half');
        if (half && y < innerHeight * 1.3) half.style.transform = 'translate3d(0,' + (y * 0.14).toFixed(1) + 'px,0)';
      }
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(apply); } }, { passive: true });
    addEventListener('resize', apply, { passive: true });
    apply();
  }

  /* ---------- Hitung angka statistik ---------- */
  function initCounters() {
    const nums = document.querySelectorAll('[data-count]');
    if (!nums.length) return;
    const run = (el) => {
      const to = +el.dataset.count;
      if (still) { el.textContent = to; return; }
      const t0 = performance.now(), dur = 1100;
      const step = (t) => {
        const p = Math.min(1, (t - t0) / dur);
        el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      el.textContent = '0';
      requestAnimationFrame(step);
    };
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { io.unobserve(e.target); setTimeout(() => run(e.target), 600); }
    }), { threshold: 0.6 });
    nums.forEach((n) => io.observe(n));
  }

  document.addEventListener('DOMContentLoaded', () => { initNav(); initSmooth(); initScrollFx(); initCounters(); });
})();
