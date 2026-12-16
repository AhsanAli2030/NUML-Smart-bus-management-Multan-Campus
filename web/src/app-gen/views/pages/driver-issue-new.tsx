'use client';

import * as React from 'react';
import { BlockView, PageLoading, PageProblem, usePage } from '@/appkit/view-runtime';
import { ElPageHeader } from '@/appkit/el-header';

export function DriverIssueNewView({ params }: { params: Record<string, string> }) {
  const v = usePage('driver-issue-new', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title={'Report an issue'}
        lead={'Breakdown, accident or delay: tell the office.'}
        back={{ to: '/driver/issues', label: 'My reports' }}
        size={'sm'}
        variant="standard"
        studio="pages/driver-issue-new/view/0"
      />
      <div className="pt-form">
        <div data-studio="pages/driver-issue-new/view/1/children/1" className="min-w-0">
          <BlockView v={v} index={0} />
        </div>
        <aside className="pt-help">{'Once saved it is in My reports, and can be changed there at any time.'}</aside>
      </div>
    </div>
  );
}
