'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'portfolio-search.html'), 'utf8');
const script = fs.readFileSync(path.join(__dirname, '..', 'portfolio-search-page.js'), 'utf8');
const styles = fs.readFileSync(path.join(__dirname, '..', 'portfolio-search.css'), 'utf8');

for (const id of ['searchForm', 'searchInput', 'typeFilter', 'resultsList', 'resultCount', 'searchStatus']) {
  assert.ok(html.includes('id="' + id + '"'), 'Missing UI element: ' + id);
}
assert.ok(html.includes('./portfolio-search.js'), 'Search engine must be loaded');
assert.ok(html.includes('./portfolio-search-page.js'), 'Search page controller must be loaded');
assert.ok(!html.includes('portfolio-ai.worker'), 'Search page must not load an inference worker');
assert.ok(!html.includes('web-llm'), 'Search page must not load WebLLM');
assert.ok(script.includes('PortfolioSearch.search'), 'UI must call the existing retrieval engine');
assert.ok(script.includes('safeLocalUrl'), 'Result links must be restricted to the current site');
assert.ok(styles.includes('@media(max-width:600px)'), 'Search UI must include a mobile layout');


assert.ok(html.includes('id="settingsToggle"'), 'Theme settings must be available on Portfolio Search');
assert.ok(html.includes('data-theme-choice="light"') && html.includes('data-theme-choice="dark"'), 'Both theme choices must be available');
assert.ok(html.includes('./portfolio-search-theme.js'), 'Portfolio Search must load its theme controller');
assert.ok(fs.existsSync(path.join(__dirname, '..', 'portfolio-search-theme.js')), 'Theme controller file must exist');
assert.ok(styles.includes('var(--nav)') && styles.includes('var(--surface-2)'), 'Search colors must use shared theme tokens');

assert.ok(test.includes(''), '');
console.log('Portfolio Search UI structure checks passed.');
