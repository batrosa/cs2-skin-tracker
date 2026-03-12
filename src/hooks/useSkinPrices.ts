import { useEffect, useRef } from 'react';
import { fetchBatchPrices } from '../api/steamProxy';
import { usePriceHistoryStore } from '../store/usePriceHistoryStore';
import skinsData from '../data/skins.json';
import type { SkinData } from '../types';
import { BATCH_SIZE, PRICE_POLL_INTERVAL_MS } from '../utils/constants';

const allSkins = skinsData as SkinData[];
const TOTAL_BATCHES = Math.ceil(allSkins.length / BATCH_SIZE);

function getBatch(batchIndex: number): SkinData[] {
  const start = batchIndex * BATCH_SIZE;
  return allSkins.slice(start, start + BATCH_SIZE);
}

export function useSkinPrices() {
  const batchRef = useRef(0);
  const fetchingRef = useRef(false);

  useEffect(() => {
    const { setLivePrice, addSnapshot, setIsLive } = usePriceHistoryStore.getState();

    async function fetchCurrentBatch() {
      if (fetchingRef.current) return;
      fetchingRef.current = true;

      const batch = getBatch(batchRef.current);
      let anySuccess = false;

      try {
        await fetchBatchPrices(batch, (skinId, lowest, median, volume) => {
          setLivePrice(skinId, lowest, median, volume);
          if (lowest !== null) {
            addSnapshot(skinId, lowest);
            anySuccess = true;
          }
        });
        if (anySuccess) setIsLive(true);
      } catch {
        // batch failed — will retry next interval
      } finally {
        fetchingRef.current = false;
        batchRef.current = (batchRef.current + 1) % TOTAL_BATCHES;
      }
    }

    fetchCurrentBatch();
    const interval = setInterval(fetchCurrentBatch, PRICE_POLL_INTERVAL_MS);

    return () => clearInterval(interval);
  }, []);
}
