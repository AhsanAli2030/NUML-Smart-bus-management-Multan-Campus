'use client';

import * as React from 'react';
import { BlockView, PageLoading, PageProblem, fmt, usePage } from '@/appkit/view-runtime';
import { ElPageHeader } from '@/appkit/el-header';
import { ElStatus } from '@/appkit/el-status';

export function DriverTripView({ params }: { params: Record<string, string> }) {
  const v = usePage('driver-trip', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title={fmt.label(v.page.r?.route, 'Route')}
        lead={`Trip ${fmt.text(v.page.r?.reference)}, ${fmt.datetime(v.page.r?.scheduledStart)}`}
        back={{ to: '/driver/trips', label: 'My trips' }}
        size={'sm'}
        variant="standard"
        studio="pages/driver-trip/view/0/children/0"
      >
        <ElStatus v={v} value={v.page.r?.state} size={'md'} variant="pill" workflow="tripFlow" studio="pages/driver-trip/view/0/children/0/children/0" />
      </ElPageHeader>
      <div className="pt-record">
        <div className="pt-record-main">
          <BlockView v={v} index={1} />
          <BlockView v={v} index={2} />
          <div className="pt-record-late">
            <BlockView v={v} index={3} />
          </div>
        </div>
        <aside className="pt-record-side">
          <BlockView v={v} index={0} />
          <BlockView v={v} index={3} />
        </aside>
      </div>
    </div>
  );
}
