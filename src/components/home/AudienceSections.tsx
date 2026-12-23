import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { trainingApproach } from '@/content/company';
import { Container, SectionHeading, sectionSpace } from '@/components/ui/Section';
import { cn } from '@/lib/cn';
import { ButtonLink } from '@/components/ui/Button';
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
    <section
      id="why-learn"
      className={cn('relative isolate overflow-hidden bg-ink text-white', sectionSpace('home'))}
    >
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
