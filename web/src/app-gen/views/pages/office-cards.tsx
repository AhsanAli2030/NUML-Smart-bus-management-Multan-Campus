'use client';

import * as React from 'react';
import { PageLoading, PageProblem, fmt, pathTo, usePage, type ViewRow } from '@/appkit/view-runtime';
import { ElFigures } from '@/appkit/el-figures';
import { ElPageHeader } from '@/appkit/el-header';
import { ElTable } from '@/appkit/el-table';

export function OfficeCardsView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-cards', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader v={v} title="Bus cards" lead="Every digital bus card issued to students." size="sm" />
      <ElFigures
        v={v}
        variant="cards"
        items={[
          { label: 'Active cards', entity: 'BusCard', state: ['ACTIVE'] },
          { label: 'Suspended', entity: 'BusCard', state: ['SUSPENDED'], alert: true },
          { label: 'Expired', entity: 'BusCard', state: ['EXPIRED'], alert: true },
          { label: 'Revoked', entity: 'BusCard', state: ['REVOKED'] },
        ]}
      />
      <ElTable
        v={v}
        source={{ entity: 'BusCard', sort: 'validUntil:asc' }}
        columns={[
          { label: 'Card number', value: (r: ViewRow) => fmt.text(r?.reference), sort: 'reference' },
          { label: 'Student', value: (r: ViewRow) => fmt.label(r?.student, 'Student') },
          { label: 'Bus', value: (r: ViewRow) => fmt.label(r?.bus, 'Bus'), hide: 'sm' },
          { label: 'Route', value: (r: ViewRow) => fmt.label(r?.route, 'Route'), hide: 'md' },
          { label: 'Valid until', value: (r: ViewRow) => fmt.dateOnly(r?.validUntil), sort: 'validUntil', hide: 'sm' },
          { label: 'Status', status: (r: ViewRow) => r?.state, sort: 'state', align: 'end' },
        ]}
        to={(r: ViewRow) => pathTo('office-card', { id: r?.id })}
        workflow="busCardFlow"
        search
        filters={['state']}
        export
        pageSize={12}
        caption="Bus cards"
        empty="No cards issued yet. Issue one from an approved application."
      />
    </div>
  );
}
