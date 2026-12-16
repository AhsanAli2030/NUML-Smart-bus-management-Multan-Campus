import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Gate } from '@/appkit';
import { HeadSettingFormView } from '@/app-gen/views/pages/head-setting-form';

export const metadata: Metadata = { title: "Add a setting" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <Gate roles={["TRANSPORT_HEAD"]}>
        <HeadSettingFormView params={await params} />
      </Gate>
    </Suspense>
  );
}
