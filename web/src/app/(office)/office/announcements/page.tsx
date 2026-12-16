import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OfficeAnnouncementsView } from '@/app-gen/views/pages/office-announcements';

export const metadata: Metadata = { title: "Announcements" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <OfficeAnnouncementsView params={await params} />
    </Suspense>
  );
}
