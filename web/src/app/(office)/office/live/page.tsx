import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeLiveLocationsView } from '@/app-gen/views/pages/office-live-locations';

export const metadata: Metadata = { title: "Latest positions" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeLiveLocationsView params={await params} />
    </Suspense>
  );
}
