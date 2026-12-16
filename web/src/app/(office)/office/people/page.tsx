import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficePeopleView } from '@/app-gen/views/pages/office-people';

export const metadata: Metadata = { title: "People and access" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficePeopleView params={await params} />
    </Suspense>
  );
}
