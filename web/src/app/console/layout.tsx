import * as React from 'react';
import { PortalShell } from '@/portal/shell';

export default function Layout({ children }: { children: React.ReactNode }) {
  return <PortalShell surface="office">{children}</PortalShell>;
}
