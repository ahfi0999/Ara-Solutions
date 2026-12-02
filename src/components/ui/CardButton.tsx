'use client';

import { useRef, type CSSProperties, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { useReplayInView } from '@/components/motion/primitives';

/** When each button's light sweep starts, so neighbouring cards do not flash together: a fixed offset from `seed`. */
const sweepDelay = (seed: string) =>
  `${(Array.from(seed).reduce((sum, c) => sum + c.charCodeAt(0), 0) % 7) * 600}ms`;

/**
 * The small button on a card ("View Course", "View Service") that shows the whole card is a link. A soft light
 * sweeps across it every few seconds while it is on screen (`.card-cta` in globals.css), and it fills when the card
 * is hovered or focused, so the card link needs the `group` class. It is not a link itself: the card is.
 * `seed` (a slug or name) sets when its sweep starts. `tone`: `dark` on navy cards, `light` on white ones.
 */
export function CardButton({
  children,
  seed,
  tone = 'dark',
  className,
}: {
  children: ReactNode;
  seed: string;
  tone?: 'dark' | 'light';
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useReplayInView(ref, { amount: 0.6 });
  return (
    <span
      ref={ref}
      data-seen={seen || undefined}
      className={cn(
        'card-cta relative inline-flex shrink-0 items-center whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors duration-300',
        tone === 'dark'
          ? 'border-white/25 bg-white/[0.08] text-white backdrop-blur-sm group-hover:border-white group-hover:bg-white group-hover:text-ink group-focus-visible:border-white group-focus-visible:bg-white group-focus-visible:text-ink'
          : 'card-cta-light border-line bg-paper text-text group-hover:border-ink group-hover:bg-ink group-hover:text-white group-focus-visible:border-ink group-focus-visible:bg-ink group-focus-visible:text-white',
        className,
      )}
      style={{ '--sweep-delay': sweepDelay(seed) } as CSSProperties}
    >
      {children}
    </span>
  );
}
