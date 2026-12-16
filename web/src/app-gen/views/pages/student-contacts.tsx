'use client';

import * as React from 'react';
import { PencilIcon, PhoneIcon, PlusIcon } from 'lucide-react';
import { initials } from '@/appkit/el-kit';
import { ElPageHeader } from '@/appkit/el-header';
import { ElEmptyState } from '@/appkit/el-status';
import { ListLoading, ListProblem, PageLoading, PageProblem, ViewLink, fmt, pathTo, usePage, useViewList, type ViewCtx } from '@/appkit/view-runtime';
import { Tag } from '@/portal/ui';

export function StudentContactsView({ params }: { params: Record<string, string> }) {
  const v = usePage('student-contacts', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title="Emergency contacts"
        lead="The people the office calls if something happens on the road."
        actions={[{ label: 'Add a contact', to: '/my/contacts/new', icon: PlusIcon }]}
        size="sm"
      />
      <Contacts v={v} />
    </div>
  );
}

function Contacts({ v }: { v: ViewCtx }) {
  const list = useViewList({ entity: 'EmergencyContact', sort: 'isActive:desc', limit: 50 });
  if (list.loading) return <ListLoading />;
  if (list.error) return <ListProblem error={list.error} />;
  if (!list.rows.length)
    return <ElEmptyState v={v} title="No contacts yet" text="Add someone the office can call in an emergency." icon={PhoneIcon} action={{ label: 'Add a contact', to: '/my/contacts/new' }} />;
  return (
    <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {list.rows.map((c) => (
        <li key={c.id} className="pt-card flex flex-col gap-4 p-5">
          <div className="flex items-start gap-3.5">
            <span aria-hidden className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary-soft text-sm font-semibold text-primary">
              {initials(fmt.text(c.name))}
            </span>
            <div className="min-w-0 flex-1">
              <p className="pt-h2 truncate">{fmt.text(c.name)}</p>
              <p className="pt-note">{fmt.text(c.relationship)}</p>
            </div>
            <Tag tone={c.isActive ? 'success' : 'neutral'}>{c.isActive ? 'Active' : 'Not in use'}</Tag>
          </div>
          <div className="grid gap-0.5 text-[0.9375rem]">
            <a href={`tel:${c.phone}`} className="w-fit font-semibold tabular-nums underline-offset-4 hover:underline">
              {fmt.text(c.phone)}
            </a>
            {c.altPhone ? (
              <a href={`tel:${c.altPhone}`} className="w-fit tabular-nums text-muted-foreground underline-offset-4 hover:underline">
                {fmt.text(c.altPhone)} (other)
              </a>
            ) : null}
          </div>
          <ViewLink href={pathTo('student-contact-edit', { id: c.id })} label={`Edit ${c.name}`} className="pt-btn pt-btn-line pt-btn-sm mt-auto self-start">
            <PencilIcon aria-hidden />
            Edit
          </ViewLink>
        </li>
      ))}
    </ul>
  );
}
