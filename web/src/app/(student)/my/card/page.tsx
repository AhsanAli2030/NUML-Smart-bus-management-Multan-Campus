import type { Metadata } from 'next';
import { Suspense } from 'react';
import { StudentCardView } from '@/app-gen/views/pages/student-card';

export const metadata: Metadata = { title: "My bus card" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <StudentCardView params={await params} />
    </Suspense>
  );
}
