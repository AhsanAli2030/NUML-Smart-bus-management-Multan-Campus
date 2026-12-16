import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeRouteAssignmentsView } from '@/app-gen/views/pages/office-route-assignments';

export const metadata: Metadata = { title: "Route assignments" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeRouteAssignmentsView params={await params} />
    </Suspense>
  );
}
