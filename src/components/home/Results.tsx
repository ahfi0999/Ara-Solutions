import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { resultsCopy } from '@/content/home';
import { caseStudies } from '@/content/records';
import { allPrograms } from '@/content/programs';
import { stats } from '@/content/site';
import { trackHref, trackPrograms, tracks } from '@/content/tracks';
import { Container, SectionHeading, sectionSpace } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { ButtonLink } from '@/components/ui/Button';
import { CountUp } from '@/components/motion/primitives';
import { EnquiryButton } from '@/components/enquiry/EnquiryProvider';
import { cn } from '@/lib/cn';

/*
 * The Results cards (redesign of 18 Dec 2026, in the site's own colours and type), with the wording from the client's
 * design (resultsCopy in content/home.ts): navy for businesses, wine for individuals. Each full card sits alone on its
 * own page (HiringResults on Staffing, TrainingResults on Training); the home page shows a short version of both
 * (ResultsSplit). The numbers are real: each hiring figure comes from its case study (each bar sized against the
 * largest, and their sum in the badge), and the training figures from ARA's original website and the course list.
 */
const statFor = (pattern: RegExp) => stats.find((stat) => pattern.test(stat.label))!;
const hiringRows = resultsCopy.businesses.map((row) => {
  const study = caseStudies.find((item) => item.id === row.caseId)!;
  return { ...row, hires: parseInt(study.metrics[0].value, 10) };
});
const mostHires = Math.max(...hiringRows.map((row) => row.hires));
const hiresDelivered = hiringRows.reduce((sum, row) => sum + row.hires, 0);
const placed = statFor(/placed/i);
const experience = statFor(/experience/i);
/** Each track's chip leads where the Training menu does: its page, or its one course. */
const trackChips = tracks.map((track) => {
  const first = trackPrograms(track)[0];
  return {
    name: track.name,
    href: track.page || !first ? trackHref(track) : `/training-placement/${first.program.slug}/`,
  };
});

/** One audience's card: its audience and title (with a badge on the full card), the figures, then its actions. */
function ResultsCard({
  tone,
  eyebrow,
  title,
  badge,
  actions,
  children,
}: {
  tone: 'navy' | 'wine';
  eyebrow: string;
  title: string;
  badge?: string;
  actions: ReactNode;
  children: ReactNode;
}) {
  return (
    <article
      className={cn(
        'results-card flex h-full flex-col gap-7 overflow-hidden p-6 text-white sm:p-9',
        tone === 'wine' && 'results-card-wine',
      )}
    >
      <div aria-hidden className="grid-lines absolute inset-0 -z-10 opacity-60" />
      <div aria-hidden className="results-scan" />
      <div
        aria-hidden
        className="results-glow absolute -right-24 -top-24 -z-10 size-80 rounded-full blur-2xl"
      />
      <header>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
          <p className="font-mono text-[12px] uppercase tracking-[0.2em] text-[var(--results-accent)]">
            {eyebrow}
          </p>
          {badge && (
            <p className="results-badge rounded-full border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em]">
              {badge}
            </p>
          )}
        </div>
        <h3 className="mt-3 text-[1.75rem] font-semibold leading-tight tracking-tight sm:text-[2rem]">
          {title}
        </h3>
      </header>
      {children}
      <div className="mt-auto flex flex-wrap gap-3">{actions}</div>
    </article>
  );
}

/**
 * The full card's figures: stacked on phones, each number beside its words on tablets, and three columns side by side
 * on laptops, where the card spans the page. `alignBars`: when every column has a bar, the bars line up at the foot
 * of the columns on laptops.
 */
function ResultsRows({ alignBars = false, children }: { alignBars?: boolean; children: ReactNode }) {
  return (
    <ul
      className={cn(
        'sm:grid sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-x-6 lg:grid-cols-3 lg:gap-x-0 lg:border-t lg:border-[var(--results-line)]',
        alignBars && 'results-bars-aligned',
      )}
    >
      {children}
    </ul>
  );
}

/** One figure: the number (its "+" in the card's accent), a label, a title, a line, then a bar or chips. */
function ResultsRow({
  figure,
  label,
  title,
  text,
  bar,
  delay = 0,
  children,
}: {
  figure: ReactNode;
  label: string;
  title: string;
  text?: string;
  /** How full the bar is, 0 to 1 (no bar when left out). */
  bar?: number;
  /** When the bar starts filling, after the card has risen in (seconds). */
  delay?: number;
  children?: ReactNode;
}) {
  return (
    <li className="results-row -mx-3 border-t border-[var(--results-line)] px-3 py-5 sm:col-span-2 sm:grid sm:grid-cols-subgrid lg:col-span-1 lg:mx-0 lg:flex lg:flex-col lg:border-l lg:border-t-0 lg:px-8 lg:pb-2 lg:pt-7 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0">
      <p className="results-num text-[2.75rem] font-semibold leading-none tracking-[-0.03em] sm:text-[3.25rem]">
        {figure}
      </p>
      <div className="mt-3 flex min-w-0 flex-col gap-1.5 sm:mt-0 lg:mt-4 lg:flex-1">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--results-accent)]">
          {label}
        </p>
        <h4 className="text-[17px] font-semibold leading-snug">{title}</h4>
        {text && <p className="text-[14px] leading-relaxed text-white/70 lg:mb-2">{text}</p>}
        {children}
        {bar !== undefined && (
          <span aria-hidden className="results-bar">
            <span style={{ '--bar': bar, '--bar-delay': `${delay}s` } as CSSProperties} />
          </span>
        )}
      </div>
    </li>
  );
}

/**
 * The home page's short card: three numbers, each with a short label. A list on phones (number, then label), a row of
 * three from tablets up, the numbers sized to the card's width so they always fit.
 */
function ResultsFigures({ items }: { items: { label: string; figure: ReactNode }[] }) {
  return (
    <dl className="@container grid grid-cols-[auto_minmax(0,1fr)] border-t border-[var(--results-line)] sm:grid-cols-3">
      {items.map((item) => (
        <div
          key={item.label}
          className="col-span-2 grid grid-cols-subgrid items-center gap-x-5 border-b border-[var(--results-line)] py-3.5 last:border-b-0 sm:col-span-1 sm:flex sm:flex-col sm:items-start sm:gap-2.5 sm:border-b-0 sm:border-l sm:py-5 sm:pl-5 sm:first:border-l-0 sm:first:pl-0"
        >
          <dt className="order-2 font-mono text-[11px] uppercase leading-snug tracking-[0.16em] text-[var(--results-accent)]">
            {item.label}
          </dt>
          <dd className="order-1 whitespace-nowrap text-[2.25rem] font-semibold leading-none tracking-[-0.03em] sm:text-[length:clamp(1.75rem,8cqi,2.75rem)]">
            {item.figure}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** A number that counts up, with its "+" in the card's accent. */
function Plus({ value }: { value: number }) {
  return (
    <>
      <CountUp value={value} />
      <span className="text-[var(--results-accent)]">+</span>
    </>
  );
}

/**
 * The ARA core between the two home cards (wide screens only): the ARA logo in a pulsing disc on a line from navy to
 * red, with light flowing out to both cards. Decoration only.
 */
function ResultsCore() {
  return (
    <div aria-hidden className="results-core relative hidden items-center justify-center xl:flex">
      <span className="results-core-spine" />
      <span className="results-core-lane">
        <span className="results-core-runner results-core-down" />
      </span>
      <span className="results-core-arm results-core-arm-left">
        <span className="results-core-runner results-core-to-left" />
        <span className="results-core-runner results-core-to-left results-core-runner-late" />
      </span>
      <span className="results-core-arm results-core-arm-right">
        <span className="results-core-runner results-core-to-right" />
        <span className="results-core-runner results-core-to-right results-core-runner-late" />
      </span>
      <span className="relative flex size-[84px] items-center justify-center">
        <span className="results-core-pulse" />
        <span className="results-core-pulse results-core-pulse-late" />
        <svg viewBox="0 0 84 84" className="results-core-orbit absolute inset-0 size-full">
          <defs>
            <linearGradient id="results-core-ring" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#4f6bff" />
              <stop offset="1" stopColor="#e5232d" />
            </linearGradient>
          </defs>
          <circle
            cx="42"
            cy="42"
            r="40"
            fill="none"
            stroke="url(#results-core-ring)"
            strokeWidth="2"
            strokeDasharray="40 14"
          />
        </svg>
        <span className="results-core-disc flex size-16 items-center justify-center rounded-full bg-white">
          <Image
            src="/logo-mark.png"
            alt="ARA Solutions"
            title="ARA Solutions"
            width={44}
            height={44}
            className="size-11"
          />
        </span>
      </span>
      <span className="absolute left-1/2 top-[calc(50%+3.75rem)] -translate-x-1/2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
        Hire ⇄ Train
      </span>
    </div>
  );
}

/**
 * Home: the short version of both cards, side by side (teams built for businesses, careers launched for individuals),
 * each leading to its full card on the Staffing or Training page.
 */
export function ResultsSplit() {
  return (
    <section id="results" className={sectionSpace('home')}>
      <Container>
        <SectionHeading
          eyebrow="Results"
          title={
            <>
              Outcomes on <em>Both Sides</em>
            </>
          }
          intro="The Teams We Have Helped Hire, and the Careers Our Training Has Helped Build."
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_8rem_minmax(0,1fr)] xl:gap-0">
          <Reveal className="relative z-[1] h-full">
            <ResultsCard
              tone="navy"
              eyebrow="01 — For Businesses"
              title="Teams We've Built"
              actions={
                <ButtonLink href="/services/#results" variant="light" arrow>
                  See Hiring Results
                </ButtonLink>
              }
            >
              <ResultsFigures
                items={hiringRows.map((row) => ({ label: row.label, figure: <Plus value={row.hires} /> }))}
              />
            </ResultsCard>
          </Reveal>
          <ResultsCore />
          <Reveal className="relative z-[1] h-full" delay={0.08}>
            <ResultsCard
              tone="wine"
              eyebrow="02 — For Individuals"
              title="Careers We've Launched"
              actions={
                <ButtonLink href="/training-placement/#results" variant="light" arrow>
                  See Training Results
                </ButtonLink>
              }
            >
              <ResultsFigures
                items={[
                  { label: resultsCopy.short.placed, figure: <Plus value={placed.value} /> },
                  { label: resultsCopy.short.courses, figure: <CountUp value={allPrograms.length} /> },
                  { label: resultsCopy.short.tracks, figure: <CountUp value={tracks.length} /> },
                ]}
              />
            </ResultsCard>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/** Staffing page: the full businesses card, alone and across the page. */
export function HiringResults() {
  return (
    <section id="results" className={cn('border-t border-line', sectionSpace('afterLine'))}>
      <Container>
        <SectionHeading
          eyebrow="Results"
          title={
            <>
              Outcomes for <em>Our Clients</em>
            </>
          }
        />
        <Reveal className="mt-12">
          <ResultsCard
            tone="navy"
            eyebrow="For Businesses"
            title="Teams We've Built"
            badge={`${hiresDelivered}+ Hires Delivered`}
            actions={
              <>
                <ButtonLink href="/about-us/#case-studies" variant="light" arrow>
                  View Case Studies
                </ButtonLink>
                <EnquiryButton
                  variant="ghost-light"
                  interest="hiring"
                  title="Tell Us About the Talent You Need"
                >
                  Hire with ARA
                </EnquiryButton>
              </>
            }
          >
            <ResultsRows alignBars>
              {hiringRows.map((row, index) => (
                <ResultsRow
                  key={row.caseId}
                  figure={<Plus value={row.hires} />}
                  label={row.label}
                  title={row.title}
                  text={row.text}
                  bar={row.hires / mostHires}
                  delay={0.3 + index * 0.15}
                />
              ))}
            </ResultsRows>
          </ResultsCard>
        </Reveal>
      </Container>
    </section>
  );
}

/** Training page: the full individuals card, alone and across the page. "Explore Tracks" goes to the page's tracks. */
export function TrainingResults() {
  return (
    <section id="results" className={sectionSpace('beforeLine')}>
      <Container>
        <SectionHeading
          eyebrow="Results"
          title={
            <>
              Outcomes for <em>Our Learners</em>
            </>
          }
        />
        <Reveal className="mt-12">
          <ResultsCard
            tone="wine"
            eyebrow="For Individuals"
            title="Careers We've Launched"
            badge={`${tracks.length} Tracks · ${allPrograms.length} Courses`}
            actions={
              <>
                <ButtonLink href="/about-us/#training-outcomes" variant="light" arrow>
                  See Training Outcomes
                </ButtonLink>
                <ButtonLink href="#tracks" variant="ghost-light">
                  Explore Tracks
                </ButtonLink>
              </>
            }
          >
            <ResultsRows>
              <ResultsRow
                figure={<Plus value={placed.value} />}
                {...resultsCopy.placements}
                bar={1}
                delay={0.3}
              />
              <ResultsRow figure={<CountUp value={allPrograms.length} />} {...resultsCopy.curriculum}>
                <span className="mt-1.5 flex flex-wrap gap-2">
                  {trackChips.map((chip) => (
                    <Link key={chip.name} href={chip.href} className="results-chip">
                      {chip.name}
                    </Link>
                  ))}
                </span>
              </ResultsRow>
              <ResultsRow
                figure={
                  <>
                    <CountUp value={experience.value} />
                    <span className="ml-1.5 text-[0.4em] font-medium tracking-normal text-white/70">Yrs</span>
                  </>
                }
                {...resultsCopy.experience}
              />
            </ResultsRows>
          </ResultsCard>
        </Reveal>
      </Container>
    </section>
  );
}
