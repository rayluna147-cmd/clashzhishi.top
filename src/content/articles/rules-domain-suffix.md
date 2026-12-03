---
title: "DOMAIN-SUFFIX 域名后缀规则指南与常见误区"
description: "掌握 DOMAIN-SUFFIX 的完整匹配范围、与通配符的区别以及在多级子域名场景下的正确写法。"
category: "规则系统"
tags: ["DOMAIN-SUFFIX", "Clash 规则", "分流"]
pubDate: "2026-12-03"
updatedDate: "2026-12-03"
keywords: ["DOMAIN-SUFFIX", "Clash 域名后缀规则"]
directAnswer: "`DOMAIN-SUFFIX,github.com,PROXY` 会同时命中 `github.com` 与所有以 `.github.com` 结尾的子域名，且不需要在前面额外写点号或星号。"
applicableVersion: "Clash Core / Mihomo 全版本"
readingTimeMinutes: 4
references:
  - title: "Mihomo 官方文档 — Rules"
    url: "https://wiki.metacubex.one/config/rules/"
---

## 常见误区提醒

1. **不要写成 `DOMAIN-SUFFIX,*.google.com,PROXY`**：`DOMAIN-SUFFIX` 本身已经代表后缀匹配，加上 `*` 会导致规则不匹配。通配符仅用于 `DOMAIN-WILDCARD`（Mihomo 扩展）。
2. **注意关联 CDN 域名**：许多大型站点（如 GitHub、YouTube）的静态资源或视频流托管在独立主域名（如 `githubusercontent.com`、`googlevideo.com`）下，单写主站域名并不够，此时应优先引用成熟维护的 `RULE-SET`。
