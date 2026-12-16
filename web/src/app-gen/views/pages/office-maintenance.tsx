'use client';

import * as React from 'react';
import { PlusIcon } from 'lucide-react';
import { PageLoading, PageProblem, fmt, pathTo, usePage, type ViewRow } from '@/appkit/view-runtime';
import { ElFigures } from '@/appkit/el-figures';
import { ElPageHeader } from '@/appkit/el-header';
import { ElTable } from '@/appkit/el-table';

export function OfficeMaintenanceView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-maintenance', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title="Maintenance"
        lead="Workshop jobs, dates and costs for the fleet."
        size="sm"
        actions={[{ label: 'Schedule maintenance', to: '/office/maintenance/new', icon: PlusIcon }]}
      />
      <ElFigures
        v={v}
        variant="cards"
        items={[
          { label: 'Scheduled', entity: 'MaintenanceLog', state: ['SCHEDULED'] },
          { label: 'In progress', entity: 'MaintenanceLog', state: ['IN_PROGRESS'], alert: true },
          { label: 'Completed', entity: 'MaintenanceLog', state: ['COMPLETED'] },
          { label: 'Total cost', entity: 'MaintenanceLog', metric: 'sum.cost', state: ['COMPLETED'], format: 'money' },
        ]}
      />
      <ElTable
        v={v}
        source={{ entity: 'MaintenanceLog', sort: 'scheduledDate:desc' }}
        columns={[
          {
            label: 'Job',
            value: (r: ViewRow) => fmt.text(r?.title),
            node: (r: ViewRow) => (
              <span className="grid leading-snug">
                <span className="font-semibold">{fmt.text(r?.title)}</span>
                <span className="text-[0.8125rem] font-normal text-muted-foreground">{fmt.text(r?.reference)}</span>
              </span>
            ),
            sort: 'title',
          },
          { label: 'Bus', value: (r: ViewRow) => fmt.label(r?.bus, 'Bus') },
          { label: 'Date', value: (r: ViewRow) => fmt.dateOnly(r?.scheduledDate), sort: 'scheduledDate', hide: 'sm' },
          { label: 'Workshop', value: (r: ViewRow) => fmt.text(r?.serviceProvider), sort: 'serviceProvider', hide: 'lg' },
          { label: 'Cost', value: (r: ViewRow) => fmt.money(r?.cost), sort: 'cost', hide: 'md', align: 'end' },
          { label: 'Status', status: (r: ViewRow) => r?.state, sort: 'state', align: 'end' },
        ]}
        to={(r: ViewRow) => pathTo('office-maintenance-job', { id: r?.id })}
        workflow="maintenanceLogFlow"
        search
        filters={['state']}
        export
        pageSize={12}
        caption="Maintenance"
        empty="No maintenance scheduled."
      />
    </div>
  );
}
