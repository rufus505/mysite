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
  root.innerHTML = '<span class="reading-progress__fill"></span><span class="reading-progress__sr" aria-live="polite"></span>';
  document.body.append(root);

  const fill = root.querySelector('.reading-progress__fill');
  const live = root.querySelector('.reading-progress__sr');
  let highestProgress = 0;
  let framePending = false;

  try {
    const saved = Number(localStorage.getItem(storageKey));
    if (Number.isFinite(saved)) highestProgress = Math.max(0, Math.min(100, saved));
  } catch (_) {}

  function updateProgress() {
    framePending = false;
    const scrollableHeight = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const currentProgress = scrollableHeight === 0
      ? (document.documentElement.scrollHeight > 0 ? 100 : 0)
      : Math.round((window.scrollY / scrollableHeight) * 100);
    const progress = Math.max(highestProgress, Math.min(100, currentProgress));
    if (progress > highestProgress) {
      highestProgress = progress;
      try { localStorage.setItem(storageKey, String(highestProgress)); } catch (_) {}
    }

    root.style.setProperty('--reading-progress', progress + '%');
    root.setAttribute('aria-valuenow', String(progress));
    root.classList.toggle('is-complete', progress >= 100);
    const language = document.documentElement.lang === 'en' ? 'en' : 'ja';
    root.setAttribute('aria-label', language === 'en' ? 'Reading progress' : '読書の進捗');
    live.textContent = language === 'en' ? progress + '% read' : '読書の進捗 ' + progress + '%';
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
