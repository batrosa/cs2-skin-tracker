export type SkinCategory = 'knife' | 'rifle' | 'pistol' | 'glove' | 'sniper';

export type WearCondition =
  | 'Factory New'
  | 'Minimal Wear'
  | 'Field-Tested'
  | 'Well-Worn'
  | 'Battle-Scarred';

export interface SkinRarity {
  name: string;
  color: string;
}

export interface SkinData {
  id: string;
  name: string;
  marketHashName: string;
  description: string;
  category: SkinCategory;
  rarity: SkinRarity;
  wear: WearCondition;
  stattrak: boolean;
  image: string;
  seedPrice: number;
}

export interface PriceData {
  lowestPrice: number | null;
  medianPrice: number | null;
  volume: number | null;
  lastUpdated: number;
  source: 'steam' | 'seed' | 'cached';
}

export interface SteamPriceResponse {
  success: boolean;
  lowest_price?: string;
  median_price?: string;
  volume?: string;
}

export interface SkinWithPrice extends SkinData {
  price: PriceData;
  previousPrice: number | null;
  priceHistory: PriceSnapshot[];
  rank: number;
}

export interface PriceSnapshot {
  timestamp: number;
  price: number;
}

export type SortField = 'price-desc' | 'price-asc' | 'name-asc' | 'name-desc' | 'rarity';
export type CategoryFilterValue = 'all' | SkinCategory;
