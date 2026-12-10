(() => {
  'use strict';
  const scriptElement = document.currentScript;
  const baseUrl = scriptElement ? scriptElement.src : new URL('./command-palette.js', location.href).href;
  const dataUrl = new URL('./portfolio-data.json', baseUrl).href;
  const searchScriptUrl = new URL('./portfolio-search.js', baseUrl).href;
  let dataPromise;
  function loadSearchEngine() {
    if (window.PortfolioSearch) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = searchScriptUrl;
      script.onload = resolve;
      script.onerror = () => reject(new Error('検索エンジンを読み込めませんでした。'));
      document.head.append(script);
    });
  }
  function loadData() {
    if (!dataPromise) dataPromise = Promise.all([
      loadSearchEngine(),
      fetch(dataUrl).then(response => {
        if (!response.ok) throw new Error('検索データを読み込めませんでした。');
        return response.json();
      })
    ]).then(([, payload]) => payload).catch(error => { dataPromise = null; throw error; });
    return dataPromise;
  }
  const labels = { project: 'PROJECTS', research: 'RESEARCH', journal: 'JOURNAL' };
  function init() {
    if (document.getElementById('commandPalette')) return;
    const dialog = document.createElement('section');
    dialog.id = 'commandPalette';
    dialog.className = 'command-palette';
    dialog.hidden = true;
    dialog.setAttribute('role', 'dialog');
    dialog.setAttribute('aria-modal', 'true');
    dialog.setAttribute('aria-labelledby', 'commandPaletteTitle');
    dialog.innerHTML = '<div class="command-palette-backdrop" data-palette-close></div>' +
      '<div class="command-palette-panel"><div class="command-palette-heading">' +
      '<span id="commandPaletteTitle">QUICK SEARCH</span>' +
      '<button class="command-palette-close" type="button" aria-label="Close search" data-palette-close>ESC</button></div>' +
      '<label class="command-palette-input-wrap"><span aria-hidden="true">⌕</span>' +
      '<input id="commandPaletteInput" type="search" autocomplete="off" spellcheck="false" placeholder="制作・研究・記事を検索..." aria-label="Projects、Research、Journalを検索">' +
      '<kbd>⌘ K</kbd></label><div class="command-palette-meta"><span id="commandPaletteStatus" aria-live="polite">検索キーワードを入力</span><span>↑ ↓ 移動 · ↵ 開く</span></div>' +
      '<ul class="command-palette-results" id="commandPaletteResults" role="listbox" aria-label="検索結果"></ul>' +
      '<div class="command-palette-footer"><span>SEARCH THE ARCHIVE</span><a id="commandPaletteFullSearch" href="./portfolio-search.html">Portfolio Search ↗</a></div></div>';
    document.body.append(dialog);
    const input = dialog.querySelector('#commandPaletteInput');
    const list = dialog.querySelector('#commandPaletteResults');
    const status = dialog.querySelector('#commandPaletteStatus');
    const fullSearch = dialog.querySelector('#commandPaletteFullSearch');
    let results = [], activeIndex = -1, previousFocus = null;
    function close() {
      if (dialog.hidden) return;
      dialog.hidden = true;
      document.body.classList.remove('command-palette-open');
      if (previousFocus && previousFocus.isConnected) previousFocus.focus();
    }
    function open() {
      previousFocus = document.activeElement;
      dialog.hidden = false;
      document.body.classList.add('command-palette-open');
      input.value = ''; results = []; activeIndex = -1; list.replaceChildren();
      status.textContent = '検索キーワードを入力';
      fullSearch.href = new URL('./portfolio-search.html', baseUrl).href;
      requestAnimationFrame(() => input.focus());
    }
    function setActive(index) {
      if (!results.length) return;
      activeIndex = (index + results.length) % results.length;
      list.querySelectorAll('[role="option"]').forEach((item, i) => {
        const selected = i === activeIndex;
        item.classList.toggle('is-active', selected);
        item.setAttribute('aria-selected', String(selected));
        if (selected) item.scrollIntoView({ block: 'nearest' });
      });
    }
    function navigate(result) {
      if (!result || !result.url) return;
      const destination = new URL(result.url, baseUrl);
      if (destination.origin === location.origin) location.href = destination.href;
    }
    function render() {
      const query = input.value.trim();
      list.replaceChildren(); activeIndex = -1;
      if (!query) { results = []; status.textContent = 'Projects・Research・Journalを横断検索'; return; }
      if (!window.PortfolioSearch || !window.commandPaletteData) { status.textContent = '検索データを読み込み中...'; return; }
      results = ['project', 'research', 'journal'].flatMap(type =>
        window.PortfolioSearch.search(window.commandPaletteData, query, { limit: 8, threshold: 0.12, type })
      ).sort((a, b) => b.score - a.score || a.title.localeCompare(b.title, 'ja')).slice(0, 8);
      if (!results.length) { status.textContent = '一致するページが見つかりませんでした'; return; }
      status.textContent = results.length + ' 件のページが見つかりました';
      const fragment = document.createDocumentFragment();
      results.forEach((result, index) => {
        const item = document.createElement('li');
        item.className = 'command-palette-result';
        item.setAttribute('role', 'option'); item.setAttribute('aria-selected', 'false');
        const type = document.createElement('span');
        type.className = 'command-palette-type'; type.textContent = labels[result.type] || result.type.toUpperCase();
        const copy = document.createElement('span'); copy.className = 'command-palette-copy';
        const title = document.createElement('strong'); title.textContent = result.title || 'Untitled';
        const summary = document.createElement('small'); summary.textContent = result.summary || '';
        copy.append(title, summary);
        const arrow = document.createElement('span'); arrow.className = 'command-palette-arrow'; arrow.textContent = '↗';
        item.append(type, copy, arrow);
        item.addEventListener('mousemove', () => setActive(index));
        item.addEventListener('click', () => navigate(result));
        fragment.append(item);
      });
      list.append(fragment);
    }
    function search() {
      const query = input.value.trim();
      fullSearch.href = new URL('./portfolio-search.html' + (query ? '?q=' + encodeURIComponent(query) : ''), baseUrl).href;
      if (!query) { render(); return; }
      loadData().then(payload => { window.commandPaletteData = payload; if (!dialog.hidden) render(); })
        .catch(() => { status.textContent = '検索を利用できません。Portfolio Searchを開いてください。'; });
      render();
    }
    document.querySelectorAll('.nav-actions').forEach(actions => {
      if (actions.querySelector('.command-palette-trigger')) return;
      const trigger = document.createElement('button');
      trigger.type = 'button'; trigger.className = 'command-palette-trigger';
      trigger.setAttribute('aria-label', '検索を開く (Command + K)');
      trigger.innerHTML = '<span aria-hidden="true">⌕</span><span>Search</span><kbd>⌘ K</kbd>';
      trigger.addEventListener('click', open); actions.prepend(trigger);
    });
    document.addEventListener('keydown', event => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault(); if (dialog.hidden) open(); else close(); return;
      }
      if (dialog.hidden) return;
      if (event.key === 'Escape') { event.preventDefault(); close(); }
      else if (event.key === 'Tab') {
        const focusable = [...dialog.querySelectorAll('button, input, a[href]')].filter(element => !element.disabled);
        const first = focusable[0], last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
      else if (event.key === 'ArrowDown') { event.preventDefault(); setActive(activeIndex + 1); }
      else if (event.key === 'ArrowUp') { event.preventDefault(); setActive(activeIndex < 0 ? results.length - 1 : activeIndex - 1); }
      else if (event.key === 'Enter') { event.preventDefault(); if (activeIndex >= 0) navigate(results[activeIndex]); }
    });
    input.addEventListener('input', search);
    dialog.querySelectorAll('[data-palette-close]').forEach(element => element.addEventListener('click', close));
    fullSearch.addEventListener('click', close);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();