'use client';

import * as React from 'react';
import { PencilIcon } from 'lucide-react';
import { BlockView, PageLoading, PageProblem, fmt, pathTo, usePage } from '@/appkit/view-runtime';
import { ElAttachments } from '@/appkit/el-attachments';
import { Panel } from '@/portal/ui';
import { ElPageHeader } from '@/appkit/el-header';
import { ElStatus } from '@/appkit/el-status';

export function OfficeStudentView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-student', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title={`${fmt.text(v.page.r?.firstName)} ${fmt.text(v.page.r?.lastName)}`}
        lead={'Profile, applications, vouchers and contacts.'}
        back={{ to: '/office/students', label: 'Students' }}
        actions={[{ label: 'Edit', to: pathTo('office-student-edit', { id: v.page.r?.id }), icon: PencilIcon, variant: 'outline' }]}
        size={'sm'}
        variant="standard"
        studio="pages/office-student/view/0/children/0"
      >
        <ElStatus v={v} value={v.page.r?.state} size={'md'} variant="pill" workflow="studentFlow" studio="pages/office-student/view/0/children/0/children/0" />
      </ElPageHeader>
      <div className="pt-record">
        <div className="pt-record-main">
          <BlockView v={v} index={1} />
          <Panel title="Files">
            <ElAttachments v={v} record={v.page.r} variant="list" entity="Student" studio="pages/office-student/view/1/children/1" />
          </Panel>
          <BlockView v={v} index={2} />
          <BlockView v={v} index={3} />
          <BlockView v={v} index={4} />
          <BlockView v={v} index={5} />
          <div className="pt-record-late">
            <BlockView v={v} index={6} />
          </div>
        </div>
        <aside className="pt-record-side">
          <BlockView v={v} index={0} />
          <BlockView v={v} index={6} />
        </aside>
      </div>
    </div>
  );
}
