import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeGpsLogsView } from '@/app-gen/views/pages/office-gps-logs';

export const metadata: Metadata = { title: "Location history" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeGpsLogsView params={await params} />
    </Suspense>
  );
}
