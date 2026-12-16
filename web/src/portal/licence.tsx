import { fmt } from '@/appkit/view-runtime';
import { Tag } from './ui';

export function daysUntil(value: unknown): number | undefined {
  if (!value) return undefined;
  const at = new Date(String(value)).getTime();
  if (Number.isNaN(at)) return undefined;
  return Math.ceil((at - Date.now()) / 86_400_000);
}

export function LicenceDate({ on }: { on: unknown }) {
  const days = daysUntil(on);
  return (
    <span className="inline-flex flex-wrap items-center justify-end gap-2 sm:justify-start">
      {fmt.dateOnly(on)}
      {days !== undefined && days < 0 ? <Tag tone="danger">Expired</Tag> : days !== undefined && days <= 30 ? <Tag tone="warning">{days === 0 ? 'Today' : `${days} days left`}</Tag> : null}
    </span>
  );
}
