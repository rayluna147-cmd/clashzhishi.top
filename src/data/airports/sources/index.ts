export interface DataSourcePolicy {
  id: string;
  name: string;
  description: string;
  verificationRule: string;
}

export const DATA_SOURCE_POLICIES: DataSourcePolicy[] = [
  {
    id: 'official-panel',
    name: '品牌官方站点与套餐商店页',
    description: '核验官方域名、当前公开套餐价格、流量额度、重置方式、设备数限制与优惠条款。',
    verificationRule: '必须留存核验日期与来源记录，严禁凭传言或第三方搬运站直接写入价格。',
  },
  {
    id: 'subscription-format',
    name: 'Clash / Mihomo 真实订阅格式检查',
    description: '核验是否原生下发标准 Clash / Mihomo YAML，以及节点协议对 Clash Verge Rev、FlClash 的兼容情况。',
    verificationRule: '区分“原生支持 Mihomo”与“需要额外订阅转换”，并注明实际测试日期。',
  },
  {
    id: 'commercial-disclosure',
    name: '商业合作与推广入口披露',
    description: '明确标注带有推广参数的入口链接与重点合作展示品牌（默认重点合作展示品牌：光速云）。',
    verificationRule: '合作展示位与客观排行榜独立管理，不因商业合作自动赋予客观高分。',
  },
];
