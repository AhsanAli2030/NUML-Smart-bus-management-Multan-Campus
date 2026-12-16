import type { Metadata } from 'next';
import { Suspense } from 'react';
import { DriverTripView } from '@/app-gen/views/pages/driver-trip';

export const metadata: Metadata = { title: "Trip" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <DriverTripView params={await params} />
    </Suspense>
  );
}
