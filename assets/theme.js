(() => {
  const values = ['system', 'light', 'dark'];
  let theme = 'system';
  try {
    const saved = localStorage.getItem('padelscore-theme');
    if (values.includes(saved)) theme = saved;
  } catch {}
  const apply = () => {
    if (theme === 'system') delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = theme;
  };
  apply();
  document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('.theme-control');
    if (!button) return;
    const es = document.documentElement.lang === 'es';
    const labels = es ? ['Tema: sistema','Tema: claro','Tema: oscuro'] : ['Theme: system','Theme: light','Theme: dark'];
    const label = () => {
      const current = labels[values.indexOf(theme)];
      button.querySelector('span').textContent = current;
      button.setAttribute('aria-label', current);
      button.title = current;
    };
    label();
    button.hidden = false;
    button.addEventListener('click', () => {
      theme = values[(values.indexOf(theme) + 1) % values.length];
      try { localStorage.setItem('padelscore-theme', theme); } catch {}
      apply();
      label();
    });
  });
})();
