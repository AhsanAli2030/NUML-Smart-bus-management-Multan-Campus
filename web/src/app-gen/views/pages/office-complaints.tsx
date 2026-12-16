'use client';

import * as React from 'react';
import { PageLoading, PageProblem, fmt, pathTo, usePage, type ViewRow } from '@/appkit/view-runtime';
import { ElFigures } from '@/appkit/el-figures';
import { ElPageHeader } from '@/appkit/el-header';
import { ElTable } from '@/appkit/el-table';

export function OfficeComplaintsView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-complaints', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader v={v} title="Complaints" lead="What students have reported, and where each one stands." size="sm" />
      <ElFigures
        v={v}
        variant="cards"
        items={[
          { label: 'Open', entity: 'Complaint', state: ['OPEN'], alert: true },
          { label: 'In progress', entity: 'Complaint', state: ['IN_PROGRESS'] },
          { label: 'Resolved', entity: 'Complaint', state: ['RESOLVED'] },
          { label: 'Closed', entity: 'Complaint', state: ['CLOSED'] },
        ]}
      />
      <ElTable
        v={v}
        source={{ entity: 'Complaint', sort: 'createdAt:desc' }}
        columns={[
          {
            label: 'Subject',
            value: (r: ViewRow) => fmt.text(r?.subject),
            node: (r: ViewRow) => (
              <span className="grid leading-snug">
                <span className="font-semibold">{fmt.text(r?.subject)}</span>
                <span className="text-[0.8125rem] font-normal text-muted-foreground">{fmt.text(r?.reference)}</span>
              </span>
            ),
            sort: 'subject',
          },
          { label: 'Student', value: (r: ViewRow) => fmt.label(r?.student, 'Student') },
          { label: 'Filed', value: (r: ViewRow) => fmt.date(r?.createdAt), sort: 'createdAt', hide: 'sm' },
          { label: 'Status', status: (r: ViewRow) => r?.state, sort: 'state', align: 'end' },
        ]}
        to={(r: ViewRow) => pathTo('office-complaint', { id: r?.id })}
        workflow="complaintFlow"
        search
        filters={['state']}
        export
        pageSize={12}
        caption="Complaints"
        empty="No complaints have been filed."
      />
    </div>
  );
}
