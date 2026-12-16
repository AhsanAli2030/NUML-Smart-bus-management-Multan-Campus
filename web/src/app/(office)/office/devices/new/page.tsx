import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeDeviceFormView } from '@/app-gen/views/pages/office-device-form';

export const metadata: Metadata = { title: "Add a GPS device" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeDeviceFormView params={await params} />
    </Suspense>
  );
}
