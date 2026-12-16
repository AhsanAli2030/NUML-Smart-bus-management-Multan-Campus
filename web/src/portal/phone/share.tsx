'use client';

import * as React from 'react';
import { CircleStop, CloudUpload, Crosshair, Gauge, Navigation, Route as RouteIcon, ShieldAlert, ShieldCheck, Sun, WifiOff, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { TrackMap } from '../tracking/map';
import type { PhoneSession } from '../tracking/api';
import { useTick } from '../tracking/data';
import { Banner, Tag } from '../ui';
import type { Permission } from '../use-phone-location';
import { usePhoneSender } from './use-sender';

const ALLOWED: Record<Permission, { text: string; tone: 'neutral' | 'success' | 'danger' }> = {
  unknown: { text: 'Asked when you start', tone: 'neutral' },
  prompt: { text: 'Asked when you start', tone: 'neutral' },
  granted: { text: 'Allowed', tone: 'success' },
  denied: { text: 'Blocked', tone: 'danger' },
};

const ago = (from: number, now: number) => {
  const s = Math.max(0, Math.round((now - from) / 1000));
  return s < 8 ? 'Just now' : s < 60 ? `${s} seconds ago` : `${Math.round(s / 60)} min ago`;
};

function Row({ icon: Icon, label, children }: { icon: LucideIcon; label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 py-3">
      <Icon aria-hidden className="size-[1.125rem] shrink-0 text-primary" />
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="ml-auto text-right text-sm font-semibold">{children}</dd>
    </div>
  );
}

export function PhoneShare({ id, token, session }: { id: string; token?: string; session: PhoneSession }) {
  const phone = usePhoneSender({ id, token });
  const now = useTick(1_000);
  const { on, fix, state } = phone;
  const live = on && state === 'sending';
  const head = !on
    ? { title: state === 'refused' ? 'Sharing has ended' : 'Not sharing', text: state === 'refused' ? 'This phone is no longer sending.' : 'Press start when you begin driving.' }
    : live
      ? { title: 'Sharing live', text: 'Students and the office can see this bus.' }
      : state === 'waiting'
        ? { title: 'No internet', text: 'Your route is being saved and will be sent when you are back online.' }
        : { title: fix ? 'Connecting' : 'Finding your position', text: 'This takes a few seconds.' };
  return (
    <div className="grid items-start gap-5 lg:grid-cols-[23rem_minmax(0,1fr)]">
      <div className="grid gap-5">
        {phone.support === 'insecure' ? (
          <Banner tone="danger" icon={ShieldAlert} title="A secure address is needed">
            Phones share their location only with https addresses. Scan the QR code again from the office screen.
          </Banner>
        ) : phone.support === 'missing' ? (
          <Banner tone="danger" icon={ShieldAlert} title="This browser cannot read location">
            Open the link in Chrome or Safari.
          </Banner>
        ) : null}
        {phone.reason ? (
          <Banner tone="danger" icon={ShieldAlert} title="This phone cannot share">
            {phone.reason}
          </Banner>
        ) : phone.problem ? (
          <Banner tone="danger" icon={ShieldAlert} title="Location not available">
            {phone.problem}
          </Banner>
        ) : null}
        {on && phone.paused ? (
          <Banner tone="warning" icon={Sun} title="Keep this page open">
            Sharing stopped while the screen was off or another app was open. It is running again now.
          </Banner>
        ) : null}
        <section className="pt-card grid gap-5 p-5">
          <div>
            <p className="pt-note">{session.label ?? 'Your bus'}</p>
            <h2 className="text-3xl font-semibold tracking-tight">{session.busNumber}</h2>
            <p className="pt-note">{session.plate}</p>
          </div>
          <div role="status" aria-live="polite" className={cn('rounded-lg px-4 py-3.5', live ? 'bg-success text-white dark:text-[#04140c]' : state === 'waiting' ? 'bg-[#b86e00] text-white' : 'bg-muted')}>
            <p className="text-lg font-semibold">{head.title}</p>
            <p className="text-sm">{head.text}</p>
          </div>
          {on ? (
            <button type="button" onClick={phone.stop} className="pt-btn pt-btn-danger pt-btn-lg w-full">
              <CircleStop aria-hidden />
              Stop sharing
            </button>
          ) : (
            <button type="button" onClick={phone.start} disabled={phone.support !== 'ready' || (state === 'refused' && !!token)} className="pt-btn pt-btn-lg w-full">
              <Navigation aria-hidden />
              Start sharing my location
            </button>
          )}
          <dl className="divide-y divide-border">
            <Row icon={CloudUpload} label="Last sent">
              {phone.sentAt ? ago(phone.sentAt, now) : 'Nothing sent yet'}
            </Row>
            {phone.waiting > 3 ? (
              <Row icon={WifiOff} label="Waiting to send">
                {phone.waiting} positions
              </Row>
            ) : null}
            <Row icon={Gauge} label="Speed">
              {fix?.speed === undefined ? 'Not reported' : `${Math.round(fix.speed)} km/h`}
            </Row>
            <Row icon={Crosshair} label="GPS accuracy">
              {fix ? `Within ${Math.round(fix.accuracy)} m` : 'Not known yet'}
            </Row>
            <Row icon={RouteIcon} label="Route">
              {session.routeName ?? 'Not assigned'}
            </Row>
            <Row icon={ShieldCheck} label="Location permission">
              <Tag tone={ALLOWED[phone.permission].tone}>{ALLOWED[phone.permission].text}</Tag>
            </Row>
          </dl>
          <p className="flex items-start gap-2.5 border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">
            <Sun aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />
            {phone.awake ? 'The screen is being kept on. Keep this page open and the phone on charge.' : 'Keep this page open and the screen on while you drive. Plug in the charger.'}
          </p>
        </section>
      </div>
      <TrackMap
        className="h-[22rem] rounded-xl border border-border shadow-sm lg:h-[38rem]"
        simple
        label="This phone on the map"
        me={fix ? { at: fix.at, accuracy: fix.accuracy } : undefined}
        empty={{ title: 'Your position appears here', text: 'Press start, then allow location when the phone asks.' }}
      />
    </div>
  );
}
