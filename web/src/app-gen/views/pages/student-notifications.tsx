'use client';

import * as React from 'react';
import { PageLoading, PageProblem, usePage } from '@/appkit/view-runtime';
import { ElPageHeader } from '@/appkit/el-header';
import { ElNotificationCenter } from '@/appkit/el-notifications';

export function StudentNotificationsView({ params }: { params: Record<string, string> }) {
  const v = usePage('student-notifications', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title={'Your notifications'}
        lead={'Updates on your applications, vouchers, bus card and complaints.'}
        back={{ to: '/my', label: 'My transport' }}
        size={'sm'}
        variant="standard"
        studio="pages/student-notifications/view/0"
      />
      <ElNotificationCenter v={v} title={'Notifications'} group={'day'} limit={30} toast={true} variant="split" studio="pages/student-notifications/view/2" />
    </div>
  );
}
