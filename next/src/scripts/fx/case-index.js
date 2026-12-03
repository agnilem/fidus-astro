/**
 * Framer scrollVariantEffect on the Matter page "Case index" (trigger onScrollTarget, threshold 0.5,
 * replay true): the item whose section has crossed the middle of the viewport is the active variant
 * (Situation / Did / Outcome). Items link to #situation / #what-we-did / #outcome with smooth scroll.
 */
const THRESHOLD = 0.5;

export function mount(el, { reduced }) {
  const items = [...el.querySelectorAll('[data-ci-target]')];
  const targets = items.map((a) => document.getElementById(a.dataset.ciTarget));
  if (!targets.every(Boolean)) return;

  let current = -1;
  const update = () => {
    const line = window.innerHeight * THRESHOLD;
    let active = 0;
    targets.forEach((t, i) => { if (t.getBoundingClientRect().top <= line) active = i; });
    if (active === current) return;
    current = active;
    items.forEach((a, i) => a.classList.toggle('is-active', i === active));
  };

  let raf = 0;
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; update(); }); };
  const onClick = (e) => {
    const a = e.target.closest('[data-ci-target]');
    if (!a) return;
    const t = document.getElementById(a.dataset.ciTarget);
    if (!t) return;
    e.preventDefault();
    t.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', '#' + a.dataset.ciTarget);
  };

  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  el.addEventListener('click', onClick);
  return () => {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
    el.removeEventListener('click', onClick);
    cancelAnimationFrame(raf);
  };
}
