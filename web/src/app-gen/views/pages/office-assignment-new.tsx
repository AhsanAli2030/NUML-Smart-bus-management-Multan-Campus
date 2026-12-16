'use client';

import * as React from 'react';
import { BlockView, PageLoading, PageProblem, usePage } from '@/appkit/view-runtime';
import { ElPageHeader } from '@/appkit/el-header';

export function OfficeAssignmentNewView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-assignment-new', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title={'Assign a driver'}
        lead={'Pick a bus and a driver.'}
        back={{ to: '/office/assignments', label: 'Driver assignments' }}
        size={'sm'}
        variant="standard"
        studio="pages/office-assignment-new/view/0"
      />
      <div className="pt-form">
        <div data-studio="pages/office-assignment-new/view/1/children/1" className="min-w-0">
          <BlockView v={v} index={0} />
        </div>
        <aside className="pt-help">{'Once saved it is in Driver assignments, and can be changed there at any time.'}</aside>
      </div>
    </div>
  );
}
