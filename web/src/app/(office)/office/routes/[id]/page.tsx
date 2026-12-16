import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeRouteView } from '@/app-gen/views/pages/office-route';

export const metadata: Metadata = { title: "Route" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeRouteView params={await params} />
    </Suspense>
  );
}
