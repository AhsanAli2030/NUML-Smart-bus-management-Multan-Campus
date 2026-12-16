import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeComplaintsView } from '@/app-gen/views/pages/office-complaints';

export const metadata: Metadata = { title: "Complaints" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeComplaintsView params={await params} />
    </Suspense>
  );
}
