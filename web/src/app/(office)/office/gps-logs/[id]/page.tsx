import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeGpsLogView } from '@/app-gen/views/pages/office-gps-log';

export const metadata: Metadata = { title: "GPS fix" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeGpsLogView params={await params} />
    </Suspense>
  );
}
