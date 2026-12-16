'use client';

import * as React from 'react';
import { PlusIcon } from 'lucide-react';
import { ElPageHeader } from '@/appkit/el-header';
import { ElTable } from '@/appkit/el-table';
import { PageLoading, PageProblem, fmt, pathTo, usePage, type ViewRow } from '@/appkit/view-runtime';

export function StudentComplaintsView({ params }: { params: Record<string, string> }) {
  const v = usePage('student-complaints', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title="Complaints"
        lead="Problems you have reported and the office's response."
        actions={[{ label: 'File a complaint', to: '/my/complaints/new', icon: PlusIcon }]}
        size="sm"
      />
      <ElTable
        v={v}
        source={{ entity: 'Complaint', sort: 'createdAt:desc' }}
        columns={[
          { label: 'Subject', value: (r: ViewRow) => fmt.text(r?.subject), sort: 'subject' },
          { label: 'Number', value: (r: ViewRow) => fmt.text(r?.reference), hide: 'sm' },
          { label: 'Filed', value: (r: ViewRow) => fmt.date(r?.createdAt), sort: 'createdAt' },
          { label: 'Status', status: (r: ViewRow) => r?.state, sort: 'state', align: 'end' },
        ]}
        to={(r: ViewRow) => pathTo('student-complaint', { id: r?.id })}
        workflow="complaintFlow"
        search
        filters={['state']}
        pageSize={12}
        caption="My complaints"
        empty="Nothing filed yet. If something on the bus or route went wrong, tell us."
      />
    </div>
  );
}
