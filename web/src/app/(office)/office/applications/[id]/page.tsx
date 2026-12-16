import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeApplicationView } from '@/app-gen/views/pages/office-application';

export const metadata: Metadata = { title: "Application" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeApplicationView params={await params} />
    </Suspense>
  );
}
