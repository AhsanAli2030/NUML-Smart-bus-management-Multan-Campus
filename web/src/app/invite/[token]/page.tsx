import type { Metadata } from 'next';
import { AccountFlow } from '@/appkit/account';

export const metadata: Metadata = { title: "Sign in to accept", robots: { index: false } };

export default async function Page({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  return <AccountFlow flow="invite" token={token} />;
}
