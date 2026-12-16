import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeBusFormView } from '@/app-gen/views/pages/office-bus-form';

export const metadata: Metadata = { title: "Add a bus" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeBusFormView params={await params} />
    </Suspense>
  );
}
