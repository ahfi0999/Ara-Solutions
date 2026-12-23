'use client';

import { useRef, type ReactNode, type RefObject } from 'react';
import { useOnScreen } from './primitives';

/**
 * A list or box whose endless CSS motion (running lights, pulsing rings) stops while it is off screen or the tab is
 * hidden: it marks itself `data-paused` (globals.css pauses every animation inside), so server-rendered sections can
 * loop CSS motion without the phone doing work nobody sees.
 */
export function PauseOffScreen({
  as = 'div',
  className,
  children,
}: {
  as?: 'div' | 'ul' | 'ol' | 'article';
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const onScreen = useOnScreen(ref);
  const Tag = as;
  return (
    <Tag ref={ref as RefObject<never>} data-paused={onScreen ? undefined : ''} className={className}>
      {children}
    </Tag>
  );
}
