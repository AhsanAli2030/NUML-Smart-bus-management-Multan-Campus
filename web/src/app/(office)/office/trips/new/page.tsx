import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeTripFormView } from '@/app-gen/views/pages/office-trip-form';

export const metadata: Metadata = { title: "Schedule a trip" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeTripFormView params={await params} />
    </Suspense>
  );
}
