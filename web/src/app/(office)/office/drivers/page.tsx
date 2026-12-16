import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeDriversView } from '@/app-gen/views/pages/office-drivers';

export const metadata: Metadata = { title: "Drivers" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeDriversView params={await params} />
    </Suspense>
  );
}
