'use client';

import * as React from 'react';
import { PageLoading, PageProblem, fmt, usePage, type ViewRow } from '@/appkit/view-runtime';
import { ElPageHeader } from '@/appkit/el-header';
import { ElTable } from '@/appkit/el-table';

export function OfficeLiveLocationsView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-live-locations', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader v={v} title="Latest positions" lead="The last position each GPS device reported." size="sm" />
      <ElTable
        v={v}
        source={{ entity: 'LiveBusLocation', sort: 'recordedAt:desc', live: 15 }}
        columns={[
          { label: 'Device', value: (r: ViewRow) => fmt.label(r?.device, 'IoTDevice') },
          { label: 'Position', value: (r: ViewRow) => (r?.position ? r.position.lat.toFixed(5) + ', ' + r.position.lng.toFixed(5) : 'No position yet') },
          { label: 'Speed', value: (r: ViewRow) => (r?.speed == null ? '' : fmt.decimal(r.speed, 0) + ' km/h'), sort: 'speed', hide: 'sm' },
          { label: 'Accuracy', value: (r: ViewRow) => (r?.accuracy == null ? '' : '±' + fmt.decimal(r.accuracy, 0) + ' m'), sort: 'accuracy', hide: 'md' },
          { label: 'Last updated', value: (r: ViewRow) => (r?.recordedAt ? fmt.relative(r.recordedAt) : 'Never'), sort: 'recordedAt' },
        ]}
        export
        pageSize={12}
        caption="Latest positions"
        empty="No device has reported a position yet."
      />
    </div>
  );
}
