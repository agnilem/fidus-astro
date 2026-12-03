/**
 * Framer "Partner Stage" (ref/comp/Partner Stage.txt): filters and thumbnails set the partner
 * variant; ui/PartnerStage.astro holds the per-layer transitions (caption 0.55s delay 0.25s,
 * giant name 0.85s, ease [0.2, 0.7, 0.2, 1]; everything else instant, as on live).
 * Giants: Framer scroll transform (trigger onScroll, viewport start), sampled on live as
 * x = -80px + 80px * scrollY / (document height - viewport height), smoothed by a
 * 0.3s tween [0.44, 0, 0.56, 1] (CSS transition). Reduced motion: stays at -80px.
 * Filter pills: a partner with no filter of its own (Ito) lights the first one, as the Framer
 * variant inherits it from the base variant.
 */
export function mount(el, { reduced }) {
  const cards = [...el.querySelectorAll('[data-ps-card]')];
  const giants = [...el.querySelectorAll('[data-ps-giant]')];
  const picks = [...el.querySelectorAll('[data-ps-pick]')];
  const giantsBox = el.querySelector('.ps-giants');

  const set = (i) => {
    if (String(i) === el.dataset.active) return;
    el.dataset.active = String(i);
    cards.forEach((c, n) => {
      const on = n === i;
      c.classList.toggle('is-active', on);
      if (on) c.removeAttribute('aria-hidden'); else c.setAttribute('aria-hidden', 'true');
    });
    giants.forEach((g, n) => g.classList.toggle('is-active', n === i));
    // A partner without a filter (Ito) keeps the base variant's pill: the first filter.
    const filters = picks.filter((p) => p.classList.contains('ps-filter'));
    const lit = filters.find((p) => +p.dataset.psPick === i) || filters[0];
    picks.forEach((p) => {
      const on = p.classList.contains('ps-filter') ? p === lit : +p.dataset.psPick === i;
      p.classList.toggle('is-active', on);
      p.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  };
  const onClick = (e) => {
    const p = e.target.closest('[data-ps-pick]');
    if (p && el.contains(p)) set(+p.dataset.psPick);
  };
  el.addEventListener('click', onClick);

  let raf = 0;
  const update = () => {
    raf = 0;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    giantsBox.style.transform = `translateX(${(-80 + 80 * p).toFixed(3)}px)`;
  };
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
  if (!reduced && giantsBox) {
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
  }
  return () => {
    el.removeEventListener('click', onClick);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
    if (raf) cancelAnimationFrame(raf);
  };
}
