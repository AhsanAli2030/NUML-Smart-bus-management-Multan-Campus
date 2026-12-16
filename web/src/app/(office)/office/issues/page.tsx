import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeIssuesView } from '@/app-gen/views/pages/office-issues';

export const metadata: Metadata = { title: "Bus issues" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeIssuesView params={await params} />
    </Suspense>
  );
}
