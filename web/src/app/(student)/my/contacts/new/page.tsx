import type { Metadata } from 'next';
import { Suspense } from 'react';
import { StudentContactNewView } from '@/app-gen/views/pages/student-contact-new';

export const metadata: Metadata = { title: "Add a contact" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <StudentContactNewView params={await params} />
    </Suspense>
  );
}
