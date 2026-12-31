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

function extractMain(html, filePath) {
  const mainMatch = html.match(/<main\b[^>]*\bid\s*=\s*["']main["'][^>]*>([\s\S]*?)<\/main\s*>/i)
    || html.match(/<main\b[^>]*>([\s\S]*?)<\/main\s*>/i);
  if (mainMatch) return mainMatch[1];

  const articleMatch = html.match(/<article\b[^>]*class\s*=\s*["'][^"']*article-section[^"']*["'][^>]*>([\s\S]*?)<\/article\s*>/i);
  if (articleMatch) return articleMatch[1];

  throw new Error(`Could not find main/article content in ${filePath}. Add a page-specific extraction override instead of indexing the whole document.`);
}

function extractBlocks(html, recordId, language, filePath) {
  const main = extractMain(html, filePath)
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

  return sections
    .filter(section => section.content.length >= 20)
    .map((section, index) => ({
      id: `${recordId}-${language}-${String(index + 1).padStart(2, '0')}`,
      language,
      heading: section.heading,
      content: section.content,
      order: index + 1,
      keywords: []
    }));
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
    const blocks = extractBlocks(html, record.id, language, relativePath);
    if (!blocks.length) throw new Error(`No meaningful content blocks extracted from ${relativePath}`);
    generatedByLanguage[language] = {
      fullContent: blocks.map(block => `${block.heading}\n${block.content}`).join('\n\n'),
      blocks
    };
  }

  const override = overrides.records.find(item => item.recordId === record.id);
  const existingFull = record.fullContentByLanguage || {};
  const existingBlocks = Array.isArray(record.contentBlocks) ? record.contentBlocks : [];
  const nextFull = { ...existingFull };
  const nextBlocks = existingBlocks.filter(block => !generatedByLanguage[block.language]);

  for (const [language, generated] of Object.entries(generatedByLanguage)) {
    const languageOverride = override?.language === language ? override : null;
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

  if (override && !generatedByLanguage[override.language]) {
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
