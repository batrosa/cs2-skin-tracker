import { create } from 'zustand';
import type { PriceSnapshot } from '../types';
import { MAX_PRICE_HISTORY } from '../utils/constants';

interface PriceHistoryState {
  history: Record<string, PriceSnapshot[]>;
  currentBatch: number;
  livePrices: Record<string, { lowestPrice: number | null; medianPrice: number | null; volume: number | null; lastUpdated: number }>;
  isLive: boolean;

  addSnapshot: (skinId: string, price: number) => void;
  rotateBatch: () => void;
  setLivePrice: (skinId: string, lowest: number | null, median: number | null, volume: number | null) => void;
  setIsLive: (live: boolean) => void;
}

export const usePriceHistoryStore = create<PriceHistoryState>((set) => ({
  history: {},
  currentBatch: 0,
  livePrices: {},
  isLive: false,

  addSnapshot: (skinId, price) =>
    set((state) => {
      const existing = state.history[skinId] || [];
      const snapshot: PriceSnapshot = { timestamp: Date.now(), price };
      const updated = [...existing, snapshot].slice(-MAX_PRICE_HISTORY);
      return { history: { ...state.history, [skinId]: updated } };
    }),

  rotateBatch: () =>
    set((state) => ({
      currentBatch: (state.currentBatch + 1) % 3,
    })),

  setLivePrice: (skinId, lowest, median, volume) =>
    set((state) => ({
      livePrices: {
        ...state.livePrices,
        [skinId]: { lowestPrice: lowest, medianPrice: median, volume, lastUpdated: Date.now() },
      },
    })),

  setIsLive: (live) => set({ isLive: live }),
}));
