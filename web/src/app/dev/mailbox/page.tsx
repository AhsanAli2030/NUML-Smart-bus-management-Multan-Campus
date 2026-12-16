import type { Metadata } from 'next';
import { DevMailbox } from '@/appkit/dev-mailbox';

export const metadata: Metadata = { title: "Mailbox", robots: { index: false } };

export default function Mailbox() {
  return <DevMailbox />;
}
