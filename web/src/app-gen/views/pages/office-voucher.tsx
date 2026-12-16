'use client';

import * as React from 'react';
import { BlockView, PageLoading, PageProblem, fmt, usePage } from '@/appkit/view-runtime';
import { ElAttachments } from '@/appkit/el-attachments';
import { Panel } from '@/portal/ui';
import { ElPageHeader } from '@/appkit/el-header';
import { ElStatus } from '@/appkit/el-status';

export function OfficeVoucherView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-voucher', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title={fmt.label(v.page.r?.student, 'Student')}
        lead={`Fee voucher ${fmt.text(v.page.r?.reference)}, ${fmt.money(v.page.r?.amount)}`}
        back={{ to: '/office/vouchers', label: 'Fee vouchers' }}
        size={'sm'}
        variant="standard"
        studio="pages/office-voucher/view/0/children/0"
      >
        <ElStatus v={v} value={v.page.r?.state} size={'md'} variant="pill" workflow="feeVoucherFlow" studio="pages/office-voucher/view/0/children/0/children/0" />
      </ElPageHeader>
      <div className="pt-record">
        <div className="pt-record-main">
          <BlockView v={v} index={1} />
          <Panel title="Files">
            <ElAttachments v={v} record={v.page.r} variant="list" entity="FeeVoucher" studio="pages/office-voucher/view/1/children/1" />
          </Panel>
          <div className="pt-record-late">
            <BlockView v={v} index={2} />
          </div>
        </div>
        <aside className="pt-record-side">
          <BlockView v={v} index={0} />
          <BlockView v={v} index={2} />
        </aside>
      </div>
    </div>
  );
}
