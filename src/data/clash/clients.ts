export interface ClientInfo {
  slug: string;
  name: string;
  core: string;
  platforms: string[];
  openSource: boolean;
  repoUrl: string;
  positioning: string;
  subscriptionSupport: string;
  highlights: string[];
  caveats: string[];
  detailHref: string;
}

export const CLASH_CLIENTS: ClientInfo[] = [
  {
    slug: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    core: 'Mihomo (内置稳定版与 Alpha 可切换)',
    platforms: ['Windows', 'macOS', 'Linux'],
    openSource: true,
    repoUrl: 'https://github.com/clash-verge-rev/clash-verge-rev',
    positioning: '当前桌面端生态最活跃、功能最完整的开源 Mihomo 图形客户端之一。',
    subscriptionSupport: '原生支持标准 Clash / Mihomo YAML 订阅、本地 Merge YAML 覆写与 JavaScript 脚本扩展。',
    highlights: [
      '基于 Tauri 与 Rust 构建，内存占用相较早期 Electron 客户端显著降低。',
      '内置系统服务模式（Service Mode），Windows 与 macOS 开启 TUN 模式体验顺滑。',
      '支持全局扩展配置与节点链式覆写，适合多机场用户。',
    ],
    caveats: [
      '更新频率较高，升级前建议备份本地自定义覆写脚本。',
      '需从官方 GitHub Releases 下载，警惕搜索引擎中的仿冒下载站。',
    ],
    detailHref: '/clients/clash-verge-rev/',
  },
  {
    slug: 'flclash',
    name: 'FlClash',
    core: 'Mihomo',
    platforms: ['Windows', 'macOS', 'Linux', 'Android'],
    openSource: true,
    repoUrl: 'https://github.com/chen08209/FlClash',
    positioning: '基于 Flutter 构建的多平台 Mihomo 客户端，强调桌面与移动端一致的交互体验。',
    subscriptionSupport: '原生兼容标准 Clash / Mihomo YAML 订阅，支持 WebDAV 配置同步。',
    highlights: [
      '跨桌面端与 Android 移动端统一 UI，降低多设备学习成本。',
      '内置 WebDAV 同步与自适应视图，适合手机与电脑同步切换。',
      '开源透明，持续跟进 Mihomo 新协议特性。',
    ],
    caveats: [
      '高级脚本覆写自由度与传统桌面专家客户端略有差异，适合追求简洁一致体验的用户。',
    ],
    detailHref: '/clients/flclash/',
  },
  {
    slug: 'mihomo',
    name: 'Mihomo Core (CLI / 旁路由)',
    core: 'Mihomo 原生内核',
    platforms: ['Linux', 'OpenWrt', 'Docker', 'Windows', 'macOS'],
    openSource: true,
    repoUrl: 'https://github.com/MetaCubeX/mihomo',
    positioning: '无界面原生内核，面向软路由（OpenWrt / Docker）、Linux 服务器与高级配置玩家。',
    subscriptionSupport: '直接读取标准 config.yaml，可配合 Metacubexd / Zashboard 等 Web 面板管理。',
    highlights: [
      '资源占用极低，适合 24 小时运行的旁路由与家庭网关。',
      '第一时间获得最新协议、mrs 规则集与 DNS/TUN 引擎更新。',
    ],
    caveats: [
      '无内置图形配置界面，需要熟悉 YAML 语法与 Linux 服务管理。',
    ],
    detailHref: '/clients/mihomo/',
  },
];
