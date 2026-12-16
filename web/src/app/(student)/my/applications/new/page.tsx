import type { Metadata } from 'next';
import { Suspense } from 'react';
import { StudentApplicationNewView } from '@/app-gen/views/pages/student-application-new';

export const metadata: Metadata = { title: "Apply for transport" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <StudentApplicationNewView params={await params} />
    </Suspense>
  );
}
