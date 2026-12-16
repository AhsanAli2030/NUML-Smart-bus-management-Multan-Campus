import { Suspense } from 'react';
import { StudentRouteView } from '@/app-gen/views/pages/student-route';

export default async function Page({ params }: { params: Promise<Record<string, string>> }) {
  return (
    <Suspense>
      <StudentRouteView params={await params} />
    </Suspense>
  );
}
