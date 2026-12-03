export interface ConfigField {
  id: string;
  fieldName: string;
  englishName: string;
  module:
    | 'General'
    | 'Ports'
    | 'Proxies'
    | 'Proxy Groups'
    | 'Proxy Providers'
    | 'Rule Providers'
    | 'DNS'
    | 'TUN'
    | 'Rules';
  dataType: string;
  description: string;
  defaultValue: string;
  supportedVersions: string;
  example: string;
  commonErrors: string[];
  officialSource: {
    label: string;
    url: string;
  };
  versionChanges: string;
}

export const CONFIG_FIELDS: ConfigField[] = [
  {
    id: 'mixed-port',
    fieldName: '混合代理端口',
    englishName: 'mixed-port',
    module: 'Ports',
    dataType: 'integer (1–65535)',
    description: '同时监听 HTTP(S) 与 SOCKS5 协议的单一入站端口，是目前桌面端与 Mihomo 内核最常用的本地代理端口。',
    defaultValue: '无内置强制默认，客户端通常预设 7890 或 7897',
    supportedVersions: 'Clash Core (历史版本) / Mihomo 全版本',
    example: 'mixed-port: 7897\nallow-lan: false',
    commonErrors: [
      '与本机其他代理软件端口冲突导致内核启动失败。',
      '同时设置了 port / socks-port 与相同端口号引发绑定错误。',
    ],
    officialSource: {
      label: 'Mihomo 官方配置文档 — Inbound',
      url: 'https://wiki.metacubex.one/config/inbound/',
    },
    versionChanges: '现代 Mihomo 配置推荐统一使用 mixed-port，替代早期拆分设置 port 与 socks-port 的方式。',
  },
  {
    id: 'mode',
    fieldName: '运行模式',
    englishName: 'mode',
    module: 'General',
    dataType: 'enum ("rule" | "global" | "direct")',
    description: '控制内核的顶层路由策略：rule 按规则分流，global 全部交由 GLOBAL 策略组转发，direct 全部直连。',
    defaultValue: 'rule',
    supportedVersions: 'Clash Core / Mihomo 全版本',
    example: 'mode: rule',
    commonErrors: [
      '误设为 global 导致所有国内网站与局域网服务绕行代理节点，消耗大量流量。',
      '大小写拼写错误（例如写成 Rule）在严格校验下可能失效。',
    ],
    officialSource: {
      label: 'Mihomo 官方配置文档 — General',
      url: 'https://wiki.metacubex.one/config/general/',
    },
    versionChanges: '历史 Clash 的 script 模式已在 Mihomo 新版本中移除，统一保留 rule / global / direct。',
  },
  {
    id: 'allow-lan',
    fieldName: '允许局域网连接',
    englishName: 'allow-lan',
    module: 'General',
    dataType: 'boolean',
    description: '控制是否允许同一局域网内的其他设备（如手机、主机、电视）通过本机 IP 与混合端口共享代理。',
    defaultValue: 'false',
    supportedVersions: 'Clash Core / Mihomo 全版本',
    example: 'allow-lan: true\nbind-address: "*"',
    commonErrors: [
      '在公共 Wi-Fi 开启 allow-lan 且未设置 authentication 鉴权，存在局域网蹭网与安全风险。',
    ],
    officialSource: {
      label: 'Mihomo 官方配置文档 — General',
      url: 'https://wiki.metacubex.one/config/general/',
    },
    versionChanges: '常配合 bind-address 与 lan-allowed-ips / lan-disallowed-ips（Mihomo 扩展）限制来源网段。',
  },
  {
    id: 'unified-delay',
    fieldName: '统一延迟测试',
    englishName: 'unified-delay',
    module: 'General',
    dataType: 'boolean',
    description: '开启后，测速会去除节点握手阶段的额外 RTT 偏差，使不同协议（如 SS / VMess / Trojan / Hysteria2）之间的延迟对比更接近真实传输体验。',
    defaultValue: 'false',
    supportedVersions: 'Mihomo (Clash.Meta) 专有扩展',
    example: 'unified-delay: true\ntcp-concurrent: true',
    commonErrors: [
      '在历史原版 Clash 内核中配置该字段不会生效。',
    ],
    officialSource: {
      label: 'Mihomo 官方配置文档 — General',
      url: 'https://wiki.metacubex.one/config/general/',
    },
    versionChanges: 'Mihomo 生态核心特性之一，建议与 tcp-concurrent 联合评估。',
  },
  {
    id: 'proxies',
    fieldName: '代理节点列表',
    englishName: 'proxies',
    module: 'Proxies',
    dataType: 'array<ProxyObject>',
    description: '声明具体的出站代理节点信息，包括节点名称、协议类型（ss / vmess / vless / trojan / hysteria2 / tuic / wireguard 等）、服务器地址、端口及加密参数。',
    defaultValue: '空列表 []',
    supportedVersions: 'Clash Core（基础协议）/ Mihomo（完整现代协议）',
    example: 'proxies:\n  - name: "HK-Demo-01"\n    type: trojan\n    server: example.com\n    port: 443\n    password: "your-password"\n    sni: example.com\n    udp: true',
    commonErrors: [
      'VLESS、Hysteria2、TUIC、Reality 等现代协议需要 Mihomo 内核，旧版原版 Clash 无法解析。',
      '节点名称重复导致配置校验报错。',
    ],
    officialSource: {
      label: 'Mihomo 官方配置文档 — Proxies',
      url: 'https://wiki.metacubex.one/config/proxies/',
    },
    versionChanges: 'Mihomo 持续新增 VLESS Reality、Hysteria2、TUIC v5、AnyTLS 等协议支持。',
  },
  {
    id: 'proxy-groups',
    fieldName: '代理策略组',
    englishName: 'proxy-groups',
    module: 'Proxy Groups',
    dataType: 'array<ProxyGroupObject>',
    description: '将多个节点或子节点集组织为逻辑策略组，支持手动选择（select）、自动测速优选（url-test）、故障转移（fallback）与负载均衡（load-balance）。',
    defaultValue: '无内置默认',
    supportedVersions: 'Clash Core / Mihomo 全版本',
    example: 'proxy-groups:\n  - name: "Auto-Select"\n    type: url-test\n    proxies:\n      - "HK-Demo-01"\n      - "JP-Demo-02"\n    url: "https://www.gstatic.com/generate_204"\n    interval: 300\n    tolerance: 50',
    commonErrors: [
      'url-test 的 interval 设置过短（如 10 秒）会导致频繁健康检查，增加节点与客户端负载。',
      '策略组循环引用（A 引用 B，B 又引用 A）会导致启动校验失败。',
    ],
    officialSource: {
      label: 'Mihomo 官方配置文档 — Proxy Groups',
      url: 'https://wiki.metacubex.one/config/proxy-groups/',
    },
    versionChanges: 'Mihomo 新增 include-all、include-all-proxies、filter / exclude-filter 正则筛选，极大简化多节点编排。',
  },
  {
    id: 'proxy-providers',
    fieldName: '代理节点提供者',
    englishName: 'proxy-providers',
    module: 'Proxy Providers',
    dataType: 'map<string, ProviderObject>',
    description: '将远程订阅 URL 或本地节点文件抽象为独立节点集合，便于按周期自动更新、健康检查并在多个策略组中通过 use 字段复用。',
    defaultValue: '无内置默认',
    supportedVersions: 'Clash Core（部分）/ Mihomo 全版本',
    example: 'proxy-providers:\n  airport-a:\n    type: http\n    url: "https://example.com/sub"\n    path: ./providers/airport-a.yaml\n    interval: 3600\n    health-check:\n      enable: true\n      url: "https://www.gstatic.com/generate_204"\n      interval: 600',
    commonErrors: [
      'path 指向的路径无写权限，导致订阅拉取后无法缓存到本地。',
      '将非 Mihomo 兼容的订阅格式直接作为 proxy-provider 导入。',
    ],
    officialSource: {
      label: 'Mihomo 官方配置文档 — Proxy Providers',
      url: 'https://wiki.metacubex.one/config/proxy-providers/',
    },
    versionChanges: 'Mihomo 扩展了 override、filter、exclude-type 与 dialer-proxy 等高级能力。',
  },
  {
    id: 'rule-providers',
    fieldName: '规则集合提供者',
    englishName: 'rule-providers',
    module: 'Rule Providers',
    dataType: 'map<string, RuleProviderObject>',
    description: '定义外部维护的规则集合（支持 yaml、text 以及 Mihomo 高性能二进制 mrs 格式），再由 rules 中的 RULE-SET 指令引用。',
    defaultValue: '无内置默认',
    supportedVersions: 'Clash Core（yaml）/ Mihomo（yaml / text / mrs）',
    example: 'rule-providers:\n  direct-cn:\n    type: http\n    behavior: domain\n    format: mrs\n    url: "https://example.com/cn.mrs"\n    path: ./ruleset/cn.mrs\n    interval: 86400',
    commonErrors: [
      'behavior 设置错误（例如把 IP 规则集错设为 domain）导致规则完全无法命中。',
      'mrs 二进制格式仅 Mihomo 支持，旧内核无法加载。',
    ],
    officialSource: {
      label: 'Mihomo 官方配置文档 — Rule Providers',
      url: 'https://wiki.metacubex.one/config/rule-providers/',
    },
    versionChanges: 'Mihomo 引入 .mrs 编译规则格式，显著降低大规则集的内存占用与启动加载时间。',
  },
  {
    id: 'dns.enhanced-mode',
    fieldName: 'DNS 增强模式',
    englishName: 'dns.enhanced-mode',
    module: 'DNS',
    dataType: 'enum ("fake-ip" | "redir-host")',
    description: '决定内核处理本地 DNS 请求的方式。fake-ip 立即返回 198.18.0.0/16 保留段虚拟 IP 并保留域名映射；redir-host 先向上游解析真实 IP。',
    defaultValue: 'redir-host（Mihomo 推荐桌面与 TUN 场景使用 fake-ip）',
    supportedVersions: 'Clash Core / Mihomo 全版本',
    example: 'dns:\n  enable: true\n  enhanced-mode: fake-ip\n  fake-ip-range: 198.18.0.1/16\n  fake-ip-filter:\n    - "*.lan"\n    - "localhost.ptlogin2.qq.com"',
    commonErrors: [
      '开启 fake-ip 但未配置必要的 fake-ip-filter，可能导致部分局域网设备或特定游戏登录异常。',
    ],
    officialSource: {
      label: 'Mihomo 官方配置文档 — DNS',
      url: 'https://wiki.metacubex.one/config/dns/',
    },
    versionChanges: 'Mihomo 扩展了 fake-ip-filter-mode（blacklist / whitelist）与 respect-rules 选项。',
  },
  {
    id: 'dns.nameserver-policy',
    fieldName: '域名定向 DNS 策略',
    englishName: 'dns.nameserver-policy',
    module: 'DNS',
    dataType: 'map<string, string | string[]>',
    description: '为特定域名、域名后缀或 geosite 集合指定专用的上游 DNS 服务器，避免所有域名混用同一组解析器导致 CDN 调度偏移或解析污染。',
    defaultValue: '空映射 {}',
    supportedVersions: 'Clash Core（域名键）/ Mihomo（支持 geosite 与 rule-set 键）',
    example: 'dns:\n  nameserver-policy:\n    "geosite:cn,private":\n      - https://doh.pub/dns-query\n      - https://dns.alidns.com/dns-query\n    "+.corp.internal":\n      - 10.0.0.53',
    commonErrors: [
      '企业内网域名未加入 nameserver-policy，导致被公网 DoH 解析失败。',
    ],
    officialSource: {
      label: 'Mihomo 官方配置文档 — DNS',
      url: 'https://wiki.metacubex.one/config/dns/',
    },
    versionChanges: 'Mihomo 支持 geosite: 与 rule-set: 前缀，并与 default-nameserver 协同解析 DoH 域名。',
  },
  {
    id: 'tun.auto-route',
    fieldName: 'TUN 自动路由接管',
    englishName: 'tun.auto-route',
    module: 'TUN',
    dataType: 'boolean',
    description: '启用后，内核会自动修改操作系统路由表，将全局网络流量导向虚拟 TUN 网卡，无需逐个软件配置系统代理。',
    defaultValue: 'false',
    supportedVersions: 'Mihomo / Clash Premium (历史)',
    example: 'tun:\n  enable: true\n  stack: mixed\n  auto-route: true\n  strict-route: true\n  auto-detect-interface: true\n  dns-hijack:\n    - "any:53"',
    commonErrors: [
      '在 Windows/macOS 未授予管理员或服务模式权限时，auto-route 无法创建虚拟网卡与写入路由。',
    ],
    officialSource: {
      label: 'Mihomo 官方配置文档 — TUN',
      url: 'https://wiki.metacubex.one/config/inbound/tun/',
    },
    versionChanges: 'Mihomo 完善了 mixed / system / gvisor 三种网络栈实现及 strict-route 防泄露机制。',
  },
  {
    id: 'tun.dns-hijack',
    fieldName: 'TUN DNS 劫持规则',
    englishName: 'tun.dns-hijack',
    module: 'TUN',
    dataType: 'array<string>',
    description: '拦截经过 TUN 虚拟网卡发往指定地址与端口（常见为 any:53 或 tcp://any:53）的明文 DNS 请求，强制交由内核内置 DNS 模块处理。',
    defaultValue: '无强制默认，开启 TUN 时通常配置 any:53',
    supportedVersions: 'Mihomo / Clash Premium (历史)',
    example: 'tun:\n  dns-hijack:\n    - "any:53"\n    - "tcp://any:53"',
    commonErrors: [
      '开启 TUN 但忘记配置 dns-hijack，会导致部分硬编码 8.8.8.8 / 114.114.114.114 的应用绕过 Clash DNS 模块，引发规则匹配失效。',
    ],
    officialSource: {
      label: 'Mihomo 官方配置文档 — TUN',
      url: 'https://wiki.metacubex.one/config/inbound/tun/',
    },
    versionChanges: 'Mihomo 支持明确指定协议前缀（udp:// 或 tcp://）以及特定网段。',
  },
];

export const CONFIG_MODULES = [
  'General',
  'Ports',
  'Proxies',
  'Proxy Groups',
  'Proxy Providers',
  'Rule Providers',
  'DNS',
  'TUN',
] as const;
