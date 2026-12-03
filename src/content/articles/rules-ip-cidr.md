---
title: "IP-CIDR 规则与 no-resolve 参数详解"
description: "解析 IP-CIDR 与 IP-CIDR6 网段匹配规则，以及为什么忘记添加 no-resolve 会导致额外 DNS 查询与延迟增加。"
category: "规则系统"
tags: ["IP-CIDR", "no-resolve", "DNS 泄露"]
pubDate: "2026-12-03"
updatedDate: "2026-12-03"
keywords: ["IP-CIDR 规则详解", "no-resolve", "Clash IP 规则"]
directAnswer: "`IP-CIDR` 按 CIDR 网段匹配目标 IP。当请求目标是域名时，内核遇到未带 `no-resolve` 的 IP 规则会立即在本地触发一次 DNS 解析以获取 IP；在 Fake-IP 架构下，除确实需要按解析后 IP 判定的规则外，绝大多数内网与常规 IP-CIDR 规则都建议加上 `no-resolve`。"
applicableVersion: "Clash Core / Mihomo 全版本"
readingTimeMinutes: 5
references:
  - title: "Mihomo 官方文档 — IP-CIDR"
    url: "https://wiki.metacubex.one/config/rules/"
---

## 正确配置示例

```yaml
rules:
  - IP-CIDR,127.0.0.0/8,DIRECT,no-resolve
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  - IP-CIDR6,fc00::/7,DIRECT,no-resolve
```

## 为什么顺序同样关键

请把所有 `DOMAIN` / `DOMAIN-SUFFIX` / 域名类 `RULE-SET` 写在 `IP-CIDR` 与 `GEOIP` 之前。这样绝大多数域名流量在到达 IP 规则前就已经完成分流，彻底避免无意义的本地 DNS 往返。
