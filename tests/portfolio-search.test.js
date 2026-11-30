'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const PortfolioSearch = require('../portfolio-search.js');

const data = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'portfolio-data.json'), 'utf8'));
const cases = [
  { query: 'AIの文章と人間の文章の違い', expected: 'research-human-like-ai' },
  { query: 'TTRって何？', expected: 'research-human-like-ai-metrics' },
  { query: '故障の原因を切り分けたい', expected: 'project-troubleshooting' },
  { query: 'Hugging FaceとPythonで夢馬AIを動かす', expected: 'project-yumeuma-ai' },
  { query: 'ガロア理論と数学の証明を学ぶ', expected: 'skill-mathematics' },
  { query: '国際情勢と安全保障', expected: 'research-geopolitics' },
  { query: 'WebサイトのSEO', expected: 'skill-web-development' },
  { query: 'XerosのSF世界観', expected: 'project-xeros' }
];

for (const testCase of cases) {
  const results = PortfolioSearch.search(data, testCase.query, { limit: 3 });
  assert.ok(results.length > 0, 'No results for: ' + testCase.query);
  assert.equal(results[0].id, testCase.expected,
    'Unexpected top result for "' + testCase.query + '": ' + results[0].id);
  console.log('PASS', testCase.query, '=>', results[0].id, results[0].score);
}

assert.deepEqual(PortfolioSearch.search(data, ''), [], 'Empty query should return no results');
assert.deepEqual(PortfolioSearch.search(data, 'qzxv-984-no-match'), [], 'Unrelated query should return no results');
assert.ok(PortfolioSearch.search(data, 'AI', { type: 'research' }).every(item => item.type === 'research'),
  'Type filter should only return research records');

console.log('\n' + cases.length + ' Japanese retrieval cases passed.');
