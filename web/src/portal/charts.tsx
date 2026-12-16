'use client';

import * as React from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { cn } from '@/lib/utils';
import { api, errorMessage } from '@/appkit/api';
import { stateLabel } from '@/appkit/format';
import { SPEC } from '@/appkit/spec';
import { fmt, useViewList, type ViewQuery, type ViewRow } from '@/appkit/view-runtime';

const FILL: Record<string, string> = {
  success: 'bg-success',
  warning: 'bg-[#c98a1b]',
  danger: 'bg-danger',
  info: 'bg-info',
  primary: 'bg-primary',
  neutral: 'bg-[#7c8ea3]',
  muted: 'bg-[#7c8ea3]',
};

interface BarRow {
  key: string;
  label: string;
  value: number;
  text?: string;
  fill?: string;
  href?: string;
}

export function Bars({ rows, empty = 'Nothing to show for this period.', label }: { rows: BarRow[]; empty?: string; label: string }) {
  const top = Math.max(1, ...rows.map((r) => r.value));
  if (!rows.some((r) => r.value > 0)) return <p className="pt-note py-6">{empty}</p>;
  return (
    <ul aria-label={label} className="grid gap-3.5">
      {rows.map((r) => {
        const head = (
          <>
            <span className="flex items-baseline justify-between gap-4 text-sm">
              <span className="min-w-0 truncate">{r.label}</span>
              <span className="shrink-0 font-semibold tabular-nums">{r.text ?? fmt.number(r.value)}</span>
            </span>
            <span aria-hidden className="mt-1.5 block h-2.5 overflow-hidden rounded-full bg-muted">
              <span
                className={cn('block h-full rounded-full transition-[width] duration-500 motion-reduce:transition-none', r.fill ?? 'bg-primary')}
                style={{ width: `${r.value ? Math.max(2, (r.value / top) * 100) : 0}%` }}
              />
            </span>
          </>
        );
        return (
          <li key={r.key}>
            {r.href ? (
              <Link href={r.href} className="block rounded outline-none hover:[&>span:first-child]:text-primary focus-visible:ring-2 focus-visible:ring-ring">
                {head}
              </Link>
            ) : (
              head
            )}
          </li>
        );
      })}
    </ul>
  );
}

function Waiting() {
  return (
    <div className="grid gap-4" aria-hidden>
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className="pt-skeleton h-7" />
      ))}
    </div>
  );
}

export function StateBars({ entity, workflow, period, label }: { entity: string; workflow: string; period?: string; label: string }) {
  const q = useQuery({ queryKey: ['summary', entity, { period }], queryFn: () => api.summary(entity, { period }) });
  if (q.isLoading) return <Waiting />;
  if (q.error)
    return (
      <p role="alert" className="text-sm text-danger">
        {errorMessage(q.error)}
      </p>
    );
  const by = (q.data?.by?.state ?? {}) as Record<string, number>;
  const rows = (SPEC.workflows[workflow]?.states ?? Object.keys(by)).map((s: string) => {
    const l = stateLabel(workflow, s, 'staff');
    return { key: s, label: l.text, value: Number(by[s] ?? 0), fill: FILL[l.tone ?? 'neutral'] ?? FILL.neutral };
  });
  return <Bars rows={rows} label={label} />;
}

export function RankBars({
  source,
  group,
  value,
  format,
  label,
  limit = 6,
  empty,
}: {
  source: ViewQuery;
  group: (r: ViewRow) => string;
  value: (r: ViewRow) => number;
  format: (n: number) => string;
  label: string;
  limit?: number;
  empty?: string;
}) {
  const list = useViewList({ ...source, limit: 100 });
  if (list.loading) return <Waiting />;
  if (list.error)
    return (
      <p role="alert" className="text-sm text-danger">
        {errorMessage(list.error)}
      </p>
    );
  const sums = new Map<string, number>();
  for (const r of list.rows) {
    const k = group(r);
    if (k) sums.set(k, (sums.get(k) ?? 0) + (value(r) || 0));
  }
  const rows = [...sums]
    .filter(([, n]) => n > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([k, n]) => ({ key: k, label: k, value: n, text: format(n) }));
  return (
    <>
      <Bars rows={rows} label={label} empty={empty} />
      {list.total > 100 ? <p className="mt-3 text-xs text-muted-foreground">Based on the latest 100 records.</p> : null}
    </>
  );
}

export function SeatBars() {
  const list = useViewList({ entity: 'Bus', state: ['ACTIVE'], sort: 'busNumber:asc', limit: 50 });
  if (list.loading) return <Waiting />;
  if (list.error)
    return (
      <p role="alert" className="text-sm text-danger">
        {errorMessage(list.error)}
      </p>
    );
  if (!list.rows.length) return <p className="pt-note py-6">No buses are in service right now.</p>;
  return (
    <ul aria-label="Seats in use on each bus" className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
      {list.rows.map((b) => {
        const used = Number(b.seatsUsed) || 0;
        const all = Number(b.capacity) || 0;
        const share = all ? used / all : 0;
        return (
          <li key={b.id}>
            <Link href={`/office/buses/${b.id}`} className="block rounded outline-none hover:[&>span:first-child]:text-primary focus-visible:ring-2 focus-visible:ring-ring">
              <span className="flex items-baseline justify-between gap-4 text-sm">
                <span className="font-semibold">{fmt.text(b.busNumber)}</span>
                <span className="tabular-nums text-muted-foreground">
                  {used} of {all} seats
                </span>
              </span>
              <span aria-hidden className="mt-1.5 block h-2.5 overflow-hidden rounded-full bg-muted">
                <span className={cn('block h-full rounded-full', share >= 1 ? 'bg-danger' : share >= 0.85 ? 'bg-[#c98a1b]' : 'bg-primary')} style={{ width: `${Math.min(100, share * 100)}%` }} />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

const PERIODS = [
  { key: undefined, label: 'All time' },
  { key: '30d', label: 'Last 30 days' },
  { key: '7d', label: 'Last 7 days' },
  { key: 'today', label: 'Today' },
] as const;

export type Period = (typeof PERIODS)[number]['key'];

export function PeriodPicker({ value, onChange }: { value: Period; onChange: (p: Period) => void }) {
  return (
    <div role="group" aria-label="Period" className="flex w-full flex-wrap gap-1 rounded-lg border border-border bg-card p-1 sm:w-fit">
      {PERIODS.map((p) => (
        <button
          key={p.label}
          type="button"
          aria-pressed={value === p.key}
          onClick={() => onChange(p.key)}
          className="min-h-9 flex-1 whitespace-nowrap rounded-md px-3 text-sm font-medium text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-primary aria-pressed:text-primary-foreground"
        >
          {p.label}
        </button>
      ))}
    </div>
  );
}
