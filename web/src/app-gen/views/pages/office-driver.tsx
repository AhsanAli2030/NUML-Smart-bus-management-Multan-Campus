'use client';

import * as React from 'react';
import { BlockView, PageLoading, PageProblem, fmt, usePage } from '@/appkit/view-runtime';
import { ElPageHeader } from '@/appkit/el-header';

export function OfficeDriverView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-driver', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title={`${fmt.text(v.page.r?.firstName)} ${fmt.text(v.page.r?.lastName)}`}
        lead={'Licence, buses driven and recent trips.'}
        back={{ to: '/office/drivers', label: 'Drivers' }}
        size={'sm'}
        variant="standard"
        studio="pages/office-driver/view/0/children/0"
      />
      <div className="pt-record-main">
        <BlockView v={v} index={0} />
        <BlockView v={v} index={1} />
        <BlockView v={v} index={2} />
      </div>
    </div>
  );
}
