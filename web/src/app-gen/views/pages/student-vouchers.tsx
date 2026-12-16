'use client';

import * as React from 'react';
import { PlusIcon } from 'lucide-react';
import { ElPageHeader } from '@/appkit/el-header';
import { ElTable } from '@/appkit/el-table';
import { PageLoading, PageProblem, ViewLink, fmt, pathTo, usePage, type ViewRow } from '@/appkit/view-runtime';

export function StudentVouchersView({ params }: { params: Record<string, string> }) {
  const v = usePage('student-vouchers', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title="Fee vouchers"
        lead="Your paid challans and whether the office has verified them."
        actions={[{ label: 'Upload a voucher', to: '/my/vouchers/new', icon: PlusIcon }]}
        size="sm"
      />
      <ElTable
        v={v}
        source={{ entity: 'FeeVoucher', sort: 'createdAt:desc' }}
        columns={[
          { label: 'Voucher', value: (r: ViewRow) => fmt.text(r?.reference), sort: 'reference' },
          {
            label: 'Application',
            value: (r: ViewRow) => fmt.text(r?.application?.reference),
            node: (r: ViewRow) =>
              r?.application ? (
                <ViewLink href={pathTo('student-application', { id: r.application.id })} className="pt-link">
                  {fmt.text(r.application.reference)}
                </ViewLink>
              ) : null,
          },
          { label: 'Amount', value: (r: ViewRow) => fmt.money(r?.amount), sort: 'amount', align: 'end' },
          { label: 'Bank', value: (r: ViewRow) => fmt.text(r?.bankName), hide: 'md' },
          { label: 'Paid on', value: (r: ViewRow) => fmt.dateOnly(r?.paidDate), sort: 'paidDate', hide: 'md' },
          { label: 'Office remarks', value: (r: ViewRow) => fmt.text(r?.rejectionReason ?? (r?.state === 'REJECTED' ? r?.stateNote : '')), hide: 'lg' },
          { label: 'Status', status: (r: ViewRow) => r?.state, sort: 'state', align: 'end' },
        ]}
        workflow="feeVoucherFlow"
        search
        filters={['state']}
        pageSize={12}
        caption="Fee vouchers"
        empty="No vouchers yet. Upload your paid challan to get your card moving."
      />
    </div>
  );
}
