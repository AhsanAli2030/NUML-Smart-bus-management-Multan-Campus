'use client';

import * as React from 'react';
import { PlusIcon } from 'lucide-react';
import { PageLoading, PageProblem, fmt, usePage, type ViewRow } from '@/appkit/view-runtime';
import { ElFigures } from '@/appkit/el-figures';
import { ElPageHeader } from '@/appkit/el-header';
import { ElTable } from '@/appkit/el-table';
import { Tag } from '@/portal/ui';

export function OfficeDevicesView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-devices', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title="GPS devices"
        lead="The trackers fitted to buses and whether each one is reporting."
        size="sm"
        actions={[{ label: 'Add a device', to: '/office/devices/new', icon: PlusIcon }]}
      />
      <ElFigures
        v={v}
        variant="cards"
        items={[
          { label: 'Devices installed', entity: 'IoTDevice' },
          { label: 'Connected', entity: 'IoTDevice', metric: 'by.isOnline.true' },
          { label: 'Offline', entity: 'IoTDevice', metric: 'by.isOnline.false', alert: true },
          { label: 'Simulated', entity: 'IoTDevice', metric: 'by.isSimulated.true' },
        ]}
      />
      <ElTable
        v={v}
        source={{ entity: 'IoTDevice', sort: 'lastPingAt:desc' }}
        columns={[
          { label: 'Device', value: (r: ViewRow) => fmt.text(r?.deviceUID), sort: 'deviceUID' },
          { label: 'Bus', value: (r: ViewRow) => fmt.label(r?.bus, 'Bus') },
          {
            label: 'Source',
            value: (r: ViewRow) => (r?.isSimulated ? 'Simulated' : 'GPS tracker'),
            node: (r: ViewRow) => <Tag tone={r?.isSimulated ? 'warning' : 'info'}>{r?.isSimulated ? 'Simulated' : 'GPS tracker'}</Tag>,
            sort: 'isSimulated',
            hide: 'sm',
          },
          { label: 'Last message', value: (r: ViewRow) => (r?.lastPingAt ? fmt.relative(r.lastPingAt) : 'Never'), sort: 'lastPingAt', hide: 'sm' },
          {
            label: 'Connection',
            value: (r: ViewRow) => fmt.bool(r?.isOnline),
            node: (r: ViewRow) => (
              <Tag tone={r?.isOnline ? 'success' : 'neutral'} dot>
                {r?.isOnline ? 'GPS connected' : 'GPS offline'}
              </Tag>
            ),
            sort: 'isOnline',
          },
        ]}
        search
        filters={['isOnline', 'isSimulated']}
        export
        rowActions={['edit', 'delete']}
        pageSize={12}
        caption="GPS devices"
        empty="No GPS devices installed yet."
      />
    </div>
  );
}
