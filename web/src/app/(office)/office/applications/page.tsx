import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeApplicationsView } from '@/app-gen/views/pages/office-applications';

export const metadata: Metadata = { title: "Applications" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeApplicationsView params={await params} />
    </Suspense>
  );
}
