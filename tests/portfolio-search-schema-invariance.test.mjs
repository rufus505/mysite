import assert from 'node:assert/strict';
import fs from 'node:fs';
import PortfolioSearch from '../portfolio-search.js';

const data = JSON.parse(fs.readFileSync(new URL('../portfolio-data.json', import.meta.url), 'utf8'));
const queries = [
  'AIの文章と人間の文章の違い',
  'TTRって何？',
  '故障の原因を切り分けたい',
  'Hugging FaceとPythonで夢馬AIを動かす',
  'ガロア理論と数学の証明を学ぶ',
  '国際情勢と安全保障',
  'WebサイトのSEO',
  'XerosのSF世界観'
];

const extended = structuredClone(data);
for (const record of extended.records) {
  record.fullContentByLanguage = { ja: '追加された全文データ', en: 'Additional full content' };
  record.contentBlocks = [{
    id: `${record.id}-ja-01`,
    language: 'ja',
    heading: '追加見出し',
    content: '追加された検索用ブロック',
    order: 1,
    keywords: ['追加']
  }];
}

for (const query of queries) {
  const before = PortfolioSearch.search(data, query, { limit: 3 });
  const after = PortfolioSearch.search(extended, query, { limit: 3 });
  assert.deepEqual(after, before, `Existing search output changed after adding AI-only fields for query: ${query}`);
}

console.log(`PASS: existing search IDs, scores, and result fields are unchanged for ${queries.length} queries.`);
