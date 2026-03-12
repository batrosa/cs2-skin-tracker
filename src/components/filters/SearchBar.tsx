import { useAppStore } from '../../store/useAppStore';

export function SearchBar() {
  const { searchQuery, setSearchQuery } = useAppStore();

  return (
    <input
      type="text"
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      placeholder="Поиск скина..."
      className="w-full rounded-lg border border-[#2a2a3a] bg-[#1a1a25] px-4 py-2 text-sm text-gray-200 placeholder-gray-500 outline-none transition-colors focus:border-[#de9b35] sm:w-64"
    />
  );
}
