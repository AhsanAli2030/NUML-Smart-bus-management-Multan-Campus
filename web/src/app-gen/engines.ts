import type * as React from 'react';

export const ENGINES: Record<string, () => Promise<{ default: React.ComponentType<any> }>> = {
  "pdfjs": () => import('@/appkit/engines/pdfjs'),
  "qr": () => import('@/appkit/engines/qr'),
};
