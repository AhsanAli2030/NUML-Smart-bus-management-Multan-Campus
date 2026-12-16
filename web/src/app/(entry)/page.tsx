import type { Metadata } from 'next';
import { Suspense } from 'react';
import { SignInView } from '@/app-gen/views/pages/sign-in';

export const metadata: Metadata = { title: "Sign in" };

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <SignInView params={await params} />
    </Suspense>
  );
}
