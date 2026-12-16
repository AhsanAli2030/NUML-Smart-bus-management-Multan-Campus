import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeMaintenanceFormView } from '@/app-gen/views/pages/office-maintenance-form';

export const metadata: Metadata = { title: "Schedule maintenance" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeMaintenanceFormView params={await params} />
    </Suspense>
  );
}
