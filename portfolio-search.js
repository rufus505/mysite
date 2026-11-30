(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.PortfolioSearch = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const DEFAULT_LIMIT = 3;
  const DEFAULT_THRESHOLD = 0.12;
  const SYNONYMS = [
    ['AI', '人工知能', '生成AI', 'AIモデル'],
    ['LLM', '大規模言語モデル', '言語モデル'],
    ['機械学習', 'マシンラーニング', 'machine learning'],
    ['故障', '不具合', 'トラブル', 'エラー', '障害'],
    ['原因', '要因', '切り分け', '診断'],
    ['Web', 'ウェブ', 'ウェブサイト', 'ホームページ'],
    ['文章', 'テキスト', '作文', '文書'],
    ['数学', '数理', '証明'],
    ['国際情勢', '国際関係', '地政学', '安全保障']
  ];

  function normalize(value) {
    return String(value == null ? '' : value)
      .normalize('NFKC')
      .toLocaleLowerCase('ja')
      .replace(/[\u30a1-\u30f6]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60))
      .replace(/[\s\u3000\p{P}\p{S}]+/gu, '');
  }

  function expandQuery(query) {
    const normalized = normalize(query);
    const variants = [normalized];
    for (const group of SYNONYMS) {
      const normalizedGroup = group.map(normalize);
      if (normalizedGroup.some(term => term && normalized.includes(term))) {
        variants.push(...normalizedGroup);
      }
    }
    return [...new Set(variants.filter(Boolean))];
  }

  function ngrams(value) {
    const text = normalize(value);
    if (!text) return [];
    const chars = Array.from(text);
    if (chars.length <= 2) return chars;
    const grams = [];
    for (let i = 0; i < chars.length - 1; i++) grams.push(chars[i] + chars[i + 1]);
    if (chars.length >= 4) {
      for (let i = 0; i < chars.length - 2; i++) grams.push(chars[i] + chars[i + 1] + chars[i + 2]);
    }
    return [...new Set(grams)];
  }

  function fieldText(record, field) {
    if (field === 'tags' || field === 'technologies') {
      return Array.isArray(record[field]) ? record[field].join(' ') : '';
    }
    return record[field] || '';
  }

  function scoreField(queryVariants, grams, latinTerms, value) {
    const normalized = normalize(value);
    if (!normalized) return 0;
    let best = 0;
    for (const variant of queryVariants) {
      if (normalized.includes(variant)) {
        best = Math.max(best, variant.length <= 2 ? 1 : 1.25);
      }
    }
    if (latinTerms.length) {
      const matchedTerms = latinTerms.filter(term => normalized.includes(term)).length;
      best = Math.max(best, matchedTerms / latinTerms.length);
    }
    if (!grams.length) return best;
    const haystack = new Set(ngrams(normalized));
    let matched = 0;
    for (const gram of grams) if (haystack.has(gram)) matched++;
    const coverage = matched / grams.length;
    return Math.max(best, coverage);
  }

  function search(data, query, options) {
    const opts = options || {};
    const limit = Number.isInteger(opts.limit) ? Math.max(1, Math.min(opts.limit, 20)) : DEFAULT_LIMIT;
    const threshold = typeof opts.threshold === 'number' ? opts.threshold : DEFAULT_THRESHOLD;
    const records = data && Array.isArray(data.records) ? data.records : [];
    const trimmed = String(query == null ? '' : query).trim();
    if (!trimmed) return [];

    const variants = expandQuery(trimmed);
    const grams = ngrams(trimmed);
    // Preserve Latin abbreviations such as TTR, LLM, HTML, and SEO as whole searchable terms.
    const latinTerms = [...new Set((normalize(trimmed).match(/[a-z0-9]+/g) || []))];
    const weights = {
      title: 5.0,
      tags: 4.2,
      summary: 3.0,
      category: 2.0,
      technologies: 1.8,
      content: 1.2
    };

    return records
      .filter(record => !opts.type || record.type === opts.type)
      .map(record => {
        let weighted = 0;
        let totalWeight = 0;
        const matchedFields = [];
        for (const [field, weight] of Object.entries(weights)) {
          const score = scoreField(variants, grams, latinTerms, fieldText(record, field));
          weighted += Math.min(score, 1.25) * weight;
          totalWeight += weight;
          if (score >= 0.22) matchedFields.push(field);
        }
        const score = weighted / totalWeight;
        return {
          id: record.id,
          type: record.type,
          category: record.category,
          title: record.title,
          summary: record.summary,
          url: record.url,
          tags: record.tags || [],
          score: Number(score.toFixed(4)),
          matchedFields
        };
      })
      .filter(result => result.score >= threshold)
      .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title, 'ja'))
      .slice(0, limit);
  }

  async function loadData(url) {
    const response = await fetch(url || './portfolio-data.json');
    if (!response.ok) throw new Error('Portfolio data could not be loaded: ' + response.status);
    return response.json();
  }

  return { search, loadData, normalize, ngrams };
});
