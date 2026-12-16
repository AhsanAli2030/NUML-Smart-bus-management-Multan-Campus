'use client';

import * as React from 'react';
import { BlockView, PageLoading, PageProblem, usePage } from '@/appkit/view-runtime';
import { ElPageHeader } from '@/appkit/el-header';

export function OfficeRouteStopFormView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-route-stop-form', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title={'Add a stop'}
        lead={'Name the stop and set its order.'}
        back={{ to: '/office/routes/stops', label: 'Route stops' }}
        size={'sm'}
        variant="standard"
        studio="pages/office-route-stop-form/view/0"
      />
      <div className="pt-form">
        <div data-studio="pages/office-route-stop-form/view/1/children/1" className="min-w-0">
          <BlockView v={v} index={0} />
        </div>
        <aside className="pt-help">{'Once saved it is in Route stops, and can be changed there at any time.'}</aside>
      </div>
    </div>
  );
}
