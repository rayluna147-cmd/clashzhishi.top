# CLASHZHISHI.TOP — 关键词内耗治理规范（KEYWORD CANNIBALIZATION）

## 常见内耗风险点与隔离规则

1. **“机场推荐” vs “机场排行榜” vs “机场品牌大全”**
   - `/airports/`：总览与场景分流入口。
   - `/airports/ranking/`：聚焦“排行榜”“客观评分维度”。
   - `/airports/brands/`：聚焦“品牌大全”“品牌档案检索”。
   - `/guides/airport-selection-guide/`：聚焦“怎么选”“避坑方法论”长文。
2. **“Fake-IP” vs “Redir-Host” vs “Clash DNS”**
   - `/dns/`：总览对比表与图解。
   - `/dns/fake-ip/`：专注 Fake-IP 原理与 `fake-ip-filter`。
   - `/dns/redir-host/`：专注 Redir-Host 适用场景与选型。
   - `/clash/terminology/#fake-ip`：仅作词条定义并内链回主专题，不抢长文主词。
3. **定期巡检机制**
   - 每月在 GSC / Bing Webmaster Tools 中按 Query 导出对应 Landing Pages，若发现同一核心词出现 2 个以上页面长期分流点击，通过调整 Title、Canonical 或强化内部锚文本收拢权重。
