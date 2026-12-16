import type { Metadata } from 'next';
import { Suspense } from 'react';
import { DriverIssuesView } from '@/app-gen/views/pages/driver-issues';

export const metadata: Metadata = { title: "My reports" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <DriverIssuesView params={await params} />
    </Suspense>
  );
}
