# CLASHZHISHI.TOP — Sitemap 与索引过滤治理

- **XML Sitemap 入口**：`https://clashzhishi.top/sitemap-index.xml`（构建时由 `@astrojs/sitemap` 自动生成）。
- **HTML Sitemap 入口**：`https://clashzhishi.top/sitemap/`。

## 排除规则（Filter Policy）

`astro.config.mjs` 中已配置自动过滤，以下页面**不会**进入 XML Sitemap：

1. `/404/` 与 `/search/` 等工具型/非内容页面。
2. 所有 `verificationStatus !== 'verified'` 的候选机场品牌详情页（当前 18 家候选品牌均处于待核验状态，页面本身亦输出 `noindex, nofollow`）。

当某家品牌完成官方资料与套餐核验后：
1. 在 `src/data/airports/brands/index.ts` 将该品牌的 `verificationStatus` 更新为 `'verified'` 并填写 `lastVerifiedAt`。
2. 从 `astro.config.mjs` 的 `UNVERIFIED_BRAND_SLUGS` 集合中移除该 slug。
3. 重新执行 `npm run build`，该品牌详情页即自动开放索引并加入 XML Sitemap。
