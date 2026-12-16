import type { Metadata } from 'next';
import { Suspense } from 'react';
import { DriverLocationView } from '@/app-gen/views/pages/driver-location';

export const metadata: Metadata = { title: "Share my location" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <DriverLocationView params={await params} />
    </Suspense>
  );
}
