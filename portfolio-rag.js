(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.PortfolioRAG = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function retrieve(data, query, options) {
    if (!data || !Array.isArray(data.records) || !globalThis.PortfolioSearch) return [];
    const settings = Object.assign({ limit: 3, threshold: 0.12 }, options || {});
    const hits = globalThis.PortfolioSearch.search(data, query, settings);
    return hits.map(hit => {
      const record = data.records.find(item => item.id === hit.id);
      if (!record) return null;
      return {
        id: record.id,
        type: record.type,
        title: record.title,
        summary: record.summary,
        content: record.content,
        url: record.url,
        score: hit.score
      };
    }).filter(Boolean);
  }

  function buildMessages(query, records, history) {
    const sources = (records || []).map((record, index) =>
      '[' + (index + 1) + '] ' + record.title + '\n' +
      '概要: ' + record.summary + '\n' +
      '本文: ' + String(record.content || '').slice(0, 1100)
    ).join('\n\n');

    const system = [
      'あなたはYuma Etoの公開ポートフォリオを案内する日本語AIナビゲーターです。',
      '必ず提供されたポートフォリオ資料を根拠に回答してください。',
      '資料に書かれていない事実、実績、日付、技術的詳細を推測して作らないでください。',
      '資料だけでは答えられない場合は「ポートフォリオ内の情報だけでは確認できません」と明示してください。',
      '質問に直接答え、必要に応じて関連するProjects・Research・Learning・Journalの内容を紹介してください。',
      '出典番号を回答文中に付ける必要はありません。出典リンクは画面側で別に表示されます。',
      '簡潔で自然な日本語を使ってください。'
    ].join('\n');

    const messages = [{ role: 'system', content: system }];
    (history || []).slice(-4).forEach(message => {
      if (message && (message.role === 'user' || message.role === 'assistant') && typeof message.content === 'string') {
        messages.push({ role: message.role, content: message.content.slice(0, 700) });
      }
    });
    messages.push({
      role: 'user',
      content: '質問: ' + query + '\n\n参照資料:\n' + sources
    });
    return messages;
  }

  return { retrieve, buildMessages };
});
