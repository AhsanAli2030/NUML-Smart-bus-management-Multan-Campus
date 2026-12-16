import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeDriverFormView } from '@/app-gen/views/pages/office-driver-form';

export const metadata: Metadata = { title: "Add a driver" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeDriverFormView params={await params} />
    </Suspense>
  );
}
