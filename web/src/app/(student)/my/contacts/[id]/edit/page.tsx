import type { Metadata } from 'next';
import { Suspense } from 'react';
import { StudentContactEditView } from '@/app-gen/views/pages/student-contact-edit';

export const metadata: Metadata = { title: "Edit contact" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <StudentContactEditView params={await params} />
    </Suspense>
  );
}
