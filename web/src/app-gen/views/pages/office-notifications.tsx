'use client';

import * as React from 'react';
import { LayoutDashboardIcon } from 'lucide-react';
import { PageLoading, PageProblem, usePage } from '@/appkit/view-runtime';
import { ElPageHeader } from '@/appkit/el-header';
import { ElNotificationCenter } from '@/appkit/el-notifications';

export function OfficeNotificationsView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-notifications', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title={'Notifications'}
        lead={'Unread ones come first.'}
        actions={[{ label: 'Dashboard', to: '/office', icon: LayoutDashboardIcon, variant: 'outline' }]}
        size={'sm'}
        variant="standard"
        studio="pages/office-notifications/view/0"
      />
      <ElNotificationCenter v={v} variant="split" studio="pages/office-notifications/view/2" />
    </div>
  );
}
