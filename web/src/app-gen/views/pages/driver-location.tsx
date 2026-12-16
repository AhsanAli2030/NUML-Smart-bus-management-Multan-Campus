'use client';

import * as React from 'react';
import { useQuery } from '@tanstack/react-query';
import { ShieldAlert } from 'lucide-react';
import { ElPageHeader } from '@/appkit/el-header';
import { PageLoading, PageProblem, usePage } from '@/appkit/view-runtime';
import { PhoneShare } from '@/portal/phone/share';
import { tracking } from '@/portal/tracking/api';
import { Banner } from '@/portal/ui';

export function DriverLocationView({ params }: { params: Record<string, string> }) {
  const v = usePage('driver-location', params);
  const session = useQuery({ queryKey: ['tracking', 'session', 'me'], queryFn: () => tracking.session(), retry: false });
  if (v.loading || session.isLoading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader v={v} title="Share my location" lead="This phone becomes the GPS for your bus while you drive." size="sm" />
      {session.data ? (
        <PhoneShare id={`me-${v.user?.id ?? ''}`} session={session.data} />
      ) : (
        <Banner tone="warning" icon={ShieldAlert} title="You cannot share a location yet">
          {session.error?.message ?? 'Ask the transport office for help.'}
        </Banner>
      )}
    </div>
  );
}
