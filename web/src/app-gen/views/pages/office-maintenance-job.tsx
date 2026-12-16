'use client';

import * as React from 'react';
import { BlockView, PageLoading, PageProblem, fmt, usePage } from '@/appkit/view-runtime';
import { ElPageHeader } from '@/appkit/el-header';
import { ElStatus } from '@/appkit/el-status';

export function OfficeMaintenanceJobView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-maintenance-job', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title={fmt.text(v.page.r?.title)}
        lead={'Start work and complete it with the cost.'}
        back={{ to: '/office/maintenance', label: 'Maintenance' }}
        size={'sm'}
        variant="standard"
        studio="pages/office-maintenance-job/view/0/children/0"
      >
        <ElStatus v={v} value={v.page.r?.state} size={'md'} variant="pill" workflow="maintenanceLogFlow" studio="pages/office-maintenance-job/view/0/children/0/children/0" />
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
