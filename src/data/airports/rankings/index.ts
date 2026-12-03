export interface RankingCategoryDef {
  id:
    | 'overall'
    | 'value'
    | 'monthly'
    | 'annual'
    | 'one_time'
    | 'high_traffic'
    | 'low_budget'
    | 'clash_compat';
  title: string;
  shortTitle: string;
  description: string;
  criteria: string[];
}

export const RANKING_CATEGORIES: RankingCategoryDef[] = [
  {
    id: 'overall',
    title: '综合机场排行榜',
    shortTitle: '综合榜',
    description: '综合资料完整度、套餐透明度、客户端兼容性、线路说明与稳定性证据的客观总榜。',
    criteria: ['套餐价格透明度', '流量价值比', '客户端兼容性', '线路资料可验证性', '服务稳定性证据'],
  },
  {
    id: 'value',
    title: '性价比机场排行榜',
    shortTitle: '性价比榜',
    description: '按统一折算公式（每 100GB 月均单价，区分周期重置与一次性流量）评估的性价比榜单。',
    criteria: ['月均每 100GB 单价', '计费周期灵活性', '隐性限制检查'],
  },
  {
    id: 'monthly',
    title: '月付机场排行榜',
    shortTitle: '月付榜',
    description: '专注支持低门槛月付、适合短期试用与降低沉没成本的机场榜单。',
    criteria: ['月付实付价格', '每月重置流量', '随时停续灵活度'],
  },
  {
    id: 'annual',
    title: '年付机场排行榜',
    shortTitle: '年付榜',
    description: '面向有长期稳定需求用户的年付套餐对比，同时重点核查品牌运营存续记录。',
    criteria: ['年付折合月均价', '历史运营时长', '年付风险提示'],
  },
  {
    id: 'one_time',
    title: '一次性 / 不限时套餐排行榜',
    shortTitle: '一次性榜',
    description: '单独收录按总流量计费、不按月清零的备用/轻度流量包，不与月付套餐混淆。',
    criteria: ['一次性总流量单价', '有效期条款', '是否限速或限设备'],
  },
  {
    id: 'high_traffic',
    title: '大流量机场排行榜',
    shortTitle: '大流量榜',
    description: '面向每月 500GB–1TB 及以上高频开发、云同步与流媒体需求的套餐榜单。',
    criteria: ['月度可用总流量', '超额策略', '高峰带宽稳定性证据'],
  },
  {
    id: 'low_budget',
    title: '低预算机场排行榜',
    shortTitle: '低预算榜',
    description: '聚焦 20 元以内 / 30 元以内入门预算区间，筛选资料透明、无隐形陷阱的方案。',
    criteria: ['月付门槛（≤20元 / ≤30元）', '基础节点覆盖', 'Clash 订阅可用性'],
  },
  {
    id: 'clash_compat',
    title: 'Clash / Mihomo 兼容性排行榜',
    shortTitle: 'Clash 兼容榜',
    description: '评估订阅对 Clash Verge Rev、FlClash 与 Mihomo 原生内核的开箱兼容体验。',
    criteria: ['原生 Clash/Mihomo 订阅支持', '无需第三方转换程度', '现代协议（VLESS/HY2 等）支持'],
  },
];

export const EVALUATION_DIMENSIONS = [
  { key: 'pricing', label: '套餐价格透明度', weight: '20%', note: '以官方公开实付价与历史价格记录为依据' },
  { key: 'trafficValue', label: '流量价值', weight: '15%', note: '严格区分每月重置流量与一次性总流量' },
  { key: 'billingCycle', label: '计费周期灵活度', weight: '10%', note: '是否支持月付、季付、年付或一次性流量包' },
  { key: 'lineInfo', label: '线路资料真实性', weight: '15%', note: '仅记录可核验的公开线路与地区说明' },
  { key: 'clientCompat', label: '客户端兼容性', weight: '15%', note: '对 Clash Verge Rev / FlClash / Mihomo 的原生支持' },
  { key: 'completeness', label: '资料完整度', weight: '10%', note: '官网、条款、节点与价格字段的核验覆盖率' },
  { key: 'stability', label: '服务稳定性证据', weight: '15%', note: '无实测证据项明确标注“未知”，绝不伪造测速' },
];
