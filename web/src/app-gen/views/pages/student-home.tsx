'use client';

import * as React from 'react';
import { ArrowRight, BusFront, Check, Clock3, IdCard, MapPinned, MessageSquareWarning, Phone, Receipt, Route as RouteIcon, TriangleAlert, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ElStatus } from '@/appkit/el-status';
import { PageLoading, PageProblem, ViewLink, fmt, pathTo, usePage, useViewList, type ViewCtx, type ViewRow } from '@/appkit/view-runtime';
import { LatestNotes } from '@/portal/bell';
import { CardFront } from '@/portal/card/bus-card';
import { healthOf, renewalOf } from '@/portal/card/renewal';
import { MOTION, useStops, useStudentBus } from '@/portal/tracking/data';
import { TrackMap } from '@/portal/tracking/map';
import { Arrival, useProgress } from '@/portal/tracking/panel';
import { Banner, Empty, Panel, Tag } from '@/portal/ui';

export function StudentHomeView({ params }: { params: Record<string, string> }) {
  const v = usePage('student-home', params);
  const me = useViewList({ entity: 'Student', limit: 1 });
  const applications = useViewList({ entity: 'TransportApplication', sort: 'createdAt:desc', limit: 50 });
  const vouchers = useViewList({ entity: 'FeeVoucher', sort: 'createdAt:desc', limit: 50 });
  const { card, mine, loading } = useStudentBus(15);
  if (v.loading || loading || me.loading || applications.loading || vouchers.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  const student = me.rows[0];
  return (
    <div className="pt-page">
      <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <div>
          <h1 className="text-[1.625rem] font-semibold leading-tight tracking-tight">Assalam o Alaikum, {v.user?.fullName}</h1>
          <p className="pt-note mt-1">{[student?.studentId, student?.program, student?.semester ? `Semester ${student.semester}` : ''].filter(Boolean).join(', ')}</p>
        </div>
      </header>
      <Attention student={student} card={card} applications={applications.rows} vouchers={vouchers.rows} />
      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_26rem]">
        <div className="grid gap-5">
          <BusNow card={card} mine={mine} />
          <Journey
            v={v}
            student={student}
            card={card}
            application={card ? applications.rows.find((a) => a.id === card.applicationId) : applications.rows[0]}
            voucher={card ? vouchers.rows.find((x) => x.applicationId === card.applicationId) : vouchers.rows[0]}
          />
        </div>
        <div className="grid gap-5">
          <Panel title="My bus card" action={card ? { label: 'Open card', href: '/my/card' } : undefined}>
            {card ? (
              <ViewLink href="/my/card" label="Open my bus card" className="block rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <CardFront card={card} student={student} />
              </ViewLink>
            ) : (
              <Empty icon={IdCard} title="No bus card yet">
                It is issued after your application is approved and your challan is verified.
              </Empty>
            )}
          </Panel>
          <Panel title="Quick links">
            <div className="grid grid-cols-2 gap-2.5">
              <Quick href="/my/routes" icon={RouteIcon} label="See bus routes" />
              <Quick href="/my/vouchers/new" icon={Receipt} label="Upload a challan" />
              <Quick href="/my/complaints/new" icon={MessageSquareWarning} label="File a complaint" />
              <Quick href="/my/contacts" icon={Phone} label="Emergency contacts" />
            </div>
          </Panel>
          <Panel title="Notifications" action={{ label: 'View all', href: '/my/notifications' }} flush>
            <LatestNotes surface="student" />
          </Panel>
        </div>
      </div>
    </div>
  );
}

function Quick({ href, icon: Icon, label }: { href: string; icon: LucideIcon; label: string }) {
  return (
    <ViewLink
      href={href}
      className="flex min-h-16 items-center gap-3 rounded-lg border border-border px-3.5 py-3 text-sm font-semibold leading-snug outline-none transition-colors hover:border-primary/40 hover:bg-primary-soft focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Icon aria-hidden className="size-5 shrink-0 text-primary" />
      {label}
    </ViewLink>
  );
}

function Attention({ student, card, applications, vouchers }: { student?: ViewRow; card?: ViewRow; applications: ViewRow[]; vouchers: ViewRow[] }) {
  if (student?.state === 'AWAITING_APPROVAL' && !card)
    return (
      <Banner tone="info" icon={Clock3} title="Your registration is being checked">
        The office is matching your student ID with university records. You can apply for transport once it is approved.
      </Banner>
    );
  if (card) {
    const { health, days } = healthOf(card);
    const asked = renewalOf(card, applications);
    const open = (
      <ViewLink href="/my/card" className="pt-btn pt-btn-line">
        Open my card
      </ViewLink>
    );
    if (health === 'soon' || health === 'expired')
      return (
        <Banner
          tone={health === 'soon' ? 'warning' : 'danger'}
          icon={TriangleAlert}
          title={health === 'expired' ? `Your bus card expired on ${fmt.dateOnly(card.validUntil)}` : `Your bus card expires in ${days} ${days === 1 ? 'day' : 'days'}`}
          action={open}
        >
          {asked ? 'Your renewal request is with the office.' : 'Open your card to renew it.'}
        </Banner>
      );
    if (health !== 'fine')
      return (
        <Banner tone="danger" icon={TriangleAlert} title={`Your bus card is ${health}`} action={open}>
          You cannot travel with it at the moment. Open the card to see why.
        </Banner>
      );
  }
  const rejected = vouchers[0]?.state === 'REJECTED' && !card ? vouchers[0] : undefined;
  if (rejected)
    return (
      <Banner
        tone="danger"
        icon={TriangleAlert}
        title={`Voucher ${rejected.reference} was rejected`}
        action={
          <ViewLink href="/my/vouchers/new" className="pt-btn pt-btn-line">
            Upload again
          </ViewLink>
        }
      >
        {fmt.text(rejected.rejectionReason ?? rejected.stateNote) || 'Upload a clear copy of the paid challan.'}
      </Banner>
    );
  return null;
}

function BusNow({ card, mine }: { card?: ViewRow; mine: ReturnType<typeof useStudentBus>['mine'] }) {
  const { stops } = useStops(card?.routeId ? String(card.routeId) : undefined);
  const progress = useProgress(mine, stops);
  if (!card)
    return (
      <Panel title="Where is my bus?">
        <Empty icon={BusFront} title="You are not assigned to a bus yet" action={{ label: 'Apply for transport', href: '/my/applications/new' }}>
          Choose a route and apply. Your bus appears here once your card is issued.
        </Empty>
      </Panel>
    );
  return (
    <section className="pt-card overflow-hidden">
      <header className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
        <div>
          <h2 className="pt-h2">Where is my bus?</h2>
          <p className="pt-note">
            Bus {fmt.text(card.bus?.busNumber)}, {fmt.text(card.route?.name)}
          </p>
        </div>
        {mine ? (
          <Tag tone={MOTION[mine.motion].tone} dot className="text-[0.8125rem]">
            {MOTION[mine.motion].label}
          </Tag>
        ) : (
          <Tag>Not linked to GPS</Tag>
        )}
      </header>
      <TrackMap
        className="h-72 border-y border-border sm:h-80"
        simple
        label="Live position of my bus"
        buses={mine ? [mine] : []}
        chosen={mine?.id}
        stops={stops}
        nextStop={progress?.next.id}
        empty={{ title: 'No map position yet', text: 'The office has not added positions for this route.' }}
      />
      <div className="grid gap-4 p-5">
        {mine && progress ? <Arrival bus={mine} stops={stops} progress={progress} /> : null}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="pt-note">{mine?.recordedAt ? `Last updated ${fmt.relative(mine.recordedAt)}` : 'The bus has not shared its location yet.'}</p>
          <ViewLink href="/my/track" className="pt-btn pt-btn-sm">
            <MapPinned aria-hidden />
            Open live tracking
          </ViewLink>
        </div>
      </div>
    </section>
  );
}

interface Step {
  title: string;
  state: 'done' | 'now' | 'todo' | 'problem';
  text: React.ReactNode;
  badge?: React.ReactNode;
  link?: { label: string; href: string };
}

function Journey({ v, student, card, application, voucher }: { v: ViewCtx; student?: ViewRow; card?: ViewRow; application?: ViewRow; voucher?: ViewRow }) {
  const approved = student?.state === 'APPROVED' || !!card;
  const steps: Step[] = [
    {
      title: 'Registration',
      state: approved ? 'done' : 'now',
      text: approved ? 'Your student record is approved.' : 'The office is checking your student ID.',
      link: { label: 'My profile', href: '/my/profile' },
    },
    application
      ? {
          title: 'Transport application',
          state: application.state === 'APPROVED' ? 'done' : application.state === 'REJECTED' || application.state === 'CANCELLED' ? 'problem' : 'now',
          text: `${application.route?.name ?? ''}, ${application.semester}`,
          badge: <ElStatus v={v} value={application.state} workflow="transportApplicationFlow" />,
          link: { label: `Open ${application.reference}`, href: pathTo('student-application', { id: application.id }) },
        }
      : card
        ? { title: 'Transport application', state: 'done', text: `${card.application?.reference ?? 'Your application'} was approved.`, link: { label: 'My applications', href: '/my/applications' } }
        : { title: 'Transport application', state: approved ? 'now' : 'todo', text: 'Choose your route and pickup stop.', link: { label: 'Apply for transport', href: '/my/applications/new' } },
    voucher
      ? {
          title: 'Fee voucher',
          state: voucher.state === 'VERIFIED' ? 'done' : voucher.state === 'REJECTED' ? 'problem' : 'now',
          text: [voucher.reference, fmt.money(voucher.amount)].filter(Boolean).join(', '),
          badge: <ElStatus v={v} value={voucher.state} workflow="feeVoucherFlow" />,
          link: voucher.state === 'REJECTED' ? { label: 'Upload again', href: '/my/vouchers/new' } : { label: 'My vouchers', href: '/my/vouchers' },
        }
      : card
        ? { title: 'Fee voucher', state: 'done', text: 'Cleared before your card was issued.', link: { label: 'My vouchers', href: '/my/vouchers' } }
        : {
            title: 'Fee voucher',
            state: application ? 'now' : 'todo',
            text: 'Pay the challan at your bank, then upload the paid copy.',
            link: application ? { label: 'Upload a challan', href: '/my/vouchers/new' } : undefined,
          },
    card
      ? {
          title: 'Bus card',
          state: 'done',
          text: `${card.reference}, valid until ${fmt.dateOnly(card.validUntil)}`,
          badge: <ElStatus v={v} value={card.state} workflow="busCardFlow" />,
          link: { label: 'Open my card', href: '/my/card' },
        }
      : { title: 'Bus card', state: 'todo', text: 'Issued by the office after the steps above.' },
  ];
  return (
    <Panel title="My transport, step by step">
      <ol>
        {steps.map((s, i) => (
          <li key={s.title} className="relative flex gap-4 pb-6 last:pb-0">
            {i < steps.length - 1 ? <span aria-hidden className={cn('absolute bottom-0 left-[0.9375rem] top-8 w-0.5', s.state === 'done' ? 'bg-success' : 'bg-border')} /> : null}
            <span
              aria-hidden
              className={cn(
                'relative flex size-8 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold',
                s.state === 'done' && 'border-success bg-success text-white dark:text-[#04140c]',
                s.state === 'now' && 'border-primary bg-primary text-primary-foreground',
                s.state === 'problem' && 'border-danger bg-danger-soft text-danger',
                s.state === 'todo' && 'border-border bg-card text-muted-foreground',
              )}
            >
              {s.state === 'done' ? <Check className="size-4" strokeWidth={3} /> : s.state === 'problem' ? '!' : i + 1}
            </span>
            <div className="min-w-0 flex-1 pt-1">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <h3 className="text-[0.9375rem] font-semibold">{s.title}</h3>
                {s.badge}
              </div>
              <p className="pt-note">{s.text}</p>
              {s.link ? (
                <ViewLink href={s.link.href} className="pt-link mt-1.5">
                  {s.link.label}
                  <ArrowRight aria-hidden />
                </ViewLink>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </Panel>
  );
}
