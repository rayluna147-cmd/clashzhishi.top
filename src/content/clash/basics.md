---
title: "Clash 是什么？核心原理、运行模式与现代生态全解析"
description: "系统解释 Clash 作为基于规则的多协议代理内核的工作原理、入站到出站的数据路径、三种运行模式，以及向 Mihomo 生态演进的现状。"
category: "Clash 百科"
tags: ["Clash", "Mihomo", "代理内核", "基础入门"]
pubDate: "2026-12-03"
updatedDate: "2026-12-03"
keywords: ["Clash 是什么", "Clash 教程", "Clash 知识库", "Mihomo"]
directAnswer: "Clash 本质上是一个用 Go 语言编写的、基于规则的多协议网络代理内核。它本身不提供节点线路，而是通过读取 YAML 配置文件，将本机流量按域名、IP 或地理规则智能分流至直连或外部代理节点。原版 Clash 仓库停更后，当前生态主流已平滑过渡至兼容原语法的 Mihomo（原 Clash.Meta）内核。"
applicableVersion: "Mihomo v1.18+ / 兼容历史 Clash YAML"
readingTimeMinutes: 6
references:
  - title: "MetaCubeX / Mihomo 官方文档"
    url: "https://wiki.metacubex.one/"
    note: "现代 Mihomo 内核权威配置规范"
  - title: "MetaCubeX / mihomo GitHub 仓库"
    url: "https://github.com/MetaCubeX/mihomo"
    note: "开源代码与版本发布记录"
faq:
  - q: "安装 Clash 客户端之后就可以直接访问外部网络吗？"
    a: "不能。Clash / Mihomo 只是本地流量调度内核与客户端软件，本身不包含任何代理服务器。你需要自建节点或从第三方服务商获取兼容的订阅配置后导入使用。"
  - q: "现在网上说的 Clash 和 Mihomo 是一回事吗？"
    a: "日常口语中大家仍习惯统称 Clash 生态，但技术底层已由 Mihomo（原 Clash.Meta）接棒维护。新协议（VLESS Reality、Hysteria2 等）均依赖 Mihomo 内核。"
---

## 为什么需要理解 Clash 的底层逻辑

很多新手把 Clash 误解为“某个特定代理服务商的软件”，或者把客户端、内核与机场订阅混为一谈。理解 Clash 的三层分工后，90% 的配置报错与选型困惑都会迎刃而解：

1. **代理内核（Core）**：负责实际的网络数据包接管、DNS 解析、规则匹配与加密隧道转发（当前主流为 **Mihomo**）。
2. **图形客户端（GUI Client）**：为内核提供可视化界面、系统代理开关、托盘图标与订阅定时更新（如 **Clash Verge Rev**、**FlClash**）。
3. **订阅与配置文件（Profile / YAML）**：告诉内核有哪些可用节点、按什么策略组切换、以及哪些网站直连或走代理。

## 数据包在 Clash 内核中的完整旅程

当你在浏览器访问一个网页或命令行执行 `git pull` 时，流量在内核内部依次经过四个阶段：

| 阶段 | 核心模块 | 关键动作 | 常见配置字段 |
| :--- | :--- | :--- | :--- |
| 01 入站 | Inbound | 接收系统代理（HTTP/SOCKS）或 TUN 虚拟网卡数据包 | `mixed-port`, `tun` |
| 02 解析 | DNS Engine | 通过 Fake-IP 或 Redir-Host 处理域名与 IP 映射 | `dns.enhanced-mode`, `nameserver-policy` |
| 03 分流 | Rule Engine | 自上而下逐条匹配域名、RULE-SET、IP-CIDR 或 GEOIP | `rules`, `rule-providers` |
| 04 出站 | Outbound / Group | 按策略组（手动/测速/容灾）选择最终节点或 DIRECT 直连 | `proxies`, `proxy-groups` |

## 三种顶层运行模式（mode）

在 YAML 配置文件中，`mode` 字段决定了内核的全局行为：

- **`rule`（规则模式 · 推荐默认）**：严格按 `rules` 列表分流。国内服务直连，海外开发/检索服务走对应节点，兼顾速度与流量节省。
- **`global`（全局模式）**：跳过规则分流，将几乎所有流量交给 `GLOBAL` 策略组处理。适合临时排查规则问题，但日常长期开启会导致国内站点变慢并白白消耗机场流量。
- **`direct`（直连模式）**：所有流量直接绕过代理节点本地出站，常用于排查本地宽带自身故障。

## 延伸阅读

- [Clash 与 Mihomo 的关系与生态演进](/clash/mihomo/)
- [Clash 内核与图形客户端有什么区别](/clash/core-vs-client/)
- [Clash YAML 配置文件完整结构详解](/config/yaml/)
