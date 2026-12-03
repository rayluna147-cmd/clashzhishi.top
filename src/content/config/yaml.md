---
title: "Clash YAML 配置基础与完整配置文件结构详解"
description: "从零掌握 YAML 缩进语法、数据类型与 Clash / Mihomo 配置文件的六大核心区块，避免常见格式报错。"
category: "配置知识"
tags: ["YAML", "Clash 配置", "Mihomo", "配置文件结构"]
pubDate: "2026-12-03"
updatedDate: "2026-12-03"
keywords: ["Clash YAML", "Clash 配置文件完整结构", "YAML 配置基础", "Clash 配置详解"]
directAnswer: "Clash / Mihomo 配置文件采用严格依赖空格缩进的 YAML 语法（禁止使用 Tab 缩进）。一份完整配置由 General/端口、DNS、TUN、Proxies/节点集、Proxy Groups 策略组以及 Rules/规则集六大模块组成。"
applicableVersion: "Mihomo v1.18+"
readingTimeMinutes: 7
references:
  - title: "Mihomo 官方配置结构说明"
    url: "https://wiki.metacubex.one/config/"
faq:
  - q: "为什么只改了一行配置，客户端就提示 YAML parse error？"
    a: "90% 以上是因为混用了 Tab 键、冒号后面缺少一个空格（正确为 `key: value`），或者节点名称包含特殊字符（如 `:`、`@`、`#`）但未加双引号包裹。"
---

## YAML 四条必须遵守的语法规则

1. **只用空格缩进，严禁 Tab**：统一采用 2 个空格作为一级缩进。
2. **键值冒号后必须保留空格**：`mode: rule` 正确，`mode:rule` 错误。
3. **列表项使用短横线加空格**：`- "HK-01"`。
4. **包含特殊符号的字符串用引号包裹**：节点名、密码或正则中含有 `:`、`*`、`[`、`#` 时务必加双引号 `"..."`。

## 一份最小可运行的现代 Mihomo 配置骨架

```yaml
mixed-port: 7897
allow-lan: false
mode: rule
log-level: info
unified-delay: true
tcp-concurrent: true

dns:
  enable: true
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  nameserver:
    - https://doh.pub/dns-query
    - https://dns.alidns.com/dns-query

tun:
  enable: true
  stack: mixed
  auto-route: true
  auto-detect-interface: true
  dns-hijack:
    - "any:53"

proxies:
  - name: "Demo-Trojan"
    type: trojan
    server: example.com
    port: 443
    password: "replace-with-real-password"
    udp: true

proxy-groups:
  - name: "PROXY"
    type: select
    proxies:
      - "Demo-Trojan"
      - DIRECT

rules:
  - GEOIP,LAN,DIRECT,no-resolve
  - GEOIP,CN,DIRECT,no-resolve
  - MATCH,PROXY
```

想查阅每个字段的默认值、版本差异与官方文档出处，请直接访问 [配置字段结构化百科](/config/)。
