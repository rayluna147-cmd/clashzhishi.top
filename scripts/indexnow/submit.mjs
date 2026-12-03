#!/usr/bin/env node
/**
 * CLASH ZHISHI — IndexNow URL Submission Tool
 *
 * 用法：
 *   node scripts/indexnow/submit.mjs --dry-run
 *   npm run indexnow
 *
 * 自动优先读取环境变量 INDEXNOW_KEY；若未设置，则自动读取 public/ 下 32 位十六进制 IndexNow 验证文件。
 */

import fs from 'node:fs';
import path from 'node:path';

const HOST = 'clashzhishi.top';
const DRY_RUN = process.argv.includes('--dry-run');
const SITEMAP_PATH = path.resolve('dist/sitemap-0.xml');

function resolveIndexNowKey() {
  if (process.env.INDEXNOW_KEY) return process.env.INDEXNOW_KEY.trim();
  const publicDir = path.resolve('public');
  if (fs.existsSync(publicDir)) {
    const files = fs.readdirSync(publicDir);
    const keyFile = files.find((f) => /^[a-f0-9]{32}\.txt$/i.test(f));
    if (keyFile) {
      return fs.readFileSync(path.join(publicDir, keyFile), 'utf-8').trim();
    }
  }
  return '';
}

if (!fs.existsSync(SITEMAP_PATH)) {
  console.error('[IndexNow] 未找到 dist/sitemap-0.xml，请先运行 npm run build。');
  process.exit(1);
}

const xml = fs.readFileSync(SITEMAP_PATH, 'utf-8');
const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);

console.log(`[IndexNow] 从 sitemap-0.xml 提取到 ${urls.length} 个允许索引的 URL。`);

if (DRY_RUN) {
  console.log('[IndexNow] Dry-run 模式，以下为前 10 个待提交 URL 示例：');
  urls.slice(0, 10).forEach((u) => console.log(`  - ${u}`));
  process.exit(0);
}

const KEY = resolveIndexNowKey();
if (!KEY) {
  console.error('[IndexNow] 未找到 INDEXNOW_KEY 环境变量或 public/<32位hex>.txt 验证文件。');
  process.exit(1);
}

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: `https://${HOST}/${KEY}.txt`,
  urlList: urls,
};

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

console.log(`[IndexNow] 提交完成，HTTP 状态码：${res.status}`);
if (!res.ok) {
  console.error(await res.text());
  process.exit(1);
}
