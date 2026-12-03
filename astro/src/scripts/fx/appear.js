/**
 * Framer appear effects (ref/tree `appearEffect`): fade in from an offset pose.
 * data-appear="mount" plays on load, otherwise when 20% of the element is in view (threshold 0.2,
 * replay false). The pose, duration and delay come from CSS custom properties (styles/global.css).
 */
export function mount(el, { reduced }) {
  if (reduced) { el.classList.add('is-in'); return; }
  if (el.dataset.appear === 'mount') {
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('is-in')));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { el.classList.add('is-in'); io.disconnect(); }
  }, { threshold: 0.2 });
  io.observe(el);
  return () => io.disconnect();
}
