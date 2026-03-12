import { motion, AnimatePresence } from 'framer-motion';
import { formatPrice, getPriceChangePercent } from '../../utils/formatPrice';
import type { PriceData } from '../../types';

interface PriceTagProps {
  price: PriceData;
  previousPrice: number | null;
  compact?: boolean;
}

export function PriceTag({ price, previousPrice, compact }: PriceTagProps) {
  const current = price.lowestPrice;
  const change = getPriceChangePercent(current, previousPrice);

  return (
    <div className={`flex items-baseline gap-2 ${compact ? '' : 'flex-wrap'}`}>
      <AnimatePresence mode="popLayout">
        <motion.span
          key={current}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          className={`font-mono font-semibold ${compact ? 'text-sm' : 'text-lg'} text-white`}
        >
          {formatPrice(current)}
        </motion.span>
      </AnimatePresence>

      {change !== null && Math.abs(change) > 0.01 && (
        <span
          className={`text-xs font-medium ${
            change > 0 ? 'text-green-400' : 'text-red-400'
          }`}
        >
          {change > 0 ? '\u25B2' : '\u25BC'} {Math.abs(change).toFixed(1)}%
        </span>
      )}

      {!compact && (
        <span className="text-[10px] text-gray-500">
          {price.source === 'steam' ? 'Steam' : 'seed'}
        </span>
      )}
    </div>
  );
}
