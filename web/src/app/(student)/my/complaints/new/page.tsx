import type { Metadata } from 'next';
import { Suspense } from 'react';
import { StudentComplaintNewView } from '@/app-gen/views/pages/student-complaint-new';

export const metadata: Metadata = { title: "File a complaint" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <StudentComplaintNewView params={await params} />
    </Suspense>
  );
}
