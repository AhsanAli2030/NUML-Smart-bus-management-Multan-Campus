import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeScheduleFormView } from '@/app-gen/views/pages/office-schedule-form';

export const metadata: Metadata = { title: "Add a schedule" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeScheduleFormView params={await params} />
    </Suspense>
  );
}
