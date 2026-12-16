'use client';

import * as React from 'react';
import { Ban, CircleCheck, Clock3, Download, Hourglass, IdCard, Loader2, Printer, QrCode, TriangleAlert } from 'lucide-react';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import QrEngine from '@/appkit/engines/qr';
import { ElPageHeader } from '@/appkit/el-header';
import { ElEmptyState, ElStatus } from '@/appkit/el-status';
import { ListProblem, PageLoading, PageProblem, ViewLink, fmt, pathTo, usePage, useViewList, type ViewCtx, type ViewRow } from '@/appkit/view-runtime';
import { CardBack, CardFront, useVerifyUrl } from '@/portal/card/bus-card';
import { cardPdf } from '@/portal/card/export';
import { RENEWAL_STEP, RENEW_WINDOW, healthOf, renewalOf } from '@/portal/card/renewal';
import { Banner, Facts, Panel } from '@/portal/ui';

export function StudentCardView({ params }: { params: Record<string, string> }) {
  const v = usePage('student-card', params);
  const cards = useViewList({ entity: 'BusCard', sort: 'createdAt:desc', limit: 1 });
  const me = useViewList({ entity: 'Student', limit: 1 });
  const applications = useViewList({ entity: 'TransportApplication', sort: 'createdAt:desc', limit: 50 });
  if (v.loading || cards.loading || me.loading || applications.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  const card = cards.rows[0];
  return (
    <div className="pt-page">
      <div data-no-print>
        <ElPageHeader v={v} title="My bus card" lead="Show the QR code to the driver each time you board." size="sm" />
      </div>
      {cards.error ? (
        <ListProblem error={cards.error} />
      ) : card ? (
        <Issued v={v} card={card} student={me.rows[0]} applications={applications.rows} />
      ) : (
        <ElEmptyState
          v={v}
          icon={IdCard}
          title="No bus card yet"
          text="Your card is issued once the office approves your application and verifies your paid challan."
          action={{ label: 'Apply for transport', to: '/my/applications/new' }}
        />
      )}
    </div>
  );
}

function Issued({ v, card, student, applications }: { v: ViewCtx; card: ViewRow; student?: ViewRow; applications: ViewRow[] }) {
  const front = React.useRef<HTMLDivElement>(null);
  const back = React.useRef<HTMLDivElement>(null);
  const [busy, setBusy] = React.useState(false);
  const application = applications.find((a) => a.id === card.applicationId);
  const pickup = application?.pickupStop?.stopName as string | undefined;
  const data = { card, student, pickup };
  const download = async () => {
    if (!front.current || !back.current) return;
    setBusy(true);
    try {
      await cardPdf(front.current, back.current, String(card.reference));
      toast.success('Bus card saved as a PDF');
    } catch {
      toast.error('The PDF could not be made. Use Print and choose Save as PDF.');
    } finally {
      setBusy(false);
    }
  };
  return (
    <>
      <div data-no-print className="grid gap-4">
        <Standing card={card} applications={applications} />
      </div>
      <section data-print-card aria-label="Your bus card" className="grid justify-items-center gap-5 xl:grid-cols-2">
        <div ref={front} className="w-full max-w-[35rem]">
          <CardFront {...data} />
        </div>
        <div ref={back} className="w-full max-w-[35rem]">
          <CardBack {...data} />
        </div>
      </section>
      <div data-no-print className="flex flex-wrap justify-center gap-3">
        <BoardingCode card={card} />
        <button type="button" onClick={() => void download()} disabled={busy} className="pt-btn pt-btn-line max-sm:flex-1">
          {busy ? <Loader2 aria-hidden className="animate-spin" /> : <Download aria-hidden />}
          {busy ? 'Preparing PDF' : 'Download PDF'}
        </button>
        <button type="button" onClick={() => window.print()} className="pt-btn pt-btn-line max-sm:flex-1">
          <Printer aria-hidden />
          Print card
        </button>
      </div>
      <div data-no-print className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <Panel title="Card details">
          <Facts
            columns={3}
            items={[
              { label: 'Card number', value: fmt.text(card.reference) },
              { label: 'Status', value: <ElStatus v={v} value={card.state} workflow="busCardFlow" /> },
              { label: 'Bus', value: fmt.text(card.bus?.busNumber) },
              { label: 'Route', value: fmt.text(card.route?.name) },
              { label: 'Pickup stop', value: pickup },
              { label: 'Issued', value: fmt.dateOnly(card.validFrom) },
              { label: 'Expires', value: fmt.dateOnly(card.validUntil) },
              { label: 'Student ID', value: fmt.text(student?.studentId) },
              {
                label: 'Application',
                value: application ? (
                  <ViewLink href={pathTo('student-application', { id: application.id })} className="pt-link">
                    {fmt.text(application.reference)}
                  </ViewLink>
                ) : (
                  fmt.text(card.application?.reference)
                ),
              },
            ]}
          />
        </Panel>
        <Renewal card={card} applications={applications} />
      </div>
    </>
  );
}

function RenewLink({ card, className = 'pt-btn pt-btn-gold' }: { card: ViewRow; className?: string }) {
  return (
    <ViewLink href={`/my/applications/new?route=${card.routeId}&renew=${encodeURIComponent(card.reference)}`} className={className}>
      Renew card
    </ViewLink>
  );
}

function Standing({ card, applications }: { card: ViewRow; applications: ViewRow[] }) {
  const { health, days } = healthOf(card);
  const asked = renewalOf(card, applications);
  const open = !!asked && asked.state !== 'REJECTED';
  const until = fmt.dateOnly(card.validUntil);
  const reason = fmt.text(health === 'revoked' ? (card.revocationReason ?? card.stateNote) : (card.suspensionReason ?? card.stateNote));
  if (health === 'suspended')
    return (
      <Banner
        tone="warning"
        icon={Ban}
        title="Your bus card is suspended"
        action={
          <ViewLink href="/my/complaints/new" className="pt-btn pt-btn-line">
            Contact the office
          </ViewLink>
        }
      >
        You cannot travel with this card until the office reactivates it.{reason ? ` Office remarks: ${reason}` : ''}
      </Banner>
    );
  if (health === 'revoked')
    return (
      <Banner
        tone="danger"
        icon={Ban}
        title="Your bus card has been revoked"
        action={
          <ViewLink href="/my/complaints/new" className="pt-btn pt-btn-line">
            Contact the office
          </ViewLink>
        }
      >
        This card is no longer accepted on the bus.{reason ? ` Office remarks: ${reason}` : ''}
      </Banner>
    );
  if (health === 'expired')
    return (
      <Banner tone="danger" icon={TriangleAlert} title={`Your bus card expired on ${until}`} action={open ? null : <RenewLink card={card} />}>
        You cannot travel with it.{' '}
        {open ? 'Your request for the new semester is with the office.' : 'Send a request for the new semester, then visit the Transport Office: an expired card cannot be reactivated online.'}
      </Banner>
    );
  if (health === 'soon')
    return (
      <Banner
        tone="warning"
        icon={Hourglass}
        title={days === 0 ? 'Your bus card expires today' : `Your bus card expires in ${days} ${days === 1 ? 'day' : 'days'}`}
        action={open ? null : <RenewLink card={card} />}
      >
        It is valid until {until}. {open ? 'Your renewal request is with the office.' : 'Renew it before that date so you can keep travelling.'}
      </Banner>
    );
  return (
    <Banner tone="success" icon={CircleCheck} title="Your bus card is valid">
      Valid until {until}.
    </Banner>
  );
}

function Renewal({ card, applications }: { card: ViewRow; applications: ViewRow[] }) {
  const { health, days } = healthOf(card);
  const asked = renewalOf(card, applications);
  const step = asked ? RENEWAL_STEP[String(asked.state)] : undefined;
  return (
    <Panel title="Card renewal">
      {asked && step ? (
        <div className="grid gap-4">
          <Banner tone={step.tone} icon={asked.state === 'APPROVED' ? CircleCheck : asked.state === 'REJECTED' ? TriangleAlert : Clock3} title={step.title}>
            {step.text}
          </Banner>
          <Facts
            columns={1}
            items={[
              { label: 'Request', value: fmt.text(asked.reference) },
              { label: 'For', value: [asked.semester, asked.route?.name].filter(Boolean).join(', ') },
              { label: 'Sent', value: fmt.date(asked.createdAt) },
              ...(asked.adminRemarks || asked.stateNote ? [{ label: 'Office remarks', value: fmt.text(asked.adminRemarks ?? asked.stateNote) }] : []),
            ]}
          />
          <div className="flex flex-wrap items-center gap-4">
            <ViewLink href={pathTo('student-application', { id: asked.id })} className="pt-link">
              Open request
            </ViewLink>
            {asked.state === 'REJECTED' ? <RenewLink card={card} className="pt-btn pt-btn-sm" /> : null}
          </div>
        </div>
      ) : health === 'soon' || health === 'expired' ? (
        <div className="grid gap-4">
          <p className="pt-note">Choose your route and semester. The office reviews the request and extends this card.</p>
          <RenewLink card={card} className="pt-btn" />
        </div>
      ) : health === 'fine' ? (
        <p className="pt-note">
          You can renew from {RENEW_WINDOW} days before the card expires. {days ? `There are ${days} days left.` : ''}
        </p>
      ) : (
        <p className="pt-note">Renewal is not available while the card is {health}. Contact the transport office first.</p>
      )}
    </Panel>
  );
}

function BoardingCode({ card }: { card: ViewRow }) {
  const url = useVerifyUrl(card.qrCode);
  return (
    <Dialog>
      <DialogTrigger className="pt-btn max-sm:w-full">
        <QrCode aria-hidden />
        Show QR code
      </DialogTrigger>
      <DialogContent className="max-w-sm justify-items-center rounded-2xl text-center">
        <DialogTitle className="pt-h2">Boarding code</DialogTitle>
        <DialogDescription>Hold this up for the driver to scan.</DialogDescription>
        <div className="w-full max-w-[17rem] rounded-xl border border-border bg-white p-3 text-[#06182c]">
          <QrEngine text={url} label={`QR code for card ${card.reference}`} className="w-full" />
        </div>
        <p className="font-mono text-lg font-bold tracking-wide">{fmt.text(card.reference)}</p>
        <p className="pt-note">Valid until {fmt.dateOnly(card.validUntil)}</p>
      </DialogContent>
    </Dialog>
  );
}
