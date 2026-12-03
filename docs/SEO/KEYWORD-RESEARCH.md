# CLASHZHISHI.TOP — 关键词研究文档（KEYWORD RESEARCH）

- **研究日期**：2026-12-03
- **数据来源**：站内主题架构梳理、中文搜索意图分类模型；当前未接入第三方付费关键词库 API，所有月搜索量与关键词难度（KD）均标注 **待验证（Pending Verification）**，严禁编造。
- **目标搜索引擎**：Bing（中文搜索核心增长阵地）+ Google

## 一、A 类：Clash 技术知识关键词矩阵

| 关键词 | 搜索意图 | 核心需求 | 月搜索量 | KD 难度 | 目标承载页 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Clash 知识库 / Clash 是什么 | 信息型 | 理解 Clash 原理与 Mihomo 现状 | 待验证 | 待验证 | `/clash/basics/` |
| Clash 与 Mihomo 的关系 | 信息型 | 区分旧 Clash 与 Mihomo 生态 | 待验证 | 待验证 | `/clash/mihomo/` |
| Clash 内核和客户端的区别 | 信息型 | 排障与选型边界 | 待验证 | 待验证 | `/clash/core-vs-client/` |
| Clash YAML / Clash 配置详解 | 教程/参考 | 掌握配置结构与字段含义 | 待验证 | 待验证 | `/config/`、`/config/yaml/` |
| Clash 代理组 / Proxy Groups | 技术参考 | 理解 url-test/fallback/select | 待验证 | 待验证 | `/config/proxy-groups/` |
| Proxy Providers 和 Rule Providers | 技术参考 | 多机场与外部规则集解耦 | 待验证 | 待验证 | `/config/proxy-providers/` |
| Clash 分流规则 / RULE-SET | 技术参考 | 书写高效率分流规则 | 待验证 | 待验证 | `/rules/`、`/rules/rule-set/` |
| DOMAIN 和 DOMAIN-SUFFIX 区别 | 问题解答 | 避免域名匹配失效 | 待验证 | 待验证 | `/rules/domain/` |
| IP-CIDR no-resolve | 问题解答 | 避免触发不必要本地 DNS | 待验证 | 待验证 | `/rules/ip-cidr/` |
| Fake-IP 和 Redir-Host 区别 | 对比/原理 | 选择合适 DNS 增强模式 | 待验证 | 待验证 | `/dns/`、`/dns/redir-host/` |
| nameserver-policy 详解 | 实操配置 | 国内/海外/内网 DNS 分流 | 待验证 | 待验证 | `/dns/nameserver-policy/` |
| Clash TUN 工作原理 / DNS Hijack | 原理/排障 | 终端与全局透明代理 | 待验证 | 待验证 | `/tun/auto-route/`、`/tun/dns-hijack/` |
| Clash Verge Rev / FlClash | 工具选型 | 桌面与移动端开源客户端 | 待验证 | 待验证 | `/clients/clash-verge-rev/`、`/clients/flclash/` |

## 二、B 类：机场商业决策关键词矩阵

| 关键词 | 搜索意图 | 核心需求 | 月搜索量 | KD 难度 | 目标承载页 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 机场推荐 / Clash 机场推荐 | 商业调研 | 寻找透明、兼容 Clash 的方案 | 待验证 | 待验证 | `/airports/`、`/guides/airport-selection-guide/` |
| 机场品牌大全 | 导航/资料 | 查验品牌真实档案与核验状态 | 待验证 | 待验证 | `/airports/brands/` |
| 机场排行榜 | 商业比较 | 按维度客观筛选 | 待验证 | 待验证 | `/airports/ranking/` |
| 性价比机场 / 便宜机场推荐 | 商业调研 | 低预算高单价效率选型 | 待验证 | 待验证 | `/airports/recommend/value/`、`/airports/recommend/cheap/` |
| 稳定机场推荐 | 商业调研 | 办公/开发晚高峰稳定 | 待验证 | 待验证 | `/airports/recommend/stable/` |
| 机场套餐对比 / 机场价格 | 商业比较 | 折算月均价与单 GB 成本 | 待验证 | 待验证 | `/airports/compare/`、`/guides/plan-price-comparison/` |
| 月付和年付机场哪个好 | 决策对比 | 权衡单价与沉没成本 | 待验证 | 待验证 | `/guides/plan-price-comparison/` |
| 100GB / 200GB / 500GB / 1TB 流量机场 | 长尾决策 | 匹配自身月度消耗档位 | 待验证 | 待验证 | `/guides/traffic-calculation/`、`/tools/` |
| Clash Verge Rev 支持哪些机场订阅 | 兼容性排查 | 解决订阅导入与协议报错 | 待验证 | 待验证 | `/clients/compatibility/`、`/airports/compatibility/` |

## 三、待验证数据补充机制

上线接入 Bing Webmaster Tools 与 Google Search Console 30 天后，从真实展现（Impressions）与点击（Clicks）数据回填“月搜索量”与“实际 CTR 表现”，动态迭代专题页。
