'use client';

import { motion } from 'motion/react';
import { useRef, type ReactNode } from 'react';
import { cn } from './cn';
import { EASE, feel, inlineTags, useEntered, useReducedMotion, type KitTag, type PassThrough } from './internal/motion';

export interface RevealProps extends PassThrough {
  as?: KitTag;
  delay?: number;
  y?: number;
  x?: number;
  blur?: number;
  scale?: number;
  once?: boolean;
  amount?: number;
  className?: string;
  children?: ReactNode;
}

export function Reveal({ as = 'div', delay = 0, y, x = 0, blur = 0, scale = 1, once = true, amount = 0.2, className, children, ...rest }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const entered = useEntered(ref, { once, amount });
  const reduced = useReducedMotion();
  const Tag = motion[as] as typeof motion.div;

  const hidden = { opacity: 0, x, y: y ?? feel.distance, scale, ...(blur ? { filter: `blur(${blur}px)` } : {}) };
  const shown = { opacity: 1, x: 0, y: 0, scale: 1, ...(blur ? { filter: 'blur(0px)', transitionEnd: { filter: 'none' } } : {}) };

  return (
    <Tag
      {...rest}
      ref={ref as never}
      data-reveal=""
      className={inlineTags.has(as) ? cn('inline-block', className) : className}
      initial={hidden}
      animate={entered ? shown : hidden}
      transition={reduced ? { duration: 0 } : { duration: feel.duration, ease: EASE, delay }}
    >
      {children}
    </Tag>
  );
}
