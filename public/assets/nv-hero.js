/* The home hero's two motions, both stopped under reduced motion and data-motion="off", and both leaving the
   finished state in place without scripting (the first phrase, every flow step shown):
   1. the lead's phrase rotates every 2.8 s (out up, in from below), pausing while the hero is off screen or the
      tab is hidden;
   2. the flow steps through a reply becoming a booked meeting: one step every 1.4 s, the bar filling under it,
      a short hold on the last, then again. A headless screenshot (as motion.js) keeps the finished state. */
const html = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const shot = /HeadlessChrome/.test(navigator.userAgent) && html.dataset.motion !== 'live';
const still = () => reduce.matches || html.dataset.motion === 'off' || shot;

const hero = document.querySelector('.nv-hero');
let visible = true;
if (hero && 'IntersectionObserver' in window) {
  new IntersectionObserver((es) => { visible = es[0].isIntersecting; }).observe(hero);
}
const running = () => visible && !document.hidden && !still();

/* 1. the rotating phrase */
const rot = document.querySelector('.nv-rotate[data-words]');
if (rot && !still()) {
  const words = JSON.parse(rot.dataset.words || '[]');
  let i = 0;
  setInterval(() => {
    if (!running() || words.length < 2) return;
    const old = rot.querySelector('.nv-rotate__word:not(.is-out)');
    i = (i + 1) % words.length;
    const next = document.createElement('span');
    next.className = 'nv-rotate__word is-in';
    next.textContent = words[i];
    if (old) { old.classList.add('is-out'); old.addEventListener('animationend', () => old.remove(), { once: true }); setTimeout(() => old.remove(), 600); }
    rot.appendChild(next);
  }, 2800);
}

/* 2. the flow */
const flow = document.querySelector('[data-flow]');
if (flow && !still()) {
  const steps = [...flow.querySelectorAll('.nv-flow__step')];
  const bar = flow.querySelector('.nv-flow__bar');
  html.classList.add('nv-flow-live');
  let k = -1;
  const paint = () => {
    steps.forEach((s, j) => { s.classList.toggle('is-on', j <= k); s.classList.toggle('is-now', j === k); });
    if (bar) bar.style.setProperty('--nv-p', String(Math.max(0, (k + 1) / steps.length)));
  };
  paint();
  const tick = () => {
    if (running()) { k = k >= steps.length ? -1 : k + 1; paint(); }
    setTimeout(tick, k === steps.length - 1 ? 2600 : k === steps.length ? 600 : 1400);
  };
  setTimeout(tick, 900);
  reduce.addEventListener?.('change', () => { if (reduce.matches) { html.classList.remove('nv-flow-live'); } });
}
