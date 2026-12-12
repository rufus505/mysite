(() => {
  const page = document.body?.dataset.page || '';
  if (!['projects', 'research', 'journal'].includes(page)) return;

  const STORAGE_KEY = 'readingSettings';
  const defaults = {
    fontSize: 'standard',
    lineHeight: 'standard',
    contentWidth: 'standard',
    theme: 'default'
  };
  const options = {
    fontSize: { small: '0.92rem', standard: '1rem', large: '1.12rem', extraLarge: '1.25rem' },
    lineHeight: { compact: '1.65', standard: '1.9', relaxed: '2.15' },
    contentWidth: { narrow: '900px', standard: '1120px', wide: '1320px' }
  };
  const labels = {
    ja: {
      heading: 'Reading Experience',
      fontSize: '文字サイズ',
      lineHeight: '行間',
      contentWidth: 'コンテンツ幅',
      theme: '読書テーマ',
      note: '設定は自動保存され、対象ページ共通で適用されます。',
      font: [['small', '小'], ['standard', '標準'], ['large', '大'], ['extraLarge', '特大']],
      line: [['compact', 'コンパクト'], ['standard', '標準'], ['relaxed', 'ゆったり']],
      width: [['narrow', '狭い'], ['standard', '標準'], ['wide', '広い']],
      themes: [['default', 'サイト設定に従う'], ['light', 'ライト'], ['dark', 'ダーク'], ['sepia', 'セピア']]
    },
    en: {
      heading: 'Reading Experience',
      fontSize: 'Font Size',
      lineHeight: 'Line Height',
      contentWidth: 'Content Width',
      theme: 'Reading Theme',
      note: 'Preferences are saved automatically and shared across supported pages.',
      font: [['small', 'Small'], ['standard', 'Standard'], ['large', 'Large'], ['extraLarge', 'Extra Large']],
      line: [['compact', 'Compact'], ['standard', 'Standard'], ['relaxed', 'Relaxed']],
      width: [['narrow', 'Narrow'], ['standard', 'Standard'], ['wide', 'Wide']],
      themes: [['default', 'Use site theme'], ['light', 'Light'], ['dark', 'Dark'], ['sepia', 'Sepia']]
    }
  };

  function readSettings() {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return Object.fromEntries(Object.entries(defaults).map(([key, value]) => [
        key,
        Object.prototype.hasOwnProperty.call(options, key) && Object.prototype.hasOwnProperty.call(options[key], stored[key])
          ? stored[key]
          : (key === 'theme' && ['default', 'light', 'dark', 'sepia'].includes(stored[key]) ? stored[key] : value)
      ]));
    } catch (_) {
      return { ...defaults };
    }
  }

  let settings = readSettings();

  function applySettings() {
    const main = document.querySelector('main');
    if (!main) return;
    main.style.setProperty('--reading-font-size', options.fontSize[settings.fontSize]);
    main.style.setProperty('--reading-line-height', options.lineHeight[settings.lineHeight]);
    main.style.setProperty('--reading-content-width', options.contentWidth[settings.contentWidth]);
    document.body.classList.remove('reading-theme-light', 'reading-theme-dark', 'reading-theme-sepia');
    if (settings.theme !== 'default') document.body.classList.add('reading-theme-' + settings.theme);
    document.querySelectorAll('[data-reading-setting]').forEach(control => {
      control.value = settings[control.dataset.readingSetting];
    });
  }

  function buildOptions(items, selected) {
    return items.map(([value, label]) =>
      '<option value="' + value + '"' + (value === selected ? ' selected' : '') + '>' + label + '</option>'
    ).join('');
  }

  function mountSettings() {
    const content = document.querySelector('#settingsPanel .settings-content');
    if (!content || document.getElementById('readingSettingsGroup')) return;

    const group = document.createElement('section');
    group.className = 'setting-group reading-settings-group';
    group.id = 'readingSettingsGroup';
    group.setAttribute('aria-labelledby', 'readingSettingsTitle');
    content.append(group);
    renderLabels();

    group.addEventListener('change', event => {
      const control = event.target.closest('[data-reading-setting]');
      if (!control) return;
      settings[control.dataset.readingSetting] = control.value;
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(settings)); } catch (_) {}
      applySettings();
    });
  }

  function renderLabels() {
    const group = document.getElementById('readingSettingsGroup');
    if (!group) return;
    const copy = labels[document.documentElement.lang === 'en' ? 'en' : 'ja'];
    group.innerHTML = `
      <h3 id="readingSettingsTitle">${copy.heading}</h3>
      <label class="reading-setting-field">
        <span>${copy.fontSize}</span>
        <select data-reading-setting="fontSize" aria-label="${copy.fontSize}">${buildOptions(copy.font, settings.fontSize)}</select>
      </label>
      <label class="reading-setting-field">
        <span>${copy.lineHeight}</span>
        <select data-reading-setting="lineHeight" aria-label="${copy.lineHeight}">${buildOptions(copy.line, settings.lineHeight)}</select>
      </label>
      <label class="reading-setting-field">
        <span>${copy.contentWidth}</span>
        <select data-reading-setting="contentWidth" aria-label="${copy.contentWidth}">${buildOptions(copy.width, settings.contentWidth)}</select>
      </label>
      <label class="reading-setting-field">
        <span>${copy.theme}</span>
        <select data-reading-setting="theme" aria-label="${copy.theme}">${buildOptions(copy.themes, settings.theme)}</select>
      </label>
      <p class="reading-settings-note">${copy.note}</p>
    `;
  }

  function init() {
    mountSettings();
    applySettings();
    const languageObserver = new MutationObserver(renderLabels);
    languageObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
