'use client';

import * as React from 'react';
import { BlockView, PageLoading, PageProblem, usePage } from '@/appkit/view-runtime';
import { ElPageHeader } from '@/appkit/el-header';

export function OfficeMaintenanceFormView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-maintenance-form', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title={'Schedule maintenance'}
        lead={'Plan service work for a bus.'}
        back={{ to: '/office/maintenance', label: 'Maintenance' }}
        size={'sm'}
        variant="standard"
        studio="pages/office-maintenance-form/view/0"
      />
      <div className="pt-form">
        <div data-studio="pages/office-maintenance-form/view/1/children/1" className="min-w-0">
          <BlockView v={v} index={0} />
        </div>
        <aside className="pt-help">{'Once saved it is in Maintenance, and can be changed there at any time.'}</aside>
      </div>
    </div>
  );
}
