/* Logo roda K3L di latar hero: tersusun cepat, tetap utuh, lalu terus berputar */
(function () {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const root = document.documentElement;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const C = 300, TEETH = 12, R_OUT = 258, R_IN = 222;

  function gearPath() {
    const step = (Math.PI * 2) / TEETH, P = (r, a) => `${(C + r * Math.sin(a)).toFixed(1)} ${(C - r * Math.cos(a)).toFixed(1)}`;
    let d = '';
    for (let i = 0; i < TEETH; i++) {
      const a = i * step;
      d += (i ? 'A' + R_IN + ' ' + R_IN + ' 0 0 1 ' : 'M') + P(R_IN, a - step * 0.22) + 'L' + P(R_OUT, a - step * 0.13) + 'L' + P(R_OUT, a + step * 0.13) + 'L' + P(R_IN, a + step * 0.22);
    }
    return d + 'A' + R_IN + ' ' + R_IN + ' 0 0 1 ' + P(R_IN, -step * 0.22) + 'Z';
  }

  const wrap = document.createElement('div');
  wrap.className = 'k3-wheel k3-whole';
  wrap.setAttribute('aria-hidden', 'true');
  wrap.innerHTML = `<div class="k3-half">
    <svg viewBox="0 0 600 600" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
      <g class="kw-gear">
        <path class="kw-edge" d="${gearPath()}" fill="currentColor" fill-opacity="0"/>
        <circle class="kw-draw" cx="${C}" cy="${C}" r="196"/>
        <circle cx="${C}" cy="${C}" r="184" stroke-dasharray="2 11" stroke-linecap="round"/>
      </g>
      <g class="kw-text">
        <defs><path id="kw-circ" d="M${C - 148},${C} a148,148 0 1,1 296,0 a148,148 0 1,1 -296,0"/></defs>
        <text fill="currentColor" stroke="none" font-size="23" font-weight="600" style="font-family:var(--font-display),serif">
          <textPath href="#kw-circ" textLength="926" lengthAdjust="spacing">KESELAMATAN ✚ KESEHATAN KERJA ✚ LINGKUNGAN ✚ </textPath>
        </text>
      </g>
      <circle class="kw-draw" cx="${C}" cy="${C}" r="112"/>
      <g class="kw-cross"><path d="M276 220H324V276H380V324H324V380H276V324H220V276H276Z" fill="currentColor" fill-opacity=".1" stroke-width="2.5"/></g>
    </svg></div>`;
  hero.appendChild(wrap);

  const $ = (s) => wrap.querySelector(s);
  const gear = $('.kw-gear'), text = $('.kw-text'), cross = $('.kw-cross'), edge = $('.kw-edge');
  [gear, text, cross].forEach((g) => (g.style.transformOrigin = C + 'px ' + C + 'px'));
  if (still) return;

  const ease = 'cubic-bezier(.22,.8,.24,1)', pop = 'cubic-bezier(.34,1.56,.64,1)';
  const go = (el, kf, o) => el.animate(kf, Object.assign({ fill: 'both', easing: ease }, o));
  function draw(el, dur, delay) {
    const len = el.getTotalLength();
    el.style.strokeDasharray = len;
    return go(el, [{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: dur, delay: delay || 0 });
  }

  const spins = [];
  function build() {
    go(wrap, [{ opacity: 0 }, { opacity: 1 }], { duration: 500 });
    draw(edge, 900);
    go(edge, [{ fillOpacity: 0 }, { fillOpacity: 0.05 }], { duration: 600, delay: 600 });
    wrap.querySelectorAll('.kw-draw').forEach((c, i) => draw(c, 650, 150 + i * 250));
    go(gear, [{ transform: 'rotate(-60deg) scale(.85)' }, { transform: 'rotate(0deg) scale(1)' }], { duration: 1100 });
    go(text, [{ opacity: 0, transform: 'rotate(120deg)' }, { opacity: 1, transform: 'rotate(0deg)' }], { duration: 1000, delay: 300 });
    go(cross, [{ opacity: 0, transform: 'scale(.15) rotate(-90deg)' }, { opacity: 1, transform: 'scale(1) rotate(0deg)' }], { duration: 600, delay: 750, easing: pop })
      .finished.then(() => {
        const spin = (el, to, dur) => spins.push(el.animate([{ transform: 'rotate(0deg)' }, { transform: `rotate(${to}deg)` }], { duration: dur, iterations: Infinity }));
        spin(gear, 360, 80000);
        spin(text, -360, 120000);
        cross.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: 4200, iterations: Infinity, easing: 'ease-in-out' });
        watch();
      });
  }

  // jeda saat hero tak terlihat; berputar lebih cepat sesaat ketika halaman di-scroll
  function watch() {
    new IntersectionObserver((es) => es.forEach((e) => spins.forEach((a) => (e.isIntersecting ? a.play() : a.pause()))), { threshold: 0 }).observe(hero);
    let last = scrollY, boost = 0, running = false;
    const tick = () => {
      boost *= 0.94;
      const r = boost < 0.05 ? 1 : 1 + boost;
      spins.forEach((a) => (a.playbackRate = r));
      if (boost >= 0.05) requestAnimationFrame(tick); else running = false;
    };
    addEventListener('scroll', () => {
      boost = Math.min(boost + Math.abs(scrollY - last) * 0.05, 14); last = scrollY;
      if (!running) { running = true; requestAnimationFrame(tick); }
    }, { passive: true });
  }

  const ready = () => !root.classList.contains('k3-intro-on') || root.classList.contains('k3-revealed');
  if (ready()) build();
  else {
    const mo = new MutationObserver(() => { if (ready()) { mo.disconnect(); build(); } });
    mo.observe(root, { attributes: true, attributeFilter: ['class'] });
  }
})();
