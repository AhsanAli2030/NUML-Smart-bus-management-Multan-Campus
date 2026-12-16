import type { ReactNode } from 'react';
import { cn } from '../cn';

export interface StackCardsProps {
  items: ReactNode[];
  cardClassName?: string;
  className?: string;
}

export function StackCards({ items, cardClassName, className }: StackCardsProps) {
  return (
    <ol className={cn('grid gap-4 md:gap-6', className)}>
      {items.map((item, i) => (
        <li key={i} className={cn('sticky rounded-[var(--radius-site-value)] bg-card p-6 md:p-10', cardClassName)} style={{ top: `calc(var(--header-height, 0px) + 1.5rem + ${i} * 1rem)` }}>
          {item}
        </li>
      ))}
    </ol>
  );
}
