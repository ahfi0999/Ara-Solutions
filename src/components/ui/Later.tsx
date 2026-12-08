import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

/**
 * A long section further down the page: the browser skips laying it out and drawing it until it nears the screen
 * (`.cv-auto` in globals.css), so the page opens and scrolls faster. `className` sets --cv-h, the section's usual
 * height on phones, tablets and laptops, which holds its place until then. Not for sections that measure themselves
 * while the page scrolls (the hiring timeline, the journey), nor for one that can be in the first screen.
 */
export function Later({ className, children }: { className: string; children: ReactNode }) {
  return <div className={cn('cv-auto', className)}>{children}</div>;
}
