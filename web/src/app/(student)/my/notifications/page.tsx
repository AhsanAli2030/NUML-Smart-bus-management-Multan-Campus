import type { Metadata } from 'next';
import { Suspense } from 'react';
import { StudentNotificationsView } from '@/app-gen/views/pages/student-notifications';

export const metadata: Metadata = { title: "Notifications" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <StudentNotificationsView params={await params} />
    </Suspense>
  );
}
