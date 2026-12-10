/* Pembuka K3L: logo roda tersusun cepat -> tiga pilar -> K3L -> roda & layar pecah ke samping */
(function () {
  const root = document.documentElement;
  const box = document.getElementById('k3-intro');
  if (!box || !root.classList.contains('k3-intro-on')) return;
  try { sessionStorage.setItem('k3intro', '1'); } catch (e) {}

  const words = ['Keselamatan', 'Kesehatan Kerja', 'Lingkungan'];
  const C = 300, TEETH = 12, R_OUT = 258, R_IN = 222;
  function gearPath() {
    const step = (Math.PI * 2) / TEETH, P = (r, a) => `${(C + r * Math.sin(a)).toFixed(1)} ${(C - r * Math.cos(a)).toFixed(1)}`;
    let d = '';
    for (let i = 0; i < TEETH; i++) {
      const a = i * step;
      d += (i ? 'A' + R_IN + ' ' + R_IN + ' 0 0 1 ' : 'M') + P(R_IN, a - step * .22) + 'L' + P(R_OUT, a - step * .13) + 'L' + P(R_OUT, a + step * .13) + 'L' + P(R_IN, a + step * .22);
    }
    return d + 'A' + R_IN + ' ' + R_IN + ' 0 0 1 ' + P(R_IN, -step * .22) + 'Z';
  }
  const GEAR = gearPath();
  // dua salinan logo yang sama persis; tiap salinan dipotong separuh (kiri / kanan)
  const emblem = (k) => `
    <svg viewBox="0 0 600 600" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round">
      <g class="ga"><g class="kg">
        <path class="edge" d="${GEAR}" fill="currentColor" fill-opacity="0"/>
        <circle class="dr" cx="${C}" cy="${C}" r="196"/>
        <circle cx="${C}" cy="${C}" r="184" stroke-dasharray="2 11" stroke-linecap="round"/>
      </g></g>
      <g class="ta"><g class="kt">
        <defs><path id="kic${k}" d="M${C - 148},${C} a148,148 0 1,1 296,0 a148,148 0 1,1 -296,0"/></defs>
        <text fill="currentColor" stroke="none" font-size="25" font-weight="600" style="font-family:var(--font-display),serif">
          <textPath href="#kic${k}" textLength="926" lengthAdjust="spacing">KESELAMATAN ✚ KESEHATAN KERJA ✚ LINGKUNGAN ✚ </textPath></text>
      </g></g>
      <circle class="dr" cx="${C}" cy="${C}" r="112"/>
      <g class="kx"><path d="M276 220H324V276H380V324H324V380H276V324H220V276H276Z" fill="currentColor" fill-opacity=".28" stroke-width="3.5"/></g>
    </svg>`;

  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', 'Animasi pembuka K3L');
  box.innerHTML = `
    <div class="k3i-pane l"></div><div class="k3i-pane r"></div>
    <button class="k3i-skip" type="button">Lewati</button>
    <div class="k3i-content">
      <div class="k3i-emblem"><span class="k3i-ring"></span><span class="k3i-ring"></span>
        <div class="k3i-half l">${emblem(0)}</div><div class="k3i-half r">${emblem(1)}</div></div>
      <div class="k3i-word" aria-live="polite"></div>
      <div class="k3i-sub"></div>
      <div class="k3i-dots"><i></i><i></i><i></i></div>
    </div>
    <div class="k3i-bar"></div><div class="k3i-seam"></div>`;

  const $ = (s) => box.querySelector(s), $$ = (s) => [...box.querySelectorAll(s)];
  const halves = $$('.k3i-half'), wordEl = $('.k3i-word'), subEl = $('.k3i-sub'), dots = $$('.k3i-dots i');
  const ease = 'cubic-bezier(.22,.8,.24,1)', pop = 'cubic-bezier(.34,1.56,.64,1)';
  let skipped = false, finished = false, raf = 0;

  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const go = (el, kf, o) => el.animate(kf, Object.assign({ fill: 'both', easing: ease }, o));
  const stop = () => { if (skipped) throw new Error('skip'); };

  // putaran roda: cepat di awal lalu melambat
  $$('.ga, .ta, .kx, .kg, .kt').forEach((g) => (g.style.transformOrigin = C + 'px ' + C + 'px'));
  let ang = 0, last = performance.now(); const t0 = last;
  (function spin(t) {
    const dt = t - last; last = t;
    ang += dt * (0.05 + 0.5 * Math.max(0, 1 - (t - t0) / 750));
    $$('.kg').forEach((g) => (g.style.transform = `rotate(${ang}deg)`));
    $$('.kt').forEach((g) => (g.style.transform = `rotate(${-ang * 0.7}deg)`));
    raf = requestAnimationFrame(spin);
  })(last);

  // roda tersusun (kedua salinan diperlakukan sama)
  halves.forEach((h) => {
    const edge = h.querySelector('.edge'), len = edge.getTotalLength();
    edge.style.strokeDasharray = len;
    go(edge, [{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: 420 });
    go(edge, [{ fillOpacity: 0 }, { fillOpacity: .12 }], { duration: 300, delay: 300 });
    h.querySelectorAll('.dr').forEach((c, i) => {
      const l = c.getTotalLength(); c.style.strokeDasharray = l;
      go(c, [{ strokeDashoffset: l }, { strokeDashoffset: 0 }], { duration: 350, delay: 80 + i * 90 });
    });
    go(h.querySelector('.ga'), [{ opacity: 0, transform: 'scale(.5)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 450 });
    go(h.querySelector('.ta'), [{ opacity: 0, transform: 'scale(.8)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 380, delay: 150 });
    go(h.querySelector('.kx'), [{ opacity: 0, transform: 'scale(.2) rotate(-90deg)' }, { opacity: 1, transform: 'scale(1) rotate(0)' }], { duration: 320, delay: 250, easing: pop });
  });
  go($('.k3i-bar'), [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 2100, easing: 'linear' });

  function typeWord(text, final) {
    wordEl.innerHTML = '';
    wordEl.classList.toggle('k3i-final', !!final);
    [...text].forEach((ch, i) => {
      const sp = document.createElement('span');
      sp.textContent = ch; wordEl.appendChild(sp);
      sp.animate([{ opacity: 0, transform: 'translateY(14px)', filter: 'blur(4px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }], { duration: 200, delay: i * 11, easing: ease, fill: 'both' });
    });
    return (text.length - 1) * 11 + 200;
  }

  async function run() {
    await wait(300); stop();
    for (let i = 0; i < words.length; i++) {
      dots[i].classList.add('on');
      const t = typeWord(words[i]);
      await wait(t + 60); stop();
      await go(wordEl, [{ opacity: 1 }, { opacity: 0 }], { duration: 60 }).finished; stop();
      wordEl.getAnimations().forEach((a) => a.cancel());
    }
    const t = typeWord('K3L', true);
    subEl.textContent = 'Aman, sehat, dan berkelanjutan';
    go(subEl, [{ opacity: 0 }, { opacity: 1 }], { duration: 250, delay: t - 100 });
    await wait(t + 240); stop();
  }

  // roda dan layar pecah ke kiri & kanan
  function split() {
    if (finished) return; finished = true;
    const d = skipped ? 280 : 560, out = 'cubic-bezier(.65,0,.25,1)';
    root.classList.add('k3-revealed');                       // isi halaman mulai muncul di balik belahan
    [wordEl, subEl, $('.k3i-dots'), $('.k3i-bar'), $('.k3i-skip')].forEach((e) => go(e, [{ opacity: 1 }, { opacity: 0 }], { duration: 90 }));
    if (!skipped) go($('.k3i-seam'), [{ opacity: 0, transform: 'scaleY(0)' }, { opacity: 1, transform: 'scaleY(1)', offset: .4 }, { opacity: 0, transform: 'scaleY(1)' }], { duration: 300 });
    go(halves[0], [{ transform: 'none', opacity: 1 }, { transform: 'translateX(-58vw) rotate(-22deg)', opacity: 0 }], { duration: d, delay: 40, easing: out });
    go(halves[1], [{ transform: 'none', opacity: 1 }, { transform: 'translateX(58vw) rotate(22deg)', opacity: 0 }], { duration: d, delay: 40, easing: out });
    const pl = go($('.k3i-pane.l'), [{ transform: 'none' }, { transform: 'translateX(-100%)' }], { duration: d, delay: 70, easing: out });
    go($('.k3i-pane.r'), [{ transform: 'none' }, { transform: 'translateX(100%)' }], { duration: d, delay: 70, easing: out });
    pl.finished.then(() => {
      cancelAnimationFrame(raf);
      root.classList.remove('k3-intro-on');
      box.remove();
      document.removeEventListener('keydown', onKey);
    });
  }
  function skip() { skipped = true; split(); }
  function onKey(e) { if (e.key === 'Escape') skip(); }
  $('.k3i-skip').addEventListener('click', skip);
  document.addEventListener('keydown', onKey);
  $('.k3i-skip').focus({ preventScroll: true });

  run().then(split).catch(split);
})();
