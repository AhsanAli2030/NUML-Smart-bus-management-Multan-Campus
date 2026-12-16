import type { Metadata } from 'next';
import { Suspense } from 'react';
import { StudentRoutesView } from '@/app-gen/views/pages/student-routes';

export const metadata: Metadata = { title: "Bus routes" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <StudentRoutesView params={await params} />
    </Suspense>
  );
}
