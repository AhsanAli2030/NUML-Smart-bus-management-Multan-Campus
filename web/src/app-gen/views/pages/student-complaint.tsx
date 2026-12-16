'use client';

import * as React from 'react';
import { ElActivityLog } from '@/appkit/el-activity';
import { ElAttachments } from '@/appkit/el-attachments';
import { ElPageHeader } from '@/appkit/el-header';
import { ElStatus } from '@/appkit/el-status';
import { PageLoading, PageProblem, fmt, usePage } from '@/appkit/view-runtime';
import { Banner, Panel } from '@/portal/ui';

export function StudentComplaintView({ params }: { params: Record<string, string> }) {
  const v = usePage('student-complaint', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  const c = v.page.c;
  const reply = fmt.text(c?.resolutionNote ?? (c?.state === 'RESOLVED' || c?.state === 'CLOSED' ? c?.stateNote : ''));
  return (
    <div className="pt-page">
      <ElPageHeader v={v} title={fmt.text(c?.subject)} lead={`Complaint ${fmt.text(c?.reference)}, filed ${fmt.date(c?.createdAt)}`} back={{ to: '/my/complaints', label: 'Complaints' }} size="sm">
        <ElStatus v={v} value={c?.state} size="md" workflow="complaintFlow" />
      </ElPageHeader>
      {reply ? (
        <Banner tone="success" title="Office response">
          <p className="whitespace-pre-line">{reply}</p>
        </Banner>
      ) : null}
      <div className="pt-record">
        <div className="pt-record-main">
          <Panel title="What you reported">
            <p className="whitespace-pre-line text-[0.9375rem] leading-relaxed">{fmt.text(c?.description)}</p>
          </Panel>
          <Panel title="Attached files">
            <ElAttachments v={v} record={c} variant="list" entity="Complaint" />
          </Panel>
        </div>
        <aside className="pt-record-side">
          <Panel title="Progress">
            <ElActivityLog v={v} record={c} comments={false} variant="feed" entity="Complaint" />
          </Panel>
        </aside>
      </div>
    </div>
  );
}
