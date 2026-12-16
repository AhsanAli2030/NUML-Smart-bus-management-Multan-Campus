'use client';

import * as React from 'react';
import { PageLoading, PageProblem, ViewLink, fmt, pathTo, usePage, useRun, type ViewCtx, type ViewRow } from '@/appkit/view-runtime';
import { ElFacts } from '@/appkit/el-facts';
import { ElPageHeader } from '@/appkit/el-header';
import { ElPdfViewer } from '@/appkit/el-pdf';
import { ElSplitView } from '@/appkit/el-split';
import { ElStatus } from '@/appkit/el-status';
import { ElTable } from '@/appkit/el-table';
import { Person } from '@/portal/ui';

export function OfficeVouchersView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-vouchers', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader v={v} title={'Fee vouchers'} lead={'Pick a voucher, read the challan, then verify or reject it.'} size={'sm'} variant="standard" studio="pages/office-vouchers/view/0" />
      <ElSplitView v={v} param={'voucher'} record={v.page.v} empty={'Pick a voucher on the left to read its challan.'} size={45} studio="pages/office-vouchers/view/2">
        <ElTable
          v={v}
          source={{ entity: 'FeeVoucher', sort: 'createdAt:desc' }}
          columns={[
            {
              label: 'Student',
              value: ($r: ViewRow) => fmt.text($r?.student?.firstName) + ' ' + fmt.text($r?.student?.lastName),
              node: ($r: ViewRow) => <Person first={$r?.student?.firstName} last={$r?.student?.lastName} sub={$r?.reference} />,
            },
            { label: 'Amount', value: ($r: ViewRow) => fmt.money($r?.amount), sort: 'amount', align: 'end' },
            { label: 'Status', status: ($r: ViewRow) => $r?.state, sort: 'state', align: 'end' },
          ]}
          pageSize={10}
          to={($r: ViewRow) => pathTo('office-vouchers', {}, { voucher: $r?.id })}
          empty={'No vouchers yet. Uploaded challans will queue here.'}
          caption={'Fee vouchers'}
          search={true}
          filters={['state']}
          variant="lined"
          workflow="feeVoucherFlow"
          studio="pages/office-vouchers/view/2/children/0"
        />
        <div data-studio="pages/office-vouchers/view/2/children/1" className="grid gap-6">
          <div data-studio="pages/office-vouchers/view/2/children/1/children/0" className="flex flex-wrap items-center justify-between gap-3">
            <h2 data-studio="pages/office-vouchers/view/2/children/1/children/0/children/0" className="text-[length:var(--type-title)] leading-[1.12] tracking-[-0.015em] font-semibold tracking-tight">
              {fmt.text(v.page.v?.reference)}
            </h2>
            <ElStatus v={v} value={v.page.v?.state} variant="pill" workflow="feeVoucherFlow" studio="pages/office-vouchers/view/2/children/1/children/0/children/1" />
          </div>
          <ElPdfViewer
            v={v}
            record={v.page.v}
            field={'file'}
            label={'Voucher file'}
            height={'60vh'}
            variant="frame"
            entity="FeeVoucher"
            info={{ name: 'file', label: 'File', type: 'file', entity: 'FeeVoucher' }}
            studio="pages/office-vouchers/view/2/children/1/children/1"
          />
          <ElFacts
            v={v}
            items={[
              { label: 'Transaction reference', value: fmt.text(v.page.v?.transactionRef) },
              { label: 'Amount', value: fmt.money(v.page.v?.amount) },
              { label: 'Bank name', value: fmt.text(v.page.v?.bankName) },
              { label: 'Paid date', value: fmt.dateOnly(v.page.v?.paidDate) },
              { label: 'Rejection reason', value: fmt.text(v.page.v?.rejectionReason) },
            ]}
            studio="pages/office-vouchers/view/2/children/1/children/2"
          />
          <div data-studio="pages/office-vouchers/view/2/children/1/children/3" className="flex flex-wrap gap-3">
            <ReviewVoucher_1 v={v} />
            <VerifyVoucher_2 v={v} />
            <RejectVoucher_3 v={v} />
          </div>
          <div data-studio="pages/office-vouchers/view/2/children/1/children/4" className="flex flex-wrap gap-4 pt-note text-sm">
            <ViewLink href={pathTo('office-voucher', { id: v.page.v?.id })} studio="pages/office-vouchers/view/2/children/1/children/4/children/0" className="pt-link">
              {'Open voucher'}
            </ViewLink>
            <ViewLink href={pathTo('office-application', { id: v.page.v?.application?.id })} studio="pages/office-vouchers/view/2/children/1/children/4/children/1" className="pt-link">
              {'Open application '}
              {fmt.text(v.page.v?.application?.reference)}
            </ViewLink>
          </div>
        </div>
      </ElSplitView>
    </div>
  );
}

function ReviewVoucher_1({ v }: { v: ViewCtx }) {
  const run = useRun({ transition: 'feeVoucherFlow.reviewVoucher' });
  if (!run.allowed(v.page.v)) return null;
  return (
    <>
      <>
        <button
          type="button"
          data-cc-action="feeVoucherFlow.reviewVoucher"
          data-cc-record={v.page.v?.id}
          onClick={() => run.start(v.page.v)}
          disabled={run.pending}
          aria-busy={run.pending}
          data-studio="pages/office-vouchers/view/2/children/1/children/3/children/0"
          className="pt-btn pt-btn-line"
        >
          {'Start checking'}
        </button>
        {run.dialog}
      </>
    </>
  );
}

function VerifyVoucher_2({ v }: { v: ViewCtx }) {
  const run = useRun({ transition: 'feeVoucherFlow.verifyVoucher' });
  if (!run.allowed(v.page.v)) return null;
  return (
    <>
      <>
        <button
          type="button"
          data-cc-action="feeVoucherFlow.verifyVoucher"
          data-cc-record={v.page.v?.id}
          onClick={() => run.start(v.page.v)}
          disabled={run.pending}
          aria-busy={run.pending}
          data-studio="pages/office-vouchers/view/2/children/1/children/3/children/1"
          className="pt-btn"
        >
          {'Verify payment'}
        </button>
        {run.dialog}
      </>
    </>
  );
}

function RejectVoucher_3({ v }: { v: ViewCtx }) {
  const run = useRun({ transition: 'feeVoucherFlow.rejectVoucher' });
  if (!run.allowed(v.page.v)) return null;
  return (
    <>
      <>
        <button
          type="button"
          data-cc-action="feeVoucherFlow.rejectVoucher"
          data-cc-record={v.page.v?.id}
          onClick={() => run.start(v.page.v)}
          disabled={run.pending}
          aria-busy={run.pending}
          data-studio="pages/office-vouchers/view/2/children/1/children/3/children/2"
          className="pt-btn pt-btn-danger"
        >
          {'Reject'}
        </button>
        {run.dialog}
      </>
    </>
  );
}
