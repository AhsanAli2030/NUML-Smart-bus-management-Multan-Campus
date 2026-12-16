import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeRouteFormView } from '@/app-gen/views/pages/office-route-form';

export const metadata: Metadata = { title: "Add a route" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeRouteFormView params={await params} />
    </Suspense>
  );
}
