import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { useSkinData } from '../../hooks/useSkinData';
import { PriceTag } from './PriceTag';
import { RarityBadge } from './RarityBadge';
import { PriceHistoryChart } from '../charts/PriceHistoryChart';
import { formatPrice } from '../../utils/formatPrice';
import { CATEGORY_LABELS } from '../../utils/constants';

export function SkinDetailModal() {
  const { selectedSkinId, isModalOpen, closeSkinDetail } = useAppStore();
  const skins = useSkinData();
  const skin = skins.find((s) => s.id === selectedSkinId);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSkinDetail();
    };
    if (isModalOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [isModalOpen, closeSkinDetail]);

  return (
    <AnimatePresence>
      {isModalOpen && skin && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={closeSkinDetail}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#2a2a3a] bg-[#12121a]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Rarity bar */}
            <div
              className="h-1 w-full"
              style={{ backgroundColor: skin.rarity.color }}
            />

            {/* Close button */}
            <div className="flex justify-end p-4 pb-0">
              <button
                onClick={closeSkinDetail}
                className="rounded-lg bg-[#1a1a25] p-2 text-gray-400 transition-colors hover:bg-[#22222f] hover:text-white"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Image */}
            <div className="flex justify-center px-8 py-4">
              <img
                src={skin.image}
                alt={skin.name}
                className="h-[180px] w-auto object-contain drop-shadow-2xl"
              />
            </div>

            {/* Details */}
            <div className="space-y-4 px-6 pb-6">
              <div>
                <h2 className="text-xl font-bold text-white">{skin.name}</h2>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <RarityBadge name={skin.rarity.name} color={skin.rarity.color} />
                  <span className="text-xs text-gray-500">{skin.wear}</span>
                  <span className="text-xs text-gray-500">{CATEGORY_LABELS[skin.category]}</span>
                  {skin.stattrak && (
                    <span className="rounded bg-orange-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-orange-400">
                      StatTrak
                    </span>
                  )}
                </div>
              </div>

              <p className="text-sm leading-relaxed text-gray-400">
                {skin.description}
              </p>

              <div className="rounded-xl bg-[#0a0a0f] p-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-300">Цена</span>
                  <span className="text-xs text-gray-500">#{skin.rank} в рейтинге</span>
                </div>
                <PriceTag price={skin.price} previousPrice={skin.previousPrice} />

                {(skin.price.medianPrice || skin.price.volume) && (
                  <div className="mt-3 flex gap-6 border-t border-[#1e1e2e] pt-3 text-xs text-gray-500">
                    {skin.price.medianPrice && (
                      <div>
                        Медиана: <span className="text-gray-300">{formatPrice(skin.price.medianPrice)}</span>
                      </div>
                    )}
                    {skin.price.volume !== null && (
                      <div>
                        Объём 24ч: <span className="text-gray-300">{skin.price.volume}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Chart */}
              <div className="rounded-xl bg-[#0a0a0f] p-4">
                <h3 className="mb-3 text-sm font-medium text-gray-300">
                  История цен (за сессию)
                </h3>
                <PriceHistoryChart skinId={skin.id} rarityColor={skin.rarity.color} />
              </div>

              {/* Steam Market link */}
              <a
                href={`https://steamcommunity.com/market/listings/730/${encodeURIComponent(skin.marketHashName)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-lg border border-[#2a2a3a] bg-[#1a1a25] px-4 py-3 text-center text-sm text-gray-300 transition-colors hover:border-[#de9b35] hover:text-[#de9b35]"
              >
                Открыть на Steam Market
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
