import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeTripView } from '@/app-gen/views/pages/office-trip';

export const metadata: Metadata = { title: "Trip" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeTripView params={await params} />
    </Suspense>
  );
}
