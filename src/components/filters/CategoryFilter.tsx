import { useAppStore } from '../../store/useAppStore';
import { CATEGORY_LABELS } from '../../utils/constants';
import type { CategoryFilterValue } from '../../types';

const categories: CategoryFilterValue[] = ['all', 'knife', 'rifle', 'sniper', 'glove', 'pistol'];

export function CategoryFilter() {
  const { activeCategory, setCategory } = useAppStore();

  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setCategory(cat)}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${
            activeCategory === cat
              ? 'bg-gradient-to-r from-[#de9b35] to-[#b8860b] text-white shadow-lg shadow-[#de9b35]/20'
              : 'bg-[#1a1a25] text-gray-400 hover:bg-[#22222f] hover:text-gray-200'
          }`}
        >
          {CATEGORY_LABELS[cat]}
        </button>
      ))}
    </div>
  );
}
