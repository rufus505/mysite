'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const PortfolioSearch = require('../portfolio-search.js');
globalThis.PortfolioSearch = PortfolioSearch;
const PortfolioRAG = require('../portfolio-rag.js');
const data = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'portfolio-data.json'), 'utf8'));

const results = PortfolioRAG.retrieve(data, 'TTRと文章の特徴を比較した研究', { limit: 3 });
assert.ok(results.length > 0, 'RAG should retrieve relevant records');
assert.equal(results[0].id, 'research-human-like-ai-metrics');
assert.ok(results[0].content.includes('TTR'), 'Retrieved record should include source content');

const messages = PortfolioRAG.buildMessages('TTRとは何？', results, [
  { role: 'user', content: '前の質問' },
  { role: 'assistant', content: '前の回答' }
]);
assert.equal(messages[0].role, 'system');
assert.ok(messages[0].content.includes('推測して作らない'));
assert.equal(messages.at(-1).role, 'user');
assert.ok(messages.at(-1).content.includes('参照資料'));
assert.ok(messages.at(-1).content.includes('TTR'));
assert.equal(messages[1].content, '前の質問');

console.log('Portfolio RAG context tests passed.');
