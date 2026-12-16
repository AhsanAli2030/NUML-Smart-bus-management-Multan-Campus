'use client';

import * as React from 'react';
import { BlockView, PageLoading, PageProblem, usePage } from '@/appkit/view-runtime';
import { ElPageHeader } from '@/appkit/el-header';

export function OfficeRouteFormView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-route-form', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title={'Add a route'}
        lead={'Define a route and its fare.'}
        back={{ to: '/office/routes', label: 'Routes' }}
        size={'sm'}
        variant="standard"
        studio="pages/office-route-form/view/0"
      />
      <div className="pt-form">
        <div data-studio="pages/office-route-form/view/1/children/1" className="min-w-0">
          <BlockView v={v} index={0} />
        </div>
        <aside className="pt-help">{'Once saved it is in Routes, and can be changed there at any time.'}</aside>
      </div>
    </div>
  );
}
