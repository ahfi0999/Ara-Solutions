'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { cn } from '@/lib/cn';
import { useReducedMotionSafe, useReplayInView } from './primitives';

/** Two runs of 0-9: a digit spins through one full run and lands on itself in the second. */
const STRIP = Array.from('01234567890123456789');

function Digits({ value, spun, delay }: { value: string; spun: boolean; delay: number }) {
  return Array.from(value).map((char, place) => {
    const digit = Number(char);
    return (
      <span key={place} className="inline-block h-[1em] overflow-hidden">
        <span
          className="block"
          style={{
            transform: `translateY(-${spun ? digit + 10 : digit}em)`,
            // Off screen the digits jump back without spinning, ready to spin again.
            transition: spun
              ? `transform 1.3s cubic-bezier(0.22, 1, 0.36, 1) ${delay + place * 0.12}s`
              : 'none',
          }}
        >
          {STRIP.map((d, index) => (
            <span key={index} className="block h-[1em]">
              {d}
            </span>
          ))}
        </span>
      </span>
    );
  });
}

/**
 * The big faded number in a card's corner (01, 02...). When the cards come into view the digits spin like a
 * counter and settle, card after card; then a soft red glow passes from the first card's number to the last and
 * starts again, while the cards are on screen (`.card-number` in globals.css). The number always reads right,
 * before scripts load too, and stays still with reduced motion. Colour and size come from `className`; `tone` sets
 * the glow for dark or light cards.
 */
export function CardNumber({
  n,
  tone = 'dark',
  className,
}: {
  /** The card's place, from 1. */
  n: number;
  tone?: 'dark' | 'light';
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useReplayInView(ref, { amount: 0.5 });
  const reduce = useReducedMotionSafe();
  // The page's HTML holds just the number ("01"); the spinning digits and the glow are added in the browser.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const animate = ready && !reduce;
  const spun = animate && seen;
  const value = String(n).padStart(2, '0');
  const delay = 0.3 + (n - 1) * 0.15;
  return (
    <span
      ref={ref}
      aria-hidden
      data-shown={spun || undefined}
      className={cn('card-number grid leading-none', className)}
      style={{ '--n': n - 1 } as CSSProperties}
    >
      <span className="[grid-area:1/1]">
        {animate ? <Digits value={value} spun={spun} delay={delay} /> : value}
      </span>
      {animate && (
        <span
          className={cn(
            'card-number-glow [grid-area:1/1] opacity-0',
            tone === 'dark'
              ? 'text-brand-300 [text-shadow:0_0_28px_rgb(229_35_45/0.75)]'
              : 'text-brand [text-shadow:0_0_24px_rgb(229_35_45/0.35)]',
          )}
        >
          <Digits value={value} spun={spun} delay={delay} />
        </span>
      )}
    </span>
  );
}
