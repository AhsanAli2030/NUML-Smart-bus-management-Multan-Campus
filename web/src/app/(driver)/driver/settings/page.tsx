import type { Metadata } from 'next';
import { Suspense } from 'react';
import { DriverSettingsView } from '@/app-gen/views/pages/driver-settings';

export const metadata: Metadata = { title: "Account settings" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <DriverSettingsView params={await params} />
    </Suspense>
  );
}
