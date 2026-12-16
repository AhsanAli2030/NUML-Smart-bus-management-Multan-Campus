'use client';

import * as React from 'react';
import { PlusIcon } from 'lucide-react';
import { ElCalendar } from '@/appkit/el-calendar';
import { ElFigures } from '@/appkit/el-figures';
import { ElPageHeader } from '@/appkit/el-header';
import { ElTable } from '@/appkit/el-table';
import { PageLoading, PageProblem, fmt, pathTo, usePage, type ViewRow } from '@/appkit/view-runtime';

const VIEWS = [
  { key: 'list', label: 'List' },
  { key: 'days', label: 'Day by day' },
] as const;

const FIELD = 'h-11 rounded-lg border border-input bg-card px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring';

export function OfficeTripsView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-trips', params);
  const [view, setView] = React.useState<'list' | 'days'>('list');
  const [from, setFrom] = React.useState('');
  const [to, setTo] = React.useState('');
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  const start = from || (to ? '2000-01-01' : '');
  const end = to || (from ? '2100-01-01' : '');
  const days = start && end ? Math.max(1, Math.round((new Date(end).getTime() - new Date(start).getTime()) / 86_400_000) + 1) : 0;
  return (
    <div className="pt-page">
      <ElPageHeader v={v} title="Trips" lead="Scheduled, running and past trips." actions={[{ label: 'Schedule a trip', to: '/office/trips/new', icon: PlusIcon }]} size="sm" />
      <ElFigures
        v={v}
        variant="cards"
        items={[
          { label: 'On the road', entity: 'Trip', state: ['ONGOING'] },
          { label: 'Delayed', entity: 'Trip', state: ['DELAYED'], alert: true },
          { label: 'Scheduled', entity: 'Trip', state: ['SCHEDULED'] },
          { label: 'Completed', entity: 'Trip', state: ['COMPLETED'] },
        ]}
      />
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div role="group" aria-label="View" className="flex gap-1 rounded-lg border border-border bg-card p-1">
          {VIEWS.map((x) => (
            <button
              key={x.key}
              type="button"
              aria-pressed={view === x.key}
              onClick={() => setView(x.key)}
              className="min-h-9 rounded-md px-3.5 text-sm font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-primary aria-pressed:text-primary-foreground"
            >
              {x.label}
            </button>
          ))}
        </div>
        {view === 'list' ? (
          <div className="flex flex-wrap items-end gap-3">
            <label className="grid gap-1 text-[0.8125rem] font-medium">
              From
              <input type="date" value={from} max={to || undefined} onChange={(e) => setFrom(e.target.value)} className={FIELD} />
            </label>
            <label className="grid gap-1 text-[0.8125rem] font-medium">
              To
              <input type="date" value={to} min={from || undefined} onChange={(e) => setTo(e.target.value)} className={FIELD} />
            </label>
            {from || to ? (
              <button
                type="button"
                onClick={() => {
                  setFrom('');
                  setTo('');
                }}
                className="pt-btn pt-btn-line"
              >
                Clear dates
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
      {view === 'days' ? (
        <div className="pt-card pt-pad">
          <ElCalendar v={v} source={{ entity: 'Trip', limit: 100 }} date="scheduledStart" variant="agenda" />
        </div>
      ) : (
        <ElTable
          key={`${from}|${to}`}
          v={v}
          source={{ entity: 'Trip', sort: 'scheduledStart:desc', ...(days ? { range: { from: `${start}T00:00:00`, days, by: 'scheduledStart' } } : {}) }}
          columns={[
            {
              label: 'Trip',
              value: (r: ViewRow) => fmt.label(r?.route, 'Route'),
              node: (r: ViewRow) => (
                <span className="grid leading-snug">
                  <span className="font-semibold">{fmt.label(r?.route, 'Route')}</span>
                  <span className="text-[0.8125rem] font-normal text-muted-foreground">{fmt.text(r?.reference)}</span>
                </span>
              ),
            },
            { label: 'Departs', value: (r: ViewRow) => fmt.datetime(r?.scheduledStart), sort: 'scheduledStart' },
            { label: 'Bus', value: (r: ViewRow) => fmt.label(r?.bus, 'Bus') },
            { label: 'Driver', value: (r: ViewRow) => fmt.label(r?.driver, 'Driver'), hide: 'md' },
            { label: 'Late by', value: (r: ViewRow) => (Number(r?.delayMinutes) > 0 ? `${fmt.number(r.delayMinutes)} min` : ''), sort: 'delayMinutes', hide: 'lg' },
            { label: 'Status', status: (r: ViewRow) => r?.state, sort: 'state', align: 'end' },
          ]}
          to={(r: ViewRow) => pathTo('office-trip', { id: r?.id })}
          workflow="tripFlow"
          search
          filters={['state']}
          export
          rowActions={['edit', 'delete']}
          pageSize={12}
          caption="Trips"
          empty={days ? 'No trips between these dates.' : 'No trips yet. Schedule one to put a bus on the road.'}
        />
      )}
    </div>
  );
}
