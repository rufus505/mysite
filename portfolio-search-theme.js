'use strict';

(() => {
  const root = document.documentElement;
  const toggle = document.querySelector('#settingsToggle');
  const panel = document.querySelector('#settingsPanel');
  const backdrop = document.querySelector('#settingsBackdrop');
  const close = document.querySelector('#settingsClose');
  const themeMeta = document.querySelector('#themeColorMeta');
  const themeButtons = [...document.querySelectorAll('[data-theme-choice]')];

  function setTheme(theme) {
    const selected = theme === 'light' ? 'light' : 'dark';
    root.dataset.theme = selected;
    try { localStorage.setItem('theme', selected); } catch (_) {}
    themeButtons.forEach(button => {
      const active = button.dataset.themeChoice === selected;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    if (themeMeta) themeMeta.setAttribute('content', selected === 'light' ? '#f5f8fc' : '#080e1b');
  }

  function openSettings() {
    backdrop.hidden = false;
    panel.setAttribute('aria-hidden', 'false');
    toggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('settings-open');
    requestAnimationFrame(() => {
      panel.classList.add('open');
      close.focus();
    });
  }

  function closeSettings() {
    panel.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('settings-open');
    window.setTimeout(() => { backdrop.hidden = true; }, 380);
    toggle.focus();
  }

  toggle.addEventListener('click', openSettings);
  close.addEventListener('click', closeSettings);
  backdrop.addEventListener('click', closeSettings);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && panel.classList.contains('open')) closeSettings();
  });
  themeButtons.forEach(button => button.addEventListener('click', () => setTheme(button.dataset.themeChoice)));

  let savedTheme = 'dark';
  try { savedTheme = localStorage.getItem('theme') || root.dataset.theme || 'dark'; } catch (_) {}
  setTheme(savedTheme);
})();
