---
title: "GEOIP 与 GEOSITE 地理分流规则原理与数据更新"
description: "对比 GEOIP（IP 归属地库）与 GEOSITE（Mihomo 社区域名分类库）的工作方式与配置要点。"
category: "规则系统"
tags: ["GEOIP", "GEOSITE", "Mihomo"]
pubDate: "2026-12-03"
updatedDate: "2026-12-03"
keywords: ["GEOIP 规则", "GEOSITE", "Clash 地理分流"]
directAnswer: "`GEOIP,CN,DIRECT` 基于本地 MMDB/GeoIP 数据库按目标 IP 国家归属分流；`GEOSITE` 是 Mihomo 支持的域名分类集合（如 `GEOSITE,cn,DIRECT`），无需触发本地 IP 解析即可完成整类网站分流。"
applicableVersion: "Mihomo v1.18+"
readingTimeMinutes: 4
references:
  - title: "MetaCubeX / meta-rules-dat 规则库"
    url: "https://github.com/MetaCubeX/meta-rules-dat"
---

## 常见用法

```yaml
rules:
  - GEOSITE,private,DIRECT
  - GEOSITE,cn,DIRECT
  - GEOIP,LAN,DIRECT,no-resolve
  - GEOIP,CN,DIRECT,no-resolve
  - MATCH,PROXY
```

在 Mihomo 中启用 `geo-auto-update: true` 可定期自动同步最新 IP 与域名地理数据库，避免旧库将新增国内网段误判为海外流量。
