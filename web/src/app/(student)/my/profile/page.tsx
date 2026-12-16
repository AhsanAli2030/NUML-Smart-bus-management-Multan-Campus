import type { Metadata } from 'next';
import { Suspense } from 'react';
import { StudentProfileView } from '@/app-gen/views/pages/student-profile';

export const metadata: Metadata = { title: "My profile" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <StudentProfileView params={await params} />
    </Suspense>
  );
}
