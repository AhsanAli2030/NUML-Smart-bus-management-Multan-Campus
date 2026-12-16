'use client';

import * as React from 'react';
import { PageLoading, PageProblem, usePage } from '@/appkit/view-runtime';
import { ElAccountSettings, ElSessions } from '@/appkit/el-account';
import { ElPageHeader } from '@/appkit/el-header';

export function DriverSettingsView({ params }: { params: Record<string, string> }) {
  const v = usePage('driver-settings', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page pt-page-narrow">
      <ElPageHeader v={v} title={'Account settings'} lead={'Your name, password and the devices you drive with.'} size={'sm'} variant="standard" studio="pages/driver-settings/view/0" />
      <section data-studio="pages/driver-settings/view/2" className="pt-section">
        <div data-studio="pages/driver-settings/view/2/children/0">
          <h2 data-studio="pages/driver-settings/view/2/children/0/children/0" className="pt-h2">
            {'Your account'}
          </h2>
          <p data-studio="pages/driver-settings/view/2/children/0/children/1" className="pt-note">
            {'Update your name and change your password.'}
          </p>
        </div>
        <ElAccountSettings v={v} sections={['profile', 'security']} variant="stacked" studio="pages/driver-settings/view/2/children/1" />
      </section>
      <section data-studio="pages/driver-settings/view/3" className="pt-section">
        <div data-studio="pages/driver-settings/view/3/children/0">
          <h2 data-studio="pages/driver-settings/view/3/children/0/children/0" className="pt-h2">
            {'Signed-in devices'}
          </h2>
          <p data-studio="pages/driver-settings/view/3/children/0/children/1" className="pt-note">
            {"Sign out any phone or browser you don't recognise."}
          </p>
        </div>
        <ElSessions v={v} studio="pages/driver-settings/view/3/children/1" />
      </section>
    </div>
  );
}
