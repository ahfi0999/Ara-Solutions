'use client';

import { motion } from 'motion/react';
import { useRef, type ReactNode } from 'react';
import { EASE, revealTo, useReducedMotionSafe, useReplayInView } from './primitives';

/**
 * Section heading block: eyebrow, title and intro rise out of a mask one after another. `data-shown` marks it while
 * it is on screen, which draws the eyebrow's lines (`.eyebrow-line`) and sets the title's italic accent waving
 * (`.accent-wave`), both in globals.css.
 */
export function HeadingReveal({ children, className }: { children: ReactNode[]; className?: string }) {
  const reduce = useReducedMotionSafe();
  const ref = useRef<HTMLDivElement>(null);
  const shown = useReplayInView(ref, { margin: '0px 0px -12% 0px' });
  if (reduce) return <div className={className}>{children}</div>;
  const start = { y: '60%', opacity: 0, filter: 'blur(6px)' };
  return (
    <div ref={ref} className={className} data-reveal="" data-shown={shown || undefined}>
      {children.filter(Boolean).map((child, index) => (
        <div key={index} className="overflow-hidden pb-1">
          <motion.div
            initial={start}
            animate={revealTo(shown, start, { y: '0%', opacity: 1, filter: 'blur(0px)' })}
            transition={{ duration: 0.9, ease: EASE, delay: index * 0.1 }}
          >
            {child}
          </motion.div>
        </div>
      ))}
    </div>
  );
}
