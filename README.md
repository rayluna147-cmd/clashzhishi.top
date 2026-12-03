# CLASH ZHISHI (`clashzhishi.top`)

**CLASH ZHISHI（Clash 知识库 / CLASH KNOWLEDGE ATLAS）** 是一个独立运营的中文 Clash / Mihomo 技术知识百科与机场品牌消费决策平台，采用 Astro SSG + TypeScript + Markdown + 原生 CSS 构建，面向 Cloudflare Pages 部署。

## 核心模块

- **Clash 技术知识中心**：Clash 百科、Mihomo 内核、YAML 配置字段百科、分流规则系统、DNS（Fake-IP / Redir-Host / nameserver-policy）、TUN 虚拟网卡与客户端兼容性。
- **机场品牌推荐与消费决策中心**：18 家首批候选品牌独立档案、透明七维客观排行榜、多套餐横向比价台、月度流量需求计算器、预算选择器与深度评测档案。
- **独立技术出版物设计系统**：暖白纸张底色 + 深墨色正文 + 深森林绿主色 + 陶土红/铜金辅色，全站原生 CSS，零臃肿前端框架。
- **SEO / GEO / AEO 体系**：语义化 HTML、结构化数据（Organization / WebSite / BreadcrumbList / Article / FAQPage / DefinedTermSet）、XML Sitemap（自动排除未核验草稿页）、HTML Sitemap、RSS 与 IndexNow 提交脚本。

## 本地开发与构建

- **Node.js 要求**：Node 20+（当前验证环境为 Node 24）

```bash
npm install
npm run dev          # 启动本地开发服务器
npm run check        # TypeScript 与 Astro 类型检查
npm run verify:data  # 校验品牌数据库唯一性与导入模板
npm run build        # 生成静态站点至 dist/
npm run preview      # 本地预览生产构建
```

## 文档目录

- SEO 关键词与搜索增长：`docs/SEO/`
- 部署说明（GitHub + Cloudflare Pages）：`docs/DEPLOYMENT/GITHUB-CLOUDFLARE.md`
- 项目交付报告与待核验清单：`docs/PROJECT-DELIVERY.md`
