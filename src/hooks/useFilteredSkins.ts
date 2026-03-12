import { useMemo } from 'react';
import { useAppStore } from '../store/useAppStore';
import type { SkinWithPrice } from '../types';

export function useFilteredSkins(skins: SkinWithPrice[]): SkinWithPrice[] {
  const { activeCategory, sortBy, searchQuery } = useAppStore();

  return useMemo(() => {
    let filtered = skins;

    if (activeCategory !== 'all') {
      filtered = filtered.filter((s) => s.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter((s) => s.name.toLowerCase().includes(q));
    }

    const sorted = [...filtered];
    switch (sortBy) {
      case 'price-desc':
        sorted.sort((a, b) => (b.price.lowestPrice ?? 0) - (a.price.lowestPrice ?? 0));
        break;
      case 'price-asc':
        sorted.sort((a, b) => (a.price.lowestPrice ?? 0) - (b.price.lowestPrice ?? 0));
        break;
      case 'name-asc':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        sorted.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'rarity':
        break; // keep original rank order
    }

    return sorted;
  }, [skins, activeCategory, sortBy, searchQuery]);
}
