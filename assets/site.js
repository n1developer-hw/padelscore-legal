(() => {
  const button = document.querySelector('.site-menu');
  const nav = document.getElementById('primary-navigation');
  if (!button || !nav) return;
  const compact = matchMedia('(max-width: 850px)');
  const close = () => { nav.hidden = compact.matches; button.setAttribute('aria-expanded', 'false'); };
  const sync = () => {
    if (!compact.matches && document.activeElement === button) nav.querySelector('a')?.focus();
    button.hidden = !compact.matches;
    close();
  };
  button.addEventListener('click', () => {
    nav.hidden = !nav.hidden;
    button.setAttribute('aria-expanded', String(!nav.hidden));
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && compact.matches && !nav.hidden) { close(); button.focus(); }
  });
  nav.addEventListener('click', event => { if (compact.matches && event.target.closest('a')) close(); });
  compact.addEventListener('change', sync);
  sync();
})();
(() => {
  const panel = document.querySelector('.toc-disclosure');
  if (!panel) return;
  const compact = matchMedia('(max-width: 850px)');
  const sync = () => {
    panel.open = !compact.matches;
    panel.querySelector('summary').inert = !compact.matches;
  };
  compact.addEventListener('change', sync);
  sync();
  panel.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || !compact.matches) return;
    // Keep focus at the heading when collapsing the menu hides its link.
    const target = document.getElementById(link.hash.slice(1));
    if (target) {
      target.setAttribute('tabindex', '-1');
      target.focus({preventScroll: true});
    }
    panel.open = false;
  });
})();
