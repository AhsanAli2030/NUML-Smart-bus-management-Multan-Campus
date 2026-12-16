'use client';

import * as React from 'react';
import { PlusIcon } from 'lucide-react';
import { PageLoading, PageProblem, fmt, pathTo, usePage, type ViewRow } from '@/appkit/view-runtime';
import { ElPageHeader } from '@/appkit/el-header';
import { ElTable } from '@/appkit/el-table';
import { Person, Tag } from '@/portal/ui';
import { LicenceDate } from '@/portal/licence';

export function OfficeDriversView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-drivers', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader v={v} title="Drivers" lead="Drivers, their contact numbers and licence dates." size="sm" actions={[{ label: 'Add a driver', to: '/office/drivers/new', icon: PlusIcon }]} />
      <ElTable
        v={v}
        source={{ entity: 'Driver', sort: 'firstName:asc' }}
        columns={[
          {
            label: 'Driver',
            value: (r: ViewRow) => fmt.text(r?.firstName) + ' ' + fmt.text(r?.lastName),
            node: (r: ViewRow) => <Person first={r?.firstName} last={r?.lastName} sub={r?.employeeId} photo={r?.profilePhoto} />,
            sort: 'firstName',
          },
          { label: 'Phone', value: (r: ViewRow) => fmt.text(r?.phone), hide: 'sm' },
          { label: 'Licence number', value: (r: ViewRow) => fmt.text(r?.licenseNumber), hide: 'md' },
          { label: 'Licence expires', value: (r: ViewRow) => fmt.dateOnly(r?.licenseExpiry), node: (r: ViewRow) => <LicenceDate on={r?.licenseExpiry} />, sort: 'licenseExpiry', hide: 'sm' },
          {
            label: 'Availability',
            value: (r: ViewRow) => fmt.bool(r?.isAvailable),
            node: (r: ViewRow) => (
              <Tag tone={r?.isAvailable ? 'success' : 'neutral'} dot>
                {r?.isAvailable ? 'Available' : 'Not available'}
              </Tag>
            ),
            sort: 'isAvailable',
          },
        ]}
        to={(r: ViewRow) => pathTo('office-driver', { id: r?.id })}
        search
        filters={['isAvailable']}
        export
        pageSize={12}
        caption="Drivers"
        empty="No drivers yet. Add one, then invite them to sign in."
      />
    </div>
  );
}
