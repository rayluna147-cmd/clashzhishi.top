---
title: "Clash TUN 工作原理、auto-route、strict-route 与系统代理区别"
description: "系统解析 TUN 虚拟网卡如何在网络层接管全局进程流量，以及与 HTTP/SOCKS 系统代理的本质区别。"
category: "TUN 网络"
tags: ["TUN", "auto-route", "strict-route", "系统代理"]
pubDate: "2026-12-03"
updatedDate: "2026-12-03"
keywords: ["Clash TUN 工作原理", "TUN 与系统代理区别", "auto-route", "strict-route"]
directAnswer: "系统代理工作在应用层，仅对主动读取系统代理设置的软件（主要是浏览器）生效；TUN 模式在操作系统内核层创建一张虚拟网卡并通过 `auto-route: true` 接管路由表，使终端 CLI、游戏、UWP 应用与 UDP 流量全部无感进入 Clash 分流引擎。"
applicableVersion: "Mihomo v1.18+"
readingTimeMinutes: 6
references:
  - title: "Mihomo 官方文档 — TUN"
    url: "https://wiki.metacubex.one/config/inbound/tun/"
---

## 现代桌面端推荐 TUN 配置

```yaml
tun:
  enable: true
  stack: mixed
  auto-route: true
  strict-route: true
  auto-detect-interface: true
  dns-hijack:
    - "any:53"
    - "tcp://any:53"
```

## 常见权限与冲突提醒

- **Windows**：在 Clash Verge Rev 中需先安装并启用「服务模式（Service Mode）」，之后即可在非管理员身份下随时开关 TUN。
- **不要与传统全局 VPN 同时开启**：当系统同时存在 WireGuard / OpenVPN / 企业 SSL VPN 与 Clash TUN 时，双方会争抢默认路由，需要配合 `route-exclude-address` 排除企业内网段。
