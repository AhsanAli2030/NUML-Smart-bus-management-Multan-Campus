'use client';

import * as React from 'react';
import { BlockView, PageLoading, PageProblem, fmt, usePage } from '@/appkit/view-runtime';
import { ElPageHeader } from '@/appkit/el-header';
import { ElStatus } from '@/appkit/el-status';

export function OfficeRouteView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-route', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title={fmt.text(v.page.r?.name)}
        lead={'Stops, schedule and buses on this route.'}
        back={{ to: '/office/routes', label: 'Routes' }}
        size={'sm'}
        variant="standard"
        studio="pages/office-route/view/0/children/0"
      >
        <ElStatus v={v} value={v.page.r?.state} size={'md'} variant="pill" workflow="routeFlow" studio="pages/office-route/view/0/children/0/children/0" />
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
