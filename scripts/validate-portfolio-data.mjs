import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];
const readJson = relativePath => {
  const fullPath = path.join(root, relativePath);
  if (!fs.existsSync(fullPath)) {
    errors.push(`Missing required file: ${relativePath}`);
    return null;
  }
  try {
    return JSON.parse(fs.readFileSync(fullPath, 'utf8'));
  } catch (error) {
    errors.push(`Invalid JSON in ${relativePath}: ${error.message}`);
    return null;
  }
};

const data = readJson('portfolio-data.json');
const pageMap = readJson('data/page-language-map.json');
const overrides = readJson('data/content-overrides.json');

if (data) {
  if (!Array.isArray(data.records)) errors.push('portfolio-data.json: records must be an array.');
  const ids = new Set();
  for (const [index, record] of (data.records || []).entries()) {
    const label = `records[${index}]`;
    if (!record || typeof record !== 'object') {
      errors.push(`${label} must be an object.`);
      continue;
    }
    if (!record.id || typeof record.id !== 'string') errors.push(`${label}.id must be a non-empty string.`);
    else if (ids.has(record.id)) errors.push(`Duplicate record id: ${record.id}`);
    else ids.add(record.id);

    if (record.fullContentByLanguage !== undefined) {
      const full = record.fullContentByLanguage;
      if (!full || typeof full !== 'object' || Array.isArray(full)) {
        errors.push(`${record.id}: fullContentByLanguage must be an object.`);
      } else {
        for (const language of Object.keys(full)) {
          if (!['ja', 'en'].includes(language)) errors.push(`${record.id}: unsupported full-content language "${language}".`);
          if (typeof full[language] !== 'string' || !full[language].trim()) errors.push(`${record.id}: fullContentByLanguage.${language} must be non-empty text.`);
        }
      }
    }

    if (record.contentBlocks !== undefined) {
      if (!Array.isArray(record.contentBlocks)) {
        errors.push(`${record.id}: contentBlocks must be an array.`);
      } else {
        const blockIds = new Set();
        for (const [blockIndex, block] of record.contentBlocks.entries()) {
          const blockLabel = `${record.id}.contentBlocks[${blockIndex}]`;
          if (!block || typeof block !== 'object') {
            errors.push(`${blockLabel} must be an object.`);
            continue;
          }
          for (const field of ['id', 'heading', 'content']) {
            if (typeof block[field] !== 'string' || !block[field].trim()) errors.push(`${blockLabel}.${field} must be non-empty text.`);
          }
          if (block.id) {
            if (blockIds.has(block.id)) errors.push(`${record.id}: duplicate content block id "${block.id}".`);
            blockIds.add(block.id);
          }
          if (!['ja', 'en'].includes(block.language)) errors.push(`${blockLabel}.language must be "ja" or "en".`);
          if (!Number.isInteger(block.order) || block.order < 1) errors.push(`${blockLabel}.order must be a positive integer.`);
          if (block.keywords !== undefined && (!Array.isArray(block.keywords) || block.keywords.some(item => typeof item !== 'string'))) {
            errors.push(`${blockLabel}.keywords must be an array of strings.`);
          }
        }
      }
    }
  }
}

if (pageMap) {
  if (!Array.isArray(pageMap.pages)) errors.push('data/page-language-map.json: pages must be an array.');
  const mappedRecordIds = new Set();
  const sourceCounts = new Map();
  for (const [index, page] of (pageMap.pages || []).entries()) {
    const label = `pages[${index}]`;
    if (!page || typeof page !== 'object') {
      errors.push(`${label} must be an object.`);
      continue;
    }
    if (mappedRecordIds.has(page.recordId)) errors.push(`${label}: duplicate page-map recordId "${page.recordId}".`);
    mappedRecordIds.add(page.recordId);
    if (!data?.records?.some(record => record.id === page.recordId)) errors.push(`${label}: unknown recordId "${page.recordId}".`);
    for (const language of ['ja', 'en']) {
      const relativePath = page[language];
      if (relativePath !== null && relativePath !== undefined) {
        if (typeof relativePath !== 'string' || !relativePath.trim()) {
          errors.push(`${label}.${language} must be a path or null.`);
        } else if (!fs.existsSync(path.join(root, relativePath))) {
          errors.push(`${label}.${language} points to missing file: ${relativePath}`);
        } else {
          const key = `${language}:${relativePath}`;
          sourceCounts.set(key, (sourceCounts.get(key) || 0) + 1);
        }
      }
    }
    if (page.translationSource && !fs.existsSync(path.join(root, page.translationSource))) {
      errors.push(\`\${label}.translationSource points to missing file: \${page.translationSource}\`);
    }
    if (page.translationSelectors !== undefined) {
      if (!page.translationSource) errors.push(\`\${label}.translationSelectors requires translationSource.\`);
      if (!Array.isArray(page.translationSelectors) || page.translationSelectors.length === 0) {
        errors.push(\`\${label}.translationSelectors must be a non-empty array.\`);
      } else {
        for (const [selectorIndex, item] of page.translationSelectors.entries()) {
          const selectorLabel = \`\${label}.translationSelectors[\${selectorIndex}]\`;
          if (!item || typeof item !== 'object' || typeof item.selector !== 'string' || !item.selector.trim()) {
            errors.push(\`\${selectorLabel}.selector must be a non-empty string.\`);
            continue;
          }
          if (item.headingSelector !== undefined && (typeof item.headingSelector !== 'string' || !item.headingSelector.trim())) {
            errors.push(\`\${selectorLabel}.headingSelector must be a non-empty string.\`);
          }
          for (const field of ['index', 'headingIndex']) {
            if (item[field] !== undefined && (!Number.isInteger(item[field]) || item[field] < 0)) {
              errors.push(\`\${selectorLabel}.\${field} must be a non-negative integer.\`);
            }
          }
          if (item.indices !== undefined && (!Array.isArray(item.indices) || item.indices.some(value => !Number.isInteger(value) || value < 0))) {
            errors.push(\`\${selectorLabel}.indices must be an array of non-negative integers.\`);
          }
        }
      }
    }
    if (page.extract !== undefined) {
      if (!page.extract || typeof page.extract !== 'object' || typeof page.extract.className !== 'string' || !page.extract.className.trim()) {
        errors.push(`${label}.extract.className must be a non-empty string.`);
      }
      if (page.extract?.index !== undefined && (!Number.isInteger(page.extract.index) || page.extract.index < 0)) {
        errors.push(`${label}.extract.index must be a non-negative integer.`);
      }
      if (page.extract?.childIndex !== undefined && (!Number.isInteger(page.extract.childIndex) || page.extract.childIndex < 0)) {
        errors.push(`${label}.extract.childIndex must be a non-negative integer.`);
      }
      if (page.extract?.childTag !== undefined && (typeof page.extract.childTag !== 'string' || !/^[a-z][a-z0-9-]*$/i.test(page.extract.childTag))) {
        errors.push(`${label}.extract.childTag must be a valid HTML tag name.`);
      }
    }
    if (!page.ja && !page.en) errors.push(`${label} must define at least one language page.`);
  }
  for (const page of pageMap.pages || []) {
    for (const language of ['ja', 'en']) {
      const relativePath = page[language];
      if (relativePath && sourceCounts.get(`${language}:${relativePath}`) > 1 && !page.extract) {
        errors.push(`${page.recordId}: shared source ${relativePath} requires a record-specific extract scope.`);
      }
    }
  }
}

if (overrides) {
  if (!Array.isArray(overrides.records)) errors.push('data/content-overrides.json: records must be an array.');
  const overrideIds = new Set();
  for (const [index, override] of (overrides.records || []).entries()) {
    const label = `overrides.records[${index}]`;
    if (!override || typeof override !== 'object') {
      errors.push(`${label} must be an object.`);
      continue;
    }
    if (!data?.records?.some(record => record.id === override.recordId)) errors.push(`${label}: unknown recordId "${override.recordId}".`);
    const key = `${override.recordId}:${override.language}`;
    if (overrideIds.has(key)) errors.push(`${label}: duplicate override for ${key}.`);
    overrideIds.add(key);
    if (!['ja', 'en'].includes(override.language)) errors.push(`${label}.language must be "ja" or "en".`);
    if (override.fullContent !== undefined && (typeof override.fullContent !== 'string' || !override.fullContent.trim())) {
      errors.push(`${label}.fullContent must be non-empty text when provided.`);
    }
    if (override.blocks !== undefined && !Array.isArray(override.blocks)) errors.push(`${label}.blocks must be an array.`);
  }
}

if (errors.length) {
  console.error('Portfolio content data validation failed:');
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log('Portfolio content data validation passed.');
}
