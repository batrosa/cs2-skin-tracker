import { motion } from 'framer-motion';
import type { SkinWithPrice } from '../../types';
import { RarityBadge } from './RarityBadge';
import { PriceTag } from './PriceTag';
import { useAppStore } from '../../store/useAppStore';
import { CATEGORY_LABELS } from '../../utils/constants';

interface SkinCardProps {
  skin: SkinWithPrice;
}

export function SkinCard({ skin }: SkinCardProps) {
  const openSkinDetail = useAppStore((s) => s.openSkinDetail);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      onClick={() => openSkinDetail(skin.id)}
      className="group relative cursor-pointer overflow-hidden rounded-xl border border-[#1e1e2e] bg-[#12121a] transition-all duration-300 hover:border-[color:var(--rarity-color)] hover:shadow-lg"
      style={{
        '--rarity-color': `${skin.rarity.color}60`,
        boxShadow: 'none',
      } as React.CSSProperties}
    >
      {/* Rank badge */}
      <div className="absolute top-3 left-3 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-xs font-bold text-gray-300">
        #{skin.rank}
      </div>

      {/* Rarity top bar */}
      <div
        className="h-0.5 w-full"
        style={{ backgroundColor: skin.rarity.color }}
      />

      {/* Image */}
      <div className="flex items-center justify-center bg-gradient-to-b from-[#1a1a25] to-[#12121a] px-4 py-6">
        <img
          src={skin.image}
          alt={skin.name}
          className="h-[120px] w-auto object-contain drop-shadow-lg transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
          onError={(e) => {
            (e.target as HTMLImageElement).style.opacity = '0.3';
          }}
        />
      </div>

      {/* Info */}
      <div className="space-y-2 p-4 pt-0">
        <div className="flex items-start justify-between gap-2">
          <h3 className="truncate text-sm font-semibold text-gray-100" title={skin.name}>
            {skin.name}
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <RarityBadge name={skin.rarity.name} color={skin.rarity.color} />
          {skin.stattrak && (
            <span className="rounded bg-orange-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-orange-400">
              ST
            </span>
          )}
        </div>

        <div className="flex items-center justify-between text-[11px] text-gray-500">
          <span>{skin.wear}</span>
          <span>{CATEGORY_LABELS[skin.category]}</span>
        </div>

        <div className="border-t border-[#1e1e2e] pt-2">
          <PriceTag price={skin.price} previousPrice={skin.previousPrice} />
        </div>

        {skin.price.volume !== null && (
          <div className="text-[10px] text-gray-500">
            Объём 24ч: {skin.price.volume}
          </div>
        )}
      </div>
    </motion.div>
  );
}
