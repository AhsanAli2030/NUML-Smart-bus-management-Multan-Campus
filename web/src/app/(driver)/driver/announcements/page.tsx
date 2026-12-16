import type { Metadata } from 'next';
import { Suspense } from 'react';
import { DriverAnnouncementsView } from '@/app-gen/views/pages/driver-announcements';

export const metadata: Metadata = { title: "Announcements" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <DriverAnnouncementsView params={await params} />
    </Suspense>
  );
}
