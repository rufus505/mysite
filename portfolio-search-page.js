'use strict';

(() => {
  const elements = {
    form: document.querySelector('#searchForm'),
    input: document.querySelector('#searchInput'),
    filter: document.querySelector('#typeFilter'),
    clear: document.querySelector('#clearButton'),
    count: document.querySelector('#resultCount'),
    status: document.querySelector('#searchStatus'),
    list: document.querySelector('#resultsList'),
    empty: document.querySelector('#emptyState')
  };

  let data = null;
  const TYPE_LABELS = {
    profile: 'PROFILE',
    project: 'PROJECT',
    research: 'RESEARCH',
    skill: 'LEARNING',
    journal: 'JOURNAL'
  };
  const FIELD_LABELS = {
    title: 'タイトル',
    tags: 'タグ',
    summary: '概要',
    category: 'カテゴリ',
    technologies: '技術',
    content: '本文'
  };

  function safeLocalUrl(path) {
    try {
      const url = new URL(path || './', window.location.href);
      return url.origin === window.location.origin ? url.href : './';
    } catch (_) {
      return './';
    }
  }

  function renderResults(results, query) {
    elements.list.replaceChildren();
    elements.empty.hidden = results.length > 0;
    elements.count.textContent = results.length + ' RESULTS';
    if (!results.length) {
      elements.status.textContent = query
        ? '「' + query + '」に一致する記録はありません。'
        : '検索キーワードを入力してください。';
      return;
    }

    elements.status.textContent = '「' + query + '」に関連する記録が ' + results.length + ' 件見つかりました。';
    const fragment = document.createDocumentFragment();

    results.forEach((result, index) => {
      const article = document.createElement('article');
      article.className = 'ps-result-card';

      const top = document.createElement('div');
      top.className = 'ps-result-top';
      const type = document.createElement('span');
      type.className = 'ps-type';
      type.textContent = TYPE_LABELS[result.type] || 'PORTFOLIO';
      const rank = document.createElement('span');
      rank.className = 'ps-rank';
      rank.textContent = String(index + 1).padStart(2, '0') + ' / ' + Math.round(result.score * 100) + '%';
      top.append(type, rank);

      const title = document.createElement('h3');
      const link = document.createElement('a');
      link.href = safeLocalUrl(result.url);
      link.textContent = result.title || 'Untitled';
      title.append(link);

      const summary = document.createElement('p');
      summary.className = 'ps-result-summary';
      summary.textContent = result.summary || '';

      const footer = document.createElement('div');
      footer.className = 'ps-result-footer';
      const fields = document.createElement('span');
      fields.className = 'ps-matched-fields';
      fields.textContent = (result.matchedFields || []).slice(0, 3).map(field => FIELD_LABELS[field] || field).join(' · ');
      const open = document.createElement('a');
      open.className = 'ps-open-link';
      open.href = safeLocalUrl(result.url);
      open.textContent = 'ページを開く ↗';
      footer.append(fields, open);

      article.append(top, title, summary, footer);
      fragment.append(article);
    });
    elements.list.append(fragment);
  }

  function runSearch() {
    if (!data) return;
    const query = elements.input.value.trim();
    elements.clear.hidden = !query;
    if (!query) {
      renderResults([], '');
      return;
    }
    const type = elements.filter.value;
    const results = window.PortfolioSearch.search(data, query, {
      limit: 12,
      threshold: 0.12,
      ...(type ? { type } : {})
    });
    renderResults(results, query);
  }

  elements.form.addEventListener('submit', event => {
    event.preventDefault();
    runSearch();
  });
  elements.input.addEventListener('input', () => {
    elements.clear.hidden = !elements.input.value;
    if (elements.input.value.trim()) runSearch();
    else {
      elements.list.replaceChildren();
      elements.empty.hidden = true;
      elements.count.textContent = '0 RESULTS';
      elements.status.textContent = '検索キーワードを入力してください。';
    }
  });
  elements.filter.addEventListener('change', runSearch);
  elements.clear.addEventListener('click', () => {
    elements.input.value = '';
    elements.clear.hidden = true;
    elements.list.replaceChildren();
    elements.empty.hidden = true;
    elements.count.textContent = '0 RESULTS';
    elements.status.textContent = '検索キーワードを入力してください。';
    elements.input.focus();
  });

  document.querySelectorAll('[data-query]').forEach(button => {
    button.addEventListener('click', () => {
      elements.input.value = button.dataset.query || '';
      runSearch();
      elements.input.focus();
    });
  });

  async function init() {
    try {
      data = await window.PortfolioSearch.loadData('./portfolio-data.json');
      elements.count.textContent = data.records.length + ' RECORDS';
      const initialQuery = new URLSearchParams(window.location.search).get('q') || '';
      if (initialQuery) {
        elements.input.value = initialQuery;
        runSearch();
      } else {
        elements.status.textContent = data.records.length + ' 件の記録を検索できます。キーワードを入力してください。';
      }
    } catch (error) {
      elements.count.textContent = 'ERROR';
      elements.status.textContent = '検索データを読み込めませんでした。ページを再読み込みしてください。';
      console.error('[Portfolio Search] Data loading failed:', error);
    }
  }

  init();
})();
