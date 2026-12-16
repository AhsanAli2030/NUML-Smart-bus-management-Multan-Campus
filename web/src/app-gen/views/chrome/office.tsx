import * as React from 'react';
import { PortalShell } from '@/portal/shell';

export function OfficeChrome({ children }: { children: React.ReactNode }) {
  return <PortalShell surface="office">{children}</PortalShell>;
}
