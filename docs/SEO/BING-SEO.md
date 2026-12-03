# CLASHZHISHI.TOP — Bing 搜索增长与站长工具接入指南

## 一、Bing Webmaster Tools 接入步骤

1. 访问 [Bing Webmaster Tools](https://www.bing.com/webmasters/)，添加站点 `https://clashzhishi.top`。
2. 推荐使用 **DNS TXT 记录验证** 或 **HTML 文件验证**（放置验证文件至 `public/` 后经 Cloudflare Pages 自动发布）。
3. 在「站点地图（Sitemaps）」中提交 `https://clashzhishi.top/sitemap-index.xml`。
4. 配置 IndexNow 密钥（详见 `docs/SEO/INDEXNOW.md`），每次发布重要新文章或完成品牌核验后主动通知 Bing 发现新 URL。

## 二、清晰区分五个搜索引擎生命周期阶段

1. **URL 提交**：通过 Sitemap 或 IndexNow 告知 Bing 存在新页面。
2. **搜索引擎发现（Discovered）**：URL 进入 Bing 调度队列。
3. **抓取（Crawled）**：Bingbot 实际请求 HTML 与静态资源。
4. **正式收录（Indexed）**：内容通过质量与原创度评估，进入检索索引库。
5. **排名（Ranking）**：按相关性、权威度与用户行为参与排序。

> 声明：URL 提交绝不等于即时收录，更不承诺 Bing 第一名；长期增长依赖持续原创技术内容、真实核验的机场数据与清晰的主题内链结构。
