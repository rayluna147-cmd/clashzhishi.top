---
title: "Ports 端口配置详解：mixed-port、局域网共享与端口冲突排查"
description: "解析 Clash / Mihomo 的 mixed-port、port、socks-port 与 bind-address 关系，提供局域网共享与常见端口占用排查方案。"
category: "配置知识"
tags: ["Ports", "mixed-port", "allow-lan", "入站配置"]
pubDate: "2026-12-03"
updatedDate: "2026-12-03"
keywords: ["Clash 端口配置", "mixed-port", "allow-lan", "bind-address"]
directAnswer: "现代 Mihomo 配置推荐仅使用单一的 `mixed-port` 同时监听 HTTP 与 SOCKS5 代理请求，避免同时维护 `port` 与 `socks-port` 带来的端口冗余与冲突。"
applicableVersion: "Clash Core / Mihomo 全版本"
readingTimeMinutes: 4
references:
  - title: "Mihomo 官方文档 — Inbound"
    url: "https://wiki.metacubex.one/config/inbound/"
---

## 为什么优先使用 mixed-port

早期配置常分别写 `port: 7890`（HTTP）和 `socks-port: 7891`（SOCKS5）。使用 `mixed-port: 7897` 后，内核会在同一端口自动识别入站协议类型，无论是浏览器、Git、npm 还是支持 SOCKS5 的终端工具，都只需记住一个端口号。

```yaml
mixed-port: 7897
allow-lan: false
bind-address: 127.0.0.1
```

## 局域网设备共享代理时的安全写法

如果你希望手机或游戏主机通过电脑共享代理，可开启 `allow-lan: true` 并限定可信局域网段（Mihomo 支持 `lan-allowed-ips`）：

```yaml
mixed-port: 7897
allow-lan: true
bind-address: "*"
lan-allowed-ips:
  - 127.0.0.1/8
  - 192.168.0.0/16
```
