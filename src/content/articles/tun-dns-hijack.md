---
title: "DNS Hijack 劫持原理：为什么 TUN 模式必须配置 any:53"
description: "解释 Clash TUN 中 dns-hijack 的正面技术含义、拦截明文 53 端口 DNS 查询的机制，以及如何避免规则失效。"
category: "TUN 网络"
tags: ["DNS Hijack", "TUN", "any:53", "DNS 防泄露"]
pubDate: "2026-12-03"
updatedDate: "2026-12-03"
keywords: ["DNS Hijack 原理", "any:53", "Clash TUN DNS"]
directAnswer: "这里的“DNS Hijack”不是恶意攻击，而是指 Clash TUN 网卡在本地主动拦截应用发往任意外部 53 端口（`any:53`）的 DNS 请求，强制交给内核内置 DNS 模块处理。缺少它时，硬编码 8.8.8.8 或运营商 DNS 的软件会绕过 Fake-IP 与域名分流规则。"
applicableVersion: "Mihomo v1.18+"
readingTimeMinutes: 4
references:
  - title: "Mihomo 官方文档 — TUN dns-hijack"
    url: "https://wiki.metacubex.one/config/inbound/tun/"
---

## 配置要点

```yaml
tun:
  enable: true
  dns-hijack:
    - "any:53"
    - "tcp://any:53"
```

同时注意：部分现代浏览器默认启用了内置 DoH（安全 DNS），这会走 443 端口而非 53 端口，从而绕过 `any:53` 劫持。若发现浏览器分流异常，建议关闭浏览器独立 DoH，交由 Clash 统一管理加密 DoH。
