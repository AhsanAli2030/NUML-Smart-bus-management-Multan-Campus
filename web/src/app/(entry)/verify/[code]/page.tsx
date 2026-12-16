import type { Metadata } from 'next';
import { Suspense } from 'react';
import { VerifyCardView } from '@/app-gen/views/pages/verify-card';

export const metadata: Metadata = { title: "Verify bus card" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <VerifyCardView params={await params} />
    </Suspense>
  );
}
