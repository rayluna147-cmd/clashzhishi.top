#!/usr/bin/env node
/**
 * CLASH ZHISHI — Full-site HTML Title / H1 / Meta / Canonical Audit Script
 * Parses all built HTML files in dist/, verifies uniqueness & homepage targets,
 * and writes docs/SEO/title-audit.csv.
 */

import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve('dist');
const OUT_CSV = path.resolve('docs/SEO/title-audit.csv');

function walk(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full));
    } else if (entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

function stripTags(s) {
  return s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function csvEscape(v) {
  const str = String(v ?? '');
  return `"${str.replace(/"/g, '""')}"`;
}

function inferPrimaryKeyword(urlPath, title) {
  if (urlPath === '/') return '机场推荐';
  if (urlPath === '/clash/') return 'Clash 百科';
  if (urlPath === '/airports/') return 'Clash 机场推荐';
  if (urlPath === '/airports/ranking/') return '2026机场排行榜';
  if (urlPath === '/airports/brands/') return '机场品牌大全';
  if (urlPath === '/airports/compare/') return '机场套餐对比';
  if (urlPath === '/tools/') return '机场流量与预算计算器';
  return title.split(/[｜|—\-：:]/)[0].trim();
}

const files = walk(DIST_DIR).sort();
const rows = [];
const titleCounts = new Map();

for (const file of files) {
  const html = fs.readFileSync(file, 'utf-8');
  let rel = path.relative(DIST_DIR, file).replace(/\\/g, '/');
  let urlPath = '/';
  if (rel === 'index.html') urlPath = '/';
  else if (rel === '404.html') urlPath = '/404/';
  else urlPath = '/' + rel.replace(/index\.html$/, '');

  const title = (html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? '').trim();
  const h1Matches = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => stripTags(m[1]));
  const desc = (html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1] ?? '').trim();
  const canonical = (html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i)?.[1] ?? '').trim();
  const ogTitle = (html.match(/<meta\s+property="og:title"\s+content="([^"]*)"/i)?.[1] ?? '').trim();
  const ogDesc = (html.match(/<meta\s+property="og:description"\s+content="([^"]*)"/i)?.[1] ?? '').trim();
  const ogUrl = (html.match(/<meta\s+property="og:url"\s+content="([^"]*)"/i)?.[1] ?? '').trim();
  const ogType = (html.match(/<meta\s+property="og:type"\s+content="([^"]*)"/i)?.[1] ?? '').trim();
  const ogImage = (html.match(/<meta\s+property="og:image"\s+content="([^"]*)"/i)?.[1] ?? '').trim();
  const favicon = (html.match(/<link\s+rel="icon"[^>]*href="([^"]*)"/i)?.[1] ?? '').trim();

  titleCounts.set(title, (titleCounts.get(title) ?? 0) + 1);

  rows.push({
    url: `https://clashzhishi.top${urlPath}`,
    urlPath,
    title,
    h1Count: h1Matches.length,
    h1: h1Matches[0] ?? '',
    desc,
    canonical,
    ogTitle,
    ogDesc,
    ogUrl,
    ogType,
    ogImage,
    favicon,
    primaryKeyword: inferPrimaryKeyword(urlPath, title),
  });
}

let hasError = false;
const csvLines = ['URL,HTML Title,H1,Meta Description,Canonical,Primary Keyword,Status'];

for (const r of rows) {
  const issues = [];
  if (!r.title) issues.push('missing_title');
  if (titleCounts.get(r.title) > 1) issues.push('duplicate_title');
  if (r.h1Count !== 1) issues.push(`h1_count=${r.h1Count}`);
  if (!r.desc) issues.push('missing_desc');
  if (!r.canonical) issues.push('missing_canonical');
  if (!r.ogTitle || !r.ogDesc || !r.ogUrl || !r.ogType || !r.ogImage) issues.push('incomplete_og');
  if (!r.favicon) issues.push('missing_favicon');

  const status = issues.length === 0 ? 'PASS' : `WARN:${issues.join('|')}`;
  if (issues.length > 0) hasError = true;

  csvLines.push(
    [r.url, r.title, r.h1, r.desc, r.canonical, r.primaryKeyword, status].map(csvEscape).join(',')
  );
}

fs.mkdirSync(path.dirname(OUT_CSV), { recursive: true });
fs.writeFileSync(OUT_CSV, '\uFEFF' + csvLines.join('\n') + '\n', 'utf-8');

const home = rows.find((r) => r.urlPath === '/');
console.log('=== HOMEPAGE AUDIT ===');
console.log('HTML Title:', home?.title);
console.log('H1 Count:', home?.h1Count, '| H1:', home?.h1);
console.log('Meta Description:', home?.desc);
console.log('Canonical:', home?.canonical);
console.log('OG Title:', home?.ogTitle);
console.log('OG Type:', home?.ogType, '| OG Image:', home?.ogImage);
console.log('Favicon:', home?.favicon);
console.log('=== FULL-SITE SUMMARY ===');
console.log(`Total HTML pages audited: ${rows.length}`);
console.log(`Duplicate titles: ${[...titleCounts.entries()].filter(([, c]) => c > 1).length}`);
console.log(`Audit CSV written to: ${OUT_CSV}`);

if (hasError) {
  console.error('Audit found warnings/errors on some pages!');
  process.exit(1);
}
console.log('ALL PAGES PASSED SEO TITLE / H1 / META / CANONICAL / OG AUDIT!');
