'use client';

interface BarItem {
  label: string;
  value: number;
  hint?: string;
}

interface BarListProps {
  data: BarItem[];
  color?: string;
  formatValue?: (n: number) => string;
}

export function BarList({ data, color = 'var(--chart-1)', formatValue = String }: BarListProps) {
  const max = Math.max(1, ...data.map((d) => d.value));

  return (
    <ul className="space-y-2.5">
      {data.map((d) => (
        <li key={d.label} className="group grid grid-cols-[8rem_1fr_auto] items-center gap-3">
          <span className="truncate text-[13px] text-foreground" title={d.label}>{d.label}</span>
          <div className="h-2.5 rounded-full bg-muted">
            <div
              className="h-2.5 rounded-full transition-[width] duration-500"
              style={{ width: `${Math.max(4, (d.value / max) * 100)}%`, backgroundColor: color }}
            />
          </div>
          <span className="tabular-nums text-[13px] font-medium text-muted-foreground">
            {formatValue(d.value)}
            {d.hint && <span className="ml-1 text-[11px] text-muted-foreground/70">{d.hint}</span>}
          </span>
        </li>
      ))}
    </ul>
  );
}
