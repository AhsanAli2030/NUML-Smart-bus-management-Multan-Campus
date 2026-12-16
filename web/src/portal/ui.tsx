import * as React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { initials } from '@/appkit/el-kit';
import { fileHref, type FileValue } from '@/appkit/kinds';

export type TagTone = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

const TAG: Record<TagTone, string> = {
  neutral: 'bg-muted text-muted-foreground',
  success: 'bg-success-soft text-success',
  warning: 'bg-warning-soft text-warning',
  danger: 'bg-danger-soft text-danger',
  info: 'bg-info-soft text-info',
};

export function Tag({ tone = 'neutral', dot, children, className }: { tone?: TagTone; dot?: boolean; children: React.ReactNode; className?: string }) {
  return (
    <span className={cn('inline-flex w-fit items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold', TAG[tone], className)}>
      {dot ? <span aria-hidden className="size-1.5 rounded-full bg-current" /> : null}
      {children}
    </span>
  );
}

export function portrait(photo: unknown, width: number): string | null {
  const src = fileHref(photo as FileValue | null, width);
  return src && !src.startsWith('/demo/') ? src : null;
}

export function Person({ first, last, sub, photo }: { first?: unknown; last?: unknown; sub?: React.ReactNode; photo?: unknown }) {
  const name = [first, last].filter(Boolean).join(' ');
  const src = portrait(photo, 80);
  return (
    <span className="flex min-w-0 items-center gap-3 text-left">
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" className="size-9 shrink-0 rounded-full bg-muted object-cover max-sm:hidden" />
      ) : (
        <span aria-hidden className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-soft text-xs font-semibold text-primary max-sm:hidden">
          {initials(name)}
        </span>
      )}
      <span className="grid min-w-0 leading-snug">
        <span className="truncate font-semibold">{name}</span>
        {sub ? <span className="truncate text-[0.8125rem] font-normal text-muted-foreground">{sub}</span> : null}
      </span>
    </span>
  );
}

export function Panel({
  title,
  note,
  action,
  children,
  className,
  flush,
  id,
}: {
  title?: React.ReactNode;
  note?: React.ReactNode;
  action?: { label: string; href: string };
  children: React.ReactNode;
  className?: string;
  flush?: boolean;
  id?: string;
}) {
  return (
    <section id={id} className={cn('pt-card flex min-w-0 flex-col', className)}>
      {title ? (
        <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 pb-1 pt-5">
          <div className="min-w-0">
            <h2 className="pt-h2">{title}</h2>
            {note ? <p className="pt-note">{note}</p> : null}
          </div>
          {action ? (
            <Link href={action.href} className="pt-link">
              {action.label}
              <ArrowRight aria-hidden />
            </Link>
          ) : null}
        </header>
      ) : null}
      <div className={cn('min-w-0 flex-1', flush ? 'pt-3' : 'p-5 pt-3')}>{children}</div>
    </section>
  );
}

export function Facts({ items, columns = 2, className }: { items: { label: string; value: React.ReactNode }[]; columns?: 1 | 2 | 3; className?: string }) {
  return (
    <dl className={cn('grid gap-x-8 gap-y-4', columns === 2 && 'sm:grid-cols-2', columns === 3 && 'sm:grid-cols-2 xl:grid-cols-3', className)}>
      {items.map((x) => (
        <div key={x.label} className="min-w-0">
          <dt className="text-[0.8125rem] text-muted-foreground">{x.label}</dt>
          <dd className="mt-0.5 break-words text-[0.9375rem] font-medium">{x.value || <span className="font-normal text-muted-foreground">Not recorded</span>}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Empty({
  icon: Icon,
  title,
  children,
  action,
}: {
  icon?: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
  title: string;
  children?: React.ReactNode;
  action?: { label: string; href: string };
}) {
  return (
    <div className="grid justify-items-center gap-2 px-4 py-8 text-center">
      {Icon ? (
        <span className="mb-1 flex size-11 items-center justify-center rounded-xl bg-primary-soft text-primary">
          <Icon aria-hidden className="size-5" />
        </span>
      ) : null}
      <p className="text-[0.9375rem] font-semibold">{title}</p>
      {children ? <p className="pt-note max-w-sm text-pretty">{children}</p> : null}
      {action ? (
        <Link href={action.href} className="pt-btn pt-btn-sm mt-3">
          {action.label}
        </Link>
      ) : null}
    </div>
  );
}

const TONES: Record<TagTone, string> = {
  neutral: 'border-border bg-muted text-foreground',
  success: 'border-success/30 bg-success-soft text-success',
  warning: 'border-warning/35 bg-warning-soft text-warning',
  danger: 'border-danger/35 bg-danger-soft text-danger',
  info: 'border-info/30 bg-info-soft text-info',
};

export function Banner({
  tone = 'info',
  icon: Icon,
  title,
  children,
  action,
}: {
  tone?: TagTone;
  icon?: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
  title: string;
  children?: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div role="status" className={cn('flex flex-col gap-4 rounded-xl border px-5 py-4 sm:flex-row sm:items-center', TONES[tone])}>
      <div className="flex min-w-0 flex-1 gap-3.5">
        {Icon ? <Icon aria-hidden className="mt-0.5 size-5 shrink-0" /> : null}
        <div className="min-w-0">
          <p className="text-[0.9375rem] font-semibold">{title}</p>
          {children ? <div className="mt-0.5 text-sm leading-relaxed text-foreground">{children}</div> : null}
        </div>
      </div>
      {action ? <div className="flex shrink-0 flex-wrap gap-2">{action}</div> : null}
    </div>
  );
}
