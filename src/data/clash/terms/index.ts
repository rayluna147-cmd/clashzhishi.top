export interface ClashTerm {
  slug: string;
  term: string;
  english: string;
  category: '内核与生态' | '配置与分流' | 'DNS 与路由' | '机场与订阅';
  shortDef: string;
  detail: string;
  relatedHref?: string;
}

export const CLASH_TERMS: ClashTerm[] = [
  {
    slug: 'mihomo',
    term: 'Mihomo 内核',
    english: 'Mihomo (formerly Clash.Meta)',
    category: '内核与生态',
    shortDef: '原 Clash.Meta 开源分支更名后的现代代理内核，是目前主流 Clash 桌面与移动客户端的实际底层引擎。',
    detail:
      '原版 Dreamacro Clash 仓库于 2023 年底停止公开维护后，社区生态平滑过渡至 Mihomo 内核。它在保持 Clash YAML 配置语法高度兼容的基础上，持续支持 VLESS Reality、Hysteria2、TUIC、mrs 规则集、嗅探器与现代 TUN 网络栈。',
    relatedHref: '/clash/mihomo/',
  },
  {
    slug: 'fake-ip',
    term: 'Fake-IP',
    english: 'Fake-IP Mode',
    category: 'DNS 与路由',
    shortDef: '一种在本地 DNS 阶段立即返回保留段虚拟 IP（如 198.18.0.0/16）并记录域名映射的代理加速与防污染机制。',
    detail:
      '客户端应用发起域名解析时无需等待真实上游 DNS 返回即可建立连接，内核通过映射表还原原始域名执行分流规则，并将解析推迟到远端代理节点，显著降低首包延迟并减少本地 DNS 污染。',
    relatedHref: '/dns/fake-ip/',
  },
  {
    slug: 'redir-host',
    term: 'Redir-Host',
    english: 'Redir-Host Mode',
    category: 'DNS 与路由',
    shortDef: '向上游 DNS 查询并返回真实 IP 给本地应用程序的传统增强模式。',
    detail:
      '由于应用程序拿到的是真实 IP，对于部分校验真实回包 IP 的局域网工具、BT 下载或特殊客户端兼容性较好，但需要更精细的 nameserver 与 fallback 分流配置以防 DNS 污染。',
    relatedHref: '/dns/redir-host/',
  },
  {
    slug: 'tun-mode',
    term: 'TUN 虚拟网卡模式',
    english: 'TUN Virtual Network Interface',
    category: 'DNS 与路由',
    shortDef: '在操作系统网络层创建虚拟网卡并接管全部进程 IP 数据包的透明代理模式。',
    detail:
      '相较于仅在应用层生效的 HTTP/SOCKS 系统代理，TUN 模式可以无缝接管命令行工具（Git、npm、curl）、桌面游戏、UWP 应用与 UDP 流量，是现代客户端的核心工作方式。',
    relatedHref: '/tun/',
  },
  {
    slug: 'rule-set',
    term: 'RULE-SET / 规则集合',
    english: 'Rule Providers & RULE-SET',
    category: '配置与分流',
    shortDef: '将数以万计的域名或 IP 规则抽离为外部托管文件，并在 rules 列表中按单行指令引用的模块化机制。',
    detail:
      '借助 rule-providers 与 RULE-SET，用户无需在主配置文件中维护冗长的规则列表；Mihomo 还支持 .mrs 编译格式以大幅压缩内存占用。',
    relatedHref: '/rules/rule-set/',
  },
  {
    slug: 'proxy-provider',
    term: 'Proxy Provider',
    english: 'Proxy Providers',
    category: '配置与分流',
    shortDef: '把机场订阅或外部节点清单作为独立数据源引入配置，并支持正则过滤与自动更新的机制。',
    detail:
      '在多机场并用或自建规则模板（如覆写脚本）时，proxy-providers 允许将节点更新与分流规则解耦，避免每次更新订阅都覆盖自定义规则。',
    relatedHref: '/config/proxy-providers/',
  },
  {
    slug: 'dns-hijack',
    term: 'DNS 劫持（本地接管）',
    english: 'TUN DNS Hijack',
    category: 'DNS 与路由',
    shortDef: '在 TUN 模式下拦截应用发往外部 53 端口的 DNS 查询并重定向至内核 DNS 模块的机制。',
    detail:
      '部分应用会忽略系统 DNS 并硬编码外部公共 DNS；通过配置 any:53 的 dns-hijack，可确保域名解析统一进入 Clash 分流与 Fake-IP 流程，避免规则失效。',
    relatedHref: '/tun/dns-hijack/',
  },
  {
    slug: 'no-resolve',
    term: 'no-resolve 参数',
    english: 'IP Rule no-resolve Flag',
    category: '配置与分流',
    shortDef: '附加在 IP-CIDR 或 GEOIP 规则末尾的标志，用于阻止内核对域名请求触发本地 DNS 解析。',
    detail:
      '当规则表中存在大量 IP 规则位于域名规则之后或混合排列时，添加 no-resolve 可避免非 IP 请求在匹配阶段被强行本地解析，减少延迟与 DNS 泄露。',
    relatedHref: '/rules/ip-cidr/',
  },
  {
    slug: 'iepl-iplc',
    term: 'IEPL / IPLC 专线',
    english: 'International Ethernet / Private Leased Circuit',
    category: '机场与订阅',
    shortDef: '运营商提供的点对点跨境以太网或数字电路专线，常被部分高端机场用于宣传低延迟与高稳定性。',
    detail:
      '需注意：市场上“专线”宣传口径差异极大，且普通用户难以仅凭商品页文字直接验证底层电路合同。消费决策时应结合价格合理性、晚高峰实际表现与长期口碑综合判断。',
    relatedHref: '/airports/guides/',
  },
  {
    slug: 'subscription-conversion',
    term: '订阅转换 / 覆写',
    english: 'Subscription Conversion & Override',
    category: '机场与订阅',
    shortDef: '将机场下发的原始节点订阅转换为 Clash / Mihomo 完整 YAML 配置文件，或在客户端本地注入自定义规则的过程。',
    detail:
      '出于隐私与安全考虑，现代客户端（Clash Verge Rev、FlClash）普遍鼓励使用本地 Merge / JavaScript 覆写脚本替代不受信任的第三方公共在线订阅转换后端。',
    relatedHref: '/clients/compatibility/',
  },
];
