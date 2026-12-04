/* Rows reveal on scroll: rows, questions and tool tiles below the first screen fade and rise 8px as their
   section comes into view, once, staggered by the order they arrive in. Content is only hidden by this
   script, so it stays visible with scripting off; under reduced motion, data-motion="off" or a headless
   screenshot (as motion.js) nothing is hidden. After its transition each item drops the classes, so the
   kit's own hover rules are untouched. */
const html = document.documentElement;
const SEL = 'main > section:not(.hero) :is(.rows > li, .faq > .faq__item, .ic-cell, .nv-card, .nv-checks > li)';
const shot = /HeadlessChrome/.test(navigator.userAgent) && html.dataset.motion !== 'live';
if (html.dataset.motion !== 'off' && !shot && 'IntersectionObserver' in window &&
    !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const items = [...document.querySelectorAll(SEL)].filter((el) => el.getBoundingClientRect().top > innerHeight);
  const done = (el) => { el.classList.remove('nv-rv', 'is-in'); el.style.removeProperty('--nv-i'); };
  const io = new IntersectionObserver((es) => {
    let k = 0;
    es.filter((e) => e.isIntersecting).forEach((e) => {
      const el = e.target;
      io.unobserve(el);
      el.style.setProperty('--nv-i', String(Math.min(k++, 8)));
      el.classList.add('is-in');
      el.addEventListener('transitionend', (t) => { if (t.propertyName === 'transform') done(el); });
      setTimeout(() => done(el), 1400);
    });
  }, { rootMargin: '0px 0px -6% 0px' });
  items.forEach((el) => { el.classList.add('nv-rv'); io.observe(el); });
}
