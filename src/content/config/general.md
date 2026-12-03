---
title: "General 通用配置字段详解：mode、unified-delay 与 tcp-concurrent"
description: "逐项拆解 Mihomo / Clash 顶层 General 区块的关键开关，包括运行模式、日志等级、统一延迟测速、TCP 并发与连接复用参数。"
category: "配置知识"
tags: ["General", "unified-delay", "tcp-concurrent", "Mihomo"]
pubDate: "2026-12-03"
updatedDate: "2026-12-03"
keywords: ["General 配置字段详解", "unified-delay", "tcp-concurrent", "Clash 通用配置"]
directAnswer: "General 区块控制内核的全局行为而非单个节点。现代 Mihomo 配置中，最值得关注的是 `mode: rule`、`unified-delay: true`（去除握手偏差使跨协议延迟对比更公平）以及 `tcp-concurrent: true`（并发连接多 IP 提升建连速度）。"
applicableVersion: "Mihomo v1.18+"
readingTimeMinutes: 5
references:
  - title: "Mihomo 官方文档 — General"
    url: "https://wiki.metacubex.one/config/general/"
faq:
  - q: "tcp-concurrent 开启后有什么副作用？"
    a: "它会同时尝试目标域名解析出的多个 IP 并取最快建立的一个，在双栈（IPv4/IPv6）或多 CDN IP 环境下能改善响应，但在极低配路由器上会略微增加并发句柄开销。"
---

## 核心通用字段一览

| 字段名 | 类型 | 推荐值 | 作用说明 |
| :--- | :--- | :--- | :--- |
| `mode` | enum | `rule` | 顶层分流模式（rule / global / direct） |
| `log-level` | enum | `info` 或 `warning` | 日常使用选 info/warning，排障时再临时开 `debug` |
| `allow-lan` | boolean | `false` | 仅在可信家庭局域网共享代理时开启 |
| `unified-delay` | boolean | `true` | Mihomo 扩展：统一测速口径，消除首包握手差异 |
| `tcp-concurrent` | boolean | `true` | Mihomo 扩展：对多 IP 并发建连，降低慢 IP 拖累 |
| `find-process-mode` | enum | `strict` | 控制进程名匹配策略（strict / always / off） |

## 安全提示

如果开启了 `allow-lan: true` 以及 `external-controller`（外部控制 API），请务必配置 `secret` 访问密钥与 `authentication` 代理鉴权，防止同一 Wi-Fi 下的其他设备控制你的内核或盗用流量。
