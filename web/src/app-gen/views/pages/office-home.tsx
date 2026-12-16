'use client';

import * as React from 'react';
import { CheckCheck, Satellite, ShieldCheck } from 'lucide-react';
import { ElChart } from '@/appkit/el-chart';
import { ElFigures } from '@/appkit/el-figures';
import { ElStatus } from '@/appkit/el-status';
import { ListLoading, ListProblem, PageLoading, PageProblem, ViewLink, fmt, pathTo, usePage, useRun, useViewList, type ViewCtx, type ViewQuery, type ViewRow } from '@/appkit/view-runtime';
import { roleLabel } from '@/appkit/spec';
import { LatestNotes } from '@/portal/bell';
import { LicenceDate, daysUntil } from '@/portal/licence';
import { useFleet } from '@/portal/tracking/data';
import { TrackMap } from '@/portal/tracking/map';
import { Empty, Panel, Person, Tag } from '@/portal/ui';

export function OfficeHomeView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-home', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  const head = v.roles.includes('TRANSPORT_HEAD');
  return (
    <div className="pt-page">
      <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div>
          <h1 className="text-[1.625rem] font-semibold leading-tight tracking-tight">Assalam o Alaikum, {v.user?.fullName}</h1>
          <p className="pt-note mt-1">
            {v.roles.map(roleLabel).join(', ')}, {new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </div>
        <ViewLink href={head ? '/office/performance' : '/office/reports'} className="pt-btn pt-btn-line">
          {head ? 'Department performance' : 'Open reports'}
        </ViewLink>
      </header>
      <ElFigures
        v={v}
        variant="cards"
        items={
          head
            ? [
                { label: 'Fees verified, last 30 days', entity: 'FeeVoucher', metric: 'sum.amount', state: ['VERIFIED'], period: '30d', format: 'money', compare: true, to: '/office/performance' },
                { label: 'Active bus cards', entity: 'BusCard', state: ['ACTIVE'], to: '/office/cards' },
                { label: 'Buses in service', entity: 'Bus', state: ['ACTIVE'], to: '/office/buses' },
                { label: 'Open complaints', entity: 'Complaint', state: ['OPEN', 'IN_PROGRESS'], alert: true, to: '/office/complaints' },
              ]
            : [
                { label: 'Applications to review', entity: 'TransportApplication', state: ['PENDING', 'UNDER_REVIEW'], alert: true, to: '/office/applications' },
                { label: 'Vouchers to check', entity: 'FeeVoucher', state: ['UPLOADED', 'UNDER_REVIEW'], alert: true, to: '/office/vouchers' },
                { label: 'Active bus cards', entity: 'BusCard', state: ['ACTIVE'], to: '/office/cards' },
                { label: 'Buses in service', entity: 'Bus', state: ['ACTIVE'], to: '/office/buses' },
              ]
        }
      />
      <div className="grid items-stretch gap-5 xl:grid-cols-[minmax(0,1fr)_26rem]">
        <FleetNow />
        <Panel title="Applications waiting" action={{ label: 'All applications', href: '/office/applications' }}>
          <Queue
            source={{ entity: 'TransportApplication', state: ['PENDING', 'UNDER_REVIEW', 'APPROVED'], sort: 'createdAt:asc', limit: 5 }}
            empty={
              <Empty icon={CheckCheck} title="The queue is clear">
                No applications are waiting.
              </Empty>
            }
            row={(a) => (
              <>
                <ViewLink href={pathTo('office-application', { id: a.id })} className="min-w-0 flex-1 rounded outline-none hover:text-primary focus-visible:ring-2 focus-visible:ring-ring">
                  <Person first={a.student?.firstName} last={a.student?.lastName} sub={`${fmt.text(a.route?.name)}, ${fmt.text(a.semester)}`} />
                </ViewLink>
                <ApplicationStep v={v} row={a} />
              </>
            )}
          />
        </Panel>
      </div>
      <div className="grid items-start gap-5 lg:grid-cols-2">
        <Panel title="Students awaiting approval" action={{ label: 'All students', href: '/office/students' }}>
          <Queue
            source={{ entity: 'Student', state: ['AWAITING_APPROVAL'], sort: 'createdAt:asc', limit: 5 }}
            empty={
              <Empty icon={CheckCheck} title="No one is waiting">
                Every student ID has been checked.
              </Empty>
            }
            row={(s) => (
              <>
                <ViewLink href={pathTo('office-student', { id: s.id })} className="min-w-0 flex-1 rounded outline-none hover:text-primary focus-visible:ring-2 focus-visible:ring-ring">
                  <Person first={s.firstName} last={s.lastName} photo={s.profilePhoto} sub={`${fmt.text(s.studentId)}, ${fmt.text(s.program)}`} />
                </ViewLink>
                <Act transition="studentFlow.approveStudent" row={s} label="Approve" />
              </>
            )}
          />
        </Panel>
        <Panel title="Vouchers to check" action={{ label: 'All vouchers', href: '/office/vouchers' }}>
          <Queue
            source={{ entity: 'FeeVoucher', state: ['UPLOADED', 'UNDER_REVIEW'], sort: 'createdAt:asc', limit: 5 }}
            empty={
              <Empty icon={CheckCheck} title="All checked">
                Every uploaded voucher has been checked.
              </Empty>
            }
            row={(x) => (
              <>
                <ViewLink href={pathTo('office-vouchers', {}, { voucher: x.id })} className="min-w-0 flex-1 rounded outline-none hover:text-primary focus-visible:ring-2 focus-visible:ring-ring">
                  <Person first={x.student?.firstName} last={x.student?.lastName} sub={[fmt.text(x.reference), fmt.text(x.bankName)].filter(Boolean).join(', ')} />
                </ViewLink>
                <span className="text-sm font-semibold tabular-nums">{fmt.money(x.amount)}</span>
                <Act transition="feeVoucherFlow.verifyVoucher" row={x} label="Verify" />
              </>
            )}
          />
        </Panel>
        <Panel title="Applications approved" note="Last 12 months" action={{ label: 'Reports', href: '/office/reports' }}>
          <ElChart v={v} mark="column" source={{ entity: 'TransportApplication', limit: 100 }} field="count" date="approvedAt" by="month" periods={12} />
        </Panel>
        <div className="grid gap-5">
          <Panel title="Driving licences to renew" action={{ label: 'All drivers', href: '/office/drivers' }}>
            <Licences />
          </Panel>
          <Panel title="Notifications" action={{ label: 'View all', href: '/office/notifications' }} flush>
            <LatestNotes surface="office" limit={4} />
          </Panel>
        </div>
      </div>
    </div>
  );
}

function FleetNow() {
  const { fleet, loading } = useFleet(15);
  const on = fleet.filter((b) => b.connected);
  const moving = on.filter((b) => b.motion === 'moving').length;
  return (
    <section className="pt-card flex flex-col overflow-hidden">
      <header className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
        <div>
          <h2 className="pt-h2">Buses right now</h2>
          <p className="pt-note">{loading ? 'Checking GPS devices' : `${on.length} of ${fleet.length} GPS devices connected`}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Tag tone="success" dot>
            {moving} moving
          </Tag>
          <Tag tone="warning" dot>
            {on.length - moving} stopped
          </Tag>
          <Tag dot>{fleet.length - on.length} offline</Tag>
        </div>
      </header>
      <TrackMap
        simple
        className="min-h-[20rem] flex-1 border-y border-border"
        label="Buses right now"
        buses={fleet}
        empty={loading ? undefined : { title: 'No bus is sharing its location yet', text: 'Buses appear here once their GPS devices report a position.' }}
      />
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
        <ViewLink href="/office/devices" className="pt-link">
          <Satellite aria-hidden />
          GPS devices
        </ViewLink>
        <ViewLink href="/office/fleet-map" className="pt-btn pt-btn-sm">
          Open live tracking
        </ViewLink>
      </div>
    </section>
  );
}

function Queue({ source, row, empty }: { source: ViewQuery; row: (r: ViewRow) => React.ReactNode; empty: React.ReactNode }) {
  const list = useViewList(source);
  if (list.loading) return <ListLoading />;
  if (list.error) return <ListProblem error={list.error} />;
  if (!list.rows.length) return <>{empty}</>;
  return (
    <ul className="pt-rows">
      {list.rows.map((r) => (
        <li key={r.id} className="pt-row">
          {row(r)}
        </li>
      ))}
    </ul>
  );
}

function Act({ transition, row, label }: { transition: string; row: ViewRow; label: string }) {
  const run = useRun({ transition });
  if (!run.allowed(row)) return null;
  return (
    <>
      <button type="button" data-cc-action={transition} data-cc-record={row.id} onClick={() => run.start(row)} disabled={run.pending} aria-busy={run.pending} className="pt-btn pt-btn-line pt-btn-sm">
        {run.pending ? 'Saving' : label}
      </button>
      {run.dialog}
    </>
  );
}

function ApplicationStep({ v, row }: { v: ViewCtx; row: ViewRow }) {
  if (row.state === 'APPROVED')
    return (
      <ViewLink href={pathTo('office-card-issue', { id: row.id })} className="pt-btn pt-btn-sm">
        Issue card
      </ViewLink>
    );
  return (
    <span className="flex shrink-0 flex-wrap items-center justify-end gap-2">
      <span className="max-sm:hidden">
        <ElStatus v={v} value={row.state} workflow="transportApplicationFlow" />
      </span>
      <Act transition="transportApplicationFlow.startReview" row={row} label="Review" />
      <Act transition="transportApplicationFlow.approveApplication" row={row} label="Approve" />
    </span>
  );
}

function Licences() {
  const list = useViewList({ entity: 'Driver', sort: 'licenseExpiry:asc', limit: 20 });
  if (list.loading) return <ListLoading />;
  if (list.error) return <ListProblem error={list.error} />;
  const rows = list.rows.filter((d) => (daysUntil(d.licenseExpiry) ?? 999) <= 30).slice(0, 5);
  if (!rows.length)
    return (
      <p className="pt-note flex items-center gap-2">
        <ShieldCheck aria-hidden className="size-4 text-success" />
        No licence expires in the next 30 days.
      </p>
    );
  return (
    <ul className="pt-rows">
      {rows.map((d) => (
        <li key={d.id} className="pt-row">
          <ViewLink href={pathTo('office-driver', { id: d.id })} className="min-w-0 flex-1 rounded outline-none hover:text-primary focus-visible:ring-2 focus-visible:ring-ring">
            <Person first={d.firstName} last={d.lastName} sub={fmt.text(d.phone)} />
          </ViewLink>
          <span className="text-right text-sm">
            <LicenceDate on={d.licenseExpiry} />
          </span>
        </li>
      ))}
    </ul>
  );
}
