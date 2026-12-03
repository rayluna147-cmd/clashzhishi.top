export type VerificationStatus = 'verified' | 'partial' | 'pending' | 'needs_identity_check' | 'delisted';

export type BillingCycle =
  | 'monthly'
  | 'quarterly'
  | 'semi_annual'
  | 'annual'
  | 'one_time'
  | 'non_expiring'
  | 'other';

export interface OfficialSource {
  label: string;
  url: string | null;
  checkedAt: string | null;
  note?: string;
}

export interface AirportBrand {
  brandId: string;
  name: string;
  englishName: string;
  slug: string;
  logo: string | null;
  website: string | null;
  registerUrl: string | null;
  promotionUrl: string | null;
  isFeaturedPartner?: boolean;
  partnerDisclosure?: string;
  introduction: string;
  operationHistory: string;
  brandPositioning: string;
  supportedRegions: string[];
  lineInformation: string;
  supportedClients: string[];
  features: string[];
  limitations: string[];
  suitableFor: string[];
  editorialAnalysis: string;
  faq: { q: string; a: string }[];
  officialSources: OfficialSource[];
  verificationStatus: VerificationStatus;
  lastVerifiedAt: string | null;
  updatedAt: string;
}

export interface HistoricalPriceRecord {
  recordedAt: string;
  price: number;
  currency: string;
  note?: string;
}

export interface AirportPlan {
  planId: string;
  brandId: string;
  planName: string;
  billingCycle: BillingCycle;
  /** 实付总价（元人民币） */
  price: number;
  currency: 'CNY' | 'USD';
  /** 仅适用于周期重置型套餐（月付/季付/半年付/年付）的每月重置流量（GB） */
  monthlyTraffic: number | null;
  /** 仅适用于一次性/不限时套餐的总流量额度（GB） */
  totalTraffic: number | null;
  trafficReset: 'monthly' | 'none' | 'custom';
  validity: string;
  deviceLimit: string;
  features: string[];
  discountCode: string | null;
  discountConditions: string | null;
  originalDescription: string;
  source: string;
  verificationStatus: VerificationStatus;
  priceHistory: HistoricalPriceRecord[];
  updatedAt: string;
}

export interface RankingDimensionScore {
  label: string;
  value: number | null; // null = 未知 / 待核验，禁止自动赋高分
  evidence: string;
}

export interface RankingEntry {
  brandId: string;
  category:
    | 'overall'
    | 'value'
    | 'monthly'
    | 'annual'
    | 'one_time'
    | 'high_traffic'
    | 'low_budget'
    | 'clash_compat';
  rank: number | null;
  overallScore: number | null;
  dimensions: RankingDimensionScore[];
  summary: string;
  updatedAt: string;
}
