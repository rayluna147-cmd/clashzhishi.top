---
title: "Proxies 代理节点配置详解与现代协议兼容性说明"
description: "说明 Clash / Mihomo 中 proxies 区块的字段结构、UDP 开关重要性，以及 SS、VMess、Trojan、VLESS Reality、Hysteria2 等协议的内核要求。"
category: "配置知识"
tags: ["Proxies", "VLESS", "Hysteria2", "Trojan"]
pubDate: "2026-12-03"
updatedDate: "2026-12-03"
keywords: ["Clash proxies", "VLESS Reality", "Hysteria2", "Mihomo 协议"]
directAnswer: "`proxies` 用于声明具体的出站节点。旧版原版 Clash 仅支持 SS/VMess/Trojan 等基础协议，若机场或自建节点使用了 VLESS Reality、Hysteria2 或 TUIC，则必须使用 Mihomo 内核才能正常解析。"
applicableVersion: "Mihomo v1.18+"
readingTimeMinutes: 5
references:
  - title: "Mihomo 官方文档 — Proxies"
    url: "https://wiki.metacubex.one/config/proxies/"
---

## 常见协议与内核要求对照

| 协议类型 (`type`) | 历史原版 Clash | Mihomo 内核 | 典型特征 |
| :--- | :--- | :--- | :--- |
| `ss` (Shadowsocks) | 支持基础加密 | 完整支持（含 2022 新加密） | 轻量高效，机场最常见 |
| `vmess` | 支持 | 完整支持 | 生态成熟，常配合 WS/TLS |
| `trojan` | 支持 | 完整支持 | 伪装标准 HTTPS TLS 流量 |
| `vless` (含 Reality) | 不支持 | **原生支持** | 现代自建与新锐机场主流 |
| `hysteria2` / `tuic` | 不支持 | **原生支持** | 基于 QUIC/UDP，高丢包网络提速明显 |

## 节点配置中的两个关键细节

1. **`udp: true`**：如需语音通话、游戏联机、HTTP/3（QUIC）或 TUN 完整接管，节点必须开启 `udp: true` 且服务端本身支持 UDP 转发。
2. **`skip-cert-verify`**：除排查自签名测试环境外，生产配置建议保持 `false` 以确保 TLS 证书链校验安全。
