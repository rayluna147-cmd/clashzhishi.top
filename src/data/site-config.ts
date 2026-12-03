export const SITE_CONFIG = {
  domain: 'https://clashzhishi.top',
  brand: 'CLASH ZHISHI',
  name: 'Clash 知识库',
  englishSubtitle: 'CLASH KNOWLEDGE ATLAS',
  tagline: '从 Clash 技术知识，到机场选择指南',
  description:
    'CLASH ZHISHI（Clash 知识库）是独立的中文 Clash / Mihomo 技术知识百科与机场品牌消费决策平台，系统整理 YAML 配置、分流规则、DNS、TUN 网络、客户端兼容性、机场品牌数据库与套餐价格比较。',
  language: 'zh-CN',
  locale: 'zh_CN',
  author: 'Clash 知识库编辑部',
  email: 'editorial@clashzhishi.top',
  disclosureShort:
    '商业披露：本站为独立运营的技术知识与消费研究平台。部分机场品牌入口包含经披露的合作推广链接与专属优惠码（当前已核验实录 6 家月付主力品牌，综合排名前六依次为光年梯、极连云、快狸、速界、边缘节点、可信云），所有原价与单价折算均透明公开。',
  featuredPartnerBrandSlug: 'guangnianti',
  lastUpdated: '2026-12-03',
} as const;

export interface NavItem {
  label: string;
  href: string;
  group: 'tech' | 'airport' | 'guide';
  description?: string;
}

/**
 * 顶部主导航（合理合并，避免顶部过长，同时覆盖全部核心一级栏目）
 */
export const PRIMARY_NAV: NavItem[] = [
  { label: 'Clash 百科', href: '/clash/', group: 'tech' },
  { label: '配置知识', href: '/config/', group: 'tech' },
  { label: '规则系统', href: '/rules/', group: 'tech' },
  { label: 'DNS', href: '/dns/', group: 'tech' },
  { label: 'TUN', href: '/tun/', group: 'tech' },
  { label: '客户端', href: '/clients/', group: 'tech' },
  { label: '机场推荐', href: '/airports/', group: 'airport' },
  { label: '品牌库', href: '/airports/brands/', group: 'airport' },
  { label: '排行榜', href: '/airports/ranking/', group: 'airport' },
  { label: '套餐比较', href: '/airports/compare/', group: 'airport' },
  { label: '深度评测', href: '/airports/reviews/', group: 'airport' },
  { label: '使用指南', href: '/guides/', group: 'guide' },
];

export const TECH_SIDEBAR_NAV = [
  {
    heading: 'Clash 百科',
    items: [
      { label: '百科总览', href: '/clash/' },
      { label: 'Clash 基础知识', href: '/clash/basics/' },
      { label: '核心概念', href: '/clash/concepts/' },
      { label: 'Mihomo 内核详解', href: '/clash/mihomo/' },
      { label: '内核与客户端区别', href: '/clash/core-vs-client/' },
      { label: '技术术语词典', href: '/clash/terminology/' },
    ],
  },
  {
    heading: '配置知识',
    items: [
      { label: '配置总览与字段库', href: '/config/' },
      { label: 'YAML 配置基础', href: '/config/yaml/' },
      { label: 'General 通用配置', href: '/config/general/' },
      { label: 'Ports 端口配置', href: '/config/ports/' },
      { label: 'Proxies 代理节点', href: '/config/proxies/' },
      { label: 'Proxy Groups 策略组', href: '/config/proxy-groups/' },
      { label: 'Proxy Providers 节点集', href: '/config/proxy-providers/' },
      { label: 'Rule Providers 规则集', href: '/config/rule-providers/' },
    ],
  },
  {
    heading: '规则系统',
    items: [
      { label: '规则系统总览', href: '/rules/' },
      { label: 'DOMAIN 精确匹配', href: '/rules/domain/' },
      { label: 'DOMAIN-SUFFIX 后缀', href: '/rules/domain-suffix/' },
      { label: 'DOMAIN-KEYWORD 关键词', href: '/rules/domain-keyword/' },
      { label: 'IP-CIDR IP段规则', href: '/rules/ip-cidr/' },
      { label: 'GEOIP 与 GEOSITE', href: '/rules/geoip/' },
      { label: 'RULE-SET 规则集合', href: '/rules/rule-set/' },
      { label: 'MATCH 与优先级', href: '/rules/priority/' },
    ],
  },
  {
    heading: 'DNS 与 TUN 网络',
    items: [
      { label: 'DNS 技术总览', href: '/dns/' },
      { label: 'Fake-IP 原理', href: '/dns/fake-ip/' },
      { label: 'Redir-Host 原理', href: '/dns/redir-host/' },
      { label: 'nameserver 与分流策略', href: '/dns/nameserver-policy/' },
      { label: 'TUN 网络总览', href: '/tun/' },
      { label: 'Auto Route 与 Strict Route', href: '/tun/auto-route/' },
      { label: 'DNS Hijack 劫持原理', href: '/tun/dns-hijack/' },
    ],
  },
  {
    heading: '客户端生态',
    items: [
      { label: '客户端总览', href: '/clients/' },
      { label: 'Clash Verge Rev', href: '/clients/clash-verge-rev/' },
      { label: 'FlClash', href: '/clients/flclash/' },
      { label: 'Mihomo 内核命令行', href: '/clients/mihomo/' },
      { label: '客户端订阅兼容性', href: '/clients/compatibility/' },
    ],
  },
];

export const AIRPORT_SIDEBAR_NAV = [
  {
    heading: '机场推荐中心',
    items: [
      { label: '机场中心总览', href: '/airports/' },
      { label: '品牌数据库大全', href: '/airports/brands/' },
      { label: '多维度排行榜', href: '/airports/ranking/' },
      { label: '分类推荐索引', href: '/airports/recommend/' },
      { label: '性价比推荐', href: '/airports/recommend/value/' },
      { label: '低预算推荐', href: '/airports/recommend/cheap/' },
      { label: '稳定线路推荐', href: '/airports/recommend/stable/' },
      { label: '新手入门推荐', href: '/airports/recommend/beginner/' },
    ],
  },
  {
    heading: '套餐与选购工具',
    items: [
      { label: '套餐价格与比较', href: '/airports/compare/' },
      { label: '预算与流量选购工具', href: '/tools/' },
      { label: '深度评测档案', href: '/airports/reviews/' },
      { label: 'Clash 订阅兼容查询', href: '/airports/compatibility/' },
      { label: '机场消费指南', href: '/airports/guides/' },
    ],
  },
];
