'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Popover, PopoverAnchor, PopoverContent } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { part, type ElBase } from './el-kit';
import { t } from './text';
import { Avatar } from './ui';

type PersonLike = { id?: unknown; firstName?: string | null; lastName?: string | null; fullName?: string | null; name?: string | null; avatarUrl?: string | null; image?: string | null } | string | null | undefined;

export interface PersonCardProps extends ElBase {
  person: PersonLike;
  sub?: string;
  to?: string;
  children?: React.ReactNode;
}

const nameOf = (p: PersonLike): string => {
  if (!p) return '';
  if (typeof p === 'string') return p;
  return p.fullName || p.name || [p.firstName, p.lastName].filter(Boolean).join(' ');
};

export function ElPersonCard({ variant = 'name', studio, parts, className, person, sub, to: href, children }: PersonCardProps) {
  const [open, setOpen] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const id = React.useId();
  const name = nameOf(person);
  const photo = person && typeof person === 'object' ? (person.avatarUrl ?? person.image ?? null) : null;
  React.useEffect(() => () => void (timer.current && clearTimeout(timer.current)), []);
  if (!name) return <span data-studio={studio} className="text-muted-foreground">—</span>;
  const later = (next: boolean, ms: number) => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(next), ms);
  };
  const hold = { onPointerEnter: () => later(true, 350), onPointerLeave: () => later(false, 200) };
  const chip = variant === 'chip';
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverAnchor asChild>
        <span
          tabIndex={0}
          role="button"
          aria-expanded={open}
          aria-controls={open ? id : undefined}
          aria-label={t('el.personCard.about', { name })}
          onFocus={() => later(true, 0)}
          onBlur={() => later(false, 150)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setOpen((o) => !o);
            }
            if (e.key === 'Escape') setOpen(false);
          }}
          {...hold}
          {...part(
            'personCard',
            'trigger',
            parts,
            cn(
              'relative z-10 cursor-default rounded outline-none focus-visible:ring-2 focus-visible:ring-ring',
              chip ? 'inline-flex items-center gap-1.5 rounded-full border border-border bg-card py-0.5 pl-0.5 pr-2.5 text-sm hover:bg-muted' : 'font-medium underline decoration-dotted decoration-muted-foreground/50 underline-offset-4 hover:decoration-foreground',
              className,
            ),
          )} data-studio={studio}
        >
          {chip && <Avatar name={name} src={photo} size="xs" />}
          {name}
        </span>
      </PopoverAnchor>
      <PopoverContent
        id={id}
        role="dialog"
        aria-label={name}
        align="start"
        sideOffset={6}
        onOpenAutoFocus={(e) => e.preventDefault()}
        {...hold}
        {...part('personCard', 'card', parts, 'grid w-72 gap-3 p-4')}
      >
        <div className="flex items-center gap-3">
          <Avatar name={name} src={photo} size="md" />
          <div className="grid min-w-0">
            <span className="truncate font-semibold text-foreground">{name}</span>
            {sub && <span className="truncate text-sm text-muted-foreground">{sub}</span>}
          </div>
        </div>
        {children && <div {...part('personCard', 'body', parts, 'grid gap-2 border-t border-border pt-3 text-sm')}>{children}</div>}
        {href && (
          <Link href={href} className="inline-flex w-fit items-center gap-1 rounded text-sm font-medium text-primary outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring">
            {t('el.personCard.more')} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        )}
      </PopoverContent>
    </Popover>
  );
}
