import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Gate } from '@/appkit';
import { HeadAuditEntryView } from '@/app-gen/views/pages/head-audit-entry';

export const metadata: Metadata = { title: "Audit entry" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <Gate roles={["TRANSPORT_HEAD"]}>
        <HeadAuditEntryView params={await params} />
      </Gate>
    </Suspense>
  );
}
