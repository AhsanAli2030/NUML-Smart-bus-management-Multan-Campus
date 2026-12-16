'use client';

import * as React from 'react';
import { ElChart } from '@/appkit/el-chart';
import { ElFigures } from '@/appkit/el-figures';
import { ElPageHeader } from '@/appkit/el-header';
import { PageLoading, PageProblem, fmt, usePage, type ViewRow } from '@/appkit/view-runtime';
import { RankBars, SeatBars, StateBars } from '@/portal/charts';
import { Panel } from '@/portal/ui';

export function HeadPerformanceView({ params }: { params: Record<string, string> }) {
  const v = usePage('head-performance', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader v={v} title="Department performance" lead="Punctuality, seats, fees and complaints." size="sm" />
      <ElFigures
        v={v}
        variant="cards"
        items={[
          { label: 'Fees verified, last 30 days', entity: 'FeeVoucher', metric: 'sum.amount', period: '30d', state: ['VERIFIED'], compare: true, format: 'money' },
          { label: 'Trips completed, last 30 days', entity: 'Trip', period: '30d', state: ['COMPLETED'], to: '/office/trips' },
          { label: 'Trips delayed, last 30 days', entity: 'Trip', period: '30d', state: ['DELAYED'], alert: true, to: '/office/trips' },
          { label: 'Complaints still open', entity: 'Complaint', state: ['OPEN', 'IN_PROGRESS'], alert: true, to: '/office/complaints' },
        ]}
      />
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel title="Fees verified" note="By month, last 12 months" className="lg:col-span-2">
          <ElChart v={v} mark="column" source={{ entity: 'FeeVoucher', state: ['VERIFIED'], limit: 100 }} field="amount" date="verifiedAt" by="month" periods={12} format="money" />
        </Panel>
        <Panel title="Minutes lost to delays" note="Routes that run late the most" action={{ label: 'Routes', href: '/office/routes' }}>
          <RankBars
            source={{ entity: 'Trip', sort: 'scheduledStart:desc' }}
            group={(r: ViewRow) => fmt.label(r.route, 'Route')}
            value={(r) => Number(r.delayMinutes)}
            format={(n) => `${fmt.number(n)} min`}
            label="Delay minutes by route"
            empty="No delays have been recorded."
          />
        </Panel>
        <Panel title="Trips by status" action={{ label: 'Trips', href: '/office/trips' }}>
          <StateBars entity="Trip" workflow="tripFlow" label="Trips by status" />
        </Panel>
        <Panel title="Complaints resolved" note="By month, last 6 months" action={{ label: 'Complaints', href: '/office/complaints' }}>
          <ElChart v={v} mark="column" source={{ entity: 'Complaint', state: ['RESOLVED', 'CLOSED'], limit: 100 }} field="count" date="resolvedAt" by="month" periods={6} />
        </Panel>
        <Panel title="Seats in use" note="Buses in service now" action={{ label: 'Buses', href: '/office/buses' }}>
          <SeatBars />
        </Panel>
      </div>
    </div>
  );
}
