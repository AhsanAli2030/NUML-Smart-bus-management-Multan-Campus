import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeReportsView } from '@/app-gen/views/pages/office-reports';

export const metadata: Metadata = { title: "Reports" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeReportsView params={await params} />
    </Suspense>
  );
}
