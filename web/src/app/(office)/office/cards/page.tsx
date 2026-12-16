import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeCardsView } from '@/app-gen/views/pages/office-cards';

export const metadata: Metadata = { title: "Bus cards" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeCardsView params={await params} />
    </Suspense>
  );
}
