import type { Metadata } from 'next';
import { Suspense } from 'react';
import { DriverTripsView } from '@/app-gen/views/pages/driver-trips';

export const metadata: Metadata = { title: "My trips" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <DriverTripsView params={await params} />
    </Suspense>
  );
}
