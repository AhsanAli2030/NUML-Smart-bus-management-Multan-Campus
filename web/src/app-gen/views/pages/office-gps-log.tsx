'use client';

import * as React from 'react';
import { MapPin } from 'lucide-react';
import { ElPageHeader } from '@/appkit/el-header';
import { BlockView, PageLoading, PageProblem, fmt, usePage } from '@/appkit/view-runtime';
import { asPoint } from '@/portal/tracking/geo';
import { TrackMap } from '@/portal/tracking/map';
import { Empty } from '@/portal/ui';

export function OfficeGpsLogView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-gps-log', params);
  const row = v.page.r;
  const place = React.useMemo(() => {
    const at = asPoint(row?.position);
    return at ? [{ id: 'here', name: 'Recorded here', order: 1, at }] : [];
  }, [row?.position]);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title="Recorded position"
        lead={row?.recordedAt ? fmt.datetime(row.recordedAt) : 'No time was recorded.'}
        back={{ to: '/office/gps-logs', label: 'Location history' }}
        size="sm"
      />
      <section className="pt-card overflow-hidden">
        {place.length ? <TrackMap simple className="h-96" label="Recorded position" stops={place} /> : <Empty icon={MapPin} title="This record has no position" />}
      </section>
      <BlockView v={v} index={0} />
    </div>
  );
}
