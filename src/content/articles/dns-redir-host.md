---
title: "Redir-Host 与 Fake-IP 深度对比：什么时候应该切回 Redir-Host"
description: "全面对比 Clash 中 Redir-Host 与 Fake-IP 的解析路径、延迟表现、软件兼容性与防污染配置差异。"
category: "DNS 技术"
tags: ["Redir-Host", "Fake-IP", "Clash DNS"]
pubDate: "2026-12-03"
updatedDate: "2026-12-03"
keywords: ["Fake-IP 和 Redir-Host 区别", "Redir-Host 原理", "Clash DNS 模式"]
directAnswer: "日常桌面与 TUN 代理场景首选 `fake-ip`（更快、配置更省心）；仅当你频繁使用会校验真实返回 IP 的特殊软件、局域网穿透工具或遇到 `fake-ip-filter` 难以穷举的兼容性问题时，再切换至 `redir-host` 并配合 `nameserver-policy` 防污染。"
applicableVersion: "Clash Core / Mihomo 全版本"
readingTimeMinutes: 5
references:
  - title: "Mihomo 官方文档 — DNS enhanced-mode"
    url: "https://wiki.metacubex.one/config/dns/"
---

## 选型决策建议

- **普通用户 / 开发者 / 流媒体用户**：默认坚持 `fake-ip`，无需折腾复杂的 `fallback-filter`。
- **复杂内网 / 特定 P2P 与工业软件环境**：选用 `redir-host`，同时启用 Mihomo 的 `sniffer`（TLS/HTTP 嗅探）以在仅拿到 IP 连接时仍能准确命中域名分流规则。
