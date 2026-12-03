import type { AirportBrand } from '../types';

const TODAY = '2026-12-03';

function createCandidateBrand(params: {
  brandId: string;
  name: string;
  englishName: string;
  slug: string;
  isFeaturedPartner?: boolean;
  partnerDisclosure?: string;
  positioningNote?: string;
}): AirportBrand {
  return {
    brandId: params.brandId,
    name: params.name,
    englishName: params.englishName,
    slug: params.slug,
    logo: null,
    website: null,
    registerUrl: null,
    promotionUrl: null,
    isFeaturedPartner: params.isFeaturedPartner ?? false,
    partnerDisclosure: params.partnerDisclosure,
    introduction:
      params.positioningNote ??
      `${params.name}已录入 CLASH ZHISHI 机场品牌候选登记表。当前正在等待官方域名、最新套餐价格表、线路公开说明与 Mihomo 订阅格式核验，未核验前不展示未经证实的价格或节点宣称。`,
    operationHistory: '待核验（需查验官方公告与历史存续记录）',
    brandPositioning: '待核验候选品牌',
    supportedRegions: [],
    lineInformation: '未知（待核验官方线路说明与协议支持）',
    supportedClients: ['待核验（重点测试 Clash Verge Rev / FlClash / Mihomo 订阅兼容性）'],
    features: ['已纳入 CLASH ZHISHI 统一品牌档案库与后续核验队列'],
    limitations: [
      '官网入口、真实套餐价格与节点地区尚未完成核验',
      '完成核验前标记为 noindex，不自动进入搜索引擎 Sitemap',
    ],
    suitableFor: ['关注该品牌并希望查阅后续核验进度的理性决策用户'],
    editorialAnalysis: `目前针对「${params.name}」的官网入口、有效套餐价格与 Mihomo 订阅兼容性仍处于待核实状态，待核验后开放索引与评分。`,
    faq: [
      {
        q: `为什么「${params.name}」暂未显示套餐价格？`,
        a: 'CLASH ZHISHI 坚持无来源不编造原则，仅对完成价格与入口核验的品牌展示报价与排名。',
      },
    ],
    officialSources: [
      {
        label: '官方入口与套餐页（待补充核验）',
        url: null,
        checkedAt: null,
        note: '等待核验',
      },
    ],
    verificationStatus: 'pending',
    lastVerifiedAt: null,
    updatedAt: TODAY,
  };
}

/**
 * 首批已完成实付月付报价、流量额度、优惠码与跳转入口核验的 6 家主力排名品牌（严格按 1–6 名排列）
 */
const VERIFIED_RANKED_BRANDS: AirportBrand[] = [
  {
    brandId: 'BR-101',
    name: '光年梯',
    englishName: 'Guangnianti',
    slug: 'guangnianti',
    logo: null,
    website: 'https://gnt001.gntvipaff.cc/#/?code=FRrxGbbY',
    registerUrl: 'https://gnt001.gntvipaff.cc/#/?code=FRrxGbbY',
    promotionUrl: 'https://gnt001.gntvipaff.cc/#/?code=FRrxGbbY',
    isFeaturedPartner: true,
    partnerDisclosure:
      '本页包含经披露的合作跳转入口与专属优惠码 GNT80。排名依据单价成本、月度流量实用度与整体选购容错率综合给出。',
    introduction:
      '光年梯在本期六家实录月付机场中综合排在第一位。打折前 18 元/月给到 120GB 每月重置流量，折合每 100GB 仅 15 元，叠加优惠码 GNT80 后入手门槛更低，对日常办公、查资料、配合 Clash Verge Rev / Mihomo 长期挂机都很友好。',
    operationHistory: '已完成本期实录核验（2026-12）',
    brandPositioning: '综合排名第 1 · 18元档 120GB 高性价比主力首选',
    supportedRegions: ['常用亚洲与欧美节点（以官网实时节点表为准）'],
    lineInformation: '支持标准 Clash / Mihomo 订阅导入，主打高性价比日常主力线路',
    supportedClients: ['Clash Verge Rev', 'FlClash', 'Mihomo Core', '主流 Clash 兼容客户端'],
    features: [
      '18 元/月（折前）即给到 120GB/月重置流量，六家中单位流量单价最低（¥15/100GB）',
      '专属优惠码 GNT80 可直接减免首单/套餐费用，试错成本极低',
      '120GB 档位刚好跨过“50–60GB 容易月中见底”的焦虑线，适合绝大多数人当主力',
    ],
    limitations: [
      '具体实时节点地区与高峰倍率仍建议首次先月付体验自家宽带实际延迟后再决定长周期续费',
    ],
    suitableFor: [
      '不想反复折腾、希望 20 元以内一步到位拿到百 G 以上流量的主力用户',
      '每天需要刷文档、用 AI 工具、偶尔看 1080P 视频的上班族与学生',
    ],
    editorialAnalysis:
      '把光年梯放在第一，逻辑其实特别朴素：同样是 18 元折前月付，极连云给 100GB，光年梯直接给到 120GB；而 15 元档那几家虽然便宜了 3 块钱，但流量直接腰斩到 50GB–60GB。多花 3 块钱换来翻倍还多的流量余量，再加上 GNT80 优惠码，绝大多数普通人闭眼选它最不容易踩流量不够用的坑。',
    faq: [
      {
        q: '光年梯的优惠码怎么用？',
        a: '通过上方跳转入口注册后，在下单结算页面输入优惠码 GNT80 即可按当期活动享受折扣（折前原价为 18 元/月 120GB）。',
      },
      {
        q: '为什么光年梯排在六家里的第一名？',
        a: '按折前原价算，光年梯每 100GB 只要 15 元，在 6 家中单价最划算，而且 120GB/月正好满足日常办公+AI+轻中度视频需求，综合容错率最高。',
      },
    ],
    officialSources: [
      {
        label: '光年梯官方注册与套餐入口（优惠码：GNT80）',
        url: 'https://gnt001.gntvipaff.cc/#/?code=FRrxGbbY',
        checkedAt: TODAY,
        note: '折前 18 元 / 月 120GB',
      },
    ],
    verificationStatus: 'verified',
    lastVerifiedAt: TODAY,
    updatedAt: TODAY,
  },
  {
    brandId: 'BR-102',
    name: '极连云',
    englishName: 'Jilianyun',
    slug: 'jilianyun',
    logo: null,
    website: 'https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW',
    registerUrl: 'https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW',
    promotionUrl: 'https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW',
    isFeaturedPartner: false,
    partnerDisclosure: '本页包含经披露的合作跳转入口与专属优惠码 JLY888。',
    introduction:
      '极连云综合排在第二位。打折前 18 元/月提供 100GB 每月重置流量，折合每 100GB 为 18 元，配合优惠码 JLY888 性价比依然非常能打，是光年梯之外最稳妥的 18 元百 G 档主力备选。',
    operationHistory: '已完成本期实录核验（2026-12）',
    brandPositioning: '综合排名第 2 · 18元档 100GB 均衡主力方案',
    supportedRegions: ['常用亚洲与欧美节点（以官网实时节点表为准）'],
    lineInformation: '标准 Clash / Mihomo 订阅兼容，定位均衡型日常主力',
    supportedClients: ['Clash Verge Rev', 'FlClash', 'Mihomo Core', '主流 Clash 兼容客户端'],
    features: [
      '18 元/月（折前）给足 100GB 每月重置流量，折合 ¥18/100GB，位列六家单价第二',
      '支持优惠码 JLY888，实际到手月费更亲民',
      '与光年梯价位一致，非常适合作为双主力互备或不同运营商宽带对比测试对象',
    ],
    limitations: [
      '同为 18 元折前档位，基础流量比排名第一的光年梯少 20GB，因此排在第二位',
    ],
    suitableFor: [
      '月消耗稳定在 60–100GB 之间的办公、编程与资料检索用户',
      '准备同时准备两家百 G 机场做主备切换的用户',
    ],
    editorialAnalysis:
      '极连云和光年梯属于同一梯队的“18元百G实用派”。如果你平时每个月流量刚好在 80–100GB 上下，或者所在地区宽带连极连云的延迟表现更顺手，用 JLY888 优惠码入手它完全不亏；只是单纯按账面额度对比，光年梯多给 20GB，所以极连云稳居第二。',
    faq: [
      {
        q: '极连云和光年梯同样 18 元，应该怎么选？',
        a: '按月流量额度看光年梯 120GB 多出 20GB；建议优先月付对比两家在自己本地宽带（电信/联通/移动）晚高峰的实际表现。',
      },
    ],
    officialSources: [
      {
        label: '极连云官方注册与套餐入口（优惠码：JLY888）',
        url: 'https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW',
        checkedAt: TODAY,
        note: '折前 18 元 / 月 100GB',
      },
    ],
    verificationStatus: 'verified',
    lastVerifiedAt: TODAY,
    updatedAt: TODAY,
  },
  {
    brandId: 'BR-103',
    name: '快狸',
    englishName: 'Kuaili',
    slug: 'kuaili',
    logo: null,
    website: 'https://aolaiyun01.kuailiaff.com/#/?code=AFR8PsiY',
    registerUrl: 'https://aolaiyun01.kuailiaff.com/#/?code=AFR8PsiY',
    promotionUrl: 'https://aolaiyun01.kuailiaff.com/#/?code=AFR8PsiY',
    isFeaturedPartner: false,
    partnerDisclosure: '本页包含经披露的合作跳转入口与专属优惠码 kl888。',
    introduction:
      '快狸在本期榜单排在第三位。打折前 15 元/月提供 50GB 每月重置流量，可使用优惠码 kl888，是 15 元入门档位里口碑与轻量化使用体验最靠前的选择，适合纯文字检索、AI 对话或备用线路。',
    operationHistory: '已完成本期实录核验（2026-12）',
    brandPositioning: '综合排名第 3 · 15元档 50GB 轻度入门优选',
    supportedRegions: ['常用热门地区节点（以官网实时节点表为准）'],
    lineInformation: '兼容 Clash / Mihomo 订阅，适合轻度日常与备用',
    supportedClients: ['Clash Verge Rev', 'FlClash', 'Mihomo Core'],
    features: [
      '15 元/月（折前）低门槛起步，配合优惠码 kl888 试错压力极小',
      '50GB 每月重置对纯查资料、收发邮件、用 AI 助手和手机日常挂机完全够用',
      '作为主力机场之外的第二条月付备份线非常轻便',
    ],
    limitations: [
      '折合每 100GB 原价为 30 元，单价性价比不如 18 元百 G 梯队',
      '如果经常看 1080P/4K 视频，50GB 额度会比较紧张',
    ],
    suitableFor: [
      '预算严格卡在 15 元以内、基本不看长视频的轻度用户',
      '需要低成本第二备用机场的用户',
    ],
    editorialAnalysis:
      '从第三名开始进入“15 元轻量门槛梯队”。快狸之所以排在同价位的速界和可信云前面，是因为它定位非常清晰：不靠虚高参数吸睛，就是给只需要 50GB 左右的轻度用户一个门槛低、拿来就能用的方案。但如果你每月会看不少视频，加 3 块钱上光年梯或极连云会划算得多。',
    faq: [
      {
        q: '快狸 50GB 流量一个月够不够用？',
        a: '如果开启 Clash 规则模式（国内直连），只用来查资料、写代码、刷网页和聊 AI，50GB 通常绰绰有余；但若每天看 1 小时以上高清视频则建议选 100GB 以上套餐。',
      },
    ],
    officialSources: [
      {
        label: '快狸官方注册与套餐入口（优惠码：kl888）',
        url: 'https://aolaiyun01.kuailiaff.com/#/?code=AFR8PsiY',
        checkedAt: TODAY,
        note: '折前 15 元 / 月 50GB',
      },
    ],
    verificationStatus: 'verified',
    lastVerifiedAt: TODAY,
    updatedAt: TODAY,
  },
  {
    brandId: 'BR-104',
    name: '速界',
    englishName: 'Sujie (SpeedWorld)',
    slug: 'sujie',
    logo: null,
    website: 'https://pygllc.speedworldaff.cc/#/?code=7s0EsI7w',
    registerUrl: 'https://pygllc.speedworldaff.cc/#/?code=7s0EsI7w',
    promotionUrl: 'https://pygllc.speedworldaff.cc/#/?code=7s0EsI7w',
    isFeaturedPartner: false,
    partnerDisclosure: '本页包含经披露的合作跳转入口与专属优惠码 sujie888。',
    introduction:
      '速界综合排在第四位。打折前 15 元/月提供 50GB 每月重置流量，配合优惠码 sujie888，与快狸同属 15 元轻度入门区间，适合作为低预算备选或在特定运营商环境下替代测试。',
    operationHistory: '已完成本期实录核验（2026-12）',
    brandPositioning: '综合排名第 4 · 15元档 50GB 轻量备选方案',
    supportedRegions: ['常用热门地区节点（以官网实时节点表为准）'],
    lineInformation: '兼容 Clash / Mihomo 订阅，适合轻度日常与备用',
    supportedClients: ['Clash Verge Rev', 'FlClash', 'Mihomo Core'],
    features: [
      '15 元/月（折前）起，搭配优惠码 sujie888 入手成本低',
      '按月重置 50GB 流量，适合轻度办公与移动端随身备用',
    ],
    limitations: [
      '每 100GB 折前单价 30 元，单位流量成本偏高，不适合大流量影音用户',
      '与快狸同规格同原价，在轻量梯队里略微靠后一位',
    ],
    suitableFor: [
      '预算 15 元档、想对比多家轻量机场实际连通性的用户',
      '低频查阅海外技术文档或收发邮件的用户',
    ],
    editorialAnalysis:
      '速界和快狸在账面配置上完全一致——都是折前 15 元/月 50GB。放在第四位并不是说它不能用，而是同规格总要分出主次顺序：如果你试过快狸觉得本地网络不够理想，速界就是最直接的同价位平替，用 sujie888 优惠码月付试水成本很低。',
    faq: [
      {
        q: '速界的优惠码是什么？',
        a: '结算时填写优惠码 sujie888 即可参与当期折扣（折前原价 15 元/月 50GB）。',
      },
    ],
    officialSources: [
      {
        label: '速界官方注册与套餐入口（优惠码：sujie888）',
        url: 'https://pygllc.speedworldaff.cc/#/?code=7s0EsI7w',
        checkedAt: TODAY,
        note: '折前 15 元 / 月 50GB',
      },
    ],
    verificationStatus: 'verified',
    lastVerifiedAt: TODAY,
    updatedAt: TODAY,
  },
  {
    brandId: 'BR-105',
    name: '边缘节点',
    englishName: 'EdgeNova',
    slug: 'bianyuan',
    logo: null,
    website: 'https://wep.edgenovaaff.com/#/?code=4wmwcLDL',
    registerUrl: 'https://wep.edgenovaaff.com/#/?code=4wmwcLDL',
    promotionUrl: 'https://wep.edgenovaaff.com/#/?code=4wmwcLDL',
    isFeaturedPartner: false,
    partnerDisclosure: '本页包含经披露的合作跳转入口与专属优惠码 xk808。',
    introduction:
      '边缘节点（EdgeNova）综合排在第五位。打折前 25 元/月提供 100GB 每月重置流量，支持优惠码 xk808。虽然给到了百 G 级别额度，但折前 25 元的定价在六家里最高，拉低了纯性价比排序。',
    operationHistory: '已完成本期实录核验（2026-12）',
    brandPositioning: '综合排名第 5 · 25元档 100GB 进阶备选',
    supportedRegions: ['常用海外节点（以官网实时节点表为准）'],
    lineInformation: '兼容 Clash / Mihomo 订阅，适合预算稍宽裕且需要差异化线路的用户',
    supportedClients: ['Clash Verge Rev', 'FlClash', 'Mihomo Core'],
    features: [
      '提供 100GB 每月重置额度，满足中度日常使用',
      '可使用优惠码 xk808 降低折前 25 元的起步门槛',
      '避开低价扎堆区间，适合想找不同上游线路做补充的用户',
    ],
    limitations: [
      '折前 25 元/100GB（¥25/100GB）明显贵于 18 元档的光年梯（120GB）与极连云（100GB）',
      '对于价格敏感型用户，性价比优势不够突出',
    ],
    suitableFor: [
      '预算在 25 元左右、愿意为差异化节点环境尝试备选服务的用户',
      '已经用过低价档想额外配一条不同上游线路的进阶玩家',
    ],
    editorialAnalysis:
      '边缘节点排到第五，核心原因就一句话：账面价格吃了亏。同样是 100GB 每月流量，极连云折前只要 18 元，光年梯 18 元甚至给到 120GB，边缘节点折前 25 元贵出了近 40%。所以除非你用了 xk808 折扣后实测它在你本地宽带表现特别惊艳，否则普通人优先看前两名会更理智。',
    faq: [
      {
        q: '边缘节点为什么比极连云贵 7 块钱却同样是 100GB？',
        a: '各家定价策略与上游成本不同。按纯账面单价看边缘节点确实偏贵，这也是它排在第五位的主要原因；建议先用优惠码 xk808 核算折后价，再按实际体验决定。',
      },
    ],
    officialSources: [
      {
        label: '边缘节点官方注册与套餐入口（优惠码：xk808）',
        url: 'https://wep.edgenovaaff.com/#/?code=4wmwcLDL',
        checkedAt: TODAY,
        note: '折前 25 元 / 月 100GB',
      },
    ],
    verificationStatus: 'verified',
    lastVerifiedAt: TODAY,
    updatedAt: TODAY,
  },
  {
    brandId: 'BR-106',
    name: '可信云',
    englishName: 'Kexinyun',
    slug: 'kexinyun',
    logo: null,
    website: 'https://everett7623.kosingaff.com//#/?code=4PQnpXx6',
    registerUrl: 'https://everett7623.kosingaff.com//#/?code=4PQnpXx6',
    promotionUrl: 'https://everett7623.kosingaff.com//#/?code=4PQnpXx6',
    isFeaturedPartner: false,
    partnerDisclosure: '本页包含经披露的合作跳转入口与专属优惠码 kxy80。',
    introduction:
      '可信云综合排在第六位。打折前 15 元/月提供 60GB 每月重置流量，配合优惠码 kxy80 使用。在 15 元档位里比 50GB 略多 10GB，适合作为轻度补位或低价尝鲜选项。',
    operationHistory: '已完成本期实录核验（2026-12）',
    brandPositioning: '综合排名第 6 · 15元档 60GB 轻度入门备选',
    supportedRegions: ['常用基础地区节点（以官网实时节点表为准）'],
    lineInformation: '兼容 Clash / Mihomo 订阅，适合轻度网页与备用场景',
    supportedClients: ['Clash Verge Rev', 'FlClash', 'Mihomo Core'],
    features: [
      '15 元/月（折前）给到 60GB，在 15 元档里比 50GB 多出 10GB 缓冲空间',
      '支持优惠码 kxy80，单月尝鲜成本很低',
    ],
    limitations: [
      '60GB 总量仍属于轻度区间，比 18 元 120GB 的光年梯整整少了一半流量',
      '综合推荐优先级位于本期六家末位，更适合作为补充备选而非首选主力',
    ],
    suitableFor: [
      '每月流量消耗在 30–60GB 之间、追求 15 元低月费尝鲜的用户',
      '需要一条便宜备用订阅以防主力维护的用户',
    ],
    editorialAnalysis:
      '可信云 15 元给 60GB，按单价算（¥25/100GB）其实比 15 元 50GB 略好一丢丢，但放在六家综合榜里依然排在第六：一方面它离 18 元百 G 档的实用体验差距明显，另一方面在 15 元档里综合优先度落后于快狸和速界。如果你就想花十几块钱买个 60GB 备用，用 kxy80 拿一个月试试没问题，但不建议当重度主力。',
    faq: [
      {
        q: '可信云 15 元 60GB 比快狸多 10GB，为什么排在第六？',
        a: '综合排名不仅看纸面多出的 10GB，还结合了定位清晰度、整体推荐优先级与主力适配度。60GB 依然属于轻度档位，综合考量后排在第六作为低价补充选项。',
      },
    ],
    officialSources: [
      {
        label: '可信云官方注册与套餐入口（优惠码：kxy80）',
        url: 'https://everett7623.kosingaff.com//#/?code=4PQnpXx6',
        checkedAt: TODAY,
        note: '折前 15 元 / 月 60GB',
      },
    ],
    verificationStatus: 'verified',
    lastVerifiedAt: TODAY,
    updatedAt: TODAY,
  },
];

/**
 * 其余 18 家待核验候选品牌登记表（保持 honest pending，未核验前不编造价格）
 */
const CANDIDATE_BRANDS: AirportBrand[] = [
  createCandidateBrand({ brandId: 'BR-001', name: '光速云', englishName: 'Guangsuyun', slug: 'guangsuyun' }),
  createCandidateBrand({ brandId: 'BR-002', name: '宇宙云', englishName: 'Yuzhouyun', slug: 'yuzhouyun' }),
  createCandidateBrand({ brandId: 'BR-003', name: '飞猫云', englishName: 'Feimaoyun', slug: 'feimaoyun' }),
  createCandidateBrand({ brandId: 'BR-004', name: '暮光网络', englishName: 'Muguang Network', slug: 'muguang' }),
  createCandidateBrand({ brandId: 'BR-005', name: '微风加速', englishName: 'Weifeng', slug: 'weifeng' }),
  createCandidateBrand({ brandId: 'BR-006', name: '大佬云', englishName: 'Dalaoyun', slug: 'dalaoyun' }),
  createCandidateBrand({ brandId: 'BR-007', name: '二猫云', englishName: 'Ermaoyun', slug: 'ermaoyun' }),
  createCandidateBrand({ brandId: 'BR-008', name: '星岛梦', englishName: 'Xingdaomeng', slug: 'xingdaomeng' }),
  createCandidateBrand({ brandId: 'BR-009', name: 'SOGO 云', englishName: 'SOGO Cloud', slug: 'sogoyun' }),
  createCandidateBrand({ brandId: 'BR-010', name: '灯塔加速', englishName: 'Dengta', slug: 'dengta' }),
  createCandidateBrand({ brandId: 'BR-011', name: '无忧链接', englishName: 'Wuyou Link', slug: 'wuyou' }),
  createCandidateBrand({ brandId: 'BR-012', name: '梯子云', englishName: 'Tiziyun', slug: 'tiziyun' }),
  createCandidateBrand({ brandId: 'BR-013', name: '速网云', englishName: 'Suwangyun', slug: 'suwangyun' }),
  createCandidateBrand({ brandId: 'BR-014', name: '飞V', englishName: 'FeiV', slug: 'feiv' }),
  createCandidateBrand({ brandId: 'BR-015', name: '灵动云', englishName: 'Lingdongyun', slug: 'lingdongyun' }),
  createCandidateBrand({ brandId: 'BR-016', name: '浪网', englishName: 'Langwang', slug: 'langwang' }),
  createCandidateBrand({ brandId: 'BR-017', name: 'Firefly', englishName: 'Firefly', slug: 'firefly' }),
  createCandidateBrand({ brandId: 'BR-018', name: '隐形人', englishName: 'Yinxingren', slug: 'yinxingren' }),
];

export const AIRPORT_BRANDS: AirportBrand[] = [...VERIFIED_RANKED_BRANDS, ...CANDIDATE_BRANDS];

export function getBrandBySlug(slug: string): AirportBrand | undefined {
  return AIRPORT_BRANDS.find((b) => b.slug === slug);
}

export function getBrandById(brandId: string): AirportBrand | undefined {
  return AIRPORT_BRANDS.find((b) => b.brandId === brandId);
}

export function getFeaturedPartnerBrand(): AirportBrand | undefined {
  return AIRPORT_BRANDS.find((b) => b.isFeaturedPartner);
}

export function getVerifiedBrands(): AirportBrand[] {
  return AIRPORT_BRANDS.filter((b) => b.verificationStatus === 'verified');
}
