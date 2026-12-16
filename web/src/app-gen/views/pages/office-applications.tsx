'use client';

import * as React from 'react';
import { Columns3, Rows3 } from 'lucide-react';
import { ElBoard } from '@/appkit/el-board';
import { ElFigures } from '@/appkit/el-figures';
import { ElPageHeader } from '@/appkit/el-header';
import { ElTable } from '@/appkit/el-table';
import { PageLoading, PageProblem, fmt, pathTo, usePage, type ViewRow } from '@/appkit/view-runtime';
import { Person } from '@/portal/ui';

const VIEWS = [
  { key: 'list', label: 'List', icon: Rows3 },
  { key: 'board', label: 'By stage', icon: Columns3 },
] as const;

export function OfficeApplicationsView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-applications', params);
  const [view, setView] = React.useState<'list' | 'board'>('list');
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  const to = (r: ViewRow) => pathTo('office-application', { id: r?.id });
  return (
    <div className="pt-page">
      <ElPageHeader v={v} title="Applications" lead="Every request for a bus seat and where it stands." size="sm">
        <div role="group" aria-label="View" className="flex gap-1 rounded-lg border border-border bg-card p-1">
          {VIEWS.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              type="button"
              aria-pressed={view === key}
              onClick={() => setView(key)}
              className="inline-flex min-h-9 items-center gap-2 rounded-md px-3 text-sm font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-primary aria-pressed:text-primary-foreground"
            >
              <Icon aria-hidden className="size-4" />
              {label}
            </button>
          ))}
        </div>
      </ElPageHeader>
      <ElFigures
        v={v}
        variant="cards"
        items={[
          { label: 'Pending', entity: 'TransportApplication', state: ['PENDING'], alert: true },
          { label: 'Under review', entity: 'TransportApplication', state: ['UNDER_REVIEW'] },
          { label: 'Approved', entity: 'TransportApplication', state: ['APPROVED'] },
          { label: 'Rejected', entity: 'TransportApplication', state: ['REJECTED'] },
        ]}
      />
      {view === 'board' ? (
        <ElBoard
          v={v}
          source={{ entity: 'TransportApplication', sort: 'createdAt:desc' }}
          title={(r: ViewRow) => `${fmt.text(r?.student?.firstName)} ${fmt.text(r?.student?.lastName)}`}
          subtitle={(r: ViewRow) => fmt.text(r?.route?.name)}
          meta={(r: ViewRow) => `${fmt.text(r?.reference)}, ${fmt.text(r?.semester)}`}
          to={to}
          live={30}
          variant="lanes"
        />
      ) : (
        <ElTable
          v={v}
          source={{ entity: 'TransportApplication', sort: 'createdAt:desc', live: 30 }}
          columns={[
            {
              label: 'Student',
              value: (r: ViewRow) => `${fmt.text(r?.student?.firstName)} ${fmt.text(r?.student?.lastName)}`,
              node: (r: ViewRow) => <Person first={r?.student?.firstName} last={r?.student?.lastName} sub={r?.reference} />,
            },
            { label: 'Route', value: (r: ViewRow) => fmt.label(r?.route, 'Route') },
            { label: 'Pickup stop', value: (r: ViewRow) => fmt.label(r?.pickupStop, 'RouteStop'), hide: 'md' },
            { label: 'Semester', value: (r: ViewRow) => fmt.text(r?.semester), sort: 'semester', hide: 'sm' },
            { label: 'Sent', value: (r: ViewRow) => fmt.date(r?.createdAt), sort: 'createdAt', hide: 'sm' },
            { label: 'Status', status: (r: ViewRow) => r?.state, sort: 'state', align: 'end' },
          ]}
          to={to}
          workflow="transportApplicationFlow"
          search
          filters={['state']}
          export
          pageSize={12}
          caption="Applications"
          empty="No applications yet."
        />
      )}
    </div>
  );
}
