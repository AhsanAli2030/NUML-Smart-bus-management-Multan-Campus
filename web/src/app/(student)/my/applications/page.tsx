import type { Metadata } from 'next';
import { Suspense } from 'react';
import { StudentApplicationsView } from '@/app-gen/views/pages/student-applications';

export const metadata: Metadata = { title: "My applications" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <StudentApplicationsView params={await params} />
    </Suspense>
  );
}
