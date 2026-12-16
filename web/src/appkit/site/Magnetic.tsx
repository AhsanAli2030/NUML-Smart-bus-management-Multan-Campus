'use client';

import { motion, useMotionValue, useSpring } from 'motion/react';
import type { PointerEvent, ReactNode } from 'react';
import { cn } from './cn';
import { FOLLOW, useReducedMotion } from './internal/motion';

export interface MagneticProps {
  strength?: number;
  className?: string;
  children?: ReactNode;
}

export function Magnetic({ strength = 0.25, className, children }: MagneticProps) {
  const reduced = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, FOLLOW);
  const y = useSpring(rawY, FOLLOW);

  const onMove = (e: PointerEvent<HTMLSpanElement>) => {
    if (reduced || e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect();
    rawX.set((e.clientX - box.left - box.width / 2) * strength);
    rawY.set((e.clientY - box.top - box.height / 2) * strength);
  };
  const onLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <span className={cn('inline-block max-w-full', className)} onPointerMove={onMove} onPointerLeave={onLeave}>
      <motion.span className="block" style={{ x, y }}>
        {children}
      </motion.span>
    </span>
  );
}
