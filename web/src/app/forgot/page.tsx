import type { Metadata } from 'next';
import { AccountFlow } from '@/appkit/account';

export const metadata: Metadata = { title: "Forgot your password?", robots: { index: false } };

export default function Page() {
  return <AccountFlow flow="forgot" />;
}
