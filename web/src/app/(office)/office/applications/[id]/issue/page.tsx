import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeCardIssueView } from '@/app-gen/views/pages/office-card-issue';

export const metadata: Metadata = { title: "Issue bus card" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeCardIssueView params={await params} />
    </Suspense>
  );
}
