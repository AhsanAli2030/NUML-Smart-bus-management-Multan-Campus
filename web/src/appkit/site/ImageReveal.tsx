'use client';

import { motion } from 'motion/react';
import { useRef } from 'react';
import { cn } from './cn';
import { aspectRatio } from './internal/aspect';
import { EASE, feel, useEntered, useReducedMotion } from './internal/motion';
import { Photo } from './Photo';

const CLIPPED = {
  up: 'inset(100% 0% 0% 0%)',
  down: 'inset(0% 0% 100% 0%)',
  left: 'inset(0% 0% 0% 100%)',
  right: 'inset(0% 100% 0% 0%)',
} as const;
const OPEN = 'inset(0% 0% 0% 0%)';

export interface ImageRevealProps {
  src: string;
  alt: string;
  aspect?: string;
  direction?: 'up' | 'down' | 'left' | 'right';
  sizes?: string;
  priority?: boolean;
  position?: string;
  delay?: number;
  once?: boolean;
  className?: string;
  imgClassName?: string;
}

export function ImageReveal({ src, alt, aspect = '4/3', direction = 'up', sizes, priority, position, delay = 0, once = true, className, imgClassName }: ImageRevealProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const entered = useEntered(ref, { once, amount: 0.25 });
  const reduced = useReducedMotion();
  const wipe = { duration: feel.duration * 1.5, ease: EASE, delay };
  const settle = { duration: feel.duration * 2.2, ease: EASE, delay };

  return (
    <span ref={ref} className={cn('relative block w-full', className)} style={{ aspectRatio: aspectRatio(aspect) }}>
      <motion.span
        data-reveal=""
        className="absolute inset-0 block overflow-hidden rounded-[inherit]"
        initial={{ clipPath: CLIPPED[direction] }}
        animate={{ clipPath: entered ? OPEN : CLIPPED[direction] }}
        transition={reduced ? { duration: 0 } : wipe}
      >
        <motion.span
          data-reveal=""
          className="absolute inset-0 block"
          initial={{ scale: 1.14 }}
          animate={{ scale: entered ? 1 : 1.14 }}
          transition={reduced ? { duration: 0 } : settle}
        >
          <Photo src={src} alt={alt} fill sizes={sizes} priority={priority} position={position} imgClassName={imgClassName} />
        </motion.span>
      </motion.span>
    </span>
  );
}
