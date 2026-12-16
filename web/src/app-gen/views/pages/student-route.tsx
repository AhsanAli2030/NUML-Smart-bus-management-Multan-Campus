'use client';

import * as React from 'react';
import { ArrowRight, MapPinned } from 'lucide-react';
import { ElPageHeader } from '@/appkit/el-header';
import { ElStatus } from '@/appkit/el-status';
import { ListProblem, PageLoading, PageProblem, ViewLink, fmt, usePage } from '@/appkit/view-runtime';
import { useStops } from '@/portal/tracking/data';
import { TrackMap } from '@/portal/tracking/map';
import { StopLine, StopsNote } from '@/portal/tracking/panel';
import { Empty, Panel } from '@/portal/ui';

export function StudentRouteView({ params }: { params: Record<string, string> }) {
  const v = usePage('student-route', params);
  const route = v.page.route;
  const { stops, loading, error } = useStops(route?.id ? String(route.id) : undefined);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  const facts = [
    { label: 'Fare per semester', value: fmt.money(route?.fareAmount) },
    { label: 'Journey time', value: route?.estimatedTime ? `${fmt.number(route.estimatedTime)} min` : 'Not set' },
    { label: 'Distance', value: route?.distanceKm ? `${fmt.decimal(route.distanceKm, 1)} km` : 'Not set' },
    { label: 'Stops', value: String(stops.length) },
  ];
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title={fmt.text(route?.name)}
        lead={`${fmt.text(route?.routeCode)}, ${fmt.text(route?.startPoint)} to ${fmt.text(route?.endPoint)}`}
        back={{ to: '/my/routes', label: 'Bus routes' }}
        size="sm"
      >
        <ElStatus v={v} value={route?.state} size="md" workflow="routeFlow" />
        {route?.state === 'ACTIVE' ? (
          <ViewLink href={`/my/applications/new?route=${route.id}`} className="pt-btn">
            Apply for this route
            <ArrowRight aria-hidden />
          </ViewLink>
        ) : null}
      </ElPageHeader>
      <dl className="pt-card grid grid-cols-2 gap-x-4 gap-y-5 p-5 lg:grid-cols-4">
        {facts.map((f) => (
          <div key={f.label}>
            <dt className="pt-note">{f.label}</dt>
            <dd className="mt-0.5 font-[family-name:var(--font-heading)] text-xl font-semibold tabular-nums">{f.value}</dd>
          </div>
        ))}
      </dl>
      {route?.description ? <p className="max-w-3xl text-[0.9375rem] leading-relaxed text-muted-foreground">{fmt.text(route.description)}</p> : null}
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <TrackMap
          className="h-[26rem] rounded-xl border border-border shadow-sm lg:h-[34rem]"
          label={`Stops on ${fmt.text(route?.name)}`}
          stops={stops}
          empty={{ title: 'No stops on the map yet', text: 'The office has not added map positions for this route.' }}
        />
        <Panel title="Stops in order">
          {error ? (
            <ListProblem error={error} />
          ) : loading ? (
            <div className="pt-skeleton h-48" />
          ) : stops.length ? (
            <div className="grid gap-4">
              <StopLine stops={stops} />
              <StopsNote stops={stops} />
            </div>
          ) : (
            <Empty icon={MapPinned} title="No stops listed yet">
              The office has not added stops to this route.
            </Empty>
          )}
        </Panel>
      </div>
    </div>
  );
}
