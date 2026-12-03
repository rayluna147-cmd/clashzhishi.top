---
title: "Clash Verge Rev 与 Mihomo 机场订阅兼容性完整指南"
description: "排查机场订阅无法导入、提示不支持代理协议、拉取超时或规则未生效的完整诊断步骤。"
category: "客户端"
tags: ["订阅兼容性", "Clash Verge Rev", "Mihomo", "故障诊断"]
pubDate: "2026-12-03"
updatedDate: "2026-12-03"
keywords: ["Clash Verge Rev 支持哪些机场订阅", "Mihomo 订阅兼容性", "订阅导入失败"]
directAnswer: "Clash Verge Rev 与 FlClash 均内置 Mihomo 内核，原生支持标准 Clash YAML、Mihomo 现代协议（SS/VMess/Trojan/VLESS Reality/Hysteria2/TUIC）。若机场仅提供通用 Base64 节点链接而未提供 Clash YAML 订阅，或报协议不支持，按本文四步即可定位解决。"
applicableVersion: "Mihomo v1.18+ / Clash Verge Rev v2.x"
readingTimeMinutes: 6
references:
  - title: "Mihomo 官方配置规范"
    url: "https://wiki.metacubex.one/"
---

## 四步定位订阅导入失败

1. **检查订阅返回格式**：确认机场面板中复制的是「Clash / Mihomo 专用订阅」而非纯 V2Ray Base64 链接。
2. **确认客户端 User-Agent**：部分机场后端依据请求头 `User-Agent` 判断下发原版 Clash 配置还是 Mihomo 配置（例如包含 `clash.meta` 或 `mihomo` 字段）。
3. **核查内核版本**：遇到 `unsupport proxy type: hysteria2 / vless` 时，说明当前正在使用过时的原版 Clash 内核，切换至 Mihomo 内核即可解决。
4. **本地网络阻断订阅域名**：首次拉取订阅时，可尝试在客户端设置中切换代理拉取，或向机场确认最新可用订阅域名。
