export const STEAM_PROXY_BASE_URL = 'https://corsproxy.io/?';
export const STEAM_MARKET_URL = 'https://steamcommunity.com/market/priceoverview/';
export const APP_ID = 730;
export const CURRENCY = 1; // USD

export const BATCH_SIZE = 10;
export const INTRA_REQUEST_DELAY_MS = 3000;
export const PRICE_POLL_INTERVAL_MS = 30_000;
export const MAX_PRICE_HISTORY = 100;

export const RARITY_COLORS: Record<string, string> = {
  'Consumer Grade': '#b0c3d9',
  'Industrial Grade': '#5e98d9',
  'Mil-Spec': '#4b69ff',
  'Restricted': '#8847ff',
  'Classified': '#d32ce6',
  'Covert': '#eb4b4b',
  'Extraordinary': '#e4ae39',
  'Contraband': '#e4ae39',
};

export const CATEGORY_LABELS: Record<string, string> = {
  all: 'Все',
  knife: 'Ножи',
  rifle: 'Винтовки',
  sniper: 'Снайперские',
  glove: 'Перчатки',
  pistol: 'Пистолеты',
};
