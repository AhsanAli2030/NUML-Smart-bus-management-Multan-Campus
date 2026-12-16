'use client';

import * as React from 'react';
import { PageLoading, PageProblem, fmt, pathTo, usePage, type ViewRow } from '@/appkit/view-runtime';
import { ElPageHeader } from '@/appkit/el-header';
import { ElTable } from '@/appkit/el-table';

export function OfficeGpsLogsView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-gps-logs', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader v={v} title="Location history" lead="Every position recorded by the GPS devices." size="sm" />
      <ElTable
        v={v}
        source={{ entity: 'GpsLog', sort: 'recordedAt:desc' }}
        columns={[
          { label: 'Device', value: (r: ViewRow) => fmt.label(r?.device, 'IoTDevice') },
          { label: 'Trip', value: (r: ViewRow) => fmt.label(r?.trip, 'Trip'), hide: 'sm' },
          { label: 'Position', value: (r: ViewRow) => (r?.position ? r.position.lat.toFixed(5) + ', ' + r.position.lng.toFixed(5) : 'No position') },
          { label: 'Speed', value: (r: ViewRow) => (r?.speed == null ? '' : fmt.decimal(r.speed, 0) + ' km/h'), sort: 'speed', hide: 'sm' },
          { label: 'Recorded', value: (r: ViewRow) => (r?.recordedAt ? fmt.datetime(r.recordedAt) : 'No time recorded'), sort: 'recordedAt' },
        ]}
        to={(r: ViewRow) => pathTo('office-gps-log', { id: r?.id })}
        export
        pageSize={12}
        caption="Location history"
        empty="No positions recorded yet."
      />
    </div>
  );
}
