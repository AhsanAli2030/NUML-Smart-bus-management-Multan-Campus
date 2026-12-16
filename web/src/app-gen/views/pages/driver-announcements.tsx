'use client';

import * as React from 'react';
import { Megaphone } from 'lucide-react';
import { ElPageHeader } from '@/appkit/el-header';
import { ElEmptyState } from '@/appkit/el-status';
import { ListLoading, ListProblem, PageLoading, PageProblem, fmt, usePage, useViewList, type ViewCtx } from '@/appkit/view-runtime';

export function DriverAnnouncementsView({ params }: { params: Record<string, string> }) {
  const v = usePage('driver-announcements', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page pt-page-narrow">
      <ElPageHeader v={v} title="Announcements" lead="Notices from the transport office for drivers." size="sm" />
      <Notices v={v} />
    </div>
  );
}

function Notices({ v }: { v: ViewCtx }) {
  const list = useViewList({ entity: 'Announcement', where: { targetRole: 'DRIVER', isActive: true }, sort: 'publishedAt:desc', limit: 50 });
  if (list.loading) return <ListLoading />;
  if (list.error) return <ListProblem error={list.error} />;
  if (!list.rows.length) return <ElEmptyState v={v} title="No announcements" text="Notices for drivers appear here when the office publishes them." icon={Megaphone} />;
  return (
    <ul className="grid gap-4">
      {list.rows.map((a) => (
        <li key={a.id} className="pt-card p-5 sm:p-6">
          <h2 className="pt-h2">{fmt.text(a.title)}</h2>
          <p className="mt-0.5 text-[0.8125rem] text-muted-foreground">
            {fmt.date(a.publishedAt)}
            {a.expiresAt ? `, until ${fmt.date(a.expiresAt)}` : ''}
          </p>
          <p className="mt-3 max-w-prose whitespace-pre-line text-[0.9375rem] leading-relaxed">{fmt.text(a.body)}</p>
        </li>
      ))}
    </ul>
  );
}
