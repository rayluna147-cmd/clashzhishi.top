#!/usr/bin/env node
/**
 * CLASH ZHISHI — 数据完整性与重复检查脚本
 * 检查品牌 Slug 唯一性、待核验品牌数量与模板文件存在性。
 */

import fs from 'node:fs';
import path from 'node:path';

const brandsFile = path.resolve('src/data/airports/brands/index.ts');
const content = fs.readFileSync(brandsFile, 'utf-8');

const slugs = [...content.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]);
const ids = [...content.matchAll(/brandId:\s*'([^']+)'/g)].map((m) => m[1]);

const dupSlugs = slugs.filter((s, i) => slugs.indexOf(s) !== i);
const dupIds = ids.filter((s, i) => ids.indexOf(s) !== i);

console.log(`[verify:data] 已登记机场品牌数量：${slugs.length}`);
if (dupSlugs.length > 0 || dupIds.length > 0) {
  console.error('[verify:data] 发现重复数据！', { dupSlugs, dupIds });
  process.exit(1);
}

const requiredTemplates = [
  'src/data/airports/templates/brands-import.template.csv',
  'src/data/airports/templates/plans-import.template.json',
];
for (const tpl of requiredTemplates) {
  if (!fs.existsSync(path.resolve(tpl))) {
    console.error(`[verify:data] 缺少导入模板：${tpl}`);
    process.exit(1);
  }
}

console.log('[verify:data] 所有品牌 ID、Slug 与导入模板校验通过。');
