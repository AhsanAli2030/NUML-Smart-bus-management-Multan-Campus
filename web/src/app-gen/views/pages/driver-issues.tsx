'use client';

import * as React from 'react';
import { PlusIcon } from 'lucide-react';
import { PageLoading, PageProblem, fmt, pathTo, usePage, type ViewRow } from '@/appkit/view-runtime';
import { ElPageHeader } from '@/appkit/el-header';
import { ElTable } from '@/appkit/el-table';

export function DriverIssuesView({ params }: { params: Record<string, string> }) {
  const v = usePage('driver-issues', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title="My reports"
        lead="Problems you have reported and what the office has done."
        size="sm"
        actions={[{ label: 'Report an issue', to: '/driver/issues/new', icon: PlusIcon }]}
      />
      <ElTable
        v={v}
        source={{ entity: 'BusIssue', sort: 'createdAt:desc' }}
        columns={[
          {
            label: 'Issue',
            value: (r: ViewRow) => fmt.enum('BusIssue', 'issueType', r?.issueType),
            node: (r: ViewRow) => (
              <span className="grid leading-snug">
                <span className="font-semibold">{fmt.enum('BusIssue', 'issueType', r?.issueType)}</span>
                <span className="text-[0.8125rem] font-normal text-muted-foreground">{fmt.text(r?.reference)}</span>
              </span>
            ),
            sort: 'issueType',
          },
          { label: 'Bus', value: (r: ViewRow) => fmt.label(r?.bus, 'Bus') },
          { label: 'Driver', value: (r: ViewRow) => fmt.label(r?.driver, 'Driver'), hide: 'md' },
          { label: 'Reported', value: (r: ViewRow) => fmt.date(r?.createdAt), sort: 'createdAt', hide: 'sm' },
          { label: 'Status', status: (r: ViewRow) => r?.state, sort: 'state', align: 'end' },
        ]}
        to={(r: ViewRow) => pathTo('driver-issue', { id: r?.id })}
        workflow="busIssueFlow"
        search
        filters={['state', 'issueType']}
        export
        pageSize={12}
        caption="My reports"
        empty="No reports yet. Use Report an issue if something goes wrong."
      />
    </div>
  );
}
