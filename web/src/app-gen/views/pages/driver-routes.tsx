'use client';

import * as React from 'react';
import { PageLoading, PageProblem, fmt, usePage, type ViewRow } from '@/appkit/view-runtime';
import { ElPageHeader } from '@/appkit/el-header';
import { ElTable } from '@/appkit/el-table';

export function DriverRoutesView({ params }: { params: Record<string, string> }) {
  const v = usePage('driver-routes', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader v={v} title="Routes" lead="Every route, with its end points and journey time." size="sm" />
      <ElTable
        v={v}
        source={{ entity: 'Route', sort: 'routeCode:asc' }}
        columns={[
          {
            label: 'Route',
            value: (r: ViewRow) => fmt.text(r?.name),
            node: (r: ViewRow) => (
              <span className="grid leading-snug">
                <span className="font-semibold">{fmt.text(r?.name)}</span>
                <span className="text-[0.8125rem] font-normal text-muted-foreground">{fmt.text(r?.routeCode)}</span>
              </span>
            ),
            sort: 'name',
          },
          { label: 'From', value: (r: ViewRow) => fmt.text(r?.startPoint), sort: 'startPoint', hide: 'sm' },
          { label: 'To', value: (r: ViewRow) => fmt.text(r?.endPoint), sort: 'endPoint', hide: 'sm' },
          { label: 'Journey', value: (r: ViewRow) => (r?.estimatedTime ? fmt.number(r.estimatedTime) + ' min' : ''), sort: 'estimatedTime' },
          { label: 'Status', status: (r: ViewRow) => r?.state, sort: 'state', align: 'end' },
        ]}
        workflow="routeFlow"
        search
        filters={['state']}
        pageSize={12}
        caption="Routes"
        empty="No routes available."
      />
    </div>
  );
}
