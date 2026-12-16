import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeMaintenanceView } from '@/app-gen/views/pages/office-maintenance';

export const metadata: Metadata = { title: "Maintenance" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeMaintenanceView params={await params} />
    </Suspense>
  );
}
