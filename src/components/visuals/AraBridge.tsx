'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { BriefcaseBusiness, GraduationCap, type LucideIcon } from 'lucide-react';
import { about } from '@/content/company';
import { cn } from '@/lib/cn';
import { useOnScreen } from '@/components/motion/primitives';

/**
 * About page, under "About ARA Solutions" on wide screens, where the heading's column was empty: ARA in the middle,
 * joined to the two sides it serves, businesses (navy) and learners (red). Every few seconds a light leaves ARA for
 * each side, and the side lights up as it arrives (.ara-bridge-* in globals.css). It stops when scrolled off screen
 * and is still with reduced motion. It pictures what the story beside it says, so screen readers skip it.
 */
export function AraBridge({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const onScreen = useOnScreen(ref);
  const { businesses, learners } = about.bridge;
  return (
    <div ref={ref} aria-hidden data-paused={onScreen ? undefined : ''} className={className}>
      <div className="flex items-center">
        <Side tone="navy" icon={BriefcaseBusiness} />
        <span className="ara-bridge-link ara-bridge-link-navy">
          <span className="ara-bridge-runner ara-bridge-to-left" />
        </span>
        <Hub />
        <span className="ara-bridge-link ara-bridge-link-red">
          <span className="ara-bridge-runner ara-bridge-to-right" />
        </span>
        <Side tone="red" icon={GraduationCap} />
      </div>
      <div className="mt-5 flex justify-between gap-6">
        <Label title={businesses.title} text={businesses.text} />
        <Label title={learners.title} text={learners.text} right />
      </div>
    </div>
  );
}

/** One side: a navy or red circle with its icon, and a ring that spreads out as the light arrives. */
function Side({ tone, icon: Icon }: { tone: 'navy' | 'red'; icon: LucideIcon }) {
  return (
    <span
      className={cn(
        'relative flex size-16 shrink-0 items-center justify-center rounded-full text-white',
        tone === 'navy' ? 'ara-bridge-side-navy' : 'ara-bridge-side-red',
      )}
    >
      <span className="ara-bridge-ping" />
      <Icon className="relative size-7" />
    </span>
  );
}

/** ARA in the middle: the logo on a white disc, a turning navy-to-red ring, and a pulse as the lights set off. */
function Hub() {
  return (
    <span className="relative flex size-24 shrink-0 items-center justify-center">
      <span className="ara-bridge-pulse" />
      <span className="ara-bridge-pulse ara-bridge-pulse-red" />
      <svg viewBox="0 0 96 96" className="ara-bridge-orbit absolute inset-0 size-full">
        <defs>
          <linearGradient id="ara-bridge-ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#4f6bff" />
            <stop offset="1" stopColor="#e5232d" />
          </linearGradient>
        </defs>
        <circle
          cx="48"
          cy="48"
          r="46"
          fill="none"
          stroke="url(#ara-bridge-ring)"
          strokeWidth="2"
          strokeDasharray="46 16"
        />
      </svg>
      <span className="ara-bridge-disc flex size-[72px] items-center justify-center rounded-full bg-white">
        <Image
          src="/logo-mark.png"
          alt="ARA Solutions"
          title="ARA Solutions"
          width={48}
          height={48}
          className="size-12"
        />
      </span>
    </span>
  );
}

function Label({ title, text, right = false }: { title: string; text: string; right?: boolean }) {
  return (
    <p className={cn('flex flex-col gap-0.5', right && 'text-right')}>
      <span className="text-[16px] font-semibold tracking-tight text-text">{title}</span>
      <span className="text-[14px] text-muted">{text}</span>
    </p>
  );
}
