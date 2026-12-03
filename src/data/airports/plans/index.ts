import type { AirportPlan, BillingCycle } from '../types';

const TODAY = '2026-12-03';

/**
 * 机场套餐统一数据库（已核验实录 6 家主力月付套餐，按排名 1–6 顺序维护）
 * 价格均为官方打折前标价，优惠码单独列明，严禁混淆折前/折后或月付/一次性口径。
 */
export const AIRPORT_PLANS: AirportPlan[] = [
  {
    planId: 'PL-BR101-M1',
    brandId: 'BR-101',
    planName: '光年梯 · 120G 月付基础版（折前价）',
    billingCycle: 'monthly',
    price: 18,
    currency: 'CNY',
    monthlyTraffic: 120,
    totalTraffic: null,
    trafficReset: 'monthly',
    validity: '30天（每月重置）',
    deviceLimit: '以官网实时条款为准',
    features: ['每月重置 120GB', '六家单价最低（折前 ¥15/100GB）', '支持优惠码 GNT80'],
    discountCode: 'GNT80',
    discountConditions: '下单结算页面输入优惠码 GNT80 享当期折扣',
    originalDescription: '打折前 18 元/月，每月 120GB 重置流量。',
    source: 'https://gnt001.gntvipaff.cc/#/?code=FRrxGbbY',
    verificationStatus: 'verified',
    priceHistory: [{ recordedAt: TODAY, price: 18, currency: 'CNY', note: '折前原价记录，优惠码 GNT80' }],
    updatedAt: TODAY,
  },
  {
    planId: 'PL-BR102-M1',
    brandId: 'BR-102',
    planName: '极连云 · 100G 月付基础版（折前价）',
    billingCycle: 'monthly',
    price: 18,
    currency: 'CNY',
    monthlyTraffic: 100,
    totalTraffic: null,
    trafficReset: 'monthly',
    validity: '30天（每月重置）',
    deviceLimit: '以官网实时条款为准',
    features: ['每月重置 100GB', '折前 ¥18/100GB 均衡主力', '支持优惠码 JLY888'],
    discountCode: 'JLY888',
    discountConditions: '下单结算页面输入优惠码 JLY888 享当期折扣',
    originalDescription: '打折前 18 元/月，每月 100GB 重置流量。',
    source: 'https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW',
    verificationStatus: 'verified',
    priceHistory: [{ recordedAt: TODAY, price: 18, currency: 'CNY', note: '折前原价记录，优惠码 JLY888' }],
    updatedAt: TODAY,
  },
  {
    planId: 'PL-BR103-M1',
    brandId: 'BR-103',
    planName: '快狸 · 50G 月付轻量版（折前价）',
    billingCycle: 'monthly',
    price: 15,
    currency: 'CNY',
    monthlyTraffic: 50,
    totalTraffic: null,
    trafficReset: 'monthly',
    validity: '30天（每月重置）',
    deviceLimit: '以官网实时条款为准',
    features: ['每月重置 50GB', '15 元低门槛起步', '支持优惠码 kl888'],
    discountCode: 'kl888',
    discountConditions: '下单结算页面输入优惠码 kl888 享当期折扣',
    originalDescription: '打折前 15 元/月，每月 50GB 重置流量。',
    source: 'https://aolaiyun01.kuailiaff.com/#/?code=AFR8PsiY',
    verificationStatus: 'verified',
    priceHistory: [{ recordedAt: TODAY, price: 15, currency: 'CNY', note: '折前原价记录，优惠码 kl888' }],
    updatedAt: TODAY,
  },
  {
    planId: 'PL-BR104-M1',
    brandId: 'BR-104',
    planName: '速界 · 50G 月付轻量版（折前价）',
    billingCycle: 'monthly',
    price: 15,
    currency: 'CNY',
    monthlyTraffic: 50,
    totalTraffic: null,
    trafficReset: 'monthly',
    validity: '30天（每月重置）',
    deviceLimit: '以官网实时条款为准',
    features: ['每月重置 50GB', '15 元轻度入门平替', '支持优惠码 sujie888'],
    discountCode: 'sujie888',
    discountConditions: '下单结算页面输入优惠码 sujie888 享当期折扣',
    originalDescription: '打折前 15 元/月，每月 50GB 重置流量。',
    source: 'https://pygllc.speedworldaff.cc/#/?code=7s0EsI7w',
    verificationStatus: 'verified',
    priceHistory: [{ recordedAt: TODAY, price: 15, currency: 'CNY', note: '折前原价记录，优惠码 sujie888' }],
    updatedAt: TODAY,
  },
  {
    planId: 'PL-BR105-M1',
    brandId: 'BR-105',
    planName: '边缘节点 · 100G 月付标准版（折前价）',
    billingCycle: 'monthly',
    price: 25,
    currency: 'CNY',
    monthlyTraffic: 100,
    totalTraffic: null,
    trafficReset: 'monthly',
    validity: '30天（每月重置）',
    deviceLimit: '以官网实时条款为准',
    features: ['每月重置 100GB', '25 元档差异化备选', '支持优惠码 xk808'],
    discountCode: 'xk808',
    discountConditions: '下单结算页面输入优惠码 xk808 享当期折扣',
    originalDescription: '打折前 25 元/月，每月 100GB 重置流量。',
    source: 'https://wep.edgenovaaff.com/#/?code=4wmwcLDL',
    verificationStatus: 'verified',
    priceHistory: [{ recordedAt: TODAY, price: 25, currency: 'CNY', note: '折前原价记录，优惠码 xk808' }],
    updatedAt: TODAY,
  },
  {
    planId: 'PL-BR106-M1',
    brandId: 'BR-106',
    planName: '可信云 · 60G 月付入门版（折前价）',
    billingCycle: 'monthly',
    price: 15,
    currency: 'CNY',
    monthlyTraffic: 60,
    totalTraffic: null,
    trafficReset: 'monthly',
    validity: '30天（每月重置）',
    deviceLimit: '以官网实时条款为准',
    features: ['每月重置 60GB', '15 元档多 10GB 缓冲', '支持优惠码 kxy80'],
    discountCode: 'kxy80',
    discountConditions: '下单结算页面输入优惠码 kxy80 享当期折扣',
    originalDescription: '打折前 15 元/月，每月 60GB 重置流量。',
    source: 'https://everett7623.kosingaff.com//#/?code=4PQnpXx6',
    verificationStatus: 'verified',
    priceHistory: [{ recordedAt: TODAY, price: 15, currency: 'CNY', note: '折前原价记录，优惠码 kxy80' }],
    updatedAt: TODAY,
  },
];

export const BILLING_CYCLE_LABELS: Record<BillingCycle, string> = {
  monthly: '月付（每月重置）',
  quarterly: '季付（每月重置）',
  semi_annual: '半年付（每月重置）',
  annual: '年付（每月重置）',
  one_time: '一次性流量包（有限期）',
  non_expiring: '不限时流量包',
  other: '其他周期',
};

export const BILLING_CYCLE_MONTHS: Partial<Record<BillingCycle, number>> = {
  monthly: 1,
  quarterly: 3,
  semi_annual: 6,
  annual: 12,
};

export function calculateMonthlyAveragePrice(plan: Pick<AirportPlan, 'billingCycle' | 'price'>): number | null {
  const months = BILLING_CYCLE_MONTHS[plan.billingCycle];
  if (!months) return null;
  return Number((plan.price / months).toFixed(2));
}

export function calculatePricePer100GB(
  plan: Pick<AirportPlan, 'billingCycle' | 'price' | 'monthlyTraffic' | 'totalTraffic'>
): { unitPrice: number | null; basis: 'monthly_reset' | 'one_time_total' | 'unknown' } {
  const months = BILLING_CYCLE_MONTHS[plan.billingCycle];
  if (months && plan.monthlyTraffic && plan.monthlyTraffic > 0) {
    const monthlyAvg = plan.price / months;
    return {
      unitPrice: Number(((monthlyAvg / plan.monthlyTraffic) * 100).toFixed(2)),
      basis: 'monthly_reset',
    };
  }
  if ((plan.billingCycle === 'one_time' || plan.billingCycle === 'non_expiring') && plan.totalTraffic && plan.totalTraffic > 0) {
    return {
      unitPrice: Number(((plan.price / plan.totalTraffic) * 100).toFixed(2)),
      basis: 'one_time_total',
    };
  }
  return { unitPrice: null, basis: 'unknown' };
}

export function getPlansByBrandId(brandId: string): AirportPlan[] {
  return AIRPORT_PLANS.filter((p) => p.brandId === brandId);
}

export function findDuplicatePlans(plans: AirportPlan[]): string[] {
  const seen = new Set<string>();
  const dupes: string[] = [];
  for (const p of plans) {
    const key = `${p.brandId}::${p.planName.trim().toLowerCase()}::${p.billingCycle}::${p.price}`;
    if (seen.has(key)) {
      dupes.push(p.planId);
    }
    seen.add(key);
  }
  return dupes;
}
