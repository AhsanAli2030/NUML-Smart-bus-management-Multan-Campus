'use client';

import * as React from 'react';
import { ElFigures } from '@/appkit/el-figures';
import { ElPageHeader } from '@/appkit/el-header';
import { PageLoading, PageProblem, fmt, usePage, type ViewRow } from '@/appkit/view-runtime';
import { PeriodPicker, RankBars, SeatBars, StateBars, type Period } from '@/portal/charts';
import { Panel } from '@/portal/ui';

export function OfficeReportsView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-reports', params);
  const [period, setPeriod] = React.useState<Period>(undefined);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  const when = period ? { period } : {};
  return (
    <div className="pt-page">
      <ElPageHeader v={v} title="Reports" lead="Fees, seats, workshop costs and open problems." size="sm">
        <PeriodPicker value={period} onChange={setPeriod} />
      </ElPageHeader>
      <ElFigures
        key={period ?? 'all'}
        v={v}
        variant="cards"
        items={[
          { label: 'Fees from verified vouchers', entity: 'FeeVoucher', metric: 'sum.amount', state: ['VERIFIED'], format: 'money', to: '/office/vouchers', ...when },
          { label: 'Applications received', entity: 'TransportApplication', to: '/office/applications', ...when },
          { label: 'Open complaints', entity: 'Complaint', state: ['OPEN'], alert: true, to: '/office/complaints', ...when },
          { label: 'Open bus issues', entity: 'BusIssue', state: ['OPEN'], alert: true, to: '/office/issues', ...when },
        ]}
      />
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel title="Applications by status" action={{ label: 'Applications', href: '/office/applications' }}>
          <StateBars entity="TransportApplication" workflow="transportApplicationFlow" period={period} label="Applications by status" />
        </Panel>
        <Panel title="Fee vouchers by status" action={{ label: 'Vouchers', href: '/office/vouchers' }}>
          <StateBars entity="FeeVoucher" workflow="feeVoucherFlow" period={period} label="Fee vouchers by status" />
        </Panel>
        <Panel title="Complaints by status" action={{ label: 'Complaints', href: '/office/complaints' }}>
          <StateBars entity="Complaint" workflow="complaintFlow" period={period} label="Complaints by status" />
        </Panel>
        <Panel title="Bus issues by status" action={{ label: 'Bus issues', href: '/office/issues' }}>
          <StateBars entity="BusIssue" workflow="busIssueFlow" period={period} label="Bus issues by status" />
        </Panel>
        <Panel title="Maintenance cost by bus" note="Completed jobs" action={{ label: 'Maintenance', href: '/office/maintenance' }}>
          <RankBars
            source={{ entity: 'MaintenanceLog', state: ['COMPLETED'], ...when }}
            group={(r: ViewRow) => fmt.label(r.bus, 'Bus')}
            value={(r) => Number(r.cost)}
            format={(n) => fmt.money(n)}
            label="Maintenance cost by bus"
          />
        </Panel>
        <Panel title="Applications by route" action={{ label: 'Routes', href: '/office/routes' }}>
          <RankBars
            source={{ entity: 'TransportApplication', sort: 'createdAt:desc', ...when }}
            group={(r: ViewRow) => fmt.label(r.route, 'Route')}
            value={() => 1}
            format={(n) => fmt.number(n)}
            label="Applications by route"
          />
        </Panel>
      </div>
      <Panel title="Seats in use" note="Buses in service now" action={{ label: 'Buses', href: '/office/buses' }}>
        <SeatBars />
      </Panel>
    </div>
  );
}
