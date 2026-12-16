'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { PlusIcon, RouteIcon } from 'lucide-react';
import { ElPageHeader } from '@/appkit/el-header';
import { ElEmptyState } from '@/appkit/el-status';
import { ElTable } from '@/appkit/el-table';
import { ListProblem, PageLoading, PageProblem, fmt, pathTo, qv, usePage, useViewList, type ViewCtx, type ViewRow } from '@/appkit/view-runtime';
import { useStops } from '@/portal/tracking/data';
import { TrackMap } from '@/portal/tracking/map';
import { Tag } from '@/portal/ui';

export function OfficeRouteStopsView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-route-stops', params);
  const routes = useViewList({ entity: 'Route', sort: 'routeCode:asc', limit: 100 });
  const asked = qv(v, 'route', 'string') as string | undefined;
  const route = routes.rows.find((r) => r.routeCode === asked) ?? routes.rows[0];
  if (routes.loading) return <PageLoading />;
  if (v.error && asked) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title="Bus stops"
        lead="Choose a route to see its stops in order and on the map."
        actions={[{ label: 'Add a stop', to: route ? `/office/routes/stops/new?route=${route.id}` : '/office/routes/stops/new', icon: PlusIcon }]}
        size="sm"
      />
      {routes.error ? (
        <ListProblem error={routes.error} />
      ) : route ? (
        <Stops v={v} route={route} routes={routes.rows} />
      ) : (
        <ElEmptyState v={v} title="No routes yet" text="Add a route first, then place its stops." icon={RouteIcon} action={{ label: 'Add a route', to: '/office/routes/new' }} />
      )}
    </div>
  );
}

function Stops({ v, route, routes }: { v: ViewCtx; route: ViewRow; routes: ViewRow[] }) {
  const router = useRouter();
  const { stops } = useStops(String(route.id));
  return (
    <>
      <label className="grid max-w-md gap-1.5">
        <span className="text-sm font-medium">Route</span>
        <select
          value={String(route.routeCode)}
          onChange={(e) => router.replace(pathTo('office-route-stops', {}, { route: e.target.value }), { scroll: false })}
          className="h-11 rounded-lg border border-input bg-card px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {routes.map((r) => (
            <option key={r.id} value={r.routeCode}>
              {r.name} ({r.routeCode})
            </option>
          ))}
        </select>
      </label>
      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <ElTable
          v={v}
          source={{ entity: 'RouteStop', where: { route: route.id }, sort: 'stopOrder:asc', limit: 100 }}
          columns={[
            { label: 'Stop', value: (r: ViewRow) => `${fmt.number(r?.stopOrder)}. ${fmt.text(r?.stopName)}` },
            { label: 'Landmark', value: (r: ViewRow) => fmt.text(r?.landmark), hide: 'md' },
            { label: 'From start', value: (r: ViewRow) => (r?.estimatedETA == null ? '' : `${fmt.number(r.estimatedETA)} min`) },
            {
              label: 'On map',
              value: (r: ViewRow) => (r?.location ? 'Yes' : 'No'),
              node: (r: ViewRow) => <Tag tone={r?.location ? 'success' : 'warning'}>{r?.location ? 'Placed' : 'Not placed'}</Tag>,
              hide: 'sm',
            },
          ]}
          rowActions={['edit', 'delete']}
          caption={`Stops on ${route.name}`}
          empty="This route has no stops yet. Add the first one."
        />
        <TrackMap
          className="h-[26rem] rounded-xl border border-border shadow-sm xl:h-[36rem]"
          label={`Stops on ${route.name}`}
          stops={stops}
          empty={{ title: 'No stops on the map yet', text: 'Edit a stop and set its location to place it here.' }}
        />
      </div>
    </>
  );
}
