'use client';

import { useViewList, type ViewCtx, type ViewRow } from '@/appkit/view-runtime';

export function useMyDriver(v: ViewCtx): { driver?: ViewRow; loading: boolean } {
  const list = useViewList(v.user ? { entity: 'Driver', limit: 100 } : null);
  const email = v.user?.email.toLowerCase();
  return { driver: list.rows.find((d) => String(d.email ?? '').toLowerCase() === email), loading: list.loading };
}
