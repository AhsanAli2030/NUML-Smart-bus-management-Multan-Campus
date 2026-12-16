import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Gate } from '@/appkit';
import { HeadSettingsView } from '@/app-gen/views/pages/head-settings';

export const metadata: Metadata = { title: "System settings" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <Gate roles={["TRANSPORT_HEAD"]}>
        <HeadSettingsView params={await params} />
      </Gate>
    </Suspense>
  );
}
