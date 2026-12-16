import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeComplaintView } from '@/app-gen/views/pages/office-complaint';

export const metadata: Metadata = { title: "Complaint" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeComplaintView params={await params} />
    </Suspense>
  );
}
