'use client';

import * as React from 'react';
import { useViewList, type ViewRow } from '@/appkit/view-runtime';
import { keepPreviousData, useQuery, useQueryClient } from '@tanstack/react-query';
import { useLive } from '@/appkit/live';
import { tracking, type LiveRow, type Source } from './api';
import { asPoint, type Point, type Stop } from './geo';

export const SOURCE: Record<Source, { label: string; tone: 'success' | 'info' | 'warning' }> = {
  PHONE: { label: 'Mobile phone', tone: 'success' },
  TRACKER: { label: 'GPS tracker', tone: 'info' },
  SIMULATED: { label: 'Simulated', tone: 'warning' },
};

export type Motion = 'moving' | 'stopped' | 'offline' | 'none';

export interface TrackedBus {
  id: string;
  deviceId: string;
  deviceName: string;
  busId?: string;
  name: string;
  plate?: string;
  at?: Point;
  speed?: number;
  accuracy?: number;
  recordedAt?: string;
  connected: boolean;
  motion: Motion;
  source?: Source;
  routeId?: string;
  routeName?: string;
  trip?: LiveRow['trip'];
}

export const MOTION: Record<Motion, { label: string; tone: 'success' | 'warning' | 'neutral' | 'danger' }> = {
  moving: { label: 'Bus moving', tone: 'success' },
  stopped: { label: 'Bus stopped', tone: 'warning' },
  offline: { label: 'GPS offline', tone: 'neutral' },
  none: { label: 'No location yet', tone: 'neutral' },
};

const FRESH = 120_000;
const MOVING = 3;

export function useTick(every = 15_000): number {
  const [now, setNow] = React.useState(() => Date.now());
  React.useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), every);
    return () => clearInterval(id);
  }, [every]);
  return now;
}

function serverTime(sent: string | undefined, received: number, local: number): number {
  return sent && received ? new Date(sent).getTime() + Math.max(0, local - received) : local;
}

function readLive(row: Pick<LiveRow, 'position' | 'recordedAt' | 'speed' | 'accuracy'>, now: number) {
  const at = asPoint(row.position);
  const when = row.recordedAt ? new Date(row.recordedAt).getTime() : Number.NaN;
  const connected = !!at && Number.isFinite(when) && now - when <= FRESH;
  const speed = row.speed ?? undefined;
  const motion: Motion = !at ? 'none' : !connected ? 'offline' : (speed ?? 0) > MOVING ? 'moving' : 'stopped';
  return {
    at,
    speed: connected ? speed : undefined,
    accuracy: row.accuracy ?? undefined,
    recordedAt: row.recordedAt ?? undefined,
    connected,
    motion,
  };
}

export function toStops(rows: ViewRow[]): Stop[] {
  return rows
    .map((r) => ({
      id: String(r.id),
      name: String(r.stopName ?? ''),
      order: Number(r.stopOrder ?? 0),
      landmark: r.landmark ?? undefined,
      minutes: r.estimatedETA ?? undefined,
      at: asPoint(r.location),
    }))
    .sort((a, b) => a.order - b.order);
}

export function useStops(routeId: string | undefined) {
  const list = useViewList(routeId ? { entity: 'RouteStop', where: { route: routeId }, sort: 'stopOrder:asc', limit: 100 } : null);
  const stops = React.useMemo(() => toStops(list.rows), [list.rows]);
  return { stops, loading: list.loading, error: list.error };
}

const ORDER: Record<Motion, number> = { moving: 0, stopped: 1, offline: 2, none: 3 };

function useLiveRows(every: number) {
  const qc = useQueryClient();
  const q = useQuery({ queryKey: ['tracking', 'live'], queryFn: () => tracking.live(), refetchInterval: every * 1000, placeholderData: keepPreviousData });
  useLive('entity:LiveBusLocation', () => void qc.invalidateQueries({ queryKey: ['tracking', 'live'] }));
  return q;
}

function toBus(row: LiveRow, now: number): TrackedBus {
  return {
    id: row.id,
    deviceId: row.deviceId,
    deviceName: row.deviceName,
    busId: row.busId,
    name: row.busNumber,
    plate: row.plate,
    source: row.source,
    trip: row.trip ?? undefined,
    routeId: row.routeId ?? undefined,
    routeName: row.routeName ?? undefined,
    ...readLive(row, now),
  };
}

export function useFleet(every = 5) {
  const tick = useTick();
  const q = useLiveRows(every);
  const fleet = React.useMemo(() => {
    const now = serverTime(q.data?.now, q.dataUpdatedAt, tick);
    return (q.data?.data ?? []).map((r) => toBus(r, now)).sort((a, b) => ORDER[a.motion] - ORDER[b.motion] || a.name.localeCompare(b.name, undefined, { numeric: true }));
  }, [q.data, q.dataUpdatedAt, tick]);
  return { fleet, loading: q.isLoading, error: q.error };
}

export function useStudentBus(every = 5) {
  const tick = useTick();
  const cards = useViewList({ entity: 'BusCard', sort: 'createdAt:desc', limit: 1 });
  const q = useLiveRows(every);
  const card = cards.rows[0];
  const mine = React.useMemo(() => {
    const row = q.data?.data.find((r) => r.busId === card?.busId);
    if (!row) return undefined;
    const bus = toBus(row, serverTime(q.data?.now, q.dataUpdatedAt, tick));
    return { ...bus, routeId: card?.routeId ? String(card.routeId) : bus.routeId, routeName: (card?.route?.name as string | undefined) ?? bus.routeName };
  }, [q.data, q.dataUpdatedAt, card, tick]);
  return { card, mine, loading: cards.loading || q.isLoading, error: cards.error ?? q.error };
}
