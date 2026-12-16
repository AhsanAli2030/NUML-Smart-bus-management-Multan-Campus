import type { Metadata } from 'next';
import { Suspense } from 'react';
import { StudentSettingsView } from '@/app-gen/views/pages/student-settings';

export const metadata: Metadata = { title: "Account settings" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <StudentSettingsView params={await params} />
    </Suspense>
  );
}
