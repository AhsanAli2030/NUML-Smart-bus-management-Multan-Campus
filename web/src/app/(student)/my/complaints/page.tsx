import type { Metadata } from 'next';
import { Suspense } from 'react';
import { StudentComplaintsView } from '@/app-gen/views/pages/student-complaints';

export const metadata: Metadata = { title: "My complaints" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <StudentComplaintsView params={await params} />
    </Suspense>
  );
}
