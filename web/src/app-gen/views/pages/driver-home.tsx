'use client';

import * as React from 'react';
import { CalendarDaysIcon, Clock3, Flag, Info, Megaphone, Play, Smartphone, TriangleAlert, type LucideIcon } from 'lucide-react';
import { ElStatus } from '@/appkit/el-status';
import { ListLoading, ListProblem, PageLoading, PageProblem, ViewLink, fmt, pathTo, usePage, useRun, useViewList, type ViewCtx, type ViewRow } from '@/appkit/view-runtime';
import { useFleet, useStops } from '@/portal/tracking/data';
import { TrackMap } from '@/portal/tracking/map';
import { StopLine, useProgress } from '@/portal/tracking/panel';
import { useMyDriver } from '@/portal/use-my-driver';
import { Banner, Empty, Panel } from '@/portal/ui';

const OPEN = ['ONGOING', 'DELAYED'];

export function DriverHomeView({ params }: { params: Record<string, string> }) {
  const v = usePage('driver-home', params);
  const { driver, loading } = useMyDriver(v);
  const who = driver ? { driver: driver.id } : {};
  const running = useViewList({ entity: 'Trip', where: who, state: OPEN, sort: 'scheduledStart:asc', limit: 20, live: 20 });
  const today = useViewList({ entity: 'Trip', where: who, state: ['SCHEDULED'], sort: 'scheduledStart:asc', limit: 20, range: { from: undefined, days: 1 }, live: 20 });
  if (v.loading || loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  const trips = [...running.rows, ...today.rows.filter((t) => !running.rows.some((r) => r.id === t.id))];
  const [now, ...later] = trips;
  return (
    <div className="pt-page">
      <header>
        <h1 className="text-[1.625rem] font-semibold leading-tight tracking-tight">Assalam o Alaikum, {v.user?.fullName}</h1>
        <p className="pt-note mt-1">{new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
      </header>
      {driver ? null : (
        <Banner tone="info" icon={Info} title="Showing trips for all drivers">
          Your account is not linked to a driver record. Ask the office to use your sign-in email on your driver record.
        </Banner>
      )}
      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="grid gap-5">
          {running.error || today.error ? (
            <ListProblem error={running.error ?? today.error} />
          ) : running.loading || today.loading ? (
            <ListLoading />
          ) : now ? (
            <CurrentTrip v={v} trip={now} />
          ) : (
            <Panel title="Today's trips">
              <Empty icon={CalendarDaysIcon} title="No trips today" action={{ label: 'See all trips', href: '/driver/trips' }}>
                Trips the office schedules for today appear here.
              </Empty>
            </Panel>
          )}
          {later.length ? (
            <Panel title="Other trips" action={{ label: 'All trips', href: '/driver/trips' }}>
              <ul className="pt-rows">
                {later.map((t) => (
                  <li key={t.id} className="pt-row">
                    <ViewLink href={pathTo('driver-trip', { id: t.id })} className="min-w-0 flex-1 rounded outline-none hover:text-primary focus-visible:ring-2 focus-visible:ring-ring">
                      <span className="block truncate text-[0.9375rem] font-semibold">{fmt.label(t.route, 'Route')}</span>
                      <span className="pt-note">
                        {fmt.datetime(t.scheduledStart)}, bus {fmt.label(t.bus, 'Bus')}
                      </span>
                    </ViewLink>
                    <ElStatus v={v} value={t.state} workflow="tripFlow" />
                  </li>
                ))}
              </ul>
            </Panel>
          ) : null}
        </div>
        <div className="grid gap-5">
          <div className="grid grid-cols-2 gap-3 xl:grid-cols-1">
            <Big href="/driver/issues/new" icon={TriangleAlert} title="Report an issue" text="Breakdown, accident or delay" />
            <Big href="/driver/location" icon={Smartphone} title="Share my location" text="Use this phone as the bus GPS" />
          </div>
          <MyBus driver={driver} />
          <Notices />
        </div>
      </div>
    </div>
  );
}

function Big({ href, icon: Icon, title, text }: { href: string; icon: LucideIcon; title: string; text: string }) {
  return (
    <ViewLink
      href={href}
      className="pt-card flex min-h-20 flex-col gap-3 p-4 outline-none transition-[border-color,box-shadow] hover:border-primary/40 hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring sm:flex-row sm:items-center"
    >
      <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
        <Icon aria-hidden className="size-5" />
      </span>
      <span>
        <span className="block text-[0.9375rem] font-semibold">{title}</span>
        <span className="pt-note block">{text}</span>
      </span>
    </ViewLink>
  );
}

function TripButton({ trip, action, label, busy, icon: Icon, className }: { trip: ViewRow; action: string; label: string; busy: string; icon: LucideIcon; className: string }) {
  const run = useRun({ transition: `tripFlow.${action}` });
  if (!run.allowed(trip)) return null;
  return (
    <>
      <button type="button" data-cc-action={`tripFlow.${action}`} data-cc-record={trip.id} onClick={() => run.start(trip)} disabled={run.pending} aria-busy={run.pending} className={className}>
        <Icon aria-hidden />
        {run.pending ? busy : label}
      </button>
      {run.dialog}
    </>
  );
}

function CurrentTrip({ v, trip }: { v: ViewCtx; trip: ViewRow }) {
  const { fleet } = useFleet(15);
  const { stops } = useStops(trip.routeId ? String(trip.routeId) : undefined);
  const bus = fleet.find((b) => b.busId && b.busId === String(trip.busId));
  const progress = useProgress(bus, stops);
  const live = OPEN.includes(trip.state);
  return (
    <section className="pt-card overflow-hidden">
      <div className="grid gap-5 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="pt-label">{live ? 'Current trip' : 'Next trip'}</p>
            <h2 className="mt-0.5 text-2xl font-semibold tracking-tight">{fmt.label(trip.route, 'Route')}</h2>
            <p className="pt-note">{fmt.text(trip.reference)}</p>
          </div>
          <ElStatus v={v} value={trip.state} size="md" workflow="tripFlow" />
        </div>
        <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            ['Bus', fmt.label(trip.bus, 'Bus')],
            ['Departs', fmt.time(trip.scheduledStart)],
            [live ? 'Started' : 'Arrives', live ? fmt.time(trip.actualStart) || 'Not recorded' : fmt.time(trip.scheduledEnd) || 'Not set'],
            ['Running', Number(trip.delayMinutes) > 0 ? `${fmt.number(trip.delayMinutes)} min late` : 'On time'],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-[0.8125rem] text-muted-foreground">{label}</dt>
              <dd className="text-lg font-semibold tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="grid gap-3 sm:grid-cols-2">
          <TripButton trip={trip} action="startTrip" label="Start trip" busy="Starting" icon={Play} className="pt-btn pt-btn-lg" />
          <TripButton trip={trip} action="endTrip" label="End trip" busy="Ending" icon={Flag} className="pt-btn pt-btn-lg" />
          <TripButton trip={trip} action="markDelayed" label="Report delay" busy="Saving" icon={Clock3} className="pt-btn pt-btn-line pt-btn-lg" />
        </div>
      </div>
      <TrackMap
        className="h-72 border-y border-border"
        simple
        label={`Map of ${fmt.label(trip.route, 'Route')}`}
        buses={bus ? [bus] : []}
        chosen={bus?.id}
        stops={stops}
        nextStop={progress?.next.id}
        empty={{ title: 'No map position yet', text: 'This route has no stop positions and the bus has not reported its location.' }}
      />
      <div className="grid gap-4 p-5 sm:p-6">
        <h3 className="pt-h2">Stops on this trip</h3>
        {stops.length ? <StopLine stops={stops} progress={progress} /> : <p className="pt-note">The office has not added stops to this route.</p>}
        <ViewLink href={pathTo('driver-trip', { id: trip.id })} className="pt-link">
          Open trip details
        </ViewLink>
      </div>
    </section>
  );
}

function MyBus({ driver }: { driver?: ViewRow }) {
  const list = useViewList(driver ? { entity: 'BusDriverAssignment', where: { driver: driver.id }, sort: 'assignedAt:desc', limit: 10 } : null);
  if (!driver) return null;
  const now = list.rows.find((a) => !a.removedAt);
  return (
    <Panel title="My bus">
      {list.loading ? (
        <div className="pt-skeleton h-14" />
      ) : now ? (
        <p className="flex flex-wrap items-center gap-3">
          <span className="pt-figure">{fmt.label(now.bus, 'Bus')}</span>
          <span className="pt-note">Assigned {fmt.date(now.assignedAt)}</span>
        </p>
      ) : (
        <p className="pt-note">No bus is assigned to you yet.</p>
      )}
    </Panel>
  );
}

function Notices() {
  const list = useViewList({ entity: 'Announcement', where: { targetRole: 'DRIVER', isActive: true }, sort: 'publishedAt:desc', limit: 3 });
  return (
    <Panel title="Announcements" action={{ label: 'View all', href: '/driver/announcements' }}>
      {list.error ? (
        <ListProblem error={list.error} />
      ) : list.loading ? (
        <div className="pt-skeleton h-20" />
      ) : list.rows.length ? (
        <ul className="pt-rows">
          {list.rows.map((a) => (
            <li key={a.id} className="border-b border-border py-3">
              <p className="text-sm font-semibold">{fmt.text(a.title)}</p>
              <p className="pt-note line-clamp-2">{fmt.text(a.body)}</p>
              <p className="mt-1 text-xs text-muted-foreground">{fmt.date(a.publishedAt)}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="pt-note flex items-center gap-2">
          <Megaphone aria-hidden className="size-4" />
          No announcements for drivers.
        </p>
      )}
    </Panel>
  );
}
