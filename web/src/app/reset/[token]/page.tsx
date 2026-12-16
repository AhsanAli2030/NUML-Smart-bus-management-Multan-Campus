import type { Metadata } from 'next';
import { AccountFlow } from '@/appkit/account';

export const metadata: Metadata = { title: "Choose a new password", robots: { index: false } };

export default async function Page({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  return <AccountFlow flow="reset" token={token} />;
}
