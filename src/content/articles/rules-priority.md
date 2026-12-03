---
title: "Clash 规则匹配优先级与 MATCH 兜底策略详解"
description: "彻底理清 Clash 自上而下的规则求值顺序、白名单与黑名单两种 MATCH 兜底哲学及其流量成本差异。"
category: "规则系统"
tags: ["MATCH", "规则优先级", "白名单", "黑名单"]
pubDate: "2026-12-03"
updatedDate: "2026-12-03"
keywords: ["Clash 规则优先级", "MATCH 规则", "白名单与黑名单"]
directAnswer: "Clash 规则严格遵循“自上而下、首次命中即止”原则，与规则类型本身无关。写在越上面的规则优先级越高；`MATCH` 必须放在最后作为未命中任何前置规则时的兜底出口。"
applicableVersion: "Clash Core / Mihomo 全版本"
readingTimeMinutes: 5
references:
  - title: "Mihomo 官方文档 — Rules"
    url: "https://wiki.metacubex.one/config/rules/"
---

## 白名单模式 vs 黑名单模式

| 兜底模式 | 末尾写法 | 逻辑特征 | 适用人群 |
| :--- | :--- | :--- | :--- |
| **白名单（绕过大陆）** | `MATCH,PROXY` | 明确列出的国内/内网规则走 `DIRECT`，其余未知域名默认走代理 | 开发者、海外高频检索用户（最省心） |
| **黑名单（按需代理）** | `MATCH,DIRECT` | 仅明确列出的海外站点走代理，其余默认直连 | 预算极低、极度节省机场流量的轻度用户 |

## 推荐标准排序模板

1. 自定义强制直连/强制代理例外规则（`DOMAIN` / `DOMAIN-SUFFIX`）
2. 广告拦截规则集（`REJECT`）
3. 特定业务分流规则集（如 AI 平台、流媒体、GitHub 等）
4. 国内域名规则集（`GEOSITE,cn,DIRECT` / `RULE-SET,cn_domain,DIRECT`）
5. 局域网与国内 IP 规则（`GEOIP,LAN,DIRECT,no-resolve`、`GEOIP,CN,DIRECT,no-resolve`）
6. 兜底规则（`MATCH,PROXY` 或 `MATCH,DIRECT`）
