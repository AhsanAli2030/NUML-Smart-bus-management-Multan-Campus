'use client';

import * as React from 'react';
import { BlockView, PageLoading, PageProblem, usePage } from '@/appkit/view-runtime';
import { ElPageHeader } from '@/appkit/el-header';

export function OfficeRouteAssignmentNewView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-route-assignment-new', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title={'Put a bus on a route'}
        lead={'Pick a bus and a route.'}
        back={{ to: '/office/route-assignments', label: 'Route assignments' }}
        size={'sm'}
        variant="standard"
        studio="pages/office-route-assignment-new/view/0"
      />
      <div className="pt-form">
        <div data-studio="pages/office-route-assignment-new/view/1/children/1" className="min-w-0">
          <BlockView v={v} index={0} />
        </div>
        <aside className="pt-help">{'Once saved it is in Route assignments, and can be changed there at any time.'}</aside>
      </div>
    </div>
  );
}
