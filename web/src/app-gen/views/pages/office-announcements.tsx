'use client';

import * as React from 'react';
import { PlusIcon } from 'lucide-react';
import { PageLoading, PageProblem, fmt, usePage, type ViewRow } from '@/appkit/view-runtime';
import { ElPageHeader } from '@/appkit/el-header';
import { ElTable } from '@/appkit/el-table';
import { Tag } from '@/portal/ui';

export function OfficeAnnouncementsView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-announcements', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title="Announcements"
        lead="Notices shown to students, drivers and office staff."
        size="sm"
        actions={[{ label: 'New announcement', to: '/office/announcements/new', icon: PlusIcon }]}
      />
      <ElTable
        v={v}
        source={{ entity: 'Announcement', sort: 'publishedAt:desc' }}
        columns={[
          {
            label: 'Title',
            value: (r: ViewRow) => fmt.text(r?.title),
            node: (r: ViewRow) => (
              <span className="grid max-w-md leading-snug">
                <span className="truncate font-semibold">{fmt.text(r?.title)}</span>
                <span className="truncate text-[0.8125rem] font-normal text-muted-foreground">{fmt.text(r?.body)}</span>
              </span>
            ),
            sort: 'title',
          },
          { label: 'Shown to', value: (r: ViewRow) => fmt.enum('Announcement', 'targetRole', r?.targetRole), sort: 'targetRole' },
          { label: 'Published', value: (r: ViewRow) => fmt.date(r?.publishedAt), sort: 'publishedAt', hide: 'sm' },
          { label: 'Ends', value: (r: ViewRow) => fmt.date(r?.expiresAt), sort: 'expiresAt', hide: 'md' },
          {
            label: 'Visible',
            value: (r: ViewRow) => fmt.bool(r?.isActive),
            node: (r: ViewRow) => (
              <Tag tone={r?.isActive ? 'success' : 'neutral'} dot>
                {r?.isActive ? 'Visible' : 'Hidden'}
              </Tag>
            ),
            sort: 'isActive',
            hide: 'sm',
          },
        ]}
        search
        filters={['targetRole', 'isActive']}
        export
        rowActions={['edit', 'delete']}
        pageSize={12}
        caption="Announcements"
        empty="Nothing published. Write the first notice."
      />
    </div>
  );
}
