import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficePhonesView } from '@/app-gen/views/pages/office-phones';

export const metadata: Metadata = { title: 'Connect phones' };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficePhonesView params={await params} />
    </Suspense>
  );
}
