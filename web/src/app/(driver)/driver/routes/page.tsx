import type { Metadata } from 'next';
import { Suspense } from 'react';
import { DriverRoutesView } from '@/app-gen/views/pages/driver-routes';

export const metadata: Metadata = { title: "Routes" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <DriverRoutesView params={await params} />
    </Suspense>
  );
}
