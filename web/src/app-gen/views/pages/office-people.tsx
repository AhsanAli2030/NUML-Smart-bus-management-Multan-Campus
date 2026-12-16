'use client';

import * as React from 'react';
import { PageLoading, PageProblem, usePage } from '@/appkit/view-runtime';
import { ElUserAdmin } from '@/appkit/el-account';
import { ElPageHeader } from '@/appkit/el-header';

export function OfficePeopleView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-people', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader v={v} title={'People and access'} lead={'Staff and student accounts, and who has been invited.'} size={'sm'} variant="standard" studio="pages/office-people/view/0" />
      <ElUserAdmin v={v} studio="pages/office-people/view/2" />
    </div>
  );
}
