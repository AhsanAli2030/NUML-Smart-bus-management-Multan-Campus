'use client';

import * as React from 'react';
import { PageLoading, PageProblem, fmt, pathTo, usePage, type ViewRow } from '@/appkit/view-runtime';
import { ElFigures } from '@/appkit/el-figures';
import { ElPageHeader } from '@/appkit/el-header';
import { ElTable } from '@/appkit/el-table';
import { Person } from '@/portal/ui';

export function OfficeStudentsView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-students', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader v={v} title="Students" lead="Student registrations and their transport records." size="sm" />
      <ElFigures
        v={v}
        variant="cards"
        items={[
          { label: 'All students', entity: 'Student' },
          { label: 'Waiting for approval', entity: 'Student', state: ['AWAITING_APPROVAL'], alert: true },
          { label: 'Approved', entity: 'Student', state: ['APPROVED'] },
          { label: 'Deactivated', entity: 'Student', state: ['DEACTIVATED'] },
        ]}
      />
      <ElTable
        v={v}
        source={{ entity: 'Student' }}
        columns={[
          {
            label: 'Student',
            value: (r: ViewRow) => fmt.text(r?.firstName) + ' ' + fmt.text(r?.lastName),
            node: (r: ViewRow) => <Person first={r?.firstName} last={r?.lastName} sub={r?.studentId} photo={r?.profilePhoto} />,
            sort: 'firstName',
          },
          { label: 'Department', value: (r: ViewRow) => fmt.text(r?.department), sort: 'department', hide: 'sm' },
          { label: 'Programme', value: (r: ViewRow) => fmt.text(r?.program), sort: 'program', hide: 'md' },
          { label: 'Semester', value: (r: ViewRow) => fmt.number(r?.semester), sort: 'semester', hide: 'md' },
          { label: 'Registered', value: (r: ViewRow) => fmt.date(r?.createdAt), sort: 'createdAt', hide: 'lg' },
          { label: 'Status', status: (r: ViewRow) => r?.state, sort: 'state', align: 'end' },
        ]}
        to={(r: ViewRow) => pathTo('office-student', { id: r?.id })}
        workflow="studentFlow"
        search
        filters={['state']}
        export
        pageSize={12}
        caption="Students"
        empty="No students have registered yet."
      />
    </div>
  );
}
