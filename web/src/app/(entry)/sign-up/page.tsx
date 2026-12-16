import type { Metadata } from 'next';
import { Suspense } from 'react';
import { SignUpView } from '@/app-gen/views/pages/sign-up';

export const metadata: Metadata = { title: "Student sign-up" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <SignUpView params={await params} />
    </Suspense>
  );
}
