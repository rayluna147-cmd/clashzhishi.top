---
title: "DOMAIN-KEYWORD 关键词规则详解与误伤规避原则"
description: "说明 DOMAIN-KEYWORD 的子串匹配机制、性能开销以及为何在生产配置中应当克制使用关键词规则。"
category: "规则系统"
tags: ["DOMAIN-KEYWORD", "Clash 规则"]
pubDate: "2026-12-03"
updatedDate: "2026-12-03"
keywords: ["DOMAIN-KEYWORD", "Clash 关键词规则"]
directAnswer: "`DOMAIN-KEYWORD` 只要域名任意位置包含指定子串即触发命中。它写法省事但极易误伤无关域名（例如关键词 `ai` 会误伤 `baidu.com`、`mail.qq.com`），因此仅建议用于特征非常独特的品牌词，且尽量以 `DOMAIN-SUFFIX` 替代。"
applicableVersion: "Clash Core / Mihomo 全版本"
readingTimeMinutes: 3
references:
  - title: "Mihomo 官方文档 — Rules"
    url: "https://wiki.metacubex.one/config/rules/"
---

## 典型误伤案例

如果误写 `DOMAIN-KEYWORD,ai,PROXY`，那么所有包含 `ai` 字母组合的国内域名（`baidu.com`、`taobao` 之外的 `mail.163.com`、`xiaohongshu` 之外的 `bilibili` 某些子域等）都会被强行送往代理节点。因此，越短的关键词风险越高。
