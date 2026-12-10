/* Reveal saat scroll: bertahap (stagger), hanya transform/opacity agar ringan di HP & tablet */
document.addEventListener('DOMContentLoaded', () => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // judul & teks pengantar section ikut muncul halus
  document.querySelectorAll('section.animate-on-scroll > h2, section.animate-on-scroll > p, .section-header, .profil-hero')
    .forEach((el) => el.classList.add('animate-on-scroll'));

  const els = [...document.querySelectorAll('.animate-on-scroll')];
  if (still || !('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('visible', 'is-settled')); return; }

  const settle = (el) => setTimeout(() => { el.style.transitionDelay = ''; el.classList.add('is-settled'); }, 1100);

  const io = new IntersectionObserver((entries) => {
    // urutkan agar kartu satu baris muncul kiri → kanan
    entries.filter((e) => e.isIntersecting)
      .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
      .forEach((e, i) => {
        const el = e.target;
        el.style.transitionDelay = Math.min(i, 5) * 90 + 'ms';
        requestAnimationFrame(() => el.classList.add('visible'));
        settle(el);
        io.unobserve(el);
      });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

  els.forEach((el) => io.observe(el));
});
