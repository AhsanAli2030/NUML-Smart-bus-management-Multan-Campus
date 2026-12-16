'use client';

import * as React from 'react';
import { BlockView, PageLoading, PageProblem, usePage } from '@/appkit/view-runtime';
import { ElPageHeader } from '@/appkit/el-header';

export function HeadSettingFormView({ params }: { params: Record<string, string> }) {
  const v = usePage('head-setting-form', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title={'Add a setting'}
        lead={'A named value the system reads.'}
        back={{ to: '/office/system-settings', label: 'System settings' }}
        size={'sm'}
        variant="standard"
        studio="pages/head-setting-form/view/0"
      />
      <div className="pt-form">
        <div data-studio="pages/head-setting-form/view/1/children/1" className="min-w-0">
          <BlockView v={v} index={0} />
        </div>
        <aside className="pt-help">{'Once saved it is in System settings, and can be changed there at any time.'}</aside>
      </div>
    </div>
  );
}
