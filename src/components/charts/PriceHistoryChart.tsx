import {
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts';
import { usePriceHistoryStore } from '../../store/usePriceHistoryStore';
import { formatPrice } from '../../utils/formatPrice';
import type { PriceSnapshot } from '../../types';

const EMPTY_HISTORY: PriceSnapshot[] = [];

interface PriceHistoryChartProps {
  skinId: string;
  rarityColor: string;
}

export function PriceHistoryChart({ skinId, rarityColor }: PriceHistoryChartProps) {
  const history = usePriceHistoryStore((s) => s.history[skinId] ?? EMPTY_HISTORY);

  if (history.length < 2) {
    return (
      <div className="flex h-48 items-center justify-center text-sm text-gray-500">
        Накапливаем данные о ценах...
      </div>
    );
  }

  const data = history.map((s) => ({
    time: new Date(s.timestamp).toLocaleTimeString('ru-RU', {
      hour: '2-digit',
      minute: '2-digit',
    }),
    price: s.price,
  }));

  return (
    <ResponsiveContainer width="100%" height={200}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id={`grad-${skinId}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={rarityColor} stopOpacity={0.3} />
            <stop offset="100%" stopColor={rarityColor} stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis
          dataKey="time"
          tick={{ fill: '#666', fontSize: 11 }}
          axisLine={{ stroke: '#333' }}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: '#666', fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v: number) => formatPrice(v)}
          width={80}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: '#1a1a25',
            border: '1px solid #2a2a3a',
            borderRadius: '8px',
            color: '#fff',
            fontSize: '12px',
          }}
          formatter={(value) => [formatPrice(value as number), 'Цена']}
        />
        <Area
          type="monotone"
          dataKey="price"
          stroke={rarityColor}
          strokeWidth={2}
          fill={`url(#grad-${skinId})`}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
