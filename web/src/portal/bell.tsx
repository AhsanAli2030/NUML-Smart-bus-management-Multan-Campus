'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Bell, BusFront, CheckCheck, ClipboardList, IdCard, MapPinned, Megaphone, MessageSquareWarning, Receipt, Route, TriangleAlert, UserRound, Wrench, type LucideIcon } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { api, errorMessage } from '@/appkit/api';
import { timeAgo } from '@/appkit/format';
import { pollEvery } from '@/appkit/live';
import { notificationHref } from '@/appkit/el-notifications';

interface Note {
  id: string;
  title: string;
  body: string | null;
  link: string | null;
  entity: string | null;
  recordId: string | null;
  kind: string | null;
  readAt: string | null;
  createdAt: string;
}

const KINDS: Record<string, { label: string; icon: LucideIcon }> = {
  TransportApplication: { label: 'Application', icon: ClipboardList },
  FeeVoucher: { label: 'Fee voucher', icon: Receipt },
  BusCard: { label: 'Bus card', icon: IdCard },
  Complaint: { label: 'Complaint', icon: MessageSquareWarning },
  Trip: { label: 'Trip', icon: MapPinned },
  BusIssue: { label: 'Bus issue', icon: TriangleAlert },
  Bus: { label: 'Bus', icon: BusFront },
  Route: { label: 'Route', icon: Route },
  Student: { label: 'Registration', icon: UserRound },
  MaintenanceLog: { label: 'Maintenance', icon: Wrench },
  Announcement: { label: 'Announcement', icon: Megaphone },
};

const PLACES: Record<string, Record<string, (id: string) => string>> = {
  student: {
    TransportApplication: () => '/my/applications',
    FeeVoucher: () => '/my/vouchers',
    BusCard: () => '/my/card',
    Complaint: () => '/my/complaints',
    Route: () => '/my/routes',
    Student: () => '/my/profile',
  },
  office: {
    TransportApplication: (id) => `/office/applications/${id}`,
    FeeVoucher: (id) => `/office/vouchers/${id}`,
    BusCard: (id) => `/office/cards/${id}`,
    Complaint: (id) => `/office/complaints/${id}`,
    Trip: (id) => `/office/trips/${id}`,
    BusIssue: (id) => `/office/issues/${id}`,
    Bus: (id) => `/office/buses/${id}`,
    Route: (id) => `/office/routes/${id}`,
    Student: (id) => `/office/students/${id}`,
    MaintenanceLog: (id) => `/office/maintenance/${id}`,
    Announcement: () => '/office/announcements',
  },
  driver: {
    Trip: (id) => `/driver/trips/${id}`,
    BusIssue: (id) => `/driver/issues/${id}`,
    Route: () => '/driver/routes',
    Announcement: () => '/driver/announcements',
  },
};

const placeOf = (surface: string, n: Note) => notificationHref(n) ?? (n.entity && n.recordId ? PLACES[surface]?.[n.entity]?.(n.recordId) : undefined);

function NoteButton({ note: x, onOpen }: { note: Note; onOpen: () => void }) {
  const kind = KINDS[x.entity ?? ''];
  const Icon = kind?.icon ?? Bell;
  return (
    <button
      type="button"
      onClick={onOpen}
      className={cn('flex w-full items-start gap-3 px-4 py-3 text-left outline-none transition-colors hover:bg-muted focus-visible:bg-muted', !x.readAt && 'bg-primary-soft')}
    >
      <span className={cn('flex size-9 shrink-0 items-center justify-center rounded-lg', x.readAt ? 'bg-muted text-muted-foreground' : 'bg-primary text-primary-foreground')}>
        <Icon aria-hidden className="size-[1.125rem]" />
      </span>
      <span className="min-w-0 flex-1">
        <span className={cn('block text-sm leading-snug text-foreground', !x.readAt && 'font-semibold')}>{x.title}</span>
        <span className="mt-0.5 block text-xs text-muted-foreground">
          {kind ? `${kind.label}, ` : ''}
          {timeAgo(x.createdAt)}
        </span>
      </span>
      {x.readAt ? null : (
        <span className="mt-1.5 size-2 shrink-0 rounded-full bg-danger">
          <span className="sr-only">Unread</span>
        </span>
      )}
    </button>
  );
}

export function LatestNotes({ surface, limit = 5 }: { surface: string; limit?: number }) {
  const router = useRouter();
  const qc = useQueryClient();
  const latest = useQuery({ queryKey: ['notifications', 'latest', limit], queryFn: () => api.notifications({ limit }), refetchInterval: pollEvery(60) });
  const rows = (latest.data?.data ?? []) as Note[];
  if (latest.isLoading) return <div className="pt-skeleton mx-5 mb-5 h-32" />;
  if (latest.error)
    return (
      <p role="alert" className="px-5 pb-5 text-sm text-danger">
        {errorMessage(latest.error)}
      </p>
    );
  if (!rows.length) return <p className="pt-note px-5 pb-5">Nothing new. Updates about your transport appear here.</p>;
  const open = async (x: Note) => {
    if (!x.readAt) {
      await api.markRead(x.id).catch((err) => toast.error(errorMessage(err)));
      await qc.invalidateQueries({ queryKey: ['unread'] });
      await qc.invalidateQueries({ queryKey: ['notifications'] });
    }
    const to = placeOf(surface, x);
    if (to) router.push(to);
  };
  return (
    <ul className="divide-y divide-border overflow-hidden rounded-b-xl border-t border-border">
      {rows.map((x) => (
        <li key={x.id}>
          <NoteButton note={x} onOpen={() => void open(x)} />
        </li>
      ))}
    </ul>
  );
}

export function NotificationBell({ surface, inbox }: { surface: string; inbox: string }) {
  const router = useRouter();
  const qc = useQueryClient();
  const [open, setOpen] = React.useState(false);
  const [only, setOnly] = React.useState<'all' | 'unread'>('all');
  const [busy, setBusy] = React.useState(false);
  const count = useQuery({ queryKey: ['unread'], queryFn: () => api.unreadCount(), refetchInterval: pollEvery(30) });
  const latest = useQuery({ queryKey: ['notifications', 'bell'], queryFn: () => api.notifications({ limit: 20 }), enabled: open });
  const n = count.data?.count ?? 0;
  const all = (latest.data?.data ?? []) as Note[];
  const rows = (only === 'unread' ? all.filter((x) => !x.readAt) : all).slice(0, 8);

  const refresh = async () => {
    await qc.invalidateQueries({ queryKey: ['unread'] });
    await qc.invalidateQueries({ queryKey: ['notifications'] });
  };
  const readAll = async () => {
    setBusy(true);
    try {
      await api.markAllRead();
      await refresh();
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };
  const choose = async (x: Note) => {
    const to = placeOf(surface, x);
    if (!x.readAt) {
      await api.markRead(x.id).catch((err) => toast.error(errorMessage(err)));
      await refresh();
    }
    if (to) {
      setOpen(false);
      router.push(to);
    }
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        aria-label={n ? `Notifications, ${n} unread` : 'Notifications'}
        className="relative inline-flex size-11 items-center justify-center rounded-lg text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring data-[state=open]:bg-muted"
      >
        <Bell aria-hidden className="size-5" />
        {n > 0 ? (
          <span className="absolute right-1 top-1 flex h-[1.125rem] min-w-[1.125rem] items-center justify-center rounded-full bg-danger px-1 text-[0.6875rem] font-bold leading-none tabular-nums text-white ring-2 ring-card">
            {n > 99 ? '99+' : n}
          </span>
        ) : null}
      </PopoverTrigger>
      <PopoverContent align="end" sideOffset={8} collisionPadding={12} className="w-[min(24rem,calc(100vw-1.5rem))] overflow-hidden rounded-xl p-0 shadow-lg">
        <div className="flex items-center justify-between gap-3 px-4 pb-2 pt-3.5">
          <h2 className="pt-h2">Notifications</h2>
          <button
            type="button"
            onClick={readAll}
            disabled={busy || n === 0}
            className="inline-flex items-center gap-1.5 rounded px-1 py-1 text-[0.8125rem] font-semibold text-primary outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring disabled:text-muted-foreground disabled:no-underline disabled:opacity-60"
          >
            <CheckCheck aria-hidden className="size-4" />
            Mark all as read
          </button>
        </div>
        <div role="group" aria-label="Show" className="flex gap-1 border-b border-border px-4 pb-3">
          {(['all', 'unread'] as const).map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={only === k}
              onClick={() => setOnly(k)}
              className="rounded-md px-2.5 py-1 text-[0.8125rem] font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-primary-soft aria-pressed:text-primary"
            >
              {k === 'all' ? 'All' : `Unread${n ? ` (${n})` : ''}`}
            </button>
          ))}
        </div>
        <ul className="max-h-[min(26rem,60svh)] divide-y divide-border overflow-y-auto">
          {latest.isLoading
            ? [0, 1, 2].map((i) => (
                <li key={i} className="flex gap-3 px-4 py-3.5" aria-hidden>
                  <span className="pt-skeleton size-9 shrink-0" />
                  <span className="grid flex-1 gap-2">
                    <span className="pt-skeleton h-3.5 w-4/5" />
                    <span className="pt-skeleton h-3 w-2/5" />
                  </span>
                </li>
              ))
            : null}
          {latest.error ? (
            <li className="grid gap-3 px-4 py-6 text-sm">
              <span role="alert">{errorMessage(latest.error)}</span>
              <button type="button" onClick={() => void latest.refetch()} className="pt-btn pt-btn-line pt-btn-sm w-fit">
                Try again
              </button>
            </li>
          ) : null}
          {rows.map((x) => (
            <li key={x.id}>
              <NoteButton note={x} onOpen={() => void choose(x)} />
            </li>
          ))}
          {latest.data && rows.length === 0 ? (
            <li className="grid justify-items-center gap-1 px-4 py-10 text-center">
              <Bell aria-hidden className="mb-1 size-6 text-muted-foreground" />
              <span className="text-sm font-semibold">{only === 'unread' ? 'Nothing unread' : 'No notifications yet'}</span>
              <span className="text-sm text-muted-foreground">Updates about your transport appear here.</span>
            </li>
          ) : null}
        </ul>
        <Link
          href={inbox}
          onClick={() => setOpen(false)}
          className="block border-t border-border px-4 py-3 text-center text-sm font-semibold text-primary outline-none hover:bg-muted focus-visible:bg-muted"
        >
          View all notifications
        </Link>
      </PopoverContent>
    </Popover>
  );
}
