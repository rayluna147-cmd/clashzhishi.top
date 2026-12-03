#!/usr/bin/env node
/**
 * CLASH ZHISHI — IndexNow URL Submission Tool
 *
 * 用法：
 *   INDEXNOW_KEY=<your-key> node scripts/indexnow/submit.mjs --dry-run
 *   INDEXNOW_KEY=<your-key> node scripts/indexnow/submit.mjs
 *
 * 注意：
 * - 请将验证文件 <INDEXNOW_KEY>.txt 放置于 public/ 目录下再执行正式提交。
 * - 不得将真实密钥硬编码进前端或仓库源码。
 * - URL 提交仅代表通知搜索引擎发现，不等于即时抓取、收录或排名承诺。
 */

import fs from 'node:fs';
import path from 'node:path';

const HOST = 'clashzhishi.top';
const KEY = process.env.INDEXNOW_KEY;
const DRY_RUN = process.argv.includes('--dry-run');
const SITEMAP_PATH = path.resolve('dist/sitemap-0.xml');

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

if (!KEY) {
  console.error('[IndexNow] 缺少环境变量 INDEXNOW_KEY。示例：INDEXNOW_KEY=xxxx npm run indexnow');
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
