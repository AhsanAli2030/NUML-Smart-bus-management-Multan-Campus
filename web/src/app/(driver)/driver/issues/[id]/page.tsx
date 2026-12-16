import type { Metadata } from 'next';
import { Suspense } from 'react';
import { DriverIssueView } from '@/app-gen/views/pages/driver-issue';

export const metadata: Metadata = { title: "Issue" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <DriverIssueView params={await params} />
    </Suspense>
  );
}
