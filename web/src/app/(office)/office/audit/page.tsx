import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Gate } from '@/appkit';
import { HeadAuditLogView } from '@/app-gen/views/pages/head-audit-log';

export const metadata: Metadata = { title: "Audit log" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <Gate roles={["TRANSPORT_HEAD"]}>
        <HeadAuditLogView params={await params} />
      </Gate>
    </Suspense>
  );
}
