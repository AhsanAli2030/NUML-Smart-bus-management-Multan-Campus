import type { Metadata } from 'next';
import { Suspense } from 'react';
import { DriverIssueNewView } from '@/app-gen/views/pages/driver-issue-new';

export const metadata: Metadata = { title: "Report an issue" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <DriverIssueNewView params={await params} />
    </Suspense>
  );
}
