import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeDevicesView } from '@/app-gen/views/pages/office-devices';

export const metadata: Metadata = { title: "GPS devices" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeDevicesView params={await params} />
    </Suspense>
  );
}
