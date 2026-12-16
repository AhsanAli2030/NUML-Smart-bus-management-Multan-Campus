import * as React from 'react';
import { PortalShell } from '@/portal/shell';

export function StudentChrome({ children }: { children: React.ReactNode }) {
  return <PortalShell surface="student">{children}</PortalShell>;
}
