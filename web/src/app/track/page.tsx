import type { Metadata, Viewport } from 'next';
import { TrackView } from '@/portal/phone/track-view';

export const metadata: Metadata = { title: 'Share bus location', robots: { index: false }, referrer: 'no-referrer' };
export const viewport: Viewport = { themeColor: '#092a4b' };

export default function Page() {
  return <TrackView />;
}
