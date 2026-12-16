import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeMaintenanceJobView } from '@/app-gen/views/pages/office-maintenance-job';

export const metadata: Metadata = { title: "Maintenance job" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeMaintenanceJobView params={await params} />
    </Suspense>
  );
}
