'use client';

import * as React from 'react';
import { PageLoading, PageProblem, ViewLink, usePage } from '@/appkit/view-runtime';
import { ElPageHeader } from '@/appkit/el-header';
import { ElNotificationCenter } from '@/appkit/el-notifications';

export function DriverNotificationsView({ params }: { params: Record<string, string> }) {
  const v = usePage('driver-notifications', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader v={v} title={'Your notifications'} lead={'Trip changes, assignments and notices from the office.'} size={'sm'} variant="standard" studio="pages/driver-notifications/view/0" />
      <ElNotificationCenter v={v} title={'Inbox'} group={'day'} limit={30} toast={true} variant="split" studio="pages/driver-notifications/view/2" />
      <p data-studio="pages/driver-notifications/view/3" className="pt-note">
        {'Looking for something older? See '}
        <ViewLink href={'/driver/announcements'} studio="pages/driver-notifications/view/3/children/1" className="pt-link">
          {'announcements'}
        </ViewLink>
        {' or your '}
        <ViewLink href={'/driver/trips'} studio="pages/driver-notifications/view/3/children/3" className="pt-link">
          {'trips'}
        </ViewLink>
        {'.'}
      </p>
    </div>
  );
}
