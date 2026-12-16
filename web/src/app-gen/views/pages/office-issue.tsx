'use client';

import * as React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { ElActivityLog } from '@/appkit/el-activity';
import { ElPageHeader } from '@/appkit/el-header';
import { ElStatus } from '@/appkit/el-status';
import { PageLoading, PageProblem, ViewLink, fmt, pathTo, usePage, useRun, type ViewCtx } from '@/appkit/view-runtime';
import { asPoint } from '@/portal/tracking/geo';
import { TrackMap } from '@/portal/tracking/map';
import { Empty, Facts, Panel } from '@/portal/ui';

export function OfficeIssueView({ params }: { params: Record<string, string> }) {
  const v = usePage('office-issue', params);
  const issue = v.page.issue;
  const place = React.useMemo(() => {
    const at = asPoint(issue?.location);
    return at ? [{ id: 'here', name: 'Reported here', order: 1, at }] : [];
  }, [issue?.location]);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <div className="pt-page">
      <ElPageHeader
        v={v}
        title={fmt.enum('BusIssue', 'issueType', issue?.issueType)}
        lead={`${fmt.text(issue?.reference)}, reported ${fmt.datetime(issue?.createdAt)}`}
        back={{ to: '/office/issues', label: 'Bus issues' }}
        size="sm"
      >
        <ElStatus v={v} value={issue?.state} size="md" workflow="busIssueFlow" />
      </ElPageHeader>
      <div className="pt-record">
        <div className="pt-record-main">
          <Panel title="What happened">
            <p className="max-w-prose whitespace-pre-line text-[0.9375rem] leading-relaxed">{fmt.text(issue?.description)}</p>
            <div className="mt-5 border-t border-border pt-5">
              <Facts
                columns={3}
                items={[
                  {
                    label: 'Bus',
                    value: issue?.bus?.id ? (
                      <ViewLink href={pathTo('office-bus', { id: issue.bus.id })} className="pt-link">
                        {fmt.label(issue.bus, 'Bus')}
                      </ViewLink>
                    ) : (
                      ''
                    ),
                  },
                  { label: 'Reported by', value: fmt.label(issue?.driver, 'Driver') },
                  {
                    label: 'Trip',
                    value: issue?.trip?.id ? (
                      <ViewLink href={pathTo('office-trip', { id: issue.trip.id })} className="pt-link">
                        {fmt.label(issue.trip, 'Trip')}
                        <ArrowRight aria-hidden />
                      </ViewLink>
                    ) : (
                      ''
                    ),
                  },
                  { label: 'Resolution note', value: fmt.text(issue?.resolutionNote ?? issue?.stateNote) },
                ]}
              />
            </div>
          </Panel>
          <section className="pt-card overflow-hidden">
            <h2 className="pt-h2 px-5 py-4">Where it happened</h2>
            {place.length ? <TrackMap simple className="h-80 border-t border-border" label="Where the issue was reported" stops={place} /> : <Empty icon={MapPin} title="No location was given" />}
          </section>
        </div>
        <aside className="pt-record-side">
          <Panel title="Actions">
            <div className="grid gap-2.5">
              <Act v={v} transition="busIssueFlow.takeIssue" label="Take this issue" className="pt-btn" />
              <Act v={v} transition="busIssueFlow.resolveIssue" label="Mark as resolved" className="pt-btn" />
              <Act v={v} transition="busIssueFlow.closeIssue" label="Close issue" className="pt-btn pt-btn-line" />
              {issue?.state === 'CLOSED' ? <p className="pt-note">This issue is closed. Nothing more to do.</p> : null}
            </div>
          </Panel>
          <Panel title="History">
            <ElActivityLog v={v} record={issue} comments={false} variant="feed" entity="BusIssue" />
          </Panel>
        </aside>
      </div>
    </div>
  );
}

function Act({ v, transition, label, className }: { v: ViewCtx; transition: string; label: string; className: string }) {
  const run = useRun({ transition });
  if (!run.allowed(v.page.issue)) return null;
  return (
    <>
      <button type="button" data-cc-action={transition} data-cc-record={v.page.issue?.id} onClick={() => run.start(v.page.issue)} disabled={run.pending} aria-busy={run.pending} className={className}>
        {run.pending ? 'Saving' : label}
      </button>
      {run.dialog}
    </>
  );
}
