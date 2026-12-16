'use client';

import * as React from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { BusFront, CircleCheck, Copy, Link2Off, MapPinned, QrCode, RefreshCw, Search, ShieldAlert, Smartphone } from 'lucide-react';
import { toast } from 'sonner';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { errorMessage } from '@/appkit/api';
import { ElPageHeader } from '@/appkit/el-header';
import QrEngine from '@/appkit/engines/qr';
import { ListLoading, ListProblem, PageLoading, PageProblem, ViewLink, fmt, usePage } from '@/appkit/view-runtime';
import { tracking, type PhoneRow } from '@/portal/tracking/api';
import { useTick } from '@/portal/tracking/data';
import { Banner, Empty, Tag } from '@/portal/ui';

const FRESH = 60_000;

type Status = 'live' | 'quiet' | 'new' | 'none';

const STATUS: Record<Status, { label: string; tone: 'success' | 'warning' | 'info' | 'neutral' }> = {
  live: { label: 'Sharing live', tone: 'success' },
  quiet: { label: 'Not sending now', tone: 'warning' },
  new: { label: 'Waiting for the phone', tone: 'info' },
  none: { label: 'No phone', tone: 'neutral' },
};

const statusOf = (r: PhoneRow, now: number): Status => (!r.phone ? 'none' : !r.phone.lastSeenAt ? 'new' : now - new Date(r.phone.lastSeenAt).getTime() < FRESH ? 'live' : 'quiet');

const HOW = ['Press Connect a phone beside a bus.', "Scan the QR code with the driver's phone camera.", 'On the phone, press Start and allow location.', 'Keep that page open and the screen on while driving.'];

export function OfficePhonesView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-phones', params);
  const qc = useQueryClient();
  const now = useTick(5_000);
  const phones = useQuery({ queryKey: ['tracking', 'phones'], queryFn: () => tracking.phones(), refetchInterval: 4_000 });
  const setup = useQuery({ queryKey: ['tracking', 'setup'], queryFn: () => tracking.setup(), refetchInterval: 30_000 });
  const [here, setHere] = React.useState<string>();
  React.useEffect(() => setHere(window.location.origin), []);
  const [q, setQ] = React.useState('');
  const [link, setLink] = React.useState<{ busId: string; busNumber: string; token: string }>();
  const [ask, setAsk] = React.useState<{ row: PhoneRow; what: 'replace' | 'disconnect' }>();
  const connect = useMutation({
    mutationFn: (r: PhoneRow) => tracking.connect(r.busId).then((x) => ({ busId: r.busId, busNumber: x.busNumber, token: x.token })),
    onSuccess: (x) => {
      setLink(x);
      void qc.invalidateQueries({ queryKey: ['tracking', 'phones'] });
    },
    onError: (err) => toast.error(errorMessage(err)),
  });
  const disconnect = useMutation({
    mutationFn: (r: PhoneRow) => tracking.disconnect(r.phone!.id),
    onSuccess: () => {
      toast.success('Phone disconnected');
      void qc.invalidateQueries({ queryKey: ['tracking', 'phones'] });
    },
    onError: (err) => toast.error(errorMessage(err)),
  });
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  const base = here?.startsWith('https://') ? here : (setup.data?.publicUrl ?? undefined);
  const rows = (phones.data?.data ?? []).filter((r) => !q.trim() || `${r.busNumber} ${r.plate} ${r.routeName ?? ''}`.toLowerCase().includes(q.trim().toLowerCase()));
  const all = phones.data?.data ?? [];
  const live = all.filter((r) => statusOf(r, now) === 'live').length;
  const linked = link ? all.find((r) => r.busId === link.busId) : undefined;
  return (
    <div className="pt-page">
      <ElPageHeader v={v} title="Connect phones" lead="Use drivers' phones as the GPS for your buses. Each bus has one phone, and many buses can be live at once." size="sm" actions={[{ label: 'Open live map', to: '/office/fleet-map', icon: MapPinned, variant: 'outline' }]} />
      {here && setup.data && !base ? (
        <Banner tone="warning" icon={ShieldAlert} title="Phones cannot connect yet">
The secure address that phones need is not open. If the system was started with <code className="font-semibold">bash start.sh</code>, it keeps trying and this page updates on its own.
        </Banner>
      ) : base ? (
        <Banner tone="success" icon={CircleCheck} title="Ready for phones">
          Phones connect through <span className="break-all font-semibold">{base.replace('https://', '')}</span>, on Wi-Fi or mobile data.
        </Banner>
      ) : null}
      <ol className="pt-card grid gap-4 p-5 sm:grid-cols-2 xl:grid-cols-4">
        {HOW.map((x, i) => (
          <li key={x} className="flex items-start gap-3 text-sm leading-relaxed">
            <span aria-hidden className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-[0.8125rem] font-bold text-primary-foreground">
              {i + 1}
            </span>
            <span className="pt-0.5">{x}</span>
          </li>
        ))}
      </ol>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="relative w-full max-w-sm">
          <span className="sr-only">Search buses</span>
          <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by bus or route" className="h-11 w-full rounded-lg border border-input bg-card pl-9 pr-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring" />
        </label>
        <p className="text-sm font-semibold" role="status">
          {live} {live === 1 ? 'phone' : 'phones'} sharing live
        </p>
      </div>
      {phones.error ? (
        <ListProblem error={phones.error} />
      ) : phones.isLoading ? (
        <ListLoading />
      ) : rows.length ? (
        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {rows.map((r) => {
            const s = statusOf(r, now);
            return (
              <li key={r.busId} className="pt-card flex flex-col gap-4 p-5">
                <div className="flex items-start gap-3.5">
                  <span className={s === 'live' ? 'flex size-11 shrink-0 items-center justify-center rounded-lg bg-success text-white dark:text-[#04140c]' : 'flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary'}>{r.phone ? <Smartphone aria-hidden className="size-5" /> : <BusFront aria-hidden className="size-5" />}</span>
                  <div className="min-w-0 flex-1">
                    <h2 className="pt-h2">{r.busNumber}</h2>
                    <p className="pt-note truncate">{r.routeName ?? 'No route assigned'}</p>
                  </div>
                  <Tag tone={STATUS[s].tone} dot>
                    {STATUS[s].label}
                  </Tag>
                </div>
                <p className="pt-note">
                  {s === 'none'
                    ? 'This bus has no phone yet.'
                    : s === 'new'
                      ? 'The QR code has not been used yet.'
                      : `Last message ${fmt.relative(r.phone!.lastSeenAt)}${r.accuracy !== null ? `, accurate to ${Math.round(r.accuracy)} m` : ''}.`}
                  {s === 'live' && !r.onTrip ? ' No trip is running, so this is not saved to a trip.' : ''}
                </p>
                <div className="mt-auto flex flex-wrap gap-2">
                  <button type="button" disabled={connect.isPending} onClick={() => (r.phone?.lastSeenAt ? setAsk({ row: r, what: 'replace' }) : connect.mutate(r))} className={r.phone ? 'pt-btn pt-btn-line pt-btn-sm' : 'pt-btn pt-btn-sm'}>
                    {r.phone ? <RefreshCw aria-hidden /> : <QrCode aria-hidden />}
                    {r.phone ? 'New QR code' : 'Connect a phone'}
                  </button>
                  {r.phone ? (
                    <button type="button" onClick={() => setAsk({ row: r, what: 'disconnect' })} className="pt-btn pt-btn-danger pt-btn-sm">
                      <Link2Off aria-hidden />
                      Disconnect
                    </button>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="pt-card">
          <Empty icon={BusFront} title={q ? 'No bus matches' : 'No buses yet'} action={q ? undefined : { label: 'Add a bus', href: '/office/buses/new' }} />
        </div>
      )}
      <Dialog open={!!link} onOpenChange={(o) => !o && setLink(undefined)}>
        <DialogContent className="max-h-[92svh] max-w-md justify-items-center overflow-y-auto rounded-2xl text-center">
          {link ? <Pairing link={link} base={base ?? here ?? ''} secure={!!base} row={linked} status={linked ? statusOf(linked, now) : 'new'} /> : null}
        </DialogContent>
      </Dialog>
      <AlertDialog open={!!ask} onOpenChange={(o) => !o && setAsk(undefined)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{ask?.what === 'replace' ? `Connect another phone to ${ask.row.busNumber}?` : `Disconnect the phone on ${ask?.row.busNumber}?`}</AlertDialogTitle>
            <AlertDialogDescription>{ask?.what === 'replace' ? 'The phone connected now stops sharing as soon as you make a new code.' : 'It stops sharing straight away. The history it has sent is kept.'}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (!ask) return;
                if (ask.what === 'replace') connect.mutate(ask.row);
                else disconnect.mutate(ask.row);
              }}
            >
              {ask?.what === 'replace' ? 'Make a new code' : 'Disconnect'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

function Pairing({ link, base, secure, row, status }: { link: { busNumber: string; token: string }; base: string; secure: boolean; row?: PhoneRow; status: Status }) {
  const url = `${base}/track#${link.token}`;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      toast.success('Link copied');
    } catch {
      toast.error('The link could not be copied');
    }
  };
  if (status === 'live')
    return (
      <>
        <CircleCheck aria-hidden className="size-16 text-success" strokeWidth={1.6} />
        <DialogTitle className="text-xl font-semibold">{link.busNumber} is live</DialogTitle>
        <DialogDescription>The phone is sending its location{row?.accuracy ? `, accurate to ${Math.round(row.accuracy)} metres` : ''}.</DialogDescription>
        <ViewLink href="/office/fleet-map" className="pt-btn w-full">
          <MapPinned aria-hidden />
          See it on the map
        </ViewLink>
      </>
    );
  return (
    <>
      <DialogTitle className="text-xl font-semibold">Connect a phone to {link.busNumber}</DialogTitle>
      <DialogDescription>Scan this with the driver&apos;s phone camera, then press Start on the phone.</DialogDescription>
      <div className="w-full max-w-[18rem] rounded-xl border border-border bg-white p-3 text-[#06182c]">
        <QrEngine text={url} label={`QR code to connect a phone to ${link.busNumber}`} className="w-full" />
      </div>
      {secure ? null : <p className="rounded-lg bg-warning-soft px-3 py-2 text-sm text-warning">Phones cannot open this code yet, because the secure address is not ready.</p>}
      <p role="status" className="flex items-center gap-2 text-sm font-medium">
        <span aria-hidden className="pt-loader-bar !w-12" />
        Waiting for the phone
      </p>
      <button type="button" onClick={() => void copy()} className="pt-btn pt-btn-line w-full">
        <Copy aria-hidden />
        Copy link to send by message
      </button>
      <p className="text-xs text-muted-foreground">Treat this code like a key. Anyone who has it can send a location for this bus. It is shown only once.</p>
    </>
  );
}
