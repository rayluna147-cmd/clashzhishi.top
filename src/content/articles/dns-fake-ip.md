---
title: "Fake-IP 工作原理详解：为什么能降延迟、防 DNS 污染与配置 fake-ip-filter"
description: "深入拆解 Clash / Mihomo Fake-IP 保留段地址分配机制、域名映射还原流程，以及必须放行的 fake-ip-filter 场景。"
category: "DNS 技术"
tags: ["Fake-IP", "Clash DNS", "fake-ip-filter", "Mihomo"]
pubDate: "2026-12-03"
updatedDate: "2026-12-03"
keywords: ["Fake-IP 原理", "Fake-IP 和 Redir-Host 区别", "fake-ip-filter", "Clash DNS"]
directAnswer: "Fake-IP 模式在应用发起 DNS 查询时，立即从保留地址段（默认 `198.18.0.1/16`）分配一个虚拟 IP 并在内存中记录“虚拟 IP ↔ 真实域名”映射。当流量进入内核时，内核直接还原域名做分流并交由远端节点解析，从而消除本地 DNS 等待延迟并有效规避本地 DNS 污染。"
applicableVersion: "Clash Core / Mihomo 全版本"
readingTimeMinutes: 6
references:
  - title: "Mihomo 官方文档 — DNS Fake-IP"
    url: "https://wiki.metacubex.one/config/dns/"
faq:
  - q: "为什么开启 Fake-IP 后 ping 网站显示 198.18.x.x 且延迟只有 1ms？"
    a: "这是正常现象。198.18.0.0/16 是内核分配的本地虚拟 IP，ICMP ping 只是打到了本机 Clash 虚拟接口上，并不能代表真实节点延迟。"
---

## 为什么必须合理配置 `fake-ip-filter`

部分本地局域网服务、STUN/NTP 时间同步服务器、或对真实 IP 有强校验的软件不适合拿到虚拟 IP。通过 `fake-ip-filter` 可让这些域名返回真实 IP：

```yaml
dns:
  enable: true
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "time.*.com"
    - "ntp.*.com"
    - "localhost.ptlogin2.qq.com"
```
