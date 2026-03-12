interface RarityBadgeProps {
  name: string;
  color: string;
}

export function RarityBadge({ name, color }: RarityBadgeProps) {
  return (
    <span
      className="inline-block rounded px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
      style={{ backgroundColor: `${color}20`, color, border: `1px solid ${color}40` }}
    >
      {name}
    </span>
  );
}
