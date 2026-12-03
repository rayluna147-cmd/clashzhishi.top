---
title: "Mihomo 原生内核命令行与软路由（OpenWrt / Docker）部署基础"
description: "介绍无界面 Mihomo 内核在 Linux、Docker 与 OpenWrt 旁路由环境中的启动方式、配置校验与 Web 面板管理。"
category: "客户端"
tags: ["Mihomo", "OpenWrt", "Docker", "旁路由"]
pubDate: "2026-12-03"
updatedDate: "2026-12-03"
keywords: ["Mihomo 部署", "Mihomo CLI", "OpenWrt Mihomo"]
directAnswer: "在 Linux 服务器、家庭 NAS 或 OpenWrt 旁路由上，可以直接运行无界面的 Mihomo 二进制内核，通过 `-t` 参数校验 YAML 配置合法性，并搭配 Metacubexd 或 Zashboard Web UI 进行远程策略组切换与连接监控。"
applicableVersion: "Mihomo v1.18+"
readingTimeMinutes: 5
references:
  - title: "MetaCubeX / mihomo 官方仓库"
    url: "https://github.com/MetaCubeX/mihomo"
---

## 常用命令行校验与启动指令

```bash
# 仅测试配置文件语法与规则是否合法，不启动代理
mihomo -t -d /etc/mihomo

# 指定工作目录正式运行
mihomo -d /etc/mihomo
```

配合 `external-controller: 127.0.0.1:9090` 与 `secret`，即可在局域网安全接入 Web 管理面板。
