'use client';

import { useRef, type CSSProperties, type ReactNode } from 'react';
import { useReplayAttribute } from './primitives';

/**
 * Section heading block: eyebrow, title and intro rise out of a mask one after another (`.heading-rise` in
 * globals.css, a CSS transition). `data-shown` marks it while it is on screen, which starts the rise, draws the
 * eyebrow's lines (`.eyebrow-line`) and sets the title's italic accent waving (`.accent-wave`). Reduced motion:
 * shown as is.
 */
export function HeadingReveal({ children, className }: { children: ReactNode[]; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useReplayAttribute(ref, 'data-shown', '0px 0px -12% 0px');
  return (
    <div ref={ref} className={className} data-reveal="">
      {children.filter(Boolean).map((child, index) => (
        <div key={index} className="overflow-hidden pb-1">
          <div
            className="heading-rise"
            style={index ? ({ '--rise-delay': `${index * 0.1}s` } as CSSProperties) : undefined}
          >
            {child}
          </div>
        </div>
      ))}
    </div>
  );
}
