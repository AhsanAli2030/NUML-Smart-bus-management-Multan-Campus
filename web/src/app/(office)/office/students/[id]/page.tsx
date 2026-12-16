import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeStudentView } from '@/app-gen/views/pages/office-student';

export const metadata: Metadata = { title: "Student" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeStudentView params={await params} />
    </Suspense>
  );
}
