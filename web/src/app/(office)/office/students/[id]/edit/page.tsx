import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeStudentEditView } from '@/app-gen/views/pages/office-student-edit';

export const metadata: Metadata = { title: "Edit student" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeStudentEditView params={await params} />
    </Suspense>
  );
}
