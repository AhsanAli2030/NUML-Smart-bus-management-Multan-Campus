'use client';

import * as React from 'react';
import { PlusIcon } from 'lucide-react';
import { PageLoading, PageProblem, fmt, usePage, type ViewRow } from '@/appkit/view-runtime';
import { ElPageHeader } from '@/appkit/el-header';
import { ElTable } from '@/appkit/el-table';
import { Tag } from '@/portal/ui';

export function OfficeSchedulesView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-schedules', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader v={v} title="Timetable" lead="Departure and arrival times for each route." size="sm" actions={[{ label: 'Add a time', to: '/office/schedules/new', icon: PlusIcon }]} />
      <ElTable
        v={v}
        source={{ entity: 'RouteSchedule', sort: 'departureTime:asc' }}
        columns={[
          { label: 'Route', value: (r: ViewRow) => fmt.label(r?.route, 'Route') },
          { label: 'Day', value: (r: ViewRow) => fmt.enum('RouteSchedule', 'dayOfWeek', r?.dayOfWeek), sort: 'dayOfWeek' },
          { label: 'Departs', value: (r: ViewRow) => fmt.clock(r?.departureTime), sort: 'departureTime' },
          { label: 'Arrives', value: (r: ViewRow) => fmt.clock(r?.arrivalTime), sort: 'arrivalTime' },
          {
            label: 'In use',
            value: (r: ViewRow) => fmt.bool(r?.isActive),
            node: (r: ViewRow) => (
              <Tag tone={r?.isActive ? 'success' : 'neutral'} dot>
                {r?.isActive ? 'Running' : 'Paused'}
              </Tag>
            ),
            sort: 'isActive',
            hide: 'sm',
          },
        ]}
        filters={['dayOfWeek', 'isActive']}
        export
        rowActions={['edit', 'delete']}
        pageSize={12}
        caption="Timetable"
        empty="No times yet. Add departure times for a route."
      />
    </div>
  );
}
