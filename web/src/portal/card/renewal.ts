import type { ViewRow } from '@/appkit/view-runtime';
import { daysUntil } from '../licence';
import { stateOf } from './bus-card';

export const RENEW_WINDOW = 30;

export type CardHealth = 'fine' | 'soon' | 'expired' | 'suspended' | 'revoked';

export function healthOf(card: ViewRow): { health: CardHealth; days?: number } {
  const days = daysUntil(card.validUntil);
  const state = stateOf(card);
  if (state === 'REVOKED') return { health: 'revoked', days };
  if (state === 'EXPIRED') return { health: 'expired', days };
  if (state === 'SUSPENDED') return { health: 'suspended', days };
  return { health: days !== undefined && days <= RENEW_WINDOW ? 'soon' : 'fine', days };
}

export function renewalOf(card: ViewRow, applications: ViewRow[]): ViewRow | undefined {
  const issued = new Date(card.createdAt).getTime() + 60_000;
  return applications
    .filter((a) => a.id !== card.applicationId && a.state !== 'CANCELLED' && new Date(a.createdAt).getTime() > issued)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())[0];
}

export const RENEWAL_STEP: Record<string, { title: string; text: string; tone: 'info' | 'success' | 'danger' }> = {
  PENDING: { title: 'Renewal request sent', text: 'The transport office has not opened it yet.', tone: 'info' },
  UNDER_REVIEW: { title: 'Renewal under review', text: 'The transport office is checking your request.', tone: 'info' },
  APPROVED: { title: 'Renewal approved', text: 'The office still has to update the expiry date on your card.', tone: 'success' },
  REJECTED: { title: 'Renewal rejected', text: 'Read the remarks, then send a new request or contact the transport office.', tone: 'danger' },
};
