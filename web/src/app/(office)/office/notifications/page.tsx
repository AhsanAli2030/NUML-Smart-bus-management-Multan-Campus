import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeNotificationsView } from '@/app-gen/views/pages/office-notifications';

export const metadata: Metadata = { title: "Notifications" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeNotificationsView params={await params} />
    </Suspense>
  );
}
