import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeStudentsView } from '@/app-gen/views/pages/office-students';

export const metadata: Metadata = { title: "Students" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeStudentsView params={await params} />
    </Suspense>
  );
}
