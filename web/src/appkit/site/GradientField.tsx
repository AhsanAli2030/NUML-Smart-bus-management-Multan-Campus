'use client';

import { cn } from './cn';

export interface GradientFieldProps {
  intensity?: number;
  className?: string;
}

export function GradientField({ intensity = 0.55, className }: GradientFieldProps) {
  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0 -z-10 overflow-hidden', className)} style={{ opacity: intensity }}>
      <span className="kit-field-a" />
      <span className="kit-field-b" />
      <span className="kit-field-c" />
    </div>
  );
}
