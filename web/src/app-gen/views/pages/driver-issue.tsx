'use client';

import * as React from 'react';
import { BlockView, PageLoading, PageProblem, fmt, usePage } from '@/appkit/view-runtime';
import { ElPageHeader } from '@/appkit/el-header';
import { ElStatus } from '@/appkit/el-status';

export function DriverIssueView({ params }: { params: Record<string, string> }) {
  const v = usePage('driver-issue', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title={fmt.enum('BusIssue', 'issueType', v.page.r?.issueType)}
        lead={`Report ${fmt.text(v.page.r?.reference)}, bus ${fmt.label(v.page.r?.bus, 'Bus')}`}
        back={{ to: '/driver/issues', label: 'My reports' }}
        size={'sm'}
        variant="standard"
        studio="pages/driver-issue/view/0/children/0"
      >
        <ElStatus v={v} value={v.page.r?.state} size={'md'} variant="pill" workflow="busIssueFlow" studio="pages/driver-issue/view/0/children/0/children/0" />
      </ElPageHeader>
      <div className="pt-record">
        <div className="pt-record-main">
          <BlockView v={v} index={1} />
          <div className="pt-record-late">
            <BlockView v={v} index={2} />
          </div>
        </div>
        <aside className="pt-record-side">
          <BlockView v={v} index={0} />
          <BlockView v={v} index={2} />
        </aside>
      </div>
    </div>
  );
}
