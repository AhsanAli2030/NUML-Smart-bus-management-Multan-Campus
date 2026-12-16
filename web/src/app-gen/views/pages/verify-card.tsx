'use client';

import * as React from 'react';
import { CircleCheck, CircleX, OctagonAlert, SearchX } from 'lucide-react';
import { cn } from '@/lib/utils';
import { PageLoading, ViewLink, fmt, usePage } from '@/appkit/view-runtime';
import { STATE_WORD, stateOf, type CardState } from '@/portal/card/bus-card';
import { Crest } from '@/portal/brand';

const VERDICT: Record<CardState, { title: string; text: string; tone: string; icon: typeof CircleCheck }> = {
  ACTIVE: { title: 'Valid card', text: 'The holder may board the bus.', tone: 'bg-[#0b7a4b]', icon: CircleCheck },
  SUSPENDED: { title: 'Suspended card', text: 'Do not accept it until the office reactivates it.', tone: 'bg-[#a65f00]', icon: OctagonAlert },
  REVOKED: { title: 'Revoked card', text: 'This card is no longer accepted.', tone: 'bg-[#b3202a]', icon: CircleX },
  EXPIRED: { title: 'Expired card', text: 'This card is past its expiry date. Do not accept it.', tone: 'bg-[#b3202a]', icon: CircleX },
};

export function VerifyCardView({ params }: { params: Record<string, string> }) {
  const v = usePage('verify-card', params);
  if (v.loading) return <PageLoading />;
  const card = v.page.card;
  const state = card?.reference ? stateOf(card) : undefined;
  const verdict = state ? VERDICT[state] : undefined;
  const Icon = verdict?.icon ?? SearchX;
  return (
    <div className="mx-auto grid max-w-xl gap-6 px-4 py-10 sm:px-6 sm:py-16">
      <div className="grid justify-items-center gap-3 text-center">
        <Crest size={64} priority />
        <h1 className="text-2xl font-semibold tracking-tight">Bus card check</h1>
      </div>
      <section role="status" className="pt-card overflow-hidden">
        <div className={cn('grid justify-items-center gap-2 px-6 py-9 text-center text-white', verdict?.tone ?? 'bg-[#52627a]')}>
          <Icon aria-hidden className="size-14" strokeWidth={1.75} />
          <h2 className="text-2xl font-semibold">{verdict?.title ?? 'Card not recognised'}</h2>
          <p>{verdict?.text ?? 'This code does not match any NUML bus card. Do not accept it.'}</p>
        </div>
        {card?.reference && state ? (
          <dl className="grid grid-cols-2 gap-5 p-6">
            {[
              ['Card number', fmt.text(card.reference)],
              ['Status', STATE_WORD[state]],
              ['Issued', fmt.dateOnly(card.validFrom)],
              ['Expires', fmt.dateOnly(card.validUntil)],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-[0.8125rem] text-muted-foreground">{label}</dt>
                <dd className="text-base font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </section>
      <p className="pt-note text-center">
        Student details are not shown here, to protect their privacy.{' '}
        <ViewLink href="/" className="font-semibold text-primary underline-offset-4 hover:underline">
          Go to sign in
        </ViewLink>
      </p>
    </div>
  );
}
