---
title: "Clash 核心概念解析：入站、分流规则、策略组与出站链路"
description: "用清晰的结构化视角拆解 Clash 与 Mihomo 中的五大核心抽象：Inbound、DNS、Rules、Proxy Groups 与 Outbound。"
category: "Clash 百科"
tags: ["核心概念", "Proxy Groups", "Inbound", "Outbound"]
pubDate: "2026-12-03"
updatedDate: "2026-12-03"
keywords: ["Clash 核心概念", "Clash 工作原理", "入站出站", "策略组"]
directAnswer: "Clash 配置文件的所有复杂度，本质上都围绕“流量从哪里进（Inbound）→ 怎么判断去向（DNS + Rules）→ 交给哪组节点（Proxy Groups）→ 用什么协议发出去（Outbound）”四步展开。"
applicableVersion: "Mihomo v1.18+"
readingTimeMinutes: 5
references:
  - title: "Mihomo 官方配置总览"
    url: "https://wiki.metacubex.one/config/"
faq:
  - q: "策略组（Proxy Groups）和节点（Proxies）有什么区别？"
    a: "Proxies 是单个具体的远程服务器配置；Proxy Groups 是逻辑容器，可以把多个节点组合在一起实现手动切换、自动测速优选（url-test）或故障转移（fallback）。"
---

## 五大核心抽象模型

阅读或修改任何一份 Clash YAML 配置文件时，建议先在脑中建立这五个模块的边界：

1. **Inbound（入站监听）**：内核暴露给操作系统的入口，最常见是 `mixed-port: 7897`（同时支持 HTTP/SOCKS5）与 `tun` 虚拟网卡。
2. **DNS（域名解析器）**：负责拦截和解析域名请求。没有健康配置的 DNS 模块，域名规则和 Fake-IP 加速都无法发挥作用。
3. **Rules（分流规则表）**：按书写顺序从第一行往下匹配，命中即停止并把连接交给指定的目标策略组或 `DIRECT`/`REJECT`。
4. **Proxy Groups（策略组调度）**：决定最终选用哪一个具体节点，支持 `select`、`url-test`、`fallback`、`load-balance` 等策略。
5. **Proxies / Outbound（出站代理节点）**：承载实际加密传输协议的远程节点，以及内置的 `DIRECT`（直连）与 `REJECT`（拦截）。

## 为什么不要在主配置里硬编码所有内容

现代 Mihomo 配置提倡 **关注点分离**：用 `proxy-providers` 托管机场节点，用 `rule-providers` 托管社区维护的分流规则集，主配置文件只保留简洁的通用参数、DNS/TUN 策略与策略组骨架。这样每次更新机场订阅时，你精心调校的规则与 DNS 策略不会丢失。
