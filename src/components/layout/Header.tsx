import { LiveIndicator } from '../ui/LiveIndicator';

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#1e1e2e] bg-[#0a0a0f]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#de9b35] to-[#b8860b] text-lg font-bold text-white">
            CS
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">
              CS2 Skin Tracker
            </h1>
            <p className="text-xs text-gray-500">
              ТОП-30 самых дорогих скинов
            </p>
          </div>
        </div>
        <LiveIndicator />
      </div>
      <div className="h-[2px] bg-gradient-to-r from-transparent via-[#de9b35] to-transparent" />
    </header>
  );
}
