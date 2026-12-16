'use client';

import * as React from 'react';
import { PageLoading, PageProblem, usePage } from '@/appkit/view-runtime';
import { ElAccountSettings, ElSessions } from '@/appkit/el-account';
import { ElPageHeader } from '@/appkit/el-header';

export function StudentSettingsView({ params }: { params: Record<string, string> }) {
  const v = usePage('student-settings', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page pt-page-narrow">
      <ElPageHeader v={v} title={'Account settings'} lead={'Your name, sign-in details and the devices you use.'} size={'sm'} variant="standard" studio="pages/student-settings/view/0" />
      <section data-studio="pages/student-settings/view/2" className="voucherGroup grid gap-6 border-t border-border pt-6">
        <h2 data-studio="pages/student-settings/view/2/children/0" className="pt-h2">
          {'Account'}
        </h2>
        <ElAccountSettings v={v} sections={['profile', 'security', 'data']} variant="stacked" studio="pages/student-settings/view/2/children/1" />
      </section>
      <section data-studio="pages/student-settings/view/3" className="grid gap-4 border-t border-dashed border-border pt-6 mt-6">
        <h2 data-studio="pages/student-settings/view/3/children/0" className="pt-h2">
          {'Signed-in devices'}
        </h2>
        <p data-studio="pages/student-settings/view/3/children/1" className="pt-note">
          {"Sign out any phone or computer you don't recognise."}
        </p>
        <ElSessions v={v} variant="list" studio="pages/student-settings/view/3/children/2" />
      </section>
    </div>
  );
}
