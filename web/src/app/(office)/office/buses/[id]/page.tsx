import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeBusView } from '@/app-gen/views/pages/office-bus';

export const metadata: Metadata = { title: "Bus" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeBusView params={await params} />
    </Suspense>
  );
}
