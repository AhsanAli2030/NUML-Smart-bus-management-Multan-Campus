import type { Metadata } from 'next';
import { Suspense } from 'react';
import { StudentProfileEditView } from '@/app-gen/views/pages/student-profile-edit';

export const metadata: Metadata = { title: "Edit my details" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <StudentProfileEditView params={await params} />
    </Suspense>
  );
}
