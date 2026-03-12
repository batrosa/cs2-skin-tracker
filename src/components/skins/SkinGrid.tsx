import { AnimatePresence } from 'framer-motion';
import type { SkinWithPrice } from '../../types';
import { SkinCard } from './SkinCard';

interface SkinGridProps {
  skins: SkinWithPrice[];
}

export function SkinGrid({ skins }: SkinGridProps) {
  if (skins.length === 0) {
    return (
      <div className="py-20 text-center text-gray-500">
        Ничего не найдено. Попробуйте изменить фильтры.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <AnimatePresence mode="popLayout">
        {skins.map((skin) => (
          <SkinCard key={skin.id} skin={skin} />
        ))}
      </AnimatePresence>
    </div>
  );
}
