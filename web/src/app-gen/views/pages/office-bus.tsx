'use client';

import * as React from 'react';
import { BlockView, PageLoading, PageProblem, fmt, usePage } from '@/appkit/view-runtime';
import { ElPageHeader } from '@/appkit/el-header';
import { ElStatus } from '@/appkit/el-status';

export function OfficeBusView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-bus', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title={fmt.text(v.page.r?.busNumber)}
        lead={'Drivers, routes, maintenance and cards for this bus.'}
        back={{ to: '/office/buses', label: 'Buses' }}
        size={'sm'}
        variant="standard"
        studio="pages/office-bus/view/0/children/0"
      >
        <ElStatus v={v} value={v.page.r?.state} size={'md'} variant="pill" workflow="busFlow" studio="pages/office-bus/view/0/children/0/children/0" />
      </ElPageHeader>
      <div className="pt-record">
        <div className="pt-record-main">
          <BlockView v={v} index={1} />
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
