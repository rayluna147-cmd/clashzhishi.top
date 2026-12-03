---
title: "Proxy Providers 与 Rule Providers 区别及多机场编排实战"
description: "对比 proxy-providers 与 rule-providers 的职责分工，展示如何利用 proxy-providers 将多机场订阅与本地自定义规则彻底解耦。"
category: "配置知识"
tags: ["Proxy Providers", "Rule Providers", "多机场配置"]
pubDate: "2026-12-03"
updatedDate: "2026-12-03"
keywords: ["Proxy Providers 和 Rule Providers 区别", "Proxy Providers", "多机场配置"]
directAnswer: "`proxy-providers` 用于动态拉取和管理外部代理节点集合（如多家机场的订阅），供策略组通过 `use` 字段引用；`rule-providers` 用于动态拉取和管理外部规则集合，供 `rules` 通过 `RULE-SET` 引用。两者配合可实现“节点随机场更新，规则由自己掌控”。"
applicableVersion: "Mihomo v1.18+"
readingTimeMinutes: 5
references:
  - title: "Mihomo 官方文档 — Proxy Providers"
    url: "https://wiki.metacubex.one/config/proxy-providers/"
---

## 两者核心差异一览

| 对比项 | `proxy-providers` | `rule-providers` |
| :--- | :--- | :--- |
| 管理对象 | 代理节点列表（Proxies） | 分流规则列表（Domain / IP / Classical） |
| 引用位置 | `proxy-groups` 中的 `use:` 字段 | `rules` 中的 `RULE-SET,<名称>,<策略>` |
| 典型用途 | 多机场聚合、主力+备用机场解耦 | 引用社区维护的国内直连、广告拦截、AI 域名规则集 |
| 缓存文件格式 | YAML / Base64 订阅 | YAML / Text / `.mrs` 编译二进制 |

## 多机场解耦配置示例

```yaml
proxy-providers:
  main-airport:
    type: http
    url: "https://example.com/sub-main"
    path: ./providers/main.yaml
    interval: 3600
    health-check:
      enable: true
      url: "https://www.gstatic.com/generate_204"
      interval: 600

proxy-groups:
  - name: "主出口"
    type: select
    use:
      - main-airport
```
