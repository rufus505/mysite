(() => {
  const page = document.body?.dataset.page || '';
  if (!['projects', 'research', 'journal'].includes(page)) return;

  const main = document.querySelector('main');
  if (!main) return;

  const storageKey = 'readingProgress:' + location.pathname;
  const root = document.createElement('div');
  root.className = 'reading-progress';
  root.setAttribute('role', 'progressbar');
  root.setAttribute('aria-label', document.documentElement.lang === 'en' ? 'Reading progress' : '読書の進捗');
  root.setAttribute('aria-valuemin', '0');
  root.setAttribute('aria-valuemax', '100');
  root.setAttribute('aria-valuenow', '0');
  root.innerHTML = '<span class="reading-progress__fill"></span>';
  document.body.append(root);
  let framePending = false;

  function updateProgress() {
    framePending = false;
    const scrollableHeight = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const progress = scrollableHeight === 0
      ? (document.documentElement.scrollHeight > 0 ? 100 : 0)
      : Math.max(0, Math.min(100, Math.round((window.scrollY / scrollableHeight) * 100)));

    // Reflect the current reading position, including upward scrolling.
    try { localStorage.setItem(storageKey, String(progress)); } catch (_) {}

    root.style.setProperty('--reading-progress', progress + '%');
    root.setAttribute('aria-valuenow', String(progress));
    root.classList.toggle('is-complete', progress >= 100);
    const language = document.documentElement.lang === 'en' ? 'en' : 'ja';
    root.setAttribute('aria-label', language === 'en' ? 'Reading progress' : '読書の進捗');
  }

  function scheduleUpdate() {
    if (framePending) return;
    framePending = true;
    window.requestAnimationFrame(updateProgress);
  }

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate, { passive: true });
  window.addEventListener('load', scheduleUpdate, { once: true });
  if ('ResizeObserver' in window) {
    const resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(main);
  }
  if (document.fonts?.ready) document.fonts.ready.then(scheduleUpdate);
  scheduleUpdate();
})();
