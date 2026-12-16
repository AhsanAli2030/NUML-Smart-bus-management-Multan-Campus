'use client';

import * as React from 'react';
import { PlusIcon } from 'lucide-react';
import { PageLoading, PageProblem, fmt, pathTo, usePage, type ViewRow } from '@/appkit/view-runtime';
import { ElFigures } from '@/appkit/el-figures';
import { ElPageHeader } from '@/appkit/el-header';
import { ElTable } from '@/appkit/el-table';

export function OfficeBusesView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-buses', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader v={v} title="Buses" lead="The fleet, with seats in use and service dates." size="sm" actions={[{ label: 'Add a bus', to: '/office/buses/new', icon: PlusIcon }]} />
      <ElFigures
        v={v}
        variant="cards"
        items={[
          { label: 'In service', entity: 'Bus', state: ['ACTIVE'] },
          { label: 'In maintenance', entity: 'Bus', state: ['UNDER_MAINTENANCE'], alert: true },
          { label: 'Seats in use', entity: 'Bus', metric: 'sum.seatsUsed' },
          { label: 'Total seats', entity: 'Bus', metric: 'sum.capacity' },
        ]}
      />
      <ElTable
        v={v}
        source={{ entity: 'Bus', sort: 'busNumber:asc' }}
        columns={[
          { label: 'Bus number', value: (r: ViewRow) => fmt.text(r?.busNumber), sort: 'busNumber' },
          { label: 'Registration plate', value: (r: ViewRow) => fmt.text(r?.registrationPlate), sort: 'registrationPlate' },
          { label: 'Make and model', value: (r: ViewRow) => fmt.text(r?.make) + ' ' + fmt.text(r?.model), sort: 'make', hide: 'md' },
          { label: 'Seats used', value: (r: ViewRow) => fmt.number(r?.seatsUsed) + ' of ' + fmt.number(r?.capacity), sort: 'seatsUsed', hide: 'sm' },
          { label: 'Last service', value: (r: ViewRow) => fmt.dateOnly(r?.lastServiceDate), sort: 'lastServiceDate', hide: 'lg' },
          { label: 'Status', status: (r: ViewRow) => r?.state, sort: 'state', align: 'end' },
        ]}
        to={(r: ViewRow) => pathTo('office-bus', { id: r?.id })}
        workflow="busFlow"
        search
        filters={['state']}
        export
        pageSize={12}
        caption="Buses"
        empty="No buses yet. Add the first one."
      />
    </div>
  );
}
