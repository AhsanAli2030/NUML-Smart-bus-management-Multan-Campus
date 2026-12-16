import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeRouteAssignmentNewView } from '@/app-gen/views/pages/office-route-assignment-new';

export const metadata: Metadata = { title: "Put a bus on a route" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeRouteAssignmentNewView params={await params} />
    </Suspense>
  );
}
