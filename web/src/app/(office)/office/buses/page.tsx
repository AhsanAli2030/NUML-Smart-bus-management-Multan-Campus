import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeBusesView } from '@/app-gen/views/pages/office-buses';

export const metadata: Metadata = { title: "Buses" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeBusesView params={await params} />
    </Suspense>
  );
}
