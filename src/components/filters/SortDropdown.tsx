import { useAppStore } from '../../store/useAppStore';
import type { SortField } from '../../types';

const sortOptions: { value: SortField; label: string }[] = [
  { value: 'price-desc', label: 'Цена: по убыванию' },
  { value: 'price-asc', label: 'Цена: по возрастанию' },
  { value: 'name-asc', label: 'Имя: А-Я' },
  { value: 'name-desc', label: 'Имя: Я-А' },
  { value: 'rarity', label: 'По редкости' },
];

export function SortDropdown() {
  const { sortBy, setSortBy } = useAppStore();

  return (
    <select
      value={sortBy}
      onChange={(e) => setSortBy(e.target.value as SortField)}
      className="rounded-lg border border-[#2a2a3a] bg-[#1a1a25] px-3 py-2 text-sm text-gray-300 outline-none transition-colors focus:border-[#de9b35]"
    >
      {sortOptions.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}
