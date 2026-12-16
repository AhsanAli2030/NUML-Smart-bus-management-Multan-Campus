'use client';

import * as React from 'react';
import { ElPageHeader } from '@/appkit/el-header';
import { ElKeyValue } from '@/appkit/el-keyvalue';
import { PageLoading, PageProblem, fmt, usePage } from '@/appkit/view-runtime';
import { Facts, Panel } from '@/portal/ui';

export function HeadAuditEntryView({ params }: { params: Record<string, string> }) {
  const v = usePage('head-audit-entry', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  const entry = v.page.entry;
  return (
    <div className="pt-page">
      <ElPageHeader v={v} title={fmt.text(entry?.action)} lead={fmt.datetime(entry?.createdAt)} back={{ to: '/office/audit', label: 'Audit log' }} size="sm" />
      <Panel title="Change">
        <Facts
          columns={3}
          items={[
            { label: 'Person', value: fmt.text(entry?.actor) },
            { label: 'Action', value: fmt.text(entry?.action) },
            { label: 'Record', value: fmt.text(entry?.entity) },
          ]}
        />
      </Panel>
      <div className="grid items-start gap-5 md:grid-cols-2">
        <Panel title="Before">
          <ElKeyValue v={v} record={entry} field="beforeState" entity="AuditLog" info={{ name: 'beforeState', label: 'Before state', type: 'json', entity: 'AuditLog' }} />
        </Panel>
        <Panel title="After">
          <ElKeyValue v={v} record={entry} field="afterState" entity="AuditLog" info={{ name: 'afterState', label: 'After state', type: 'json', entity: 'AuditLog' }} />
        </Panel>
      </div>
    </div>
  );
}
