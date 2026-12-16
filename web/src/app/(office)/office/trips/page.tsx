import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeTripsView } from '@/app-gen/views/pages/office-trips';

export const metadata: Metadata = { title: "Trips" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeTripsView params={await params} />
    </Suspense>
  );
}
