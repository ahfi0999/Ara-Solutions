import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { HeadingReveal } from '@/components/motion/HeadingReveal';
import { headingLabel, waveAccents } from './WaveAccent';

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('mx-auto w-full max-w-page px-5 sm:px-8', className)}>{children}</div>;
}

/**
 * Space above and below a section, the same on every page (client, 23 Dec 2026: too much empty space between
 * sections). `normal` is a third less than the old py-20 sm:py-28. Where two light sections meet, with a thin line
 * between them, each gives up more on that side: `beforeLine` (a light section after this one), `afterLine` (a light
 * section before it) or `betweenLines` (both). A light band with its own white background and lines (the audience
 * bands, Where Our Alumni Work) keeps its space on all sides; only the section next to it gives up space. The home
 * page keeps its old, roomier space (`home`, 23 Dec 2026).
 */
const SECTION_SPACE = {
  normal: 'py-16 sm:py-20',
  beforeLine: 'pt-16 pb-10 sm:pt-20 sm:pb-12',
  afterLine: 'pt-10 pb-16 sm:pt-12 sm:pb-20',
  betweenLines: 'py-10 sm:py-12',
  home: 'py-20 sm:py-28',
} as const;

export type SectionSpace = keyof typeof SECTION_SPACE;

/** The padding classes for a section's space above and below (see SECTION_SPACE). */
export function sectionSpace(space: SectionSpace = 'normal') {
  return SECTION_SPACE[space];
}

/**
 * Small uppercase label above section titles, after a short line (and between two lines when `centred`). Inside a
 * section heading the lines draw out from the label as the heading appears (`.eyebrow-line` in globals.css).
 */
export function Eyebrow({
  children,
  tone = 'light',
  centred = false,
  className,
}: {
  children: ReactNode;
  tone?: 'light' | 'dark';
  centred?: boolean;
  className?: string;
}) {
  const line = cn(
    'eyebrow-line h-px shrink-0',
    centred ? 'w-10' : 'w-6',
    tone === 'dark' ? 'bg-brand-300/70' : 'bg-brand/70',
  );
  return (
    <p
      className={cn(
        'inline-flex items-center font-mono text-[12px] font-medium uppercase tracking-[0.18em]',
        centred ? 'gap-3' : 'gap-2',
        tone === 'dark' ? 'text-brand-300' : 'text-brand',
        centred && 'justify-center',
        className,
      )}
    >
      <span aria-hidden className={cn(line, 'origin-right')} />
      {children}
      {centred && <span aria-hidden className={cn(line, 'origin-left')} />}
    </p>
  );
}

/**
 * Section heading. Wrap words in <em> inside `title` to set them in the italic serif accent,
 * e.g. title={<>Learn the skills <em>companies hire for</em></>}. Centred by default, with the intro justified
 * (from tablet width up); use `align="left"` where the heading shares a row with a button or sits in a column
 * beside other content.
 */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'center',
  tone = 'light',
  className,
  as: Tag = 'h2',
  immediate,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  className?: string;
  as?: 'h1' | 'h2';
  /**
   * Show from the first paint with only a short rise, instead of fading in once scrolled to (see HeadingReveal).
   * A page's main heading (h1) always does. Set it on a heading that can sit in the first screen, e.g. right under
   * a short top section on phones, or Google's speed test waits for it.
   */
  immediate?: boolean;
}) {
  const dark = tone === 'dark';
  const centred = align === 'center';
  return (
    <HeadingReveal
      className={cn(centred ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl', className)}
      immediate={immediate ?? Tag === 'h1'}
    >
      {[
        eyebrow ? (
          <Eyebrow key="eyebrow" tone={tone} centred={centred}>
            {eyebrow}
          </Eyebrow>
        ) : null,
        <Tag
          key="title"
          className={cn(
            'mt-4 text-balance text-[2rem] font-semibold leading-[1.08] tracking-[-0.035em] sm:text-5xl',
            '[&_em]:font-serif [&_em]:font-normal [&_em]:italic [&_em]:tracking-[-0.01em]',
            dark ? 'text-white [&_em]:text-brand-300' : 'text-text [&_em]:text-brand',
            // The italic accent's letters wave while the heading is on screen (see WaveAccent).
            'accent-wave',
          )}
          aria-label={headingLabel(title)}
        >
          {waveAccents(title)}
        </Tag>,
        intro ? (
          <p
            key="intro"
            className={cn(
              // Justified from tablet width up (the last line follows the heading). On phones the lines are too short
              // to justify without wide gaps, so the intro follows the heading there.
              'mt-5 text-pretty text-base leading-relaxed sm:text-justify sm:text-lg',
              centred && 'sm:[text-align-last:center]',
              dark ? 'text-white/65' : 'text-muted',
            )}
          >
            {intro}
          </p>
        ) : null,
      ]}
    </HeadingReveal>
  );
}
