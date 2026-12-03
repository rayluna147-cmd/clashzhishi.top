---
title: "DOMAIN 与 DOMAIN-SUFFIX 区别详解：何时精确匹配、何时后缀匹配"
description: "对比 Clash 规则中最常用的 DOMAIN 与 DOMAIN-SUFFIX，通过真实域名命中案例避免规则失效或误匹配。"
category: "规则系统"
tags: ["DOMAIN", "DOMAIN-SUFFIX", "Clash 规则"]
pubDate: "2026-12-03"
updatedDate: "2026-12-03"
keywords: ["DOMAIN 和 DOMAIN-SUFFIX 区别", "DOMAIN 规则", "Clash 分流规则"]
directAnswer: "`DOMAIN` 仅匹配完全一字不差的主机名（例如 `www.example.com` 不会匹配 `api.example.com`）；`DOMAIN-SUFFIX` 匹配目标主域名及其全部多级子域名。日常分流绝大多数场景应优先使用 `DOMAIN-SUFFIX`，仅在需要单独例外放行或拦截某个具体子域名时使用 `DOMAIN`。"
applicableVersion: "Clash Core / Mihomo 全版本"
readingTimeMinutes: 4
references:
  - title: "Mihomo 官方文档 — Rules"
    url: "https://wiki.metacubex.one/config/rules/"
---

## 命中行为对比表

假设配置了规则目标是 `example.com`：

| 访问的目标主机名 | `DOMAIN,example.com,PROXY` | `DOMAIN-SUFFIX,example.com,PROXY` |
| :--- | :--- | :--- |
| `example.com` | 命中 | 命中 |
| `www.example.com` | **不命中** | 命中 |
| `api.v2.example.com` | **不命中** | 命中 |
| `myexample.com` | 不命中 | 不命中（按完整域名标签边界匹配） |

## 组合实战：例外优先于通配

当你想让整个 `company.com` 走直连，但唯独 `docs.company.com` 走代理时，只需把 `DOMAIN` 写在 `DOMAIN-SUFFIX` 上方：

```yaml
rules:
  - DOMAIN,docs.company.com,PROXY
  - DOMAIN-SUFFIX,company.com,DIRECT
```
