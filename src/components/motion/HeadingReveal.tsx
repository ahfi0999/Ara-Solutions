'use client';

import { useRef, type CSSProperties, type ReactNode } from 'react';
import { useReplayAttribute } from './primitives';

/**
 * Section heading block: eyebrow, title and intro rise out of a mask one after another (`.heading-rise` in
 * globals.css, a CSS transition). `data-shown` marks it while it is on screen, which starts the rise, draws the
 * eyebrow's lines (`.eyebrow-line`) and sets the title's italic accent waving (`.accent-wave`). Reduced motion:
 * shown as is.
 *
 * `immediate` is for a page's main heading at the top of the page: the lines are on screen from the very first
 * paint and only make a short rise (`.rise-in`, pure CSS), like the home page headline. A fade from invisible would
 * wait for the page's scripts, which on a slow phone takes seconds, and Google would count the page as slow.
 */
export function HeadingReveal({
  children,
  className,
  immediate = false,
}: {
  children: ReactNode[];
  className?: string;
  immediate?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useReplayAttribute(ref, 'data-shown', '0px 0px -12% 0px');
  return (
    <div ref={ref} className={className} data-reveal="">
      {children.filter(Boolean).map((child, index) => (
        <div key={index} className={immediate ? 'pb-1' : 'overflow-hidden pb-1'}>
          {immediate ? (
            <div className="rise-in" style={index ? { animationDelay: `${index * 0.1}s` } : undefined}>
              {child}
            </div>
          ) : (
            <div
              className="heading-rise"
              style={index ? ({ '--rise-delay': `${index * 0.1}s` } as CSSProperties) : undefined}
            >
              {child}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
