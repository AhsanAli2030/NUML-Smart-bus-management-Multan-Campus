import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeRouteStopFormView } from '@/app-gen/views/pages/office-route-stop-form';

export const metadata: Metadata = { title: "Add a stop" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeRouteStopFormView params={await params} />
    </Suspense>
  );
}
