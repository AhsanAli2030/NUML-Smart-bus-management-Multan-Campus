'use client';

import * as React from 'react';
import { ArrowRight, IdCard, Receipt } from 'lucide-react';
import { ElActivityLog } from '@/appkit/el-activity';
import { ElPageHeader } from '@/appkit/el-header';
import { ElStatus } from '@/appkit/el-status';
import { ListLoading, ListProblem, PageLoading, PageProblem, ViewLink, fmt, pathTo, usePage, useRun, useViewList, type ViewCtx } from '@/appkit/view-runtime';
import { Banner, Empty, Facts, Panel } from '@/portal/ui';

export function StudentApplicationView({ params }: { params: Record<string, string> }) {
  const v = usePage('student-application', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  const app = v.page.app;
  const remarks = fmt.text(app?.adminRemarks ?? app?.stateNote);
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title={fmt.text(app?.route?.name)}
        lead={`Application ${fmt.text(app?.reference)}, ${fmt.text(app?.semester)}`}
        back={{ to: '/my/applications', label: 'My applications' }}
        size="sm"
      >
        <ElStatus v={v} value={app?.state} size="md" workflow="transportApplicationFlow" />
        <CancelApplication v={v} />
      </ElPageHeader>
      {app?.state === 'REJECTED' ? (
        <Banner
          tone="danger"
          title="This application was rejected"
          action={
            <ViewLink href="/my/applications/new" className="pt-btn pt-btn-line">
              Apply again
            </ViewLink>
          }
        >
          {remarks || 'The office has not left any remarks.'}
        </Banner>
      ) : app?.state === 'APPROVED' ? (
        <Banner
          tone="success"
          icon={IdCard}
          title="Your application is approved"
          action={
            <ViewLink href="/my/card" className="pt-btn pt-btn-line">
              My bus card
            </ViewLink>
          }
        >
          Your card is issued once your fee voucher is verified.
        </Banner>
      ) : null}
      <div className="pt-record">
        <div className="pt-record-main">
          <Panel title="Application details">
            <Facts
              columns={3}
              items={[
                {
                  label: 'Route',
                  value: app?.route?.id ? (
                    <ViewLink href={pathTo('student-route', { id: app.route.id })} className="pt-link">
                      {fmt.label(app.route, 'Route')}
                    </ViewLink>
                  ) : (
                    ''
                  ),
                },
                { label: 'Semester', value: fmt.text(app?.semester) },
                { label: 'Academic year', value: fmt.text(app?.academicYear) },
                { label: 'Pickup stop', value: fmt.label(app?.pickupStop, 'RouteStop') },
                { label: 'Drop-off stop', value: fmt.label(app?.dropoffStop, 'RouteStop') },
                { label: 'Sent', value: fmt.date(app?.createdAt) },
                { label: 'Your remarks', value: fmt.text(app?.remarks) },
                { label: 'Office remarks', value: remarks },
              ]}
            />
          </Panel>
          <Panel title="Fee vouchers" action={{ label: 'Upload a voucher', href: '/my/vouchers/new' }}>
            <Vouchers v={v} />
          </Panel>
        </div>
        <aside className="pt-record-side">
          <Panel title="Progress">
            <ElActivityLog v={v} record={app} comments={false} variant="feed" entity="TransportApplication" />
          </Panel>
        </aside>
      </div>
    </div>
  );
}

function CancelApplication({ v }: { v: ViewCtx }) {
  const run = useRun({ transition: 'transportApplicationFlow.cancelApplication' });
  if (!run.allowed(v.page.app)) return null;
  return (
    <>
      <button
        type="button"
        data-cc-action="transportApplicationFlow.cancelApplication"
        data-cc-record={v.page.app?.id}
        onClick={() => run.start(v.page.app)}
        disabled={run.pending}
        aria-busy={run.pending}
        className="pt-btn pt-btn-danger"
      >
        {run.pending ? 'Cancelling' : 'Cancel application'}
      </button>
      {run.dialog}
    </>
  );
}

function Vouchers({ v }: { v: ViewCtx }) {
  const list = useViewList({ entity: 'FeeVoucher', where: { application: v.page.app?.id }, sort: 'createdAt:desc', limit: 20 });
  if (list.loading) return <ListLoading />;
  if (list.error) return <ListProblem error={list.error} />;
  if (!list.rows.length)
    return (
      <Empty icon={Receipt} title="No voucher uploaded yet">
        Pay the challan at your bank, then upload the paid copy.
      </Empty>
    );
  return (
    <ul className="pt-rows">
      {list.rows.map((x) => (
        <li key={x.id} className="pt-row flex-wrap">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold">{fmt.text(x.reference)}</p>
            <p className="pt-note">{[fmt.text(x.bankName), x.paidDate ? `paid ${fmt.dateOnly(x.paidDate)}` : ''].filter(Boolean).join(', ') || 'No payment details'}</p>
            {x.rejectionReason ? <p className="text-sm text-danger">{fmt.text(x.rejectionReason)}</p> : null}
          </div>
          <span className="text-base font-semibold tabular-nums">{fmt.money(x.amount)}</span>
          <ElStatus v={v} value={x.state} workflow="feeVoucherFlow" />
        </li>
      ))}
      <li className="pt-3">
        <ViewLink href="/my/vouchers" className="pt-link">
          All my vouchers
          <ArrowRight aria-hidden />
        </ViewLink>
      </li>
    </ul>
  );
}
