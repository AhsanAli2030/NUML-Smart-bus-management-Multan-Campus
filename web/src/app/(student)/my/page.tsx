import type { Metadata } from 'next';
import { Suspense } from 'react';
import { StudentHomeView } from '@/app-gen/views/pages/student-home';

export const metadata: Metadata = { title: "Dashboard" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <StudentHomeView params={await params} />
    </Suspense>
  );
}
