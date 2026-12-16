import type { Metadata } from 'next';
import { Suspense } from 'react';
import { DriverNotificationsView } from '@/app-gen/views/pages/driver-notifications';

export const metadata: Metadata = { title: "Notifications" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <DriverNotificationsView params={await params} />
    </Suspense>
  );
}
