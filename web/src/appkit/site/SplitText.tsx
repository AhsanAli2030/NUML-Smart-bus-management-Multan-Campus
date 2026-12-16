'use client';

import { createElement, useEffect, useMemo, useRef, type CSSProperties, type ReactNode } from 'react';
import { feel, useEntered, type KitTag, type PassThrough } from './internal/motion';
import { cn } from './cn';

const NAMEABLE = new Set<KitTag>(['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'li', 'blockquote', 'section', 'article', 'aside', 'nav', 'figure']);

export interface SplitTextProps extends Omit<PassThrough, 'aria-label' | 'role'> {
  text: string;
  as?: KitTag;
  by?: 'word' | 'char' | 'line';
  delay?: number;
  gap?: number;
  once?: boolean;
  amount?: number;
  className?: string;
}

export function SplitText({ text, as = 'span', by = 'word', delay = 0, gap, once = true, amount = 0.3, className, style, ...rest }: SplitTextProps) {
  const ref = useRef<HTMLElement>(null);
  const entered = useEntered(ref, { once, amount });
  const step = gap ?? (by === 'char' ? feel.split * 0.45 : by === 'line' ? feel.stagger * 1.6 : feel.split);

  const words = text ?? '';
  const tokens = useMemo(() => buildTokens(words, by), [words, by]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!entered) {
      el.removeAttribute('data-entered');
      return;
    }
    if (by === 'line') numberLines(el);
    el.setAttribute('data-entered', '');
  }, [entered, by]);

  if (!words.trim()) return null;

  const props = {
    ...rest,
    ref,
    'aria-label': words.replace(/\s*\n\s*/g, ' ').trim(),
    role: NAMEABLE.has(as) ? undefined : 'group',
    className: cn('kit-split', className),
    style: { ...style, '--split-delay': `${delay}s`, '--split-gap': `${step}s`, '--split-duration': `${feel.duration}s` } as CSSProperties,
  };

  return createElement(as, props, <span aria-hidden="true">{tokens}</span>);
}

function buildTokens(text: string, by: 'word' | 'char' | 'line'): ReactNode[] {
  const out: ReactNode[] = [];
  let index = 0;
  text.split('\n').forEach((line, l) => {
    if (l > 0) out.push(<br key={`br-${l}`} />);
    line.trim().split(/\s+/).filter(Boolean).forEach((word, w) => {
      if (w > 0) out.push(' ');
      if (by === 'char') {
        out.push(
          <span key={`${l}-${w}`} className="kit-split-mask">
            {Array.from(word).map((char, c) => (
              <span key={c} className="kit-split-token" data-reveal="" style={{ '--i': index++ } as CSSProperties}>
                {char}
              </span>
            ))}
          </span>,
        );
      } else {
        out.push(
          <span key={`${l}-${w}`} className="kit-split-mask">
            <span className="kit-split-token" data-reveal="" style={{ '--i': by === 'line' ? 0 : index++ } as CSSProperties}>
              {word}
            </span>
          </span>,
        );
      }
    });
  });
  return out;
}

function numberLines(root: HTMLElement) {
  let line = -1;
  let top = Number.NEGATIVE_INFINITY;
  root.querySelectorAll<HTMLElement>('.kit-split-mask').forEach((mask) => {
    const y = mask.getBoundingClientRect().top;
    if (y > top + 4) {
      line += 1;
      top = y;
    }
    mask.querySelector<HTMLElement>('.kit-split-token')?.style.setProperty('--i', String(line));
  });
}
