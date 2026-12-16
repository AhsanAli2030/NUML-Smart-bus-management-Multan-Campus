'use client';

import * as React from 'react';
import { encode } from 'uqr';

export interface QrEngineProps {
  text: string;
  ecc?: 'L' | 'M' | 'Q' | 'H';
  label?: string;
  className?: string;
  onInvalid?: (invalid: boolean) => void;
}

const QUIET = 3;

export default function QrEngine({ text, ecc = 'M', label, className, onInvalid }: QrEngineProps) {
  const drawn = React.useMemo(() => {
    try {
      const qr = encode(text, { ecc, border: 0 });
      let d = '';
      qr.data.forEach((row, y) => {
        for (let x = 0; x < row.length; x++) {
          if (!row[x]) continue;
          let w = 1;
          while (row[x + w]) w++;
          d += `M${x + QUIET} ${y + QUIET}h${w}v1h-${w}z`;
          x += w - 1;
        }
      });
      return { d, size: qr.size + QUIET * 2 };
    } catch {
      return null;
    }
  }, [text, ecc]);
  React.useEffect(() => onInvalid?.(!drawn), [drawn, onInvalid]);
  if (!drawn) return null;
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${drawn.size} ${drawn.size}`} role="img" aria-label={label} shapeRendering="crispEdges" className={className}>
      <path d={drawn.d} fill="currentColor" />
    </svg>
  );
}
