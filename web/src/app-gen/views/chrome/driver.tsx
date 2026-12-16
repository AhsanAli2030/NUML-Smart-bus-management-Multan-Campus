import * as React from 'react';
import { PortalShell } from '@/portal/shell';

export function DriverChrome({ children }: { children: React.ReactNode }) {
  return <PortalShell surface="driver">{children}</PortalShell>;
}
