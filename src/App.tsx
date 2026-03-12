import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Layout } from './components/layout/Layout';
import { SkinGrid } from './components/skins/SkinGrid';
import { SkinDetailModal } from './components/skins/SkinDetailModal';
import { CategoryFilter } from './components/filters/CategoryFilter';
import { SortDropdown } from './components/filters/SortDropdown';
import { SearchBar } from './components/filters/SearchBar';
import { useSkinData } from './hooks/useSkinData';
import { useSkinPrices } from './hooks/useSkinPrices';
import { useFilteredSkins } from './hooks/useFilteredSkins';

const queryClient = new QueryClient();

function SkinTracker() {
  useSkinPrices();
  const skins = useSkinData();
  const filtered = useFilteredSkins(skins);

  return (
    <>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <CategoryFilter />
        <div className="flex items-center gap-3">
          <SearchBar />
          <SortDropdown />
        </div>
      </div>

      <div className="mb-4 text-sm text-gray-500">
        Показано: {filtered.length} из {skins.length}
      </div>

      <SkinGrid skins={filtered} />
      <SkinDetailModal />
    </>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Layout>
        <SkinTracker />
      </Layout>
    </QueryClientProvider>
  );
}
