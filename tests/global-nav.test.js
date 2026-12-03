'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const pages = [
  'index.html',
  'about.html',
  'projects.html',
  'research.html',
  'learning.html',
  'journal.html',
  'projects/human-like-ai.html',
  'projects/troubleshooting.html'
];

for (const page of pages) {
  const html = fs.readFileSync(path.join(__dirname, '..', page), 'utf8');
  assert.match(html, /data-nav="portfolio-search"/, page + ' must include Portfolio Search in the main navigation');
  assert.match(html, /href="(?:\.\/|\.\.\/)portfolio-search\.html"/, page + ' must link to the correct Portfolio Search path');
}

const aiPage = fs.readFileSync(path.join(__dirname, '..', 'yumeuma-ai.html'), 'utf8');
assert.match(aiPage, /href="\.\/portfolio-search\.html"/, 'Yuma AI page must link to Portfolio Search');

const script = fs.readFileSync(path.join(__dirname, '..', 'script.js'), 'utf8');
assert.match(script, /'Yuma AI','Portfolio Search'/, 'English navigation labels must include Portfolio Search');
assert.match(script, /'夢馬AI','Portfolio Search'/, 'Japanese navigation labels must include Portfolio Search');

console.log('Global navigation consistency checks passed.');
