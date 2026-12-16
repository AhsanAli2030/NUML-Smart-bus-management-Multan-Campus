'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowLeft, BusFront, ChevronRight, History, Phone, Search, UserRound } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ListLoading, ListProblem, PageLoading, PageProblem, fmt, usePage, useViewList } from '@/appkit/view-runtime';
import { TrackMap } from '@/portal/tracking/map';
import { MOTION, SOURCE, useFleet, useStops, type Motion, type TrackedBus } from '@/portal/tracking/data';
import { Arrival, LiveBand, LiveFacts, StopsNote, StopLine, driverOf, useProgress } from '@/portal/tracking/panel';
import { Empty, Tag } from '@/portal/ui';

const FILTERS: { key: 'all' | Motion; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'moving', label: 'Moving' },
  { key: 'stopped', label: 'Stopped' },
  { key: 'offline', label: 'Offline' },
];

const inFilter = (b: TrackedBus, key: 'all' | Motion) => key === 'all' || b.motion === key || (key === 'offline' && b.motion === 'none');

export function OfficeFleetMapView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-fleet-map', params);
  const { fleet, loading, error } = useFleet();
  const [chosen, setChosen] = React.useState<string>();
  const bus = fleet.find((b) => b.id === chosen);
  const { stops } = useStops(bus?.routeId);
  const progress = useProgress(bus, stops);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="flex flex-col lg:h-[calc(100svh-4.5rem)] lg:flex-row">
      <div className="order-2 flex min-h-0 flex-col border-border bg-card lg:order-1 lg:w-[23rem] lg:shrink-0 lg:border-r">
        {bus ? <BusDetail bus={bus} stops={stops} progress={progress} back={() => setChosen(undefined)} /> : <BusList fleet={fleet} loading={loading} error={error} choose={setChosen} />}
      </div>
      <TrackMap
        className="order-1 h-[56svh] min-h-[20rem] flex-1 lg:order-2 lg:h-auto"
        label="Live map of the bus fleet"
        buses={fleet}
        chosen={chosen}
        onChoose={setChosen}
        stops={stops}
        nextStop={progress?.next.id}
        empty={loading ? undefined : { title: 'No bus is sharing its location yet', text: 'Buses appear here as soon as their GPS devices report a position.' }}
      />
    </div>
  );
}

function BusList({ fleet, loading, error, choose }: { fleet: TrackedBus[]; loading: boolean; error: unknown; choose: (id: string) => void }) {
  const [filter, setFilter] = React.useState<'all' | Motion>('all');
  const [q, setQ] = React.useState('');
  const needle = q.trim().toLowerCase();
  const rows = fleet.filter((b) => inFilter(b, filter) && (!needle || `${b.name} ${b.routeName ?? ''} ${b.plate ?? ''}`.toLowerCase().includes(needle)));
  return (
    <>
      <div className="grid gap-4 border-b border-border p-5">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Live bus tracking</h1>
          <p className="pt-note">Choose a bus to follow it on the map.</p>
        </div>
        <label className="relative">
          <span className="sr-only">Search buses</span>
          <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by bus or route"
            className="h-11 w-full rounded-lg border border-input bg-card pl-9 pr-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
          />
        </label>
        <div role="group" aria-label="Show buses" className="grid grid-cols-4 gap-1 rounded-lg bg-muted p-1">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              aria-pressed={filter === f.key}
              onClick={() => setFilter(f.key)}
              className="grid min-h-11 place-content-center justify-items-center rounded-md text-[0.8125rem] font-medium leading-tight text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-card aria-pressed:text-foreground aria-pressed:shadow-sm"
            >
              <span className="font-semibold tabular-nums">{fleet.filter((b) => inFilter(b, f.key)).length}</span>
              {f.label}
            </button>
          ))}
        </div>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto">
        {error ? (
          <div className="p-5">
            <ListProblem error={error} />
          </div>
        ) : loading ? (
          <div className="p-5">
            <ListLoading />
          </div>
        ) : rows.length ? (
          <ul className="divide-y divide-border">
            {rows.map((b) => (
              <li key={b.id}>
                <button
                  type="button"
                  onClick={() => choose(b.id)}
                  className="flex w-full items-center gap-3.5 px-5 py-3.5 text-left outline-none transition-colors hover:bg-primary-soft focus-visible:bg-primary-soft"
                >
                  <span className={cn('flex size-10 shrink-0 items-center justify-center rounded-lg', b.connected ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground')}>
                    <BusFront aria-hidden className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[0.9375rem] font-semibold">{b.name}</span>
                    <span className="block truncate text-[0.8125rem] text-muted-foreground">{b.routeName ?? 'No route assigned'}</span>
                    <span className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1">
                      <Tag tone={MOTION[b.motion].tone} dot>
                        {MOTION[b.motion].label}
                      </Tag>
                      {b.source && b.at ? <Tag tone={SOURCE[b.source].tone}>{SOURCE[b.source].label}</Tag> : null}
                      {b.recordedAt ? <span className="text-xs text-muted-foreground">{fmt.relative(b.recordedAt)}</span> : null}
                    </span>
                  </span>
                  <ChevronRight aria-hidden className="size-4 shrink-0 text-muted-foreground" />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <Empty icon={BusFront} title={fleet.length ? 'No bus matches' : 'No GPS devices yet'} action={fleet.length ? undefined : { label: 'Add a GPS device', href: '/office/devices/new' }}>
            {fleet.length ? 'Try another name or show all buses.' : 'Fit a device to a bus to see it here.'}
          </Empty>
        )}
      </div>
    </>
  );
}

function BusDetail({ bus, stops, progress, back }: { bus: TrackedBus; stops: ReturnType<typeof useStops>['stops']; progress: ReturnType<typeof useProgress>; back: () => void }) {
  const past = useViewList(bus.busId ? { entity: 'Trip', where: { bus: bus.busId }, state: ['COMPLETED'], sort: 'scheduledStart:desc', limit: 5 } : null);
  const driver = driverOf(bus.trip);
  const phone = bus.trip?.driver?.phone;
  return (
    <div className="min-h-0 flex-1 overflow-y-auto">
      <div className="grid gap-5 p-5">
        <button type="button" onClick={back} className="pt-link">
          <ArrowLeft aria-hidden />
          All buses
        </button>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h1 className="truncate text-xl font-semibold tracking-tight">{bus.name}</h1>
            <p className="pt-note">{[bus.plate, bus.routeName].filter(Boolean).join(', ') || 'No route assigned'}</p>
          </div>
          {bus.busId ? (
            <Link href={`/office/buses/${bus.busId}`} className="pt-btn pt-btn-line pt-btn-sm">
              Bus record
            </Link>
          ) : null}
        </div>
        <LiveBand bus={bus} />
        <Arrival bus={bus} stops={stops} progress={progress} />
        <LiveFacts bus={bus} showSource />
        {driver ? (
          <div className="flex items-center gap-3 rounded-lg border border-border px-4 py-3">
            <UserRound aria-hidden className="size-5 text-primary" />
            <div className="min-w-0 flex-1">
              <p className="text-[0.8125rem] text-muted-foreground">Driver on this trip</p>
              <p className="truncate text-[0.9375rem] font-semibold">{driver}</p>
            </div>
            {phone ? (
              <a
                href={`tel:${phone}`}
                aria-label={`Call ${driver}`}
                className="inline-flex size-11 items-center justify-center rounded-lg border border-input outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Phone aria-hidden className="size-5" />
              </a>
            ) : null}
          </div>
        ) : null}
        {stops.length ? (
          <section className="grid gap-4 border-t border-border pt-5">
            <h2 className="pt-h2">Route stops</h2>
            <StopLine stops={stops} progress={progress} />
            <StopsNote stops={stops} />
          </section>
        ) : null}
        <section className="grid gap-2 border-t border-border pt-5">
          <h2 className="pt-h2">Previous trips</h2>
          {past.loading ? (
            <ListLoading />
          ) : past.rows.length ? (
            <ul className="divide-y divide-border">
              {past.rows.map((x) => (
                <li key={x.id}>
                  <Link
                    href={`/office/trips/${x.id}/replay`}
                    className="flex min-h-12 items-center gap-3 rounded-md py-2 text-sm outline-none hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <History aria-hidden className="size-4 shrink-0 text-primary" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold">{x.route?.name ?? x.reference}</span>
                      <span className="block text-[0.8125rem] text-muted-foreground">{fmt.datetime(x.actualStart ?? x.scheduledStart)}</span>
                    </span>
                    <ChevronRight aria-hidden className="size-4 text-muted-foreground" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="pt-note">This bus has no completed trips yet.</p>
          )}
        </section>
      </div>
    </div>
  );
}
