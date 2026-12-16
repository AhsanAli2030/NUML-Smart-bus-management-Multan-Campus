'use client';

import * as React from 'react';
import { ClipboardListIcon, PlusIcon } from 'lucide-react';
import { ElPageHeader } from '@/appkit/el-header';
import { ElEmptyState, ElStatus } from '@/appkit/el-status';
import { ListLoading, ListProblem, PageLoading, PageProblem, ViewLink, fmt, pathTo, usePage, useRun, useViewList, type ViewCtx, type ViewRow } from '@/appkit/view-runtime';

export function StudentApplicationsView({ params }: { params: Record<string, string> }) {
  const v = usePage('student-applications', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title="My applications"
        lead="Your requests for a bus seat and where each one stands."
        actions={[{ label: 'Apply for transport', to: '/my/applications/new', icon: PlusIcon }]}
        size="sm"
      />
      <Applications v={v} />
    </div>
  );
}

function CancelButton({ row }: { row: ViewRow }) {
  const run = useRun({ transition: 'transportApplicationFlow.cancelApplication' });
  if (!run.allowed(row)) return null;
  return (
    <>
      <button
        type="button"
        data-cc-action="transportApplicationFlow.cancelApplication"
        data-cc-record={row.id}
        onClick={() => run.start(row)}
        disabled={run.pending}
        aria-busy={run.pending}
        className="pt-btn pt-btn-danger pt-btn-sm relative z-10"
      >
        {run.pending ? 'Cancelling' : 'Cancel'}
      </button>
      {run.dialog}
    </>
  );
}

function Applications({ v }: { v: ViewCtx }) {
  const list = useViewList({ entity: 'TransportApplication', sort: 'createdAt:desc', limit: 50 });
  if (list.loading) return <ListLoading />;
  if (list.error) return <ListProblem error={list.error} />;
  if (!list.rows.length)
    return (
      <ElEmptyState
        v={v}
        title="No applications yet"
        text="Pick a route and apply for a seat for the semester."
        icon={ClipboardListIcon}
        action={{ label: 'Apply for transport', to: '/my/applications/new' }}
      />
    );
  return (
    <ul className="grid gap-3">
      {list.rows.map((a) => (
        <li key={a.id} className="pt-card relative flex flex-col gap-4 p-5 transition-[border-color,box-shadow] hover:border-primary/40 hover:shadow-md sm:flex-row sm:items-center">
          <div className="min-w-0 flex-1">
            <ViewLink
              href={pathTo('student-application', { id: a.id })}
              className="pt-h2 outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-2 focus-visible:after:ring-ring"
            >
              {fmt.label(a.route, 'Route')}
            </ViewLink>
            <p className="pt-note">
              {[a.semester, a.academicYear].filter(Boolean).join(', ')}
              {a.pickupStop?.stopName ? `. Pickup at ${a.pickupStop.stopName}` : ''}
            </p>
            {a.state === 'REJECTED' && (a.adminRemarks || a.stateNote) ? <p className="mt-1.5 text-sm text-danger">Office remarks: {fmt.text(a.adminRemarks ?? a.stateNote)}</p> : null}
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="pt-note">
              {fmt.text(a.reference)}
              <br className="max-sm:hidden" />
              <span className="sm:hidden">, </span>
              {fmt.date(a.createdAt)}
            </span>
            <ElStatus v={v} value={a.state} workflow="transportApplicationFlow" />
            <CancelButton row={a} />
          </div>
        </li>
      ))}
    </ul>
  );
}
