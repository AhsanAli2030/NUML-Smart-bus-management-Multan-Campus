import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeDriverView } from '@/app-gen/views/pages/office-driver';

export const metadata: Metadata = { title: "Driver" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeDriverView params={await params} />
    </Suspense>
  );
}
