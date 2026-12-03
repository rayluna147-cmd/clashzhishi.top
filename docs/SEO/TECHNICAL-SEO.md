# CLASHZHISHI.TOP — 技术 SEO 架构规范（TECHNICAL SEO）

## 已落地技术清单

- **纯静态 HTML 输出（Astro SSG）**：零客户端渲染白屏，首屏直接输出完整语义化 HTML，极度利于 Bingbot 与 Googlebot 抓取。
- **全站统一 Canonical**：`astro.config.mjs` 强制 `trailingSlash: 'always'`，`SeoHead.astro` 基于 `https://clashzhishi.top` 输出规范自引用 Canonical URL。
- **唯一 H1 与语义化层级**：每个页面仅保留 1 个 `<h1>`，标题层级严格遵循 `H1 -> H2 -> H3`。
- **结构化数据（JSON-LD）**：
  - 全站：`Organization` + `BreadcrumbList`
  - 首页：`WebSite`（含 `SearchAction`）
  - 文章页：`Article` + 条件性 `FAQPage`（仅当页面包含真实可见 FAQ 时输出）
  - 术语词典：`DefinedTermSet` + `DefinedTerm`
  - 严禁为未核验品牌输出虚构 `AggregateRating` 或 `Product` 价格标记。
- **Robots & 索引控制**：
  - `public/robots.txt` 允许核心抓取并声明 `Sitemap: https://clashzhishi.top/sitemap-index.xml`。
  - `/search/`、`404` 及未核验品牌档案统一输出 `<meta name="robots" content="noindex, nofollow" />` 并排除出 XML Sitemap。
