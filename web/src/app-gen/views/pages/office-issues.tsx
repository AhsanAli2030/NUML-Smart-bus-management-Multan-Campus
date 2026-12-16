'use client';

import * as React from 'react';
import { PageLoading, PageProblem, fmt, pathTo, usePage, type ViewRow } from '@/appkit/view-runtime';
import { ElFigures } from '@/appkit/el-figures';
import { ElPageHeader } from '@/appkit/el-header';
import { ElTable } from '@/appkit/el-table';

export function OfficeIssuesView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-issues', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader v={v} title="Bus issues" lead="Breakdowns, delays and other problems drivers have reported." size="sm" />
      <ElFigures
        v={v}
        variant="cards"
        items={[
          { label: 'Open', entity: 'BusIssue', state: ['OPEN'], alert: true },
          { label: 'In progress', entity: 'BusIssue', state: ['IN_PROGRESS'] },
          { label: 'Resolved', entity: 'BusIssue', state: ['RESOLVED'] },
          { label: 'Closed', entity: 'BusIssue', state: ['CLOSED'] },
        ]}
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
          { label: 'Driver', value: (r: ViewRow) => fmt.label(r?.driver, 'Driver'), hide: 'sm' },
          { label: 'Reported', value: (r: ViewRow) => fmt.date(r?.createdAt), sort: 'createdAt', hide: 'sm' },
          { label: 'Status', status: (r: ViewRow) => r?.state, sort: 'state', align: 'end' },
        ]}
        to={(r: ViewRow) => pathTo('office-issue', { id: r?.id })}
        workflow="busIssueFlow"
        search
        filters={['state', 'issueType']}
        export
        pageSize={12}
        caption="Bus issues"
        empty="No issues reported."
      />
    </div>
  );
}
