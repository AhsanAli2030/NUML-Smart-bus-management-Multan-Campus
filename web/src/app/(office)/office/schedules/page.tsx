import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeSchedulesView } from '@/app-gen/views/pages/office-schedules';

export const metadata: Metadata = { title: "Timetable" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeSchedulesView params={await params} />
    </Suspense>
  );
}
