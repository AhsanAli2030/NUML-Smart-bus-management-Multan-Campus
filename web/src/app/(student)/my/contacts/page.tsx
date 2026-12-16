import type { Metadata } from 'next';
import { Suspense } from 'react';
import { StudentContactsView } from '@/app-gen/views/pages/student-contacts';

export const metadata: Metadata = { title: "Emergency contacts" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <StudentContactsView params={await params} />
    </Suspense>
  );
}
