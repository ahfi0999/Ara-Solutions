'use client';

import { useMemo } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/cn';

const CONFETTI_COLOURS = ['#e5232d', '#1f2680', '#10b981', '#f59e0b', '#ff7a80'];

/** A one-off burst of confetti from the centre of its parent. Mount it only when it should play. */
export function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => {
        const angle = ((-150 + Math.random() * 170) * Math.PI) / 180; // mostly up and to the right
        const distance = 70 + Math.random() * 110;
        return {
          dx: Math.cos(angle) * distance,
          dy: Math.sin(angle) * distance,
          rotate: (Math.random() - 0.5) * 720,
          colour: CONFETTI_COLOURS[i % CONFETTI_COLOURS.length],
          round: i % 3 === 0,
          delay: Math.random() * 0.08,
        };
      }),
    [],
  );
  return (
    <span aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 z-20">
      {pieces.map((piece, i) => (
        <motion.span
          key={i}
          className={cn(
            'absolute -ml-1 -mt-1',
            piece.round ? 'size-2 rounded-full' : 'h-2.5 w-1.5 rounded-[1px]',
          )}
          style={{ backgroundColor: piece.colour }}
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 0.6 }}
          animate={{
            x: [0, piece.dx, piece.dx * 1.15],
            y: [0, piece.dy, piece.dy + 90],
            rotate: piece.rotate,
            opacity: [1, 1, 0],
            scale: 1,
          }}
          transition={{ duration: 1.5, delay: piece.delay, times: [0, 0.45, 1], ease: 'easeOut' }}
        />
      ))}
    </span>
  );
}
