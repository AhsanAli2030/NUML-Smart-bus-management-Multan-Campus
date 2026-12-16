import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeRouteStopsView } from '@/app-gen/views/pages/office-route-stops';

export const metadata: Metadata = { title: "Bus stops" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeRouteStopsView params={await params} />
    </Suspense>
  );
}
