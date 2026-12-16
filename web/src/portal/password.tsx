'use client';

import * as React from 'react';
import { Check, Circle } from 'lucide-react';
import { cn } from '@/lib/utils';

const LEVELS = ['Too short', 'Weak', 'Fair', 'Good', 'Strong'];
const FILL = ['bg-danger', 'bg-danger', 'bg-warning', 'bg-info', 'bg-success'];

function score(pw: string): number {
  if (pw.length < 8) return 0;
  const kinds = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((r) => r.test(pw)).length;
  return Math.min(4, Math.max(1, kinds - 1 + (pw.length >= 12 ? 1 : 0) + (pw.length >= 16 ? 1 : 0)));
}

export function PasswordStrength({ value }: { value: string }) {
  if (!value) return null;
  const s = score(value);
  const tips = [
    { ok: value.length >= 8, text: 'At least 8 characters' },
    { ok: /[a-z]/.test(value) && /[A-Z]/.test(value), text: 'Upper and lower case letters' },
    { ok: /\d/.test(value) || /[^A-Za-z0-9]/.test(value), text: 'A number or symbol' },
  ];
  return (
    <div className="grid gap-2" aria-live="polite">
      <div className="flex items-center gap-3">
        <span className="grid flex-1 grid-cols-4 gap-1" aria-hidden>
          {[1, 2, 3, 4].map((i) => (
            <span key={i} className={cn('h-1.5 rounded-full', i <= Math.max(1, s) ? FILL[s] : 'bg-muted')} />
          ))}
        </span>
        <span className="w-16 text-right text-xs font-semibold">{LEVELS[s]}</span>
      </div>
      <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
        {tips.map((t) => (
          <li key={t.text} className={cn('inline-flex items-center gap-1.5', t.ok && 'text-success')}>
            {t.ok ? <Check aria-hidden className="size-3.5" /> : <Circle aria-hidden className="size-3" />}
            {t.text}
          </li>
        ))}
      </ul>
    </div>
  );
}
