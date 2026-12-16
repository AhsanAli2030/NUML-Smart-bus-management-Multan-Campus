import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeFleetMapView } from '@/app-gen/views/pages/office-fleet-map';

export const metadata: Metadata = { title: "Live bus tracking" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeFleetMapView params={await params} />
    </Suspense>
  );
}
