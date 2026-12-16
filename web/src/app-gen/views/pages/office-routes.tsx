'use client';

import * as React from 'react';
import { PlusIcon } from 'lucide-react';
import { PageLoading, PageProblem, fmt, pathTo, usePage, type ViewRow } from '@/appkit/view-runtime';
import { ElPageHeader } from '@/appkit/el-header';
import { ElTable } from '@/appkit/el-table';

export function OfficeRoutesView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-routes', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader v={v} title="Routes" lead="Bus routes, their end points and semester fares." size="sm" actions={[{ label: 'Add a route', to: '/office/routes/new', icon: PlusIcon }]} />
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
          { label: 'Journey', value: (r: ViewRow) => (r?.estimatedTime ? fmt.number(r.estimatedTime) + ' min' : ''), sort: 'estimatedTime', hide: 'lg' },
          { label: 'Fare per semester', value: (r: ViewRow) => fmt.money(r?.fareAmount), sort: 'fareAmount', hide: 'md', align: 'end' },
          { label: 'Status', status: (r: ViewRow) => r?.state, sort: 'state', align: 'end' },
        ]}
        to={(r: ViewRow) => pathTo('office-route', { id: r?.id })}
        workflow="routeFlow"
        search
        filters={['state']}
        export
        pageSize={12}
        caption="Routes"
        empty="No routes yet. Add the first route."
      />
    </div>
  );
}
