'use client';

import * as React from 'react';
import './card.css';
import QrEngine from '@/appkit/engines/qr';
import { initials } from '@/appkit/el-kit';
import { fmt, type ViewRow } from '@/appkit/view-runtime';
import { daysUntil } from '../licence';
import { portrait } from '../ui';

export interface CardData {
  card: ViewRow;
  student?: ViewRow;
  pickup?: string;
}

export type CardState = 'ACTIVE' | 'SUSPENDED' | 'REVOKED' | 'EXPIRED';

export function stateOf(card: ViewRow): CardState {
  if (card.state === 'ACTIVE' && (daysUntil(card.validUntil) ?? 1) < 0) return 'EXPIRED';
  return card.state as CardState;
}

export const STATE_WORD: Record<CardState, string> = { ACTIVE: 'Active', SUSPENDED: 'Suspended', REVOKED: 'Revoked', EXPIRED: 'Expired' };

export function useVerifyUrl(code: unknown): string {
  const [origin, setOrigin] = React.useState('');
  React.useEffect(() => setOrigin(window.location.origin), []);
  return `${origin}/verify/${encodeURIComponent(String(code ?? ''))}`;
}

function Guilloche() {
  const lines = React.useMemo(
    () =>
      Array.from({ length: 13 }, (_, k) => {
        let d = '';
        for (let x = 0; x <= 856; x += 8) {
          const y = 330 + (k - 6) * 13 + Math.sin(x / 74 + k * 0.34) * 46 + Math.sin(x / 27 - k * 0.2) * 9;
          d += `${x ? 'L' : 'M'}${x} ${y.toFixed(1)}`;
        }
        return d;
      }),
    [],
  );
  return (
    <svg className="bc-guilloche" viewBox="0 0 856 540" preserveAspectRatio="none" aria-hidden>
      {lines.map((d, i) => (
        <path key={i} d={d} fill="none" stroke={i % 4 === 0 ? '#c19100' : '#2b8fcb'} strokeOpacity={i % 4 === 0 ? 0.34 : 0.3} strokeWidth="0.9" />
      ))}
    </svg>
  );
}

function Field({ label, children, wide }: { label: string; children: React.ReactNode; wide?: boolean }) {
  return (
    <div className={wide ? 'bc-wide' : undefined}>
      <dt>{label}</dt>
      <dd>{children || 'Not set'}</dd>
    </div>
  );
}

function Stamp({ state }: { state: CardState }) {
  return state === 'ACTIVE' ? null : (
    <span aria-hidden className="bc-stamp">
      {STATE_WORD[state]}
    </span>
  );
}

const crest = '/brand/numl-crest.png';

export function CardFront({ card, student }: CardData) {
  const s = { ...(card.student ?? {}), ...(student ?? {}) } as ViewRow;
  const name = [s.firstName, s.lastName].filter(Boolean).join(' ');
  const photo = portrait(s.profilePhoto, 400);
  const [broken, setBroken] = React.useState(false);
  const state = stateOf(card);
  const url = useVerifyUrl(card.qrCode);
  return (
    <article className="bc" data-state={state} aria-label={`Front of bus card ${card.reference}, ${name}, ${STATE_WORD[state]}`}>
      <div className="bc-face">
        <Guilloche />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={crest} alt="" className="bc-watermark" />
        <header className="bc-head">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={crest} alt="NUML crest" />
          <div>
            <p className="bc-uni">National University of Modern Languages</p>
            <p className="bc-dept">Transport Department, Multan Campus</p>
          </div>
          <p className="bc-kind">
            Student
            <br />
            Bus Card
          </p>
        </header>
        <div className="bc-body">
          {photo && !broken ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photo} alt={`Photo of ${name}`} crossOrigin="use-credentials" onError={() => setBroken(true)} className="bc-photo" />
          ) : (
            <span className="bc-photo bc-photo-none" aria-hidden>
              {initials(name)}
            </span>
          )}
          <div>
            <p className="bc-name">{name}</p>
            <p className="bc-sub">{s.program || s.department}</p>
            <dl className="bc-grid">
              <Field label="Student ID">{s.studentId}</Field>
              <Field label="Bus">{card.bus?.busNumber}</Field>
              <Field label="Route" wide>
                {card.route?.name}
              </Field>
            </dl>
          </div>
          <div>
            <div className="bc-qr">{card.qrCode ? <QrEngine text={url} label={`QR code for card ${card.reference}`} /> : null}</div>
            <p className="bc-scan">Scan to verify</p>
          </div>
        </div>
        <footer className="bc-foot">
          <span className="bc-no">{card.reference}</span>
          <span className="bc-valid">
            Valid until <strong>{fmt.dateOnly(card.validUntil)}</strong>
          </span>
          <span className="bc-state">{STATE_WORD[state]}</span>
        </footer>
        <Stamp state={state} />
      </div>
    </article>
  );
}

export function CardBack({ card, student, pickup }: CardData) {
  const s = { ...(card.student ?? {}), ...(student ?? {}) } as ViewRow;
  const state = stateOf(card);
  const url = useVerifyUrl(card.qrCode);
  return (
    <article className="bc" data-state={state} aria-label={`Back of bus card ${card.reference}`}>
      <div className="bc-face">
        <Guilloche />
        <div aria-hidden className="bc-stripe" />
        <div className="bc-back">
          <div>
            <dl className="bc-grid">
              <Field label="Pickup stop" wide>
                {pickup}
              </Field>
              <Field label="Issued">{fmt.dateOnly(card.validFrom)}</Field>
              <Field label="Expires">{fmt.dateOnly(card.validUntil)}</Field>
              <Field label="Department" wide>
                {s.department}
              </Field>
            </dl>
            <ul className="bc-rules">
              <li>This card is for the named student only.</li>
              <li>Show it each time you board the bus.</li>
              <li>Report a lost card to the Transport Office.</li>
            </ul>
          </div>
          <div>
            <div className="bc-qr">{card.qrCode ? <QrEngine text={url} label={`QR code for card ${card.reference}`} /> : null}</div>
            <p className="bc-scan">{card.qrCode}</p>
          </div>
        </div>
        <footer className="bc-foot">
          <span className="bc-no">{card.reference}</span>
          <span className="bc-valid">If found, return to NUML Multan Campus</span>
        </footer>
      </div>
    </article>
  );
}
