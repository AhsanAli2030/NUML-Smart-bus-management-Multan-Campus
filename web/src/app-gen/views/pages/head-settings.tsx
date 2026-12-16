'use client';

import * as React from 'react';
import { PlusIcon } from 'lucide-react';
import { PageLoading, PageProblem, fmt, usePage, type ViewRow } from '@/appkit/view-runtime';
import { ElPageHeader } from '@/appkit/el-header';
import { ElTable } from '@/appkit/el-table';

export function HeadSettingsView({ params }: { params: Record<string, string> }) {
  const v = usePage('head-settings', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title="System settings"
        lead="Values the transport system reads, such as fees and limits."
        size="sm"
        actions={[{ label: 'Add a setting', to: '/office/system-settings/new', icon: PlusIcon }]}
      />
      <ElTable
        v={v}
        source={{ entity: 'SystemConfig', sort: 'key:asc' }}
        columns={[
          { label: 'Setting', value: (r: ViewRow) => fmt.text(r?.key), sort: 'key' },
          { label: 'Value', value: (r: ViewRow) => fmt.text(r?.value), sort: 'value' },
          { label: 'Description', value: (r: ViewRow) => fmt.text(r?.description), hide: 'sm' },
        ]}
        search
        export
        rowActions={['edit', 'delete']}
        pageSize={12}
        caption="System settings"
        empty="No settings yet. Add the first."
      />
    </div>
  );
}
