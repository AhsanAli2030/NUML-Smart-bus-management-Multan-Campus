import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeCardView } from '@/app-gen/views/pages/office-card';

export const metadata: Metadata = { title: "Bus card" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeCardView params={await params} />
    </Suspense>
  );
}
