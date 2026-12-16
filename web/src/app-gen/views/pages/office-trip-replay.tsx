'use client';

import * as React from 'react';
import { History, Pause, Play, SkipBack } from 'lucide-react';
import { ElPageHeader } from '@/appkit/el-header';
import { ElStatus } from '@/appkit/el-status';
import { ListProblem, PageLoading, PageProblem, fmt, pathTo, usePage, useViewList } from '@/appkit/view-runtime';
import { useStops, type TrackedBus } from '@/portal/tracking/data';
import { asPoint, metres, type Point } from '@/portal/tracking/geo';
import { TrackMap } from '@/portal/tracking/map';
import { Empty, Facts, Panel } from '@/portal/ui';

interface Fix {
  id: string;
  at: Point;
  speed?: number;
  when: string;
}

export function OfficeTripReplayView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-trip-replay', params);
  const trip = v.page.trip;
  const { stops } = useStops(trip?.routeId ? String(trip.routeId) : undefined);
  const logs = useViewList(trip?.id ? { entity: 'GpsLog', where: { trip: trip.id }, sort: 'recordedAt:asc', limit: 100 } : null);
  const fixes = React.useMemo(
    () =>
      logs.rows.flatMap((r): Fix[] => {
        const at = asPoint(r.position);
        return at && r.recordedAt ? [{ id: String(r.id), at, speed: r.speed == null ? undefined : Number(r.speed), when: String(r.recordedAt) }] : [];
      }),
    [logs.rows],
  );
  const [i, setI] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);
  React.useEffect(() => {
    if (!playing) return;
    const id = setInterval(
      () =>
        setI((n) => {
          if (n >= fixes.length - 1) {
            setPlaying(false);
            return n;
          }
          return n + 1;
        }),
      900,
    );
    return () => clearInterval(id);
  }, [playing, fixes.length]);
  const path = React.useMemo(() => fixes.map((f) => f.at), [fixes]);
  const km = React.useMemo(() => path.slice(1).reduce((n, p, k) => n + metres(path[k], p), 0) / 1000, [path]);
  if (v.loading || logs.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  const now = fixes[Math.min(i, fixes.length - 1)];
  const name = fmt.text(trip?.bus?.busNumber);
  const bus: TrackedBus[] = now
    ? [{ id: 'replay', deviceId: '', deviceName: '', name, at: now.at, connected: true, motion: (now.speed ?? 0) > 3 ? 'moving' : 'stopped', speed: now.speed, recordedAt: now.when }]
    : [];
  const fastest = Math.max(0, ...fixes.map((f) => f.speed ?? 0));
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title="Trip replay"
        lead={[trip?.reference, trip?.route?.name, name].filter(Boolean).join(', ')}
        back={{ to: pathTo('office-trip', { id: trip?.id }), label: 'Trip' }}
        size="sm"
      >
        <ElStatus v={v} value={trip?.state} size="md" workflow="tripFlow" />
      </ElPageHeader>
      {logs.error ? (
        <ListProblem error={logs.error} />
      ) : fixes.length ? (
        <>
          <section className="pt-card overflow-hidden">
            <TrackMap className="h-[24rem] lg:h-[32rem]" label="Recorded path of this trip" buses={bus} chosen="replay" stops={stops} path={path} />
            <div className="flex flex-col gap-4 border-t border-border p-4 sm:flex-row sm:items-center sm:p-5">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (i >= fixes.length - 1) setI(0);
                    setPlaying((p) => !p);
                  }}
                  className="pt-btn"
                >
                  {playing ? <Pause aria-hidden /> : <Play aria-hidden />}
                  {playing ? 'Pause' : 'Play'}
                </button>
                <button
                  type="button"
                  aria-label="Back to the start"
                  title="Back to the start"
                  onClick={() => {
                    setPlaying(false);
                    setI(0);
                  }}
                  className="pt-btn pt-btn-line px-3"
                >
                  <SkipBack aria-hidden />
                </button>
              </div>
              <label className="flex-1">
                <span className="sr-only">Position in the trip</span>
                <input
                  type="range"
                  min={0}
                  max={fixes.length - 1}
                  value={Math.min(i, fixes.length - 1)}
                  onChange={(e) => {
                    setPlaying(false);
                    setI(Number(e.target.value));
                  }}
                  aria-valuetext={fmt.datetime(now.when)}
                  className="h-11 w-full accent-[var(--primary)]"
                />
              </label>
              <p className="min-w-[11rem] text-sm sm:text-right">
                <span className="block font-semibold tabular-nums">{fmt.datetime(now.when)}</span>
                <span className="text-muted-foreground">{now.speed === undefined ? 'Speed not recorded' : `${Math.round(now.speed)} km/h`}</span>
              </p>
            </div>
          </section>
          <Panel title="Trip summary">
            <Facts
              columns={3}
              items={[
                { label: 'Started', value: fmt.datetime(trip?.actualStart) },
                { label: 'Ended', value: fmt.datetime(trip?.actualEnd) },
                { label: 'Driver', value: fmt.label(trip?.driver, 'Driver') },
                { label: 'Positions recorded', value: logs.total > fixes.length ? `First ${fixes.length} of ${logs.total}` : String(fixes.length) },
                { label: 'Distance between positions', value: `${km.toFixed(1)} km` },
                { label: 'Highest speed', value: fastest ? `${Math.round(fastest)} km/h` : '' },
              ]}
            />
          </Panel>
        </>
      ) : (
        <div className="pt-card">
          <Empty icon={History} title="No positions were recorded on this trip">
            A replay needs a GPS device that was reporting while the bus was on the road.
          </Empty>
        </div>
      )}
    </div>
  );
}
