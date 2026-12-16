import type { Metadata } from 'next';
import { Suspense } from 'react';
import { DriverHomeView } from '@/app-gen/views/pages/driver-home';

export const metadata: Metadata = { title: "Dashboard" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <DriverHomeView params={await params} />
    </Suspense>
  );
}
