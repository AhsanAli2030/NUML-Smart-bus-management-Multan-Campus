import { Suspense } from 'react';
import { OfficeIssueView } from '@/app-gen/views/pages/office-issue';

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeIssueView params={await params} />
    </Suspense>
  );
}
