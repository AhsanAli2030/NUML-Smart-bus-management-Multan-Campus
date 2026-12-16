'use client';

import * as React from 'react';
import { PageLoading, PageProblem, fmt, pathTo, usePage, type ViewRow } from '@/appkit/view-runtime';
import { ElPageHeader } from '@/appkit/el-header';
import { ElTable } from '@/appkit/el-table';

export function HeadAuditLogView({ params }: { params: Record<string, string> }) {
  const v = usePage('head-audit-log', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader v={v} title="Audit log" lead="Who changed what, and when." size="sm" />
      <ElTable
        v={v}
        source={{ entity: 'AuditLog', sort: 'createdAt:desc' }}
        columns={[
          { label: 'When', value: (r: ViewRow) => fmt.datetime(r?.createdAt), sort: 'createdAt' },
          { label: 'Person', value: (r: ViewRow) => fmt.text(r?.actor), sort: 'actor' },
          { label: 'Action', value: (r: ViewRow) => fmt.text(r?.action), sort: 'action', hide: 'sm' },
          { label: 'Record', value: (r: ViewRow) => fmt.text(r?.entity), sort: 'entity', hide: 'sm' },
        ]}
        to={(r: ViewRow) => pathTo('head-audit-entry', { id: r?.id })}
        search
        export
        pageSize={12}
        caption="Audit log"
        empty="Nothing recorded yet."
      />
    </div>
  );
}
