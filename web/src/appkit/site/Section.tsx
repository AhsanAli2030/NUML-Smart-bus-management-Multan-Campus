import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from './cn';
import type { KitTag } from './internal/motion';

const PAD = {
  none: '',
  sm: 'py-[clamp(2.5rem,5vw,4rem)]',
  md: 'py-[clamp(4rem,8vw,7rem)]',
  lg: 'py-[clamp(5.5rem,12vw,11rem)]',
} as const;

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  as?: KitTag;
  tone?: 'canvas' | 'surface' | 'ink' | 'accent';
  pad?: keyof typeof PAD;
  children?: ReactNode;
}

export function Section({ as: Tag = 'section', tone = 'canvas', pad = 'md', className, children, ...props }: SectionProps) {
  return (
    <Tag data-tone={tone} className={cn('relative isolate', PAD[pad], className)} {...props}>
      {children}
    </Tag>
  );
}

const WIDTH = {
  narrow: 'max-w-[46rem]',
  default: 'max-w-[80rem]',
  wide: 'max-w-[104rem]',
  full: 'max-w-none',
} as const;

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  width?: keyof typeof WIDTH;
  children?: ReactNode;
}

export function Container({ width = 'default', className, children, ...props }: ContainerProps) {
  return (
    <div className={cn('mx-auto w-full px-[var(--gutter)]', WIDTH[width], className)} {...props}>
      {children}
    </div>
  );
}
