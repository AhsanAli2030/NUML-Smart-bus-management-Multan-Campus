import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeAssignmentsView } from '@/app-gen/views/pages/office-assignments';

export const metadata: Metadata = { title: "Driver assignments" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeAssignmentsView params={await params} />
    </Suspense>
  );
}
