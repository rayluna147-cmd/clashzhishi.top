---
title: "Proxy Groups 策略组工作原理：select、url-test、fallback 与 load-balance"
description: "详解 Clash / Mihomo 四种核心代理策略组的调度逻辑、tolerance 容差防抖动技巧与正则节点自动分组配置。"
category: "配置知识"
tags: ["Proxy Groups", "url-test", "fallback", "策略组"]
pubDate: "2026-12-03"
updatedDate: "2026-12-03"
keywords: ["Proxy Groups 工作原理", "Clash 代理组", "url-test", "fallback"]
directAnswer: "Proxy Groups 将离散节点组织为可复用的路由策略：`select` 用于人工精确选线，`url-test` 按测速延迟自动优选并配合 `tolerance` 防频繁切换，`fallback` 按优先级顺次容灾，`load-balance` 用于多节点并发分摊。"
applicableVersion: "Mihomo v1.18+"
readingTimeMinutes: 6
references:
  - title: "Mihomo 官方文档 — Proxy Groups"
    url: "https://wiki.metacubex.one/config/proxy-groups/"
faq:
  - q: "为什么 url-test 自动切换有时会导致 AI 或银行网站频繁掉登录？"
    a: "因为不同节点出口 IP 不同，若未设置合理的 `tolerance`（如 50–100ms）或 `interval` 过短，延迟轻微波动就会频繁更换出口 IP。重要账号与 AI 平台建议单独配置固定地区的 `select` 或 `fallback` 策略组。"
---

## 四种核心策略组类型对比

| 类型 (`type`) | 调度机制 | 最佳适用场景 |
| :--- | :--- | :--- |
| `select` | 手动选择具体节点或子策略组 | 主出口控制、特定地区解锁、AI 专用固定出口 |
| `url-test` | 定期向测试 URL 发起请求，自动选用延迟最低节点 | 日常网页浏览、地区内自动择优 |
| `fallback` | 按列表顺序优先使用第一个可用节点，不可用时顺延 | 稳定优先的主备容灾（主用专线 + 备用节点） |
| `load-balance` | 按哈希（consistent-hashing）或轮询分摊流量 | 多入口并发下载（不适合严格校验单 IP 的登录态） |

## Mihomo 正则自动分组示例

```yaml
proxy-groups:
  - name: "香港自动"
    type: url-test
    include-all: true
    filter: "(?i)香港|HK|Hong Kong"
    url: "https://www.gstatic.com/generate_204"
    interval: 300
    tolerance: 60
```
