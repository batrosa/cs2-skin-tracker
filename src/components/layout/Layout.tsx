import type { ReactNode } from 'react';
import { Header } from './Header';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {children}
      </main>
      <footer className="border-t border-[#1e1e2e] py-6 text-center text-xs text-gray-600">
        Данные из Steam Market. Цены обновляются каждые ~90 сек.
      </footer>
    </div>
  );
}
