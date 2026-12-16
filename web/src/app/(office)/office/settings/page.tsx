import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeSettingsView } from '@/app-gen/views/pages/office-settings';

export const metadata: Metadata = { title: "Account settings" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeSettingsView params={await params} />
    </Suspense>
  );
}
