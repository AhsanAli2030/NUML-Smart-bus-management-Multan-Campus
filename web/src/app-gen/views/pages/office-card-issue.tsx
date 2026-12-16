'use client';

import * as React from 'react';
import { IdCard, TriangleAlert } from 'lucide-react';
import { ElFormFields } from '@/appkit/el-field';
import { ElPageHeader } from '@/appkit/el-header';
import { ElStatus } from '@/appkit/el-status';
import { PageLoading, PageProblem, ViewLink, fmt, pathTo, usePage, useRun, useSave, useViewForm, useViewList, type ViewCtx, type ViewRow } from '@/appkit/view-runtime';
import { stateOf } from '@/portal/card/bus-card';
import { Banner, Facts, Panel } from '@/portal/ui';

const BUS = { name: 'bus', kind: 'ref', label: 'Bus', required: true, field: { name: 'bus', label: 'Bus', type: 'relation', target: 'Bus' } } as const;
const UNTIL = { name: 'validUntil', kind: 'date', label: 'Valid until', required: true } as const;

export function OfficeCardIssueView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-card-issue', params);
  const app = v.page.app;
  const cards = useViewList(app?.studentId ? { entity: 'BusCard', query: { studentId: app.studentId }, limit: 100 } : null);
  const vouchers = useViewList(app?.id ? { entity: 'FeeVoucher', where: { application: app.id }, limit: 20 } : null);
  if (v.loading || cards.loading || vouchers.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  const card = cards.rows.find((c) => c.studentId === app?.studentId);
  const paid = vouchers.rows.some((x) => x.state === 'VERIFIED');
  const final = card && ['EXPIRED', 'REVOKED'].includes(card.state);
  const done = card && card.applicationId === app?.id;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title={card && !done ? 'Renew bus card' : 'Issue bus card'}
        lead={`${fmt.label(app?.student, 'Student')}, ${fmt.label(app?.route, 'Route')}`}
        back={{ to: pathTo('office-application', { id: app?.id }), label: 'Application' }}
        size="sm"
      />
      {app?.state !== 'APPROVED' ? (
        <Banner tone="warning" icon={TriangleAlert} title="This application is not approved yet">
          Approve the application before issuing or renewing a card.
        </Banner>
      ) : !paid ? (
        <Banner
          tone="warning"
          icon={TriangleAlert}
          title="No verified fee voucher"
          action={
            <ViewLink href="/office/vouchers" className="pt-btn pt-btn-line">
              Check vouchers
            </ViewLink>
          }
        >
          Nothing is marked as paid for this application. Check the challan first.
        </Banner>
      ) : null}
      <div className="pt-form">
        <div className="grid gap-5">
          <Panel title="Application">
            <Facts
              columns={3}
              items={[
                { label: 'Reference', value: fmt.text(app?.reference) },
                { label: 'Student', value: fmt.label(app?.student, 'Student') },
                { label: 'Status', value: <ElStatus v={v} value={app?.state} workflow="transportApplicationFlow" /> },
                { label: 'Route', value: fmt.label(app?.route, 'Route') },
                { label: 'Pickup stop', value: fmt.label(app?.pickupStop, 'RouteStop') },
                { label: 'Semester', value: fmt.text(app?.semester) },
              ]}
            />
          </Panel>
          {done ? (
            <Banner
              tone="success"
              icon={IdCard}
              title={`Card ${fmt.text(card.reference)} belongs to this application`}
              action={
                <ViewLink href={pathTo('office-card', { id: card.id })} className="pt-btn pt-btn-line">
                  Open card
                </ViewLink>
              }
            >
              It is valid until {fmt.dateOnly(card.validUntil)}.
            </Banner>
          ) : final ? (
            <Banner
              tone="danger"
              icon={TriangleAlert}
              title={`Card ${fmt.text(card.reference)} cannot be renewed`}
              action={
                <ViewLink href={pathTo('office-card', { id: card.id })} className="pt-btn pt-btn-line">
                  Open card
                </ViewLink>
              }
            >
              The card is {stateOf(card) === 'EXPIRED' ? 'expired' : 'revoked'}. The system keeps one card per student and cannot reactivate it, so this needs a system change.
            </Banner>
          ) : app?.state !== 'APPROVED' ? null : card ? (
            <Panel title={`Extend card ${fmt.text(card.reference)}`} note={`Now valid until ${fmt.dateOnly(card.validUntil)}. The card number and QR code stay the same.`}>
              <RenewForm v={v} card={card} />
            </Panel>
          ) : (
            <Panel title="New card">
              <IssueForm v={v} />
            </Panel>
          )}
        </div>
        <aside className="pt-help">
          <h2 className="pt-h2">{card ? 'On renewal' : 'On issue'}</h2>
          {card ? <p>The card moves to this application, with the route, bus and expiry date you choose.</p> : <p>The student is told that their card is ready.</p>}
          <p>Only a bus in service can be chosen.</p>
        </aside>
      </div>
    </div>
  );
}

function IssueForm({ v }: { v: ViewCtx }) {
  const run = useRun({ procedure: 'issueCard' });
  const f = useViewForm({
    required: { bus: 'Bus', validUntil: 'Valid until' },
    submit: (x) => run.run(v.page.app, { bus: x.bus?.id ?? x.bus, validUntil: x.validUntil }),
    say: run.wording,
    done: { href: '/office/cards', toast: 'Bus card issued' },
  });
  return (
    <form onSubmit={f.submit} noValidate data-cc-action="issueCard" data-cc-record={v.page.app?.id}>
      <ElFormFields v={v} form={f} columns={2} fields={[BUS, UNTIL]} submit={f.pending ? 'Issuing' : 'Issue bus card'} />
    </form>
  );
}

function RenewForm({ v, card }: { v: ViewCtx; card: ViewRow }) {
  const save = useSave('BusCard', { edit: true });
  const app = v.page.app;
  const f = useViewForm({
    required: { bus: 'Bus', validUntil: 'Valid until' },
    submit: (x) => {
      if (String(x.validUntil).slice(0, 10) <= String(card.validUntil).slice(0, 10)) return Promise.reject(new Error('Choose a date after the current expiry date.'));
      return save.save(card, { application: app.id, route: app.routeId, bus: x.bus?.id ?? x.bus, validUntil: x.validUntil });
    },
    done: { href: pathTo('office-card', { id: card.id }), toast: `Card ${card.reference} renewed` },
    initial: { bus: card.bus?.id ?? card.busId },
    resetKey: card.id,
  });
  return (
    <form onSubmit={f.submit} noValidate data-cc-edit="BusCard" data-cc-record={card.id}>
      <ElFormFields v={v} form={f} columns={2} fields={[BUS, { ...UNTIL, label: 'New expiry date' }]} submit={f.pending ? 'Renewing' : 'Renew card'} />
    </form>
  );
}
