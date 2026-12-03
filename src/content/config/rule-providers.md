---
title: "Rule Providers 配置详解与 .mrs 二进制规则集优势"
description: "深入讲解 rule-providers 的 behavior（domain / ipcidr / classical）选择原则、interval 更新策略以及 Mihomo .mrs 格式的性能优势。"
category: "配置知识"
tags: ["Rule Providers", "mrs", "RULE-SET", "分流规则"]
pubDate: "2026-12-03"
updatedDate: "2026-12-03"
keywords: ["Rule Providers", "mrs 规则集", "RULE-SET 配置"]
directAnswer: "`rule-providers` 通过 `behavior` 指定规则类型（`domain`、`ipcidr` 或 `classical`）。在 Mihomo 内核中，优先选用 `format: mrs` 的编译规则集可大幅降低数万条规则的内存占用与启动加载耗时。"
applicableVersion: "Mihomo v1.18+"
readingTimeMinutes: 5
references:
  - title: "Mihomo 官方文档 — Rule Providers"
    url: "https://wiki.metacubex.one/config/rule-providers/"
---

## 三种 behavior 类型的区别

- **`domain`**：规则文件内仅包含域名或通配符后缀，匹配效率最高，支持编译为 `.mrs`。
- **`ipcidr`**：规则文件内仅包含 IPv4/IPv6 网段，支持 `.mrs`；在 `rules` 中引用时可按需附加 `no-resolve`。
- **`classical`**：兼容混合书写多种规则语法（如同时含 `DOMAIN-SUFFIX`、`PROCESS-NAME`、`IP-CIDR`），灵活性最高但仅支持文本/YAML。

## 推荐配置模板

```yaml
rule-providers:
  cn_domain:
    type: http
    behavior: domain
    format: mrs
    url: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/cn.mrs"
    path: ./ruleset/cn.mrs
    interval: 86400

rules:
  - RULE-SET,cn_domain,DIRECT
  - MATCH,PROXY
```
