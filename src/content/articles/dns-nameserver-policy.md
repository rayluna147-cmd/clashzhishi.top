---
title: "nameserver-policy 详解：实现国内、海外与企业内网 DNS 精准分流"
description: "掌握 Mihomo 的 nameserver-policy 配置语法，解决企业内网域名无法解析与国内 CDN 绕路痛点。"
category: "DNS 技术"
tags: ["nameserver-policy", "DoH", "DNS 分流", "Mihomo"]
pubDate: "2026-12-03"
updatedDate: "2026-12-03"
keywords: ["nameserver-policy 详解", "Clash DNS 分流", "DoH 配置"]
directAnswer: "`nameserver-policy` 允许按域名后缀或 `geosite:` 集合指定专用上游 DNS：国内域名交由阿里/腾讯 DoH 获得就近 CDN，公司内网域名交由内网 DNS IP 解析，其余域名走加密海外 DoH 或代理远端解析。"
applicableVersion: "Mihomo v1.18+"
readingTimeMinutes: 5
references:
  - title: "Mihomo 官方文档 — nameserver-policy"
    url: "https://wiki.metacubex.one/config/dns/"
---

## 生产级推荐配置示例

```yaml
dns:
  enable: true
  enhanced-mode: fake-ip
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  nameserver:
    - https://cloudflare-dns.com/dns-query
    - https://dns.google/dns-query
  nameserver-policy:
    "geosite:cn,private":
      - https://doh.pub/dns-query
      - https://dns.alidns.com/dns-query
    "+.corp.example.internal":
      - 10.10.0.53
```

注意：`default-nameserver` 必须填写**纯 IP**（如 `223.5.5.5`），它专门用于解析 `nameserver` 中 DoH/DoT 链接自身的域名。
