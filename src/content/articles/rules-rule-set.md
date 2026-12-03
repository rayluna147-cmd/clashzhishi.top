---
title: "RULE-SET 是什么？用外部规则集合替代上万行冗长规则"
description: "详解 RULE-SET 如何与 rule-providers 联动，实现自动化规则订阅、更低内存占用与清晰可维护的分流架构。"
category: "规则系统"
tags: ["RULE-SET", "Rule Providers", "分流架构"]
pubDate: "2026-12-03"
updatedDate: "2026-12-03"
keywords: ["RULE-SET 是什么", "Clash 规则集", "rule-providers"]
directAnswer: "`RULE-SET` 是一条引用外部规则源的指针指令。它把原本需要粘贴几万行到主配置文件里的域名/IP 列表抽离到 `rule-providers` 中定期自动拉取更新，既保持配置文件整洁，又显著提升长期维护效率。"
applicableVersion: "Clash Core / Mihomo 全版本"
readingTimeMinutes: 4
references:
  - title: "Mihomo 官方文档 — RULE-SET"
    url: "https://wiki.metacubex.one/config/rule-providers/"
---

## RULE-SET 的标准工作流

1. 在 `rule-providers` 中声明规则集名称、远程 URL、本地缓存路径、类型（`domain` / `ipcidr` / `classical`）和更新周期（如 86400 秒）。
2. 在 `rules` 中以单行 `RULE-SET,<名称>,<目标策略>` 调用。
3. 当使用 Mihomo 内核时，优先选择 `.mrs` 格式以获得最快的加载速度和更低内存开销。
