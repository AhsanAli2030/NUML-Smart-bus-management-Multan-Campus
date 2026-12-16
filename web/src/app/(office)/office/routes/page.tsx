import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeRoutesView } from '@/app-gen/views/pages/office-routes';

export const metadata: Metadata = { title: "Routes" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeRoutesView params={await params} />
    </Suspense>
  );
}
