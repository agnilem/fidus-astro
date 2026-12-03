/**
 * Matters page variables (ref/tree/matters.txt): "Category" (VHd8qUgXs, default "") filters both
 * collection lists with `category contains Category`; "Grid view" / "Index view" pick which list shows.
 * Framer swaps these instantly (no transition). Mounted on the Toolbar; the lists are found by
 * [data-mv-panel] in the document.
 */
export function mount(el) {
  const chips = [...el.querySelectorAll('[data-mv-filter]')];
  const views = [...el.querySelectorAll('[data-mv-view]')];
  const panels = [...document.querySelectorAll('[data-mv-panel]')];

  const setPressed = (btns, active) => btns.forEach((b) => {
    const on = b === active;
    b.classList.toggle('is-active', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });

  const filter = (value) => {
    for (const panel of panels) {
      let count = 0;
      for (const item of panel.querySelectorAll('[data-mv-category]')) {
        const show = item.dataset.mvCategory.includes(value);
        item.hidden = !show;
        if (show) count++;
      }
      const empty = panel.querySelector('[data-mv-empty]');
      if (empty) empty.hidden = count !== 0;
    }
  };

  const onClick = (e) => {
    const chip = e.target.closest('[data-mv-filter]');
    if (chip) { setPressed(chips, chip); filter(chip.dataset.mvFilter); return; }
    const view = e.target.closest('[data-mv-view]');
    if (view) {
      setPressed(views, view);
      panels.forEach((p) => { p.hidden = p.dataset.mvPanel !== view.dataset.mvView; });
    }
  };

  el.addEventListener('click', onClick);
  return () => el.removeEventListener('click', onClick);
}
