import type { SkinData, SteamPriceResponse } from '../types';
import { parseSteamPrice } from '../utils/formatPrice';
import {
  STEAM_PROXY_BASE_URL,
  STEAM_MARKET_URL,
  APP_ID,
  CURRENCY,
  INTRA_REQUEST_DELAY_MS,
} from '../utils/constants';

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function fetchSkinPrice(
  marketHashName: string,
): Promise<{ lowest: number | null; median: number | null; volume: number | null }> {
  const steamUrl = `${STEAM_MARKET_URL}?appid=${APP_ID}&currency=${CURRENCY}&market_hash_name=${encodeURIComponent(marketHashName)}`;
  const proxyUrl = `${STEAM_PROXY_BASE_URL}${encodeURIComponent(steamUrl)}`;

  const response = await fetch(proxyUrl);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);

  const data: SteamPriceResponse = await response.json();
  if (!data.success) throw new Error('Steam API returned success: false');

  return {
    lowest: parseSteamPrice(data.lowest_price),
    median: parseSteamPrice(data.median_price),
    volume: data.volume ? parseInt(data.volume.replace(/,/g, ''), 10) : null,
  };
}

export async function fetchBatchPrices(
  skins: SkinData[],
  onPriceReceived: (skinId: string, lowest: number | null, median: number | null, volume: number | null) => void,
): Promise<void> {
  for (let i = 0; i < skins.length; i++) {
    try {
      const result = await fetchSkinPrice(skins[i].marketHashName);
      onPriceReceived(skins[i].id, result.lowest, result.median, result.volume);
    } catch {
      // Skip failed requests silently — seed price will be used
    }

    if (i < skins.length - 1) {
      await delay(INTRA_REQUEST_DELAY_MS);
    }
  }
}
