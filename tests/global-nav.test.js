'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const pages = [
  'index.html', 'about.html', 'projects.html', 'research.html',
  'learning.html', 'journal.html', 'projects/human-like-ai.html',
  'projects/human-like-ai-en.html', 'projects/troubleshooting.html'
];

for (const page of pages) {
  const html = fs.readFileSync(path.join(__dirname, '..', page), 'utf8');
  assert.doesNotMatch(html, /portfolio-search\.html|data-nav="portfolio-search"/, page + ' must not expose the retired search page');
  assert.match(html, /<script src="(?:\.\/|\.\.\/)script\.js" defer><\/script>/, page + ' must load the shared UI script');
}

const aiPage = fs.readFileSync(path.join(__dirname, '..', 'yumeuma-ai.html'), 'utf8');
assert.doesNotMatch(aiPage, /portfolio-search\.html/, 'Yuma AI page must not link to the retired search page');
assert.match(aiPage, /command-palette\.js/, 'Yuma AI page must load Command Palette');
assert.match(aiPage, /command-palette\.css/, 'Yuma AI page must load Command Palette styles');

const script = fs.readFileSync(path.join(__dirname, '..', 'script.js'), 'utf8');
assert.match(script, /\['Home','About','Projects','Research','Learning','Journal','Yuma AI'\]/, 'English navigation labels must match the remaining links');
assert.match(script, /\['ホーム','プロフィール','制作','研究・関心','学習','ジャーナル','夢馬AI'\]/, 'Japanese navigation labels must match the remaining links');

console.log('Global navigation consistency checks passed.');
