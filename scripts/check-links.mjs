#!/usr/bin/env node

/**
 * Check local references in the static site without requiring a browser.
 * External URLs are intentionally skipped so CI remains deterministic.
 */

import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ignoredDirectories = new Set(['.git', 'node_modules', '.next', 'dist']);
const referencePattern = /\b(?:href|src|poster|action)\s*=\s*["']([^"']+)["']/gi;
const idPattern = /\bid\s*=\s*["']([^"']+)["']/gi;
const namePattern = /\bname\s*=\s*["']([^"']+)["']/gi;
const files = [];
const failures = [];

function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (ignoredDirectories.has(entry.name)) continue;
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(absolute);
    else files.push(absolute);
  }
}

function isSkippableReference(reference) {
  return reference.startsWith('#')
    || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(reference)
    || reference.startsWith('mailto:')
    || reference.startsWith('tel:');
}

function normalizeSitePath(urlPath) {
  const decoded = decodeURIComponent(urlPath.split('?')[0]);
  const withoutLeadingSlash = decoded.replace(/^\/+/, '');
  return withoutLeadingSlash || 'index.html';
}

function resolveTarget(sourceFile, reference) {
  const [rawPath, fragment = ''] = reference.split('#', 2);
  const sourceRelative = path.relative(root, sourceFile).split(path.sep).join('/');
  const sourceUrl = new URL(`https://site.test/${sourceRelative}`);
  const targetUrl = new URL(rawPath || sourceUrl.pathname, sourceUrl);
  const targetRelative = normalizeSitePath(targetUrl.pathname);
  let targetFile = path.resolve(root, targetRelative);

  if (targetFile.endsWith(path.sep)) targetFile = path.join(targetFile, 'index.html');
  if (fs.existsSync(targetFile) && fs.statSync(targetFile).isDirectory()) {
    targetFile = path.join(targetFile, 'index.html');
  }

  return { targetFile, fragment };
}

function fragmentExists(targetFile, fragment) {
  if (!fragment) return true;
  if (!fs.existsSync(targetFile) || !targetFile.endsWith('.html')) return false;
  const html = fs.readFileSync(targetFile, 'utf8');
  const ids = new Set([...html.matchAll(idPattern)].map(match => match[1]));
  const names = new Set([...html.matchAll(namePattern)].map(match => match[1]));
  return ids.has(decodeURIComponent(fragment)) || names.has(decodeURIComponent(fragment));
}

walk(root);

for (const sourceFile of files.filter(file => file.endsWith('.html'))) {
  const sourceRelative = path.relative(root, sourceFile).split(path.sep).join('/');
  const content = fs.readFileSync(sourceFile, 'utf8');
  for (const match of content.matchAll(referencePattern)) {
    const reference = match[1].trim();
    if (!reference || isSkippableReference(reference)) continue;

    let target;
    try {
      target = resolveTarget(sourceFile, reference);
    } catch (error) {
      failures.push(`${sourceRelative}: invalid reference "${reference}" (${error.message})`);
      continue;
    }

    if (!target.targetFile.startsWith(root + path.sep) && target.targetFile !== root) {
      failures.push(`${sourceRelative}: reference escapes site root "${reference}"`);
      continue;
    }
    if (!fs.existsSync(target.targetFile)) {
      failures.push(`${sourceRelative}: missing target "${reference}"`);
      continue;
    }
    if (!fragmentExists(target.targetFile, target.fragment)) {
      failures.push(`${sourceRelative}: missing anchor "${reference}"`);
    }
  }
}

if (failures.length) {
  console.error(`Internal link check failed with ${failures.length} issue(s):`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log('Internal link check passed.');
}
