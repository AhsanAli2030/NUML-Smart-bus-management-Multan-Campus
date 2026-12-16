import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeHomeView } from '@/app-gen/views/pages/office-home';

export const metadata: Metadata = { title: "Dashboard" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeHomeView params={await params} />
    </Suspense>
  );
}
