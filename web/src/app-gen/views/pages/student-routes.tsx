'use client';

import * as React from 'react';
import { ArrowRight, Clock3, MapPin, Route as RouteIcon, Search } from 'lucide-react';
import { ElPageHeader } from '@/appkit/el-header';
import { ElEmptyState } from '@/appkit/el-status';
import { ListLoading, ListProblem, PageLoading, PageProblem, ViewLink, fmt, pathTo, usePage, useViewList, type ViewCtx } from '@/appkit/view-runtime';
import { Empty } from '@/portal/ui';

export function StudentRoutesView({ params }: { params: Record<string, string> }) {
  const v = usePage('student-routes', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader v={v} title="Bus routes" lead="Find the route that passes near you, then apply for a seat." size="sm" />
      <RouteCards v={v} />
    </div>
  );
}

function RouteCards({ v }: { v: ViewCtx }) {
  const list = useViewList({ entity: 'Route', state: ['ACTIVE'], sort: 'routeCode:asc', limit: 50 });
  const stops = useViewList({ entity: 'RouteStop', sort: 'stopOrder:asc', limit: 100 });
  const [q, setQ] = React.useState('');
  if (list.loading) return <ListLoading />;
  if (list.error) return <ListProblem error={list.error} />;
  if (!list.rows.length)
    return <ElEmptyState v={v} title="No routes are running" text="Routes appear here once the office opens them." icon={RouteIcon} action={{ label: 'Back to dashboard', to: '/my' }} />;
  const needle = q.trim().toLowerCase();
  const rows = list.rows
    .map((r) => ({ r, names: stops.rows.filter((s) => s.routeId === r.id).map((s) => String(s.stopName)) }))
    .filter(({ r, names }) => !needle || [r.name, r.routeCode, r.startPoint, r.endPoint, ...names].join(' ').toLowerCase().includes(needle));
  return (
    <>
      <label className="relative max-w-md">
        <span className="sr-only">Search by area or stop</span>
        <Search aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by area or stop, e.g. Gulgasht"
          className="h-11 w-full rounded-lg border border-input bg-card pl-10 pr-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
        />
      </label>
      {rows.length ? (
        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {rows.map(({ r, names }) => (
            <li key={r.id}>
              <ViewLink
                href={pathTo('student-route', { id: r.id })}
                className="pt-card group flex h-full flex-col gap-4 p-5 outline-none transition-[border-color,box-shadow] hover:border-primary/40 hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>
                  <span className="text-[0.8125rem] font-medium text-muted-foreground">{fmt.text(r.routeCode)}</span>
                  <span className="pt-h2 block">{fmt.text(r.name)}</span>
                </span>
                <span className="grid gap-2 text-sm">
                  <span className="flex items-start gap-2.5">
                    <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>
                      {fmt.text(r.startPoint)} to {fmt.text(r.endPoint)}
                    </span>
                  </span>
                  <span className="flex items-center gap-2.5">
                    <Clock3 aria-hidden className="size-4 shrink-0 text-primary" />
                    {r.estimatedTime ? `${fmt.number(r.estimatedTime)} minutes` : 'Journey time not set'}, {names.length} {names.length === 1 ? 'stop' : 'stops'}
                  </span>
                </span>
                <span className="mt-auto flex items-end justify-between gap-3 border-t border-border pt-4">
                  <span>
                    <span className="block text-lg font-semibold leading-tight tabular-nums">{fmt.money(r.fareAmount)}</span>
                    <span className="text-[0.8125rem] text-muted-foreground">per semester</span>
                  </span>
                  <span className="pt-link">
                    See stops
                    <ArrowRight aria-hidden />
                  </span>
                </span>
              </ViewLink>
            </li>
          ))}
        </ul>
      ) : (
        <div className="pt-card">
          <Empty icon={Search} title="No route matches">
            Try the name of a nearby road or colony.
          </Empty>
        </div>
      )}
    </>
  );
}
