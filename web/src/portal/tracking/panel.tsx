'use client';

import * as React from 'react';
import { Clock3, Gauge, MapPin, Navigation, Satellite, SignalHigh, SignalZero, TriangleAlert, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { fmt } from '@/appkit/view-runtime';
import { Tag } from '../ui';
import { MOTION, SOURCE, type TrackedBus } from './data';
import { distanceText, progressAlong, reach, type Progress, type Stop } from './geo';

const BAND: Record<TrackedBus['motion'], string> = {
  moving: 'bg-success text-white dark:text-[#04140c]',
  stopped: 'bg-[#b86e00] text-white',
  offline: 'bg-[#52627a] text-white',
  none: 'bg-[#52627a] text-white',
};

export function LiveBand({ bus }: { bus: TrackedBus }) {
  const Icon = bus.connected ? SignalHigh : SignalZero;
  const line =
    bus.motion === 'none'
      ? 'The GPS device has not sent a position yet.'
      : bus.motion === 'offline'
        ? 'Showing the last known location.'
        : bus.motion === 'moving'
          ? `Travelling at ${fmt.decimal(bus.speed, 0)} km/h.`
          : 'The bus is not moving right now.';
  return (
    <div role="status" className={cn('flex items-center gap-3.5 rounded-lg px-4 py-3.5', BAND[bus.motion])}>
      <Icon aria-hidden className="size-6 shrink-0" />
      <div className="min-w-0">
        <p className="text-base font-semibold leading-tight">{MOTION[bus.motion].label}</p>
        <p className="mt-0.5 text-sm">{line}</p>
      </div>
    </div>
  );
}

function Line({ icon: Icon, label, children }: { icon: LucideIcon; label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 py-2.5">
      <Icon aria-hidden className="size-[1.125rem] shrink-0 text-primary" />
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="ml-auto min-w-0 text-right text-sm font-semibold">{children}</dd>
    </div>
  );
}

export function LiveFacts({ bus, showSource }: { bus: TrackedBus; showSource?: boolean }) {
  const trip = bus.trip;
  return (
    <dl className="divide-y divide-border">
      <Line icon={Satellite} label="GPS">
        {bus.connected ? 'GPS connected' : 'GPS offline'}
      </Line>
      <Line icon={Clock3} label="Last updated">
        {bus.recordedAt ? (
          <time dateTime={bus.recordedAt} title={fmt.datetime(bus.recordedAt)}>
            {fmt.relative(bus.recordedAt)}
          </time>
        ) : (
          'Never'
        )}
      </Line>
      <Line icon={Gauge} label="Speed">
        {bus.speed === undefined ? 'Not available' : `${fmt.decimal(bus.speed, 0)} km/h`}
      </Line>
      {trip ? (
        <Line icon={Navigation} label="Trip">
          <Tag tone={trip.state === 'DELAYED' ? 'danger' : 'success'}>
            {trip.state === 'DELAYED' ? (Number(trip.delayMinutes) > 0 ? `Delayed ${fmt.number(trip.delayMinutes)} min` : 'Delayed') : 'On the road'}
          </Tag>
        </Line>
      ) : null}
      {showSource && bus.source && bus.at ? (
        <Line icon={MapPin} label="Location source">
          <Tag tone={SOURCE[bus.source].tone}>{SOURCE[bus.source].label}</Tag>
        </Line>
      ) : null}
    </dl>
  );
}

export function useProgress(bus: TrackedBus | undefined, stops: Stop[]): Progress | undefined {
  return React.useMemo(() => (bus?.connected ? progressAlong(bus.at, stops, bus.speed) : undefined), [bus?.connected, bus?.at, bus?.speed, stops]);
}

export function Arrival({ bus, stops, progress, myStop }: { bus: TrackedBus; stops: Stop[]; progress?: Progress; myStop?: string }) {
  if (!progress) return null;
  const mine = reach(bus.at, stops, progress, myStop, bus.speed);
  const own = mine && stops.find((s) => s.id === myStop);
  const rows = [
    {
      key: 'next',
      label: progress.arrived ? 'At this stop now' : 'Next stop',
      name: progress.next.name,
      far: progress.arrived ? undefined : progress.metresToNext,
      minutes: progress.arrived ? undefined : progress.minutesToNext,
      note: undefined as string | undefined,
    },
    ...(mine && own && own.id !== progress.next.id
      ? [{ key: 'mine', label: 'Your pickup stop', name: own.name, far: mine.metres, minutes: mine.minutes, note: mine.passed ? 'The bus has passed this stop' : undefined }]
      : []),
  ];
  return (
    <div className="grid gap-2">
      {rows.map((r) => (
        <div key={r.key} className="flex items-center justify-between gap-4 rounded-lg border border-border bg-primary-soft px-4 py-3">
          <div className="min-w-0">
            <p className="text-[0.8125rem] text-muted-foreground">{r.label}</p>
            <p className="truncate text-[0.9375rem] font-semibold">{r.name}</p>
            {r.note ? <p className="text-[0.8125rem]">{r.note}</p> : null}
          </div>
          {r.far !== undefined ? (
            <div className="shrink-0 text-right">
              <p className="text-lg font-semibold leading-tight tabular-nums">{r.minutes ? `${r.minutes} min` : distanceText(r.far)}</p>
              <p className="text-[0.8125rem] text-muted-foreground">{r.minutes ? `${distanceText(r.far)} away` : 'away'}</p>
            </div>
          ) : null}
        </div>
      ))}
      {rows.some((r) => r.minutes) ? <p className="text-xs text-muted-foreground">Arrival times are estimates from the bus&apos;s current speed.</p> : null}
    </div>
  );
}

export function StopLine({ stops, progress, myStop }: { stops: Stop[]; progress?: Progress; myStop?: string }) {
  const nextAt = progress ? stops.findIndex((s) => s.id === progress.next.id) : -1;
  return (
    <ol>
      {stops.map((s, i) => {
        const passed = nextAt >= 0 && i < nextAt;
        const next = i === nextAt;
        return (
          <li key={s.id} aria-current={next ? 'step' : undefined} className="relative flex gap-3.5 pb-4 last:pb-0">
            {i < stops.length - 1 ? <span aria-hidden className={cn('absolute bottom-0 left-[0.8125rem] top-7 w-0.5', passed ? 'bg-primary' : 'bg-border')} /> : null}
            <span
              aria-hidden
              className={cn(
                'relative flex size-7 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold tabular-nums',
                next ? 'border-[#092a4b] bg-[#e0b43a] text-[#092a4b]' : passed ? 'border-primary bg-primary text-primary-foreground' : 'border-primary bg-card text-primary',
              )}
            >
              {s.order}
            </span>
            <span className="min-w-0 flex-1 pt-0.5">
              <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="text-sm font-semibold">{s.name}</span>
                {next ? <Tag tone="info">{progress?.arrived ? 'Bus is here' : 'Next'}</Tag> : null}
                {s.id === myStop ? <Tag tone="warning">Your stop</Tag> : null}
              </span>
              {s.landmark ? <span className="block text-[0.8125rem] text-muted-foreground">{s.landmark}</span> : null}
            </span>
            {s.minutes !== undefined ? <span className="shrink-0 pt-1 text-[0.8125rem] tabular-nums text-muted-foreground">{s.minutes === 0 ? 'Start' : `+${s.minutes} min`}</span> : null}
          </li>
        );
      })}
    </ol>
  );
}

export function StopsNote({ stops }: { stops: Stop[] }) {
  const gone = stops.filter((s) => !s.at).length;
  return (
    <p className="flex items-start gap-2 border-t border-border pt-3 text-[0.8125rem] text-muted-foreground">
      {gone ? <TriangleAlert aria-hidden className="mt-0.5 size-4 shrink-0" /> : null}
      {gone === stops.length
        ? 'These stops have no map position yet.'
        : gone
          ? `${gone} of ${stops.length} stops have no map position yet.`
          : 'The map line joins the stops in order. The bus follows the roads between them.'}
    </p>
  );
}

export function driverOf(trip: TrackedBus['trip']): string | undefined {
  const d = trip?.driver;
  return d ? [d.firstName, d.lastName].filter(Boolean).join(' ') : undefined;
}
