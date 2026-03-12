import { useMemo } from 'react';
import skinsData from '../data/skins.json';
import { usePriceHistoryStore } from '../store/usePriceHistoryStore';
import type { SkinData, SkinWithPrice } from '../types';

const allSkins = skinsData as SkinData[];

export function useSkinData(): SkinWithPrice[] {
  const livePrices = usePriceHistoryStore((s) => s.livePrices);
  const history = usePriceHistoryStore((s) => s.history);

  return useMemo(() => {
    const withPrices: SkinWithPrice[] = allSkins.map((skin, index) => {
      const live = livePrices[skin.id];
      const priceHistory = history[skin.id] || [];
      const previousSnapshot = priceHistory.length >= 2 ? priceHistory[priceHistory.length - 2] : null;

      return {
        ...skin,
        price: {
          lowestPrice: live?.lowestPrice ?? skin.seedPrice,
          medianPrice: live?.medianPrice ?? null,
          volume: live?.volume ?? null,
          lastUpdated: live?.lastUpdated ?? Date.now(),
          source: live ? 'steam' as const : 'seed' as const,
        },
        previousPrice: previousSnapshot?.price ?? null,
        priceHistory,
        rank: index + 1,
      };
    });

    withPrices.sort((a, b) => (b.price.lowestPrice ?? 0) - (a.price.lowestPrice ?? 0));
    withPrices.forEach((skin, i) => {
      skin.rank = i + 1;
    });

    return withPrices;
  }, [livePrices, history]);
}
