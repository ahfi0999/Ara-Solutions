import { Building2, GraduationCap } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Container, SectionHeading } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { ButtonLink } from '@/components/ui/Button';
import { Spotlight } from '@/components/motion/primitives';

/**
 * "Choose your path": each card points to its own section further down the home page
 * (the service and program links live there, so they are not repeated here).
 * Both cards carry the same weight: each shows its own photo under the same dark overlay,
 * and keeps its colour in the icon and button (navy for businesses, red for individuals).
 */
const DIVISIONS = [
  {
    key: 'staffing',
    icon: Building2,
    eyebrow: 'For businesses',
    title: 'Staffing',
    text: 'Recruitment and Staffing Solutions That Help Organisations Identify, Evaluate and Engage Professionals for Technical and Business-Critical Roles.',
    cta: { label: 'Explore Staffing Services', href: '#services' },
    photo: '/images/services/fulltime-staffing.jpg',
    photoAlt: 'Recruiter shaking hands with a new hire',
  },
  {
    key: 'training',
    icon: GraduationCap,
    eyebrow: 'For individuals',
    title: 'Training & Placement',
    text: 'Career-Focused IT Training with Real-World Projects, Interview Preparation and Placement Assistance in ServiceNow, Salesforce, Workday, AI, Full Stack and Cybersecurity.',
    cta: { label: 'Explore Training Programs', href: '#programs' },
    photo: '/videos/learn-classroom.jpg',
    photoAlt: 'Learners in a classroom training session with a trainer',
  },
] as const;

/** The two sides of ARA Solutions, side by side. */
export function Divisions() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="What we do"
          title={
            <>
              Two Divisions. <em>One Goal:</em> The Right Person in the Right Role.
            </>
          }
          intro="ARA Solutions Brings Recruitment Expertise and Technology-Focused Learning Together. We Work with Organisations Seeking Qualified Professionals, Through Full-Time, Contract, RPO and International Recruitment, and with Individuals Looking to Develop the Skills Required in Today's Evolving Technology Landscape. Our Training Covers ServiceNow, Salesforce, Workday, AI and Data, Full Stack with AI and Cybersecurity, with Hands-on Projects, Interview Preparation and Placement Assistance. We Also Train Existing Teams for Organisations."
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {DIVISIONS.map((division, index) => {
            const isTraining = division.key === 'training';
            return (
              <Reveal key={division.key} delay={index * 0.08} className="h-full">
                <Spotlight
                  color="rgb(255 255 255 / 0.10)"
                  className="relative isolate flex h-full flex-col overflow-hidden rounded-3xl bg-ink p-8 text-white shadow-lift sm:p-10"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- static card photo */}
                  <img
                    src={division.photo}
                    alt={division.photoAlt}
                    title={division.photoAlt}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-700 ease-out group-hover/spot:scale-105"
                  />
                  {/* The same dark overlay on both, lighter towards the bottom right where there is no text. */}
                  <div
                    aria-hidden
                    className="absolute inset-0 -z-10 bg-gradient-to-br from-ink/95 via-ink/85 to-ink/55"
                  />
                  <div className="relative flex items-center gap-4">
                    <span
                      className={cn(
                        'flex size-12 items-center justify-center rounded-2xl text-white',
                        isTraining ? 'bg-brand' : 'bg-white/10 backdrop-blur',
                      )}
                    >
                      <division.icon aria-hidden className="size-6" />
                    </span>
                    <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-brand-300">
                      {division.eyebrow}
                    </p>
                  </div>
                  <h3 className="relative mt-8 text-3xl font-semibold tracking-tight">{division.title}</h3>
                  <p className="relative mt-3 text-lg leading-relaxed text-white/70">{division.text}</p>
                  <div className="relative mt-auto pt-10">
                    <ButtonLink href={division.cta.href} variant={isTraining ? 'primary' : 'light'} arrow>
                      {division.cta.label}
                    </ButtonLink>
                  </div>
                </Spotlight>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
