import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dataPath = path.join(root, 'portfolio-data.json');
const mapPath = path.join(root, 'data/page-language-map.json');
const overridesPath = path.join(root, 'data/content-overrides.json');
const writeMode = process.argv.includes('--write');

const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
const pageMap = JSON.parse(fs.readFileSync(mapPath, 'utf8'));
const overrides = JSON.parse(fs.readFileSync(overridesPath, 'utf8'));
const recordsById = new Map(data.records.map(record => [record.id, record]));

function decodeEntities(value) {
  return value
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'");
}

function cleanText(html) {
  return decodeEntities(html
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(script|style|noscript|svg|template|nav|header|footer|button|form|aside)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, ' ')
    .replace(/<br\s*\/?\s*>/gi, ' ')
    .replace(/<[^>]+>/g, ' '))
    .replace(/[\t\r\n\u00a0 ]+/g, ' ')
    .trim();
}

function findMatchingElement(html, openingMatch) {
  const tag = openingMatch[1];
  const start = openingMatch.index;
  const tokenPattern = new RegExp('<\\/?' + tag + '\\b[^>]*>', 'gi');
  tokenPattern.lastIndex = start;
  let depth = 0;
  let token;
  while ((token = tokenPattern.exec(html))) {
    if (/^<\//.test(token[0])) depth--;
    else if (!/\/>$/.test(token[0])) depth++;
    if (depth === 0) return html.slice(start, tokenPattern.lastIndex);
  }
  throw new Error('Unclosed <' + tag + '> element while applying extraction scope.');
}

function elementsByClass(html, className) {
  const matches = [];
  const openingPattern = /<([a-z][\w:-]*)\b([^>]*)>/gi;
  let match;
  while ((match = openingPattern.exec(html))) {
    const classMatch = match[2].match(/\bclass\s*=\s*["']([^"']*)["']/i);
    if (!classMatch || !classMatch[1].split(/\s+/).includes(className)) continue;
    matches.push(findMatchingElement(html, match));
    openingPattern.lastIndex = match.index + matches[matches.length - 1].length;
  }
  return matches;
}

function applyScope(html, scope, filePath) {
  if (!scope) return html;
  if (!scope.className) throw new Error(`Invalid extraction scope for ${filePath}: className is required.`);
  const matches = elementsByClass(html, scope.className);
  if (!matches.length) throw new Error(`Extraction scope .${scope.className} not found in ${filePath}.`);
  const selected = Number.isInteger(scope.index) ? matches[scope.index] : matches[0];
  if (!selected) throw new Error(`Extraction scope .${scope.className} index ${scope.index} not found in ${filePath}.`);
  if (!scope.childTag) return selected;

  const childTag = scope.childTag.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const childPattern = new RegExp('<(' + childTag + ')\\b[^>]*>', 'gi');
  const children = [];
  let match;
  while ((match = childPattern.exec(selected))) {
    const element = findMatchingElement(selected, match);
    children.push(element);
    childPattern.lastIndex = match.index + element.length;
  }
  const child = children[scope.childIndex ?? 0];
  if (!child) throw new Error(`Child <${scope.childTag}> index ${scope.childIndex ?? 0} not found in .${scope.className} in ${filePath}.`);
  return child;
}

function extractMain(html, filePath) {
  const mainMatch = html.match(/<main\b[^>]*\bid\s*=\s*["']main["'][^>]*>([\s\S]*?)<\/main\s*>/i)
    || html.match(/<main\b[^>]*>([\s\S]*?)<\/main\s*>/i);
  if (mainMatch) return mainMatch[1];
  const articleMatch = html.match(/<article\b[^>]*class\s*=\s*["'][^"']*article-section[^"']*["'][^>]*>([\s\S]*?)<\/article\s*>/i);
  if (articleMatch) return articleMatch[1];
  throw new Error(`Could not find main/article content in ${filePath}.`);
}

function extractBlocks(html, recordId, language, filePath, scope) {
  const main = applyScope(extractMain(html, filePath), scope, filePath)
    .replace(/<(script|style|noscript|svg|template|nav|header|footer|button|form|aside)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, ' ');
  const titleMatch = main.match(/<h1\b[^>]*>([\s\S]*?)<\/h1\s*>/i);
  const defaultHeading = titleMatch ? cleanText(titleMatch[1]) : recordId;
  const sectionPattern = /<(h2|h3)\b[^>]*>([\s\S]*?)<\/\1\s*>/gi;
  const sections = [];
  let current = { heading: defaultHeading, html: '' };
  let lastIndex = 0;
  let match;
  while ((match = sectionPattern.exec(main))) {
    current.html += main.slice(lastIndex, match.index);
    const body = cleanText(current.html);
    if (body) sections.push({ heading: current.heading, content: body });
    current = { heading: cleanText(match[2]) || defaultHeading, html: '' };
    lastIndex = sectionPattern.lastIndex;
  }
  current.html += main.slice(lastIndex);
  const finalBody = cleanText(current.html);
  if (finalBody) sections.push({ heading: current.heading, content: finalBody });
  return sections.filter(section => section.content.length >= 20).map((section, index) => ({
    id: `${recordId}-${language}-${String(index + 1).padStart(2, '0')}`,
    language,
    heading: section.heading,
    content: section.content,
    order: index + 1,
    keywords: []
  }));
}


function decodeJsString(raw) {
  return raw.replace(/\\(["'\\nt])/g, (_, escaped) => {
    if (escaped === 'n') return '\n';
    if (escaped === 't') return '\t';
    return escaped;
  });
}

function readStringArray(source, variableName, selector) {
  const variableMarker = 'const ' + variableName + ' = {';
  const variableStart = source.indexOf(variableMarker);
  if (variableStart < 0) throw new Error('Translation object "' + variableName + '" was not found.');
  const searchStart = variableStart + variableMarker.length;
  const singleKeyStart = source.indexOf("'" + selector + "'", searchStart);
  const doubleKeyStart = source.indexOf('"' + selector + '"', searchStart);
  const keyCandidates = [singleKeyStart, doubleKeyStart].filter(index => index >= 0);
  const keyStart = keyCandidates.length ? Math.min(...keyCandidates) : -1;
  if (keyStart < 0) throw new Error('Translation selector "' + selector + '" was not found in ' + variableName + '.');
  const arrayStart = source.indexOf('[', keyStart);
  const colon = source.indexOf(':', keyStart);
  if (arrayStart < 0 || colon < 0 || arrayStart < colon) throw new Error('Invalid translation array for "' + selector + '".');

  let quote = null;
  let escaped = false;
  let depth = 1;
  let end = arrayStart + 1;
  for (; end < source.length; end++) {
    const char = source[end];
    if (quote) {
      if (escaped) escaped = false;
      else if (char === '\\') escaped = true;
      else if (char === quote) quote = null;
      continue;
    }
    if (char === '"' || char === "'") quote = char;
    else if (char === '[') depth++;
    else if (char === ']') {
      depth--;
      if (depth === 0) break;
    }
  }
  if (depth !== 0) throw new Error('Unclosed translation array for "' + selector + '".');

  const arraySource = source.slice(arrayStart + 1, end);
  const values = [];
  for (let index = 0; index < arraySource.length; index++) {
    const delimiter = arraySource[index];
    if (delimiter !== '"' && delimiter !== "'") continue;
    let raw = '';
    let isEscaped = false;
    for (index++; index < arraySource.length; index++) {
      const next = arraySource[index];
      if (isEscaped) {
        raw += '\\' + next;
        isEscaped = false;
      } else if (next === '\\') {
        isEscaped = true;
      } else if (next === delimiter) {
        break;
      } else {
        raw += next;
      }
    }
    values.push(decodeJsString(raw));
  }
  return values;
}

function extractTranslatedBlocks(page, recordId, language) {
  if (!page.translationSource || !Array.isArray(page.translationSelectors)) return [];
  const sourcePath = path.join(root, page.translationSource);
  if (!fs.existsSync(sourcePath)) throw new Error('Translation source not found: ' + page.translationSource);
  const source = fs.readFileSync(sourcePath, 'utf8');
  const variableName = language === 'en' ? 'englishTranslations' : 'translations';
  const blocks = [];
  for (const item of page.translationSelectors) {
    const values = readStringArray(source, variableName, item.selector);
    const indices = item.indices || [item.index ?? 0];
    for (const index of indices) {
      const content = cleanText(values[index] || '');
      if (!content) throw new Error('Missing ' + language + ' translation for ' + recordId + ': ' + item.selector + '[' + index + ']');
      let heading = item.heading || recordId;
      if (item.headingSelector) {
        const headings = readStringArray(source, variableName, item.headingSelector);
        heading = cleanText(headings[item.headingIndex ?? index] || '');
        if (!heading) throw new Error('Missing translated heading for ' + recordId + ': ' + item.headingSelector);
      }
      blocks.push({
        id: recordId + '-' + language + '-' + String(blocks.length + 1).padStart(2, '0'),
        language,
        heading,
        content,
        order: blocks.length + 1,
        keywords: []
      });
    }
  }
  if (!blocks.length) throw new Error('No translated content extracted for ' + recordId + ' (' + language + ').');
  return blocks;
}

let updatedRecords = 0;') + '\\\\s*:\\\\s*\\\\[');
  const propertyMatch = propertyPattern.exec(source.slice(variableMatch.index));
  if (!propertyMatch) throw new Error(`Translation selector "${selector}" was not found in ${variableName}.`);
  const start = variableMatch.index + propertyMatch.index + propertyMatch[0].length;
  let quote = null;
  let escaped = false;
  let depth = 1;
  let end = start;
  for (; end < source.length; end++) {
    const char = source[end];
    if (quote) {
      if (escaped) escaped = false;
      else if (char === '\\\\') escaped = true;
      else if (char === quote) quote = null;
      continue;
    }
    if (char === '"' || char === "'" || char === '`') quote = char;
    else if (char === '[') depth++;
    else if (char === ']' && --depth === 0) break;
  }
  if (depth !== 0) throw new Error(`Unclosed translation array for "${selector}".`);
  const arraySource = source.slice(start, end);
  const values = [];
  for (let index = 0; index < arraySource.length; index++) {
    const char = arraySource[index];
    if (char !== '"' && char !== "'" && char !== '`') continue;
    const delimiter = char;
    let raw = '';
    let isEscaped = false;
    index++;
    for (; index < arraySource.length; index++) {
      const next = arraySource[index];
      if (isEscaped) {
        raw += '\\\\' + next;
        isEscaped = false;
      } else if (next === '\\\\') {
        isEscaped = true;
      } else if (next === delimiter) {
        break;
      } else {
        raw += next;
      }
    }
    values.push(decodeJsString(raw));
  }
  return values;
}

function extractTranslatedBlocks(page, recordId, language) {
  if (!page.translationSource || !Array.isArray(page.translationSelectors)) return [];
  const sourcePath = path.join(root, page.translationSource);
  if (!fs.existsSync(sourcePath)) throw new Error(`Translation source not found: ${page.translationSource}`);
  const source = fs.readFileSync(sourcePath, 'utf8');
  const variableName = language === 'en' ? 'englishTranslations' : 'translations';
  const blocks = [];
  for (const item of page.translationSelectors) {
    const values = readStringArray(source, variableName, item.selector);
    const indices = item.indices || [item.index ?? 0];
    for (const index of indices) {
      const content = cleanText(values[index] || '');
      if (!content) throw new Error(`Missing ${language} translation for ${recordId}: ${item.selector}[${index}]`);
      let heading = item.heading || recordId;
      if (item.headingSelector) {
        const headings = readStringArray(source, variableName, item.headingSelector);
        heading = cleanText(headings[item.headingIndex ?? index] || '');
        if (!heading) throw new Error(`Missing translated heading for ${recordId}: ${item.headingSelector}[${item.headingIndex ?? index}]`);
      }
      blocks.push({
        id: `${recordId}-${language}-${String(blocks.length + 1).padStart(2, '0')}`,
        language,
        heading,
        content,
        order: blocks.length + 1,
        keywords: []
      });
    }
  }
  if (!blocks.length) throw new Error(`No translated content extracted for ${recordId} (${language}).`);
  return blocks;
}

let updatedRecords = 0;
for (const page of pageMap.pages) {
  const record = recordsById.get(page.recordId);
  if (!record) throw new Error(`Unknown record in page map: ${page.recordId}`);
  const generatedByLanguage = {};
  for (const language of ['ja', 'en']) {
    const relativePath = page[language];
    if (!relativePath) continue;
    const fullPath = path.join(root, relativePath);
    if (!fs.existsSync(fullPath)) throw new Error(`Mapped HTML file not found: ${relativePath}`);
    const html = fs.readFileSync(fullPath, 'utf8');
    const blocks = extractBlocks(html, record.id, language, relativePath, page.extract);
    if (!blocks.length) throw new Error(`No meaningful content blocks extracted from ${relativePath} for ${record.id}`);
    generatedByLanguage[language] = {
      fullContent: blocks.map(block => `${block.heading}\n${block.content}`).join('\n\n'),
      blocks
    };
  }

  if (!generatedByLanguage.en && page.translationSource && page.translationSelectors?.length) {
    const blocks = extractTranslatedBlocks(page, record.id, 'en');
    generatedByLanguage.en = {
      fullContent: blocks.map(block => `${block.heading}\\n${block.content}`).join('\\n\\n'),
      blocks
    };
  }

  const recordOverrides = overrides.records.filter(item => item.recordId === record.id);
  const existingFull = record.fullContentByLanguage || {};
  const existingBlocks = Array.isArray(record.contentBlocks) ? record.contentBlocks : [];
  const nextFull = { ...existingFull };
  const nextBlocks = existingBlocks.filter(block => !generatedByLanguage[block.language]);
  for (const [language, generated] of Object.entries(generatedByLanguage)) {
    const languageOverride = recordOverrides.find(item => item.language === language);
    nextFull[language] = languageOverride?.fullContent || generated.fullContent;
    const blocks = languageOverride?.blocks || generated.blocks;
    nextBlocks.push(...blocks.map((block, index) => ({
      ...block,
      id: block.id || `${record.id}-${language}-manual-${String(index + 1).padStart(2, '0')}`,
      language,
      order: Number.isInteger(block.order) ? block.order : index + 1,
      keywords: Array.isArray(block.keywords) ? block.keywords : []
    })));
  }
  for (const override of recordOverrides.filter(item => !generatedByLanguage[item.language])) {
    if (override.fullContent) nextFull[override.language] = override.fullContent;
    if (override.blocks) {
      const retained = nextBlocks.filter(block => block.language !== override.language);
      nextBlocks.splice(0, nextBlocks.length, ...retained, ...override.blocks.map((block, index) => ({
        ...block,
        id: block.id || `${record.id}-${override.language}-manual-${String(index + 1).padStart(2, '0')}`,
        language: override.language,
        order: Number.isInteger(block.order) ? block.order : index + 1,
        keywords: Array.isArray(block.keywords) ? block.keywords : []
      })));
    }
  }
  record.fullContentByLanguage = nextFull;
  record.contentBlocks = nextBlocks;
  updatedRecords++;
}

if (writeMode) {
  fs.writeFileSync(dataPath, `${JSON.stringify(data, null, 2)}\n`);
  console.log(`Updated ${updatedRecords} records in portfolio-data.json.`);
} else {
  console.log(`Dry run complete: ${updatedRecords} records would be updated. Run with --write to save.`);
}
