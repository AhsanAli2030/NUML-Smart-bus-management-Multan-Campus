'use client';

import * as React from 'react';
import { BlockView, PageLoading, PageProblem, fmt, usePage } from '@/appkit/view-runtime';
import { ElPageHeader } from '@/appkit/el-header';
import { ElStatus } from '@/appkit/el-status';

export function OfficeApplicationView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-application', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title={fmt.label(v.page.r?.student, 'Student')}
        lead={`Application ${fmt.text(v.page.r?.reference)}, ${fmt.label(v.page.r?.route, 'Route')}`}
        back={{ to: '/office/applications', label: 'Applications' }}
        size={'sm'}
        variant="standard"
        studio="pages/office-application/view/0/children/0"
      >
        <ElStatus v={v} value={v.page.r?.state} size={'md'} variant="pill" workflow="transportApplicationFlow" studio="pages/office-application/view/0/children/0/children/0" />
      </ElPageHeader>
      <div className="pt-record">
        <div className="pt-record-main">
          <BlockView v={v} index={1} />
          <BlockView v={v} index={2} />
          <BlockView v={v} index={3} />
          <div className="pt-record-late">
            <BlockView v={v} index={4} />
          </div>
        </div>
        <aside className="pt-record-side">
          <BlockView v={v} index={0} />
          <BlockView v={v} index={4} />
        </aside>
      </div>
    </div>
  );
}
