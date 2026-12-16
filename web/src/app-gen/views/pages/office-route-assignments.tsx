'use client';

import * as React from 'react';
import { PlusIcon } from 'lucide-react';
import { PageLoading, PageProblem, fmt, usePage, type ViewRow } from '@/appkit/view-runtime';
import { ElPageHeader } from '@/appkit/el-header';
import { ElTable } from '@/appkit/el-table';
import { Tag } from '@/portal/ui';

export function OfficeRouteAssignmentsView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-route-assignments', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader v={v} title="Buses on routes" lead="Which bus runs on which route." size="sm" actions={[{ label: 'Put a bus on a route', to: '/office/route-assignments/new', icon: PlusIcon }]} />
      <ElTable
        v={v}
        source={{ entity: 'BusRouteAssignment', sort: 'assignedAt:desc' }}
        columns={[
          { label: 'Bus', value: (r: ViewRow) => fmt.label(r?.bus, 'Bus') },
          { label: 'Route', value: (r: ViewRow) => fmt.label(r?.route, 'Route') },
          { label: 'From', value: (r: ViewRow) => fmt.date(r?.assignedAt), sort: 'assignedAt', hide: 'sm' },
          { label: 'Until', value: (r: ViewRow) => fmt.date(r?.removedAt), sort: 'removedAt', hide: 'sm' },
          {
            label: 'Now',
            value: (r: ViewRow) => (r?.removedAt ? 'Ended' : 'Current'),
            node: (r: ViewRow) => (
              <Tag tone={r?.removedAt ? 'neutral' : 'success'} dot>
                {r?.removedAt ? 'Ended' : 'Current'}
              </Tag>
            ),
          },
        ]}
        export
        rowActions={['edit', 'delete']}
        pageSize={12}
        caption="Buses on routes"
        empty="No buses on routes yet."
      />
    </div>
  );
}
