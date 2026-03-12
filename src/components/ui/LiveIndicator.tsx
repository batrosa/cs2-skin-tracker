import { usePriceHistoryStore } from '../../store/usePriceHistoryStore';

export function LiveIndicator() {
  const isLive = usePriceHistoryStore((s) => s.isLive);

  return (
    <div className="flex items-center gap-2">
      <span className="relative flex h-2.5 w-2.5">
        <span
          className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${
            isLive ? 'bg-green-400' : 'bg-yellow-400'
          }`}
        />
        <span
          className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
            isLive ? 'bg-green-500' : 'bg-yellow-500'
          }`}
        />
      </span>
      <span className="text-xs text-gray-400">
        {isLive ? 'Live' : 'Seed данные'}
      </span>
    </div>
  );
}
