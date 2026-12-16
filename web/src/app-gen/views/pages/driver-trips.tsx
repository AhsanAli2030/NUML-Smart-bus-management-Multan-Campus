'use client';

import * as React from 'react';
import { PageLoading, PageProblem, fmt, pathTo, usePage, type ViewRow } from '@/appkit/view-runtime';
import { ElPageHeader } from '@/appkit/el-header';
import { ElTable } from '@/appkit/el-table';
import { useMyDriver } from '@/portal/use-my-driver';

export function DriverTripsView({ params }: { params: Record<string, string> }) {
  const v = usePage('driver-trips', params);
  const { driver, loading } = useMyDriver(v);
  if (v.loading || loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title={driver ? 'My trips' : 'Trips'}
        lead={driver ? 'Every trip the office has given you.' : 'Trips for all drivers. Your account is not linked to a driver record yet.'}
        size="sm"
      />
      <ElTable
        v={v}
        source={{ entity: 'Trip', ...(driver ? { where: { driver: driver.id } } : {}), sort: 'scheduledStart:desc' }}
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
          { label: 'Bus', value: (r: ViewRow) => fmt.label(r?.bus, 'Bus') },
          { label: 'Departs', value: (r: ViewRow) => fmt.datetime(r?.scheduledStart), sort: 'scheduledStart' },
          { label: 'Driver', value: (r: ViewRow) => fmt.label(r?.driver, 'Driver'), hide: 'md' },
          { label: 'Status', status: (r: ViewRow) => r?.state, sort: 'state', align: 'end' },
        ]}
        to={(r: ViewRow) => pathTo('driver-trip', { id: r?.id })}
        workflow="tripFlow"
        search
        filters={['state']}
        export
        pageSize={12}
        caption="My trips"
        empty="No trips assigned yet."
      />
    </div>
  );
}
