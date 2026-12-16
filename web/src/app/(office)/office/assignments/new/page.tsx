import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeAssignmentNewView } from '@/app-gen/views/pages/office-assignment-new';

export const metadata: Metadata = { title: "Assign a driver" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeAssignmentNewView params={await params} />
    </Suspense>
  );
}
