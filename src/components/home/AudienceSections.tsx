import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { trainingApproach } from '@/content/company';
import { caseStudies } from '@/content/records';
import { allPrograms } from '@/content/programs';
import { stats } from '@/content/site';
import { trackHref, trackPrograms, tracks } from '@/content/tracks';
import { Container, SectionHeading } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { ButtonLink } from '@/components/ui/Button';
import { CountUp } from '@/components/motion/primitives';
import { EnquiryButton } from '@/components/enquiry/EnquiryProvider';
import { cn } from '@/lib/cn';
import { MediaBackground } from '@/components/motion/MediaBackground';
import { TrainingPillarCards } from '@/components/home/TrainingPillarCards';

/**
 * A header band that starts one audience's half of the home page ("For businesses" / "For individuals"),
 * so each visitor can see where their part begins.
 */
export function AudienceBand({
  id,
  label,
  title,
  text,
  href,
  cta,
  icon: Icon,
}: {
  id: string;
  label: string;
  title: string;
  text: ReactNode;
  href: string;
  cta: string;
  icon: LucideIcon;
}) {
  return (
    <section id={id} aria-label={label} className="border-y border-line bg-paper py-12 sm:py-14">
      <Container className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-5">
          <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-ink text-white shadow-soft">
            <Icon aria-hidden className="size-7" />
          </span>
          <div>
            <p className="font-mono text-[12px] uppercase tracking-[0.2em] text-brand">{label}</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
            <p className="mt-1 text-muted">{text}</p>
          </div>
        </div>
        <ButtonLink href={href} arrow className="shrink-0 self-start sm:self-auto">
          {cta}
        </ButtonLink>
      </Container>
    </section>
  );
}

/** "Why learn with ARA": what every program includes (the training twin of "Why ARA"). */
export function TrainingPillars() {
  return (
    <section id="why-learn" className="relative isolate overflow-hidden bg-ink py-20 text-white sm:py-28">
      {/* Free Mixkit clip 48166, "Group of college students working together in a classroom" (Mixkit licence). */}
      <MediaBackground
        video="/videos/learn-classroom.mp4"
        mobileVideo="/videos/learn-classroom-mobile.mp4"
        poster="/videos/learn-classroom.jpg"
        alt="Learners in a classroom training session with a trainer"
        overlayClassName="bg-ink/80"
      />
      <div aria-hidden className="grid-lines absolute inset-0" />
      <div aria-hidden className="absolute -right-40 top-0 size-[520px] rounded-full bg-brand/20 blur-3xl" />
      <Container className="relative">
        <SectionHeading
          tone="dark"
          eyebrow="Why learn with ARA"
          title={
            <>
              Training Shaped by <em>Real Hiring</em>
            </>
          }
          intro={trainingApproach.paragraphs[0]}
        />
        <TrainingPillarCards />
        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-4">
          <ButtonLink href="/training-placement/" variant="light" arrow>
            Explore All Programs
          </ButtonLink>
          <p className="text-white/60">
            Built on 3 Decades in the IT Industry and 1,000+ Professionals Placed.
          </p>
        </div>
      </Container>
    </section>
  );
}

/**
 * The home "Results" block (redesign of 18 Dec 2026, in the site's own colours and type). Real numbers only:
 * the hiring case studies' "Hires" figures (largest first, each bar sized against the largest, and their sum in
 * the badge), and the training figures from ARA's original website and the course list, with the client's lines
 * (2 Dec 2026).
 */
const statFor = (pattern: RegExp) => stats.find((stat) => pattern.test(stat.label))!;
const hiringCases = caseStudies
  .filter((study) => study.metrics[0]?.label === 'Hires')
  .map((study) => ({ study, hires: parseInt(study.metrics[0].value, 10) }))
  .sort((a, b) => b.hires - a.hires);
const mostHires = hiringCases[0]?.hires ?? 1;
const hiresDelivered = hiringCases.reduce((sum, { hires }) => sum + hires, 0);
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

/** One audience's card: number, audience, title and a badge on top, the figures, then two actions. */
function ResultsCard({
  tone,
  number,
  audience,
  title,
  badge,
  actions,
  children,
}: {
  tone: 'navy' | 'wine';
  number: string;
  audience: string;
  title: string;
  badge: string;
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
            {number} — {audience}
          </p>
          <p className="results-badge rounded-full border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em]">
            {badge}
          </p>
        </div>
        <h3 className="mt-3 text-[1.75rem] font-semibold leading-tight tracking-tight sm:text-[2rem]">
          {title}
        </h3>
      </header>
      <ul className="sm:grid sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-x-6">{children}</ul>
      <div className="mt-auto flex flex-wrap gap-3">{actions}</div>
    </article>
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
    <li className="results-row -mx-3 border-t border-[var(--results-line)] px-3 py-5 sm:col-span-2 sm:grid sm:grid-cols-subgrid">
      <p className="results-num text-[2.75rem] font-semibold leading-none tracking-[-0.03em] sm:text-[3.25rem]">
        {figure}
      </p>
      <div className="mt-3 flex min-w-0 flex-col gap-1.5 sm:mt-0">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--results-accent)]">
          {label}
        </p>
        <h4 className="text-[17px] font-semibold leading-snug">{title}</h4>
        {text && <p className="text-[14px] leading-relaxed text-white/70">{text}</p>}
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
 * The ARA core between the two cards (wide screens only): the ARA logo in a pulsing disc on a line from navy to red, with
 * light flowing out to both cards. Decoration only.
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

/** Results for both audiences, side by side: teams built for businesses, and careers launched for individuals. */
export function ResultsSplit() {
  return (
    <section id="results" className="py-20 sm:py-28">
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
              number="01"
              audience="For Businesses"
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
              {hiringCases.map(({ study, hires }, index) => (
                <ResultsRow
                  key={study.id}
                  figure={<Plus value={hires} />}
                  label={study.tag}
                  title={study.title}
                  text={study.description}
                  bar={hires / mostHires}
                  delay={0.3 + index * 0.15}
                />
              ))}
            </ResultsCard>
          </Reveal>
          <ResultsCore />
          <Reveal className="relative z-[1] h-full" delay={0.08}>
            <ResultsCard
              tone="wine"
              number="02"
              audience="For Individuals"
              title="Careers We've Launched"
              badge={`${tracks.length} Tracks · ${allPrograms.length} Courses`}
              actions={
                <>
                  <ButtonLink href="/about-us/#training-outcomes" variant="light" arrow>
                    See Training Outcomes
                  </ButtonLink>
                  <ButtonLink href="/training-placement/" variant="ghost-light">
                    Explore Tracks
                  </ButtonLink>
                </>
              }
            >
              <ResultsRow
                figure={<Plus value={placed.value} />}
                label="Placements"
                title="Professionals Placed in Roles"
                text="Across ServiceNow, Salesforce, Workday, AI & Data and Full Stack"
                bar={1}
                delay={0.3}
              />
              <ResultsRow
                figure={<CountUp value={allPrograms.length} />}
                label="Curriculum"
                title={`Career-Focused Courses in ${tracks.length} Tracks`}
              >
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
                    <Plus value={experience.value} />
                    <span className="ml-1.5 text-[0.4em] font-medium tracking-normal text-white/70">Yrs</span>
                  </>
                }
                label="Founder Experience"
                title="Three Decades of Hands-On IT"
                text="Behind Every ARA Course and Every Placement"
              />
            </ResultsCard>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
