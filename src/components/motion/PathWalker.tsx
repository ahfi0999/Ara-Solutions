'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { useAnimate } from 'motion/react';
import { useReducedMotionSafe, useReplayInView } from '@/components/motion/primitives';
import { cn } from '@/lib/cn';
import { KidFigure, type WalkerMode } from '@/components/motion/KidFigure';

/**
 * A small figure (our candidate) that walks a career path's line. It hops onto each step marker and changes as
 * it goes: a backpack at the first step, a laptop bag at the next, a crown and a wave at the last, then starts
 * again. Drawn in code, no image. With reduced motion it stands still on the last step.
 *
 * Place it over the path's line with `className` / `style` (absolute, the line's left and right ends, height of
 * the line). `perch`: how high it stands on a marker (px above the line, about the marker's radius). `hop`: how
 * far it steps off a marker before walking (px). `steps`: how many markers the line has.
 */
export function PathWalker({
  steps = 3,
  perch = 28,
  hop = 40,
  className,
  style,
}: {
  steps?: number;
  perch?: number;
  hop?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const reduce = useReducedMotionSafe();
  const [scope, animate] = useAnimate<HTMLSpanElement>();
  // Starts each time the path scrolls into view (down or back up) and stops once it is off screen.
  const seen = useReplayInView(scope, { margin: '0px 0px -12% 0px' });
  const [stage, setStage] = useState(0);
  const [mode, setMode] = useState<WalkerMode>('still');

  useEffect(() => {
    if (!seen || reduce) return;
    let live = true;
    const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
    // Each later marker: where it sits along the line, and the look the figure takes on there (0 to 2).
    const stops = Array.from({ length: Math.max(1, steps - 1) }, (_, index) => {
      const share = (index + 1) / Math.max(1, steps - 1);
      return [`${share * 100}%`, Math.min(2, Math.round(share * 2))] as const;
    });
    (async () => {
      animate('.walker-body', { x: 0, y: -perch }, { duration: 0 });
      await pause(1900); // let the line draw first
      while (live) {
        setStage(0);
        animate('.walker-track', { x: '0%' }, { duration: 0 });
        await animate('.walker-body', { opacity: 1 }, { duration: 0.4 });
        for (const [to, next] of stops) {
          await pause(800);
          if (!live) return;
          // Hop down off the marker, walk to the next one, hop up onto it.
          await animate(
            '.walker-body',
            { x: [0, hop / 2, hop], y: [-perch, -perch - 6, 0] },
            { duration: 0.45, ease: ['easeOut', 'easeIn'] },
          );
          setMode('walking');
          await Promise.all([
            animate('.walker-track', { x: to }, { duration: 2.4, ease: 'linear' }),
            animate('.walker-body', { x: -hop }, { duration: 2.4, ease: 'linear' }),
          ]);
          setMode('still');
          await animate(
            '.walker-body',
            { x: [-hop, -hop / 2, 0], y: [0, -perch - 8, -perch] },
            { duration: 0.45, ease: ['easeOut', 'easeIn'] },
          );
          setStage(next);
        }
        setMode('waving');
        await pause(2000);
        setMode('still');
        await animate('.walker-body', { opacity: 0 }, { duration: 0.4 });
        await pause(700);
      }
    })();
    return () => {
      live = false;
    };
  }, [seen, reduce, animate, steps, perch, hop]);

  return (
    <span ref={scope} aria-hidden className={cn('pointer-events-none z-20', className)} style={style}>
      <span
        className="walker-track absolute inset-x-0 top-0 block h-0"
        style={reduce ? { transform: 'translateX(100%)' } : undefined}
      >
        <span
          className="walker-body absolute bottom-0 left-0 -ml-3 block"
          style={reduce ? { transform: `translateY(-${perch}px)` } : { opacity: 0 }}
        >
          <KidFigure stage={reduce ? 2 : stage} mode={reduce ? 'still' : mode} />
        </span>
      </span>
    </span>
  );
}
