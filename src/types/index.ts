export type ProductCategory =
  | 'baijiu'
  | 'whisky'
  | 'wine'
  | 'cigar'
  | 'tobacco'
  | 'accessory';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  brand: string;
  origin: string;
  specs: Record<string, string>;
  flavorTags: string[];
  giftTags: string[];
  priceDisplayMode: 'inquiry' | 'reference';
  referencePrice: number | null;
  inquiryText: string;
  image: string;
  accentColor?: string;
  bottleStyle?: string;
  ownerNote: string;
  featured: boolean;
  disablePoster?: boolean;
  series?: string;
  isSeriesOverview?: boolean;
  giftBox?: boolean;
}

export interface StoreConfig {
  storeName: string;
  storeSubtitle: string;
  slogan: string;
  region: string;
  businessHours: string;
  complianceNotice: string;
  disclaimer: string;
  contacts: {
    wechatId: string;
    wechatQrImage: string;
    wecomUrl: string;
    whatsappNumber: string;
    phone: string;
  };
  map: {
    amapUrl: string;
    baiduUrl: string;
  };
}

export interface GuideSection {
  id: string;
  title: string;
  tag: string;
  summary: string;
  items: { label: string; detail: string }[];
}

export interface InquiryItem {
  product: Product;
  quantity: number;
}

export const CATEGORY_LABELS: Record<ProductCategory | 'all', string> = {
  all: '全部',
  baijiu: '白酒',
  whisky: '威士忌 / 洋酒',
  wine: '葡萄酒',
  cigar: '雪茄',
  tobacco: '典藏礼盒',
  accessory: '配件 / 礼盒',
};

