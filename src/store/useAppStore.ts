import { create } from 'zustand';
import type { CategoryFilterValue, SortField } from '../types';

interface AppState {
  activeCategory: CategoryFilterValue;
  sortBy: SortField;
  searchQuery: string;
  selectedSkinId: string | null;
  isModalOpen: boolean;

  setCategory: (cat: CategoryFilterValue) => void;
  setSortBy: (sort: SortField) => void;
  setSearchQuery: (q: string) => void;
  openSkinDetail: (skinId: string) => void;
  closeSkinDetail: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  activeCategory: 'all',
  sortBy: 'price-desc',
  searchQuery: '',
  selectedSkinId: null,
  isModalOpen: false,

  setCategory: (cat) => set({ activeCategory: cat }),
  setSortBy: (sort) => set({ sortBy: sort }),
  setSearchQuery: (q) => set({ searchQuery: q }),
  openSkinDetail: (skinId) => set({ selectedSkinId: skinId, isModalOpen: true }),
  closeSkinDetail: () => set({ selectedSkinId: null, isModalOpen: false }),
}));
