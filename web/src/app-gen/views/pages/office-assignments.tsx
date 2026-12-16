'use client';

import * as React from 'react';
import { PlusIcon } from 'lucide-react';
import { PageLoading, PageProblem, fmt, usePage, type ViewRow } from '@/appkit/view-runtime';
import { ElPageHeader } from '@/appkit/el-header';
import { ElTable } from '@/appkit/el-table';
import { Tag } from '@/portal/ui';

export function OfficeAssignmentsView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-assignments', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title="Driver assignments"
        lead="Which driver is responsible for which bus."
        size="sm"
        actions={[{ label: 'Assign a driver', to: '/office/assignments/new', icon: PlusIcon }]}
      />
      <ElTable
        v={v}
        source={{ entity: 'BusDriverAssignment', sort: 'assignedAt:desc' }}
        columns={[
          { label: 'Bus', value: (r: ViewRow) => fmt.label(r?.bus, 'Bus') },
          { label: 'Driver', value: (r: ViewRow) => fmt.label(r?.driver, 'Driver') },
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
        caption="Driver assignments"
        empty="No driver assignments yet."
      />
    </div>
  );
}
