'use client';

import * as React from 'react';
import { ArrowRight, Clock3, PencilIcon, PhoneIcon } from 'lucide-react';
import { initials } from '@/appkit/el-kit';
import { ElPageHeader } from '@/appkit/el-header';
import { ElStatus } from '@/appkit/el-status';
import { ListLoading, ListProblem, PageLoading, PageProblem, ViewLink, fmt, usePage, useViewList } from '@/appkit/view-runtime';
import { Banner, Empty, Facts, Panel, Tag, portrait } from '@/portal/ui';

export function StudentProfileView({ params }: { params: Record<string, string> }) {
  const v = usePage('student-profile', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  const me = v.page.me;
  const name = `${fmt.text(me?.firstName)} ${fmt.text(me?.lastName)}`.trim();
  const photo = portrait(me?.profilePhoto, 240);
  return (
    <div className="pt-page">
      <ElPageHeader v={v} title="My profile" lead="Your details as the transport office holds them." actions={[{ label: 'Edit my details', to: '/my/profile/edit', icon: PencilIcon }]} size="sm" />
      <section className="pt-card flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:p-6">
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photo} alt={`Photo of ${name}`} className="h-28 w-24 shrink-0 rounded-lg border border-border object-cover" />
        ) : (
          <span aria-hidden className="flex h-28 w-24 shrink-0 items-center justify-center rounded-lg bg-primary font-[family-name:var(--font-heading)] text-3xl font-semibold text-primary-foreground">
            {initials(name)}
          </span>
        )}
        <div className="min-w-0 flex-1">
          <h2 className="text-xl font-semibold tracking-tight">{name}</h2>
          <p className="pt-note">
            {fmt.text(me?.studentId)}, {fmt.text(me?.email)}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <ElStatus v={v} value={me?.state} workflow="studentFlow" />
            {me?.approvedAt ? <span className="pt-note">Approved on {fmt.date(me.approvedAt)}</span> : null}
          </div>
          {photo ? null : (
            <ViewLink href="/my/profile/edit" className="pt-link mt-3">
              Add a photo for your bus card
              <ArrowRight aria-hidden />
            </ViewLink>
          )}
        </div>
      </section>
      {me?.state === 'AWAITING_APPROVAL' ? (
        <Banner tone="info" icon={Clock3} title="The office is still checking your student ID">
          You can apply for transport once it is approved.
        </Banner>
      ) : null}
      <div className="grid items-start gap-5 lg:grid-cols-2">
        <Panel title="University details" note="Set by the university. Ask the office to correct them.">
          <Facts
            items={[
              { label: 'Department', value: fmt.text(me?.department) },
              { label: 'Programme', value: fmt.text(me?.program) },
              { label: 'Semester', value: fmt.number(me?.semester) },
              { label: 'Session', value: fmt.text(me?.sessionYear) },
            ]}
          />
        </Panel>
        <Panel title="Personal details">
          <Facts
            items={[
              { label: "Father's name", value: fmt.text(me?.fatherName) },
              { label: 'Date of birth', value: fmt.dateOnly(me?.dateOfBirth) },
              { label: 'Gender', value: fmt.enum('Student', 'gender', me?.gender) },
              { label: 'Phone', value: fmt.text(me?.phone) },
              { label: 'CNIC', value: fmt.text(me?.cnic) },
              { label: 'Address', value: fmt.text(me?.address) },
            ]}
          />
        </Panel>
      </div>
      <Panel title="Emergency contacts" action={{ label: 'Manage contacts', href: '/my/contacts' }}>
        <Contacts />
      </Panel>
    </div>
  );
}

function Contacts() {
  const list = useViewList({ entity: 'EmergencyContact', sort: 'isActive:desc', limit: 20 });
  if (list.loading) return <ListLoading />;
  if (list.error) return <ListProblem error={list.error} />;
  if (!list.rows.length)
    return (
      <Empty icon={PhoneIcon} title="No emergency contacts yet" action={{ label: 'Add a contact', href: '/my/contacts/new' }}>
        Add someone we can call about you.
      </Empty>
    );
  return (
    <ul className="pt-rows">
      {list.rows.map((c) => (
        <li key={c.id} className="pt-row">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{fmt.text(c.name)}</p>
            <p className="pt-note">{fmt.text(c.relationship)}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm tabular-nums">{fmt.text(c.phone)}</span>
            {c.isActive ? null : <Tag>Not in use</Tag>}
          </div>
        </li>
      ))}
    </ul>
  );
}
