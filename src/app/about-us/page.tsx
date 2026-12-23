import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Check,
  Ear,
  GraduationCap,
  Hammer,
  Handshake,
  PiggyBank,
  ScanSearch,
  Target,
  Users,
  UsersRound,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import {
  about,
  afterJoining,
  deliveryStructures,
  processBenefits,
  trainingApproach,
} from '@/content/company';
import { caseStudies } from '@/content/records';
import { alumniCompanies } from '@/content/home';
import { allPrograms } from '@/content/programs';
import { trackHref, trackPrograms, tracks } from '@/content/tracks';
import { stats } from '@/content/site';
import { shareImage } from '@/lib/share-image';
import { cn } from '@/lib/cn';
import { PageHero } from '@/components/ui/PageHero';
import { Container, SectionHeading, sectionSpace } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { ButtonLink } from '@/components/ui/Button';
import { EnquiryButton } from '@/components/enquiry/EnquiryProvider';
import { ALUMNI_HEIGHT, Clientele } from '@/components/home/Clientele';
import { Journey } from '@/components/home/Journey';
import { LogoMarquee } from '@/components/home/LogoMarquee';
import { Testimonials } from '@/components/home/Testimonials';
import { Figure, Spotlight } from '@/components/motion/primitives';
import { PauseOffScreen } from '@/components/motion/PauseOffScreen';
import { Faq } from '@/components/home/Faq';
import { ClosingCta } from '@/components/home/ClosingCta';
import { CardButton } from '@/components/ui/CardButton';
import { AraBridge } from '@/components/visuals/AraBridge';
import { CardNumber } from '@/components/motion/CardNumber';

export const metadata: Metadata = {
  title: { absolute: about.seo.title },
  description: about.seo.description,
  alternates: { canonical: '/about-us/' },
  openGraph: {
    title: about.seo.title,
    description: about.seo.description,
    url: '/about-us/',
    images: [shareImage],
  },
};

const NUMBER_WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
const trackWord = NUMBER_WORDS[tracks.length] ?? String(tracks.length);

/**
 * The page's figures: the founders' experience as the document words it, then ARA's other headline numbers. Values
 * are plain ("10000+"): the count-up (Figure) adds the thousands separators.
 */
const FIGURES = [
  about.experience,
  ...['Professionals Placed', 'Screened Talent Profiles', 'To a Targeted Shortlist'].flatMap((label) =>
    stats
      .filter((stat) => stat.label === label)
      .map((stat) => ({ value: `${stat.value}${stat.suffix}`, label: stat.label })),
  ),
  { value: String(allPrograms.length), label: `Courses in ${trackWord} Tracks` },
];

const ONE_ROOF_ICONS: LucideIcon[] = [Target, GraduationCap, Users];
/** Employers (navy), candidates (wine), and the one team that serves both (navy into wine). */
const ONE_ROOF_TONES = ['', 'results-card-wine', 'one-roof-both'];
const HOW_ICONS: LucideIcon[] = [Ear, ScanSearch, Hammer, Handshake];
/** Lower hiring costs, faster productivity, stronger teams. */
const BENEFIT_ICONS: LucideIcon[] = [PiggyBank, Zap, UsersRound];

/**
 * About Us: who ARA Solutions is, then its approach (how it hires and how it trains) and its case studies,
 * all on one page. Our Approach and Case Studies used to be pages of their own; their old addresses
 * redirect to their parts here (next.config.ts).
 */
export default function AboutPage() {
  return (
    <>
      <AboutJsonLd />
      {/* 1. Hero */}
      <PageHero
        eyebrow="About ARA Solutions"
        title={
          <>
            IT Staffing and Training Company <em>in Hyderabad</em>
          </>
        }
        intro={
          <>
            <span className="block text-xl font-medium text-white sm:text-2xl">{about.tagline}</span>
            <span className="mt-4 block">
              <strong className="font-semibold text-white">{about.lead}</strong> {about.intro}
            </span>
          </>
        }
        aside={
          <figure className="relative overflow-hidden rounded-3xl border border-white/10 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)]">
            {/* eslint-disable-next-line @next/next/no-img-element -- static hero photo */}
            <img
              src="/videos/why-meeting.jpg"
              alt="Team meeting around a conference table"
              title="Team meeting around a conference table"
              className="aspect-[4/3] w-full object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent"
            />
            <figcaption className="absolute inset-x-5 bottom-5 flex flex-wrap gap-2 text-[13px] font-medium">
              <span className="rounded-full bg-white px-3 py-1.5 text-ink">Founded in 2022</span>{' '}
              <span className="rounded-full bg-white/15 px-3 py-1.5 text-white backdrop-blur">
                Hyderabad, Telangana
              </span>{' '}
              <span className="rounded-full bg-white/15 px-3 py-1.5 text-white backdrop-blur">
                Staffing, Training and Placement
              </span>
            </figcaption>
          </figure>
        }
      >
        <div className="flex flex-wrap gap-3">
          <EnquiryButton size="lg" arrow interest="hiring" title="Tell Us About the Talent You Need">
            Hire Talent
          </EnquiryButton>
          <ButtonLink href="/training-placement/" variant="ghost-light" size="lg">
            Explore Our Courses
          </ButtonLink>
          <ButtonLink href="/contact/" variant="ghost-light" size="lg">
            Talk to Us
          </ButtonLink>
        </div>
      </PageHero>

      {/* 2. About ARA Solutions */}
      <section className={sectionSpace()}>
        <Container className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Who we are"
              title={
                <>
                  About <em>ARA Solutions</em>
                </>
              }
            />
            {/* Wide screens: ARA between businesses and learners fills the space under the heading. */}
            <Reveal className="mt-14 hidden lg:block" delay={0.15}>
              <AraBridge />
            </Reveal>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-muted lg:pt-10">
            {about.story.map((paragraph, index) => (
              <p key={paragraph.slice(0, 24)} className={index === 0 ? 'text-xl text-text' : undefined}>
                {paragraph}
              </p>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. What we do */}
      <section className={cn('relative overflow-hidden bg-ink text-white', sectionSpace())}>
        <div aria-hidden className="grid-lines absolute inset-0" />
        <Container className="relative">
          <SectionHeading
            tone="dark"
            eyebrow="Staffing and training"
            title={
              <>
                What <em>We Do</em>
              </>
            }
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            <WhatWeDoCard
              tone="blue"
              photo="/images/services/rpo.jpg"
              photoAlt="Recruitment team working together on laptops"
              title={about.forBusinesses.title}
              intro={about.forBusinesses.intro}
              action={{ href: '/services/', label: 'See All Services' }}
            >
              <ul className="mt-6 grid gap-2.5">
                {about.forBusinesses.services.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}/`}
                      className={cn(
                        WHAT_WE_DO_BLOCK,
                        'flex items-start justify-between gap-4 max-sm:flex-col max-sm:gap-3',
                      )}
                    >
                      <span>
                        <span className="block font-semibold tracking-tight">{service.name}</span>{' '}
                        <span className="mt-0.5 block text-[15px] text-white/75">{service.text}</span>
                      </span>
                      <CardButton seed={service.slug}>View Service</CardButton>
                    </Link>
                  </li>
                ))}
              </ul>
            </WhatWeDoCard>
            <WhatWeDoCard
              tone="red"
              photo="/videos/learn-classroom.jpg"
              photoAlt="Learners in a classroom training session with a trainer"
              title={about.forProfessionals.title}
              intro={about.forProfessionals.text}
              action={{ href: '/training-placement/', label: 'See All Courses' }}
            >
              {/* The tracks in the same blocks as the services, two to a row so both cards end level. */}
              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {tracks.map((track) => {
                  const courses = trackPrograms(track);
                  const one = courses.length === 1;
                  return (
                    <li key={track.slug}>
                      <Link
                        href={
                          track.page
                            ? trackHref(track)
                            : `/training-placement/${courses[0]?.program.slug ?? ''}/`
                        }
                        className={cn(WHAT_WE_DO_BLOCK, 'flex h-full flex-col justify-between gap-2')}
                      >
                        <span className="block font-semibold tracking-tight">{track.name}</span>{' '}
                        <span className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
                          <span className="text-[15px] text-white/75">
                            {courses.length} {one ? 'Course' : 'Courses'}
                          </span>{' '}
                          {/* A track with one course leads straight to it. */}
                          <CardButton seed={track.slug}>{one ? 'View Course' : 'View Courses'}</CardButton>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </WhatWeDoCard>
          </div>
        </Container>
      </section>

      {/* 4. Why staffing and training under one roof: the site's coloured cards (navy for employers, wine for
          candidates, navy into wine for the one team), each with a light running round its edge and a ring
          spreading from its icon in turn (.one-roof-* in globals.css). */}
      <section className={sectionSpace()}>
        <Container>
          <SectionHeading
            eyebrow="Why ARA Solutions"
            title={
              <>
                Why Staffing and Training <em>Under One Roof</em>
              </>
            }
          />
          <PauseOffScreen as="ul" className="mt-12 grid gap-4 md:grid-cols-3">
            {about.oneRoof.map((item, index) => {
              const Icon = ONE_ROOF_ICONS[index] ?? Target;
              return (
                <Reveal as="li" key={item.title} delay={index * 0.08} className="h-full">
                  <Spotlight
                    className={cn(
                      'results-card h-full overflow-hidden p-7 text-white sm:p-8',
                      ONE_ROOF_TONES[index],
                    )}
                  >
                    <span aria-hidden className="results-scan" />
                    <span
                      className="relative flex size-12 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/20"
                      style={{ '--i': index } as CSSProperties}
                    >
                      <span aria-hidden className="one-roof-ping" />
                      <Icon aria-hidden className="size-5" />
                    </span>
                    <h3 className="mt-6 text-xl font-semibold tracking-tight">{item.title}</h3>
                    <p className="mt-2 leading-relaxed text-white/75">{item.text}</p>
                  </Spotlight>
                </Reveal>
              );
            })}
          </PauseOffScreen>
        </Container>
      </section>

      {/* 5. How we work: a light runs along a line from step to step and each step lights up as it arrives; on
          smaller screens the steps light up in the same order (.how-* in globals.css). */}
      <section className={cn('relative overflow-hidden bg-ink text-white', sectionSpace())}>
        <div aria-hidden className="grid-lines absolute inset-0" />
        <Container className="relative">
          <SectionHeading
            tone="dark"
            eyebrow="Our process"
            title={
              <>
                How <em>We Work</em>
              </>
            }
          />
          <PauseOffScreen className="how-steps mt-12">
            <div aria-hidden className="how-track">
              <span className="how-runner" />
              {about.howWeWork.map((step, index) => (
                <span key={step.title} className="how-dot" style={{ '--i': index } as CSSProperties} />
              ))}
            </div>
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {about.howWeWork.map((step, index) => {
                const Icon = HOW_ICONS[index] ?? Handshake;
                return (
                  <Reveal as="li" key={step.title} delay={index * 0.06} className="h-full">
                    <div
                      className="how-step relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-7"
                      style={{ '--i': index } as CSSProperties}
                    >
                      <CardNumber
                        n={index + 1}
                        tone="dark"
                        className="pointer-events-none absolute -right-2 -top-4 font-mono text-[88px] font-semibold text-white/[0.07]"
                      />
                      <span className="how-icon relative flex size-11 items-center justify-center rounded-xl bg-white/10 text-white">
                        <Icon aria-hidden className="size-5" />
                      </span>
                      <h3 className="relative mt-5 text-xl font-semibold tracking-tight">{step.title}</h3>
                      <p className="relative mt-2 leading-relaxed text-white/65">{step.text}</p>
                    </div>
                  </Reveal>
                );
              })}
            </ol>
          </PauseOffScreen>
        </Container>
      </section>

      {/* 6. ARA Solutions in numbers (the figures count up as they come into view) */}
      <section className={sectionSpace()}>
        <Container>
          <SectionHeading
            eyebrow="At a glance"
            title={
              <>
                ARA Solutions <em>in Numbers</em>
              </>
            }
          />
          <dl className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {FIGURES.map((figure, index) => (
              <Reveal
                key={figure.label}
                delay={index * 0.06}
                className={index === 0 ? 'sm:col-span-2 lg:col-span-1' : undefined}
              >
                <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-ink p-7 text-white">
                  <div aria-hidden className="grid-lines absolute inset-0" />
                  <dd className="relative text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
                    <Figure value={figure.value} />
                  </dd>
                  <dt className="relative mt-8 text-white/60">{figure.label}</dt>
                </div>
              </Reveal>
            ))}
          </dl>
        </Container>
      </section>

      {/* 7. Our Approach: how we hire, then how we train. The hiring journey diagram (HiringFlow) is not repeated here
          (client, 23 Dec 2026: it was on the home page, Staffing and here): How We Hire opens it on the Staffing page. */}
      <PartIntro
        id="our-approach"
        eyebrow="Our Approach"
        title={
          <>
            One Standard for Every Hire <em>and Every Learner.</em>
          </>
        }
        intro="A Disciplined, Transparent Process for Companies Hiring with Us, and a Hands-on Path from First Class to Placement for Individuals Training with Us."
      >
        <ButtonLink href="/services/#how-we-hire" size="lg" arrow>
          How We Hire
        </ButtonLink>
        <ButtonLink href="#how-we-train" variant="ghost-light" size="lg">
          How We Train
        </ButtonLink>
      </PartIntro>

      {/* After joining (client, 23 Dec 2026: no white sections): navy cards, and a red line fills along the foot of
          each in turn, 1 to 5, again and again: support that keeps going (.joining-* in globals.css). */}
      <section className={sectionSpace()}>
        <Container>
          <SectionHeading
            eyebrow="Beyond placement"
            title={
              <>
                Our Commitment Doesn’t End <em>at Joining</em>
              </>
            }
            intro="Beyond Recruitment, Beyond Placement: Building Partnerships That Last."
          />
          <PauseOffScreen as="ol" className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {afterJoining.map((step, index) => (
              <Reveal as="li" key={step.title} delay={index * 0.07} className="h-full">
                <div
                  className="joining-card flex h-full flex-col rounded-2xl p-6 text-white"
                  style={{ '--i': index } as CSSProperties}
                >
                  <span className="flex size-9 items-center justify-center rounded-full bg-brand font-mono text-[12px] font-semibold text-white">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-5 text-lg font-semibold leading-tight tracking-tight">{step.title}</h3>
                  <p className="mb-6 mt-2 text-[15px] leading-relaxed text-white/70">{step.text}</p>
                  <span aria-hidden className="joining-bar mt-auto" />
                </div>
              </Reveal>
            ))}
          </PauseOffScreen>
          <ul className="mt-8 flex flex-wrap gap-2">
            {processBenefits.standards.map((standard) => (
              <li
                key={standard}
                className="flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm text-white"
              >
                <Check aria-hidden className="size-4 text-brand-300" /> {standard}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className={cn('relative overflow-hidden bg-ink text-white', sectionSpace())}>
        <div aria-hidden className="grid-lines absolute inset-0" />
        <Container className="relative">
          <SectionHeading
            tone="dark"
            eyebrow="Delivery structures"
            title="Built Around How Your Team Works"
          />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {deliveryStructures.map((item, index) => (
              <div key={item.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
                <span className="font-mono text-sm text-brand-300">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="mt-5 text-xl font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-white/60">{item.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className={sectionSpace('beforeLine')}>
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeading
            align="left"
            eyebrow="Why it matters"
            title={
              <>
                A Bad Process Costs More <em>Than You Think</em>
              </>
            }
            intro={processBenefits.intro}
          />
          {/* The three gains as wine cards, the light running round each edge (.results-card). */}
          <PauseOffScreen as="ul" className="grid content-center gap-3">
            {processBenefits.items.map((item, index) => {
              const Icon = BENEFIT_ICONS[index] ?? Check;
              return (
                <Reveal as="li" key={item.title} delay={index * 0.08}>
                  <div className="results-card results-card-wine flex items-center gap-5 overflow-hidden p-6 text-white">
                    <span aria-hidden className="results-scan" />
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/20">
                      <Icon aria-hidden className="size-5" />
                    </span>
                    <div>
                      <p className="text-lg font-semibold tracking-tight">{item.title}</p>
                      <p className="mt-1 text-white/75">{item.text}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </PauseOffScreen>
        </Container>
      </section>

      {/* For individuals */}
      <div className="border-t border-line">
        <Journey id="how-we-train" eyebrow="For individuals: how we train" spacing="afterLine">
          <p className="mt-6 text-lg leading-relaxed text-muted">{trainingApproach.paragraphs[0]}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {trainingApproach.points.map((point) => (
              <li
                key={point}
                className="flex items-center gap-2 rounded-full border border-line bg-paper px-3.5 py-1.5 text-[14px]"
              >
                <Check aria-hidden className="size-4 text-brand" /> {point}
              </li>
            ))}
          </ul>
          <Link
            href="/training-placement/"
            className="mt-6 inline-block text-[15px] font-medium text-brand underline-offset-4 hover:underline"
          >
            Explore All Training Programs →
          </Link>
        </Journey>
      </div>

      {/* 8. Case Studies: hiring engagements, companies we have recruited for, training outcomes */}
      <PartIntro
        id="case-studies"
        eyebrow="Case Studies"
        title={
          <>
            Proven Delivery Outcomes. <em>Careers Launched.</em>
          </>
        }
        intro="How We Have Staffed Engineering Teams, Run End-to-End Recruitment, Supported Market Entry and Built Leadership Pipelines, and Where the Professionals We Train Now Work."
      >
        <EnquiryButton size="lg" arrow interest="hiring">
          Discuss Your Project
        </EnquiryButton>
        <ButtonLink href="#training-outcomes" variant="ghost-light" size="lg">
          Training Outcomes
        </ButtonLink>
      </PartIntro>

      <section className={sectionSpace('beforeLine')}>
        <Container>
          <SectionHeading
            eyebrow="For businesses: hiring case studies"
            title={
              <>
                Engagements We Have <em>Delivered</em>
              </>
            }
          />
        </Container>
        {/* Navy and wine in turn, the light running round each card's edge (.results-card); each card's motion stops
            while it is off screen. */}
        <Container className="mt-12 space-y-6">
          {caseStudies.map((study, index) => (
            <Reveal key={study.id}>
              <PauseOffScreen
                as="article"
                className={cn(
                  'results-card overflow-hidden text-white',
                  index % 2 === 1 && 'results-card-wine',
                )}
              >
                <span aria-hidden className="results-scan" />
                <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
                  <div>
                    {/* Pink reads on navy; on wine it is too faint for small text, so white there. */}
                    <p
                      className={cn(
                        'flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.18em]',
                        index % 2 === 1 ? 'text-white/85' : 'text-brand-300',
                      )}
                    >
                      <span className="text-white/45">{String(index + 1).padStart(2, '0')}</span>
                      {study.tag}
                    </p>
                    <h3 className="mt-4 text-balance text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                      {study.title}
                    </h3>
                    <p className="mt-3 text-lg leading-relaxed text-white/75">{study.description}</p>
                    <dl className="mt-8 grid grid-cols-3 gap-2 sm:gap-3">
                      {study.metrics.map((metric) => {
                        // "12 Months": the number stays big and the word is smaller and may wrap below it, so
                        // it fits a third of a phone screen.
                        const [number, unit] = metric.value.split(/ (.+)/);
                        return (
                          <div
                            key={metric.label}
                            className="min-w-0 rounded-2xl bg-white/[0.08] p-3 ring-1 ring-white/10 sm:p-4"
                          >
                            <dd className="text-2xl font-semibold tracking-tight sm:text-3xl">
                              <Figure value={number} />
                              {unit && (
                                <>
                                  {' '}
                                  <span className="text-base font-semibold sm:text-xl">{unit}</span>
                                </>
                              )}
                            </dd>
                            <dt className="mt-1 text-[13px] leading-snug text-white/60">{metric.label}</dt>
                          </div>
                        );
                      })}
                    </dl>
                  </div>
                  <div className="space-y-5 text-[15px] leading-relaxed">
                    {[
                      ['Client', study.clientOverview],
                      ['Challenge', study.challenge],
                      ['Solution', study.solution],
                    ].map(([label, text]) => (
                      <div key={label}>
                        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/50">
                          {label}
                        </p>
                        <p className="mt-1.5 text-white/85">{text}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="border-t border-white/10 bg-black/15 px-7 py-6 sm:px-10">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/50">
                    Key Outcomes
                  </p>
                  <ul className="mt-3 grid gap-2.5 md:grid-cols-3">
                    {study.keyOutcomes.map((outcome) => (
                      <li key={outcome} className="flex gap-2.5 text-[15px] text-white/90">
                        <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-300" />
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </div>
              </PauseOffScreen>
            </Reveal>
          ))}
        </Container>
      </section>

      <Clientele
        spacing="afterLine"
        className="border-t border-line"
        title={
          <>
            Companies We Have <em>Recruited For</em>
          </>
        }
        alumni={false}
        hireHref="/services/"
      />

      {/* Training outcomes (their figures are in "ARA Solutions in Numbers" above), on the wine red of the "Careers
          We've Launched" card (.careers-band); the logos keep their white strip. */}
      <section
        id="training-outcomes"
        className={cn('careers-band relative overflow-hidden text-white', sectionSpace())}
      >
        <div aria-hidden className="grid-lines absolute inset-0" />
        <Container className="relative">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              align="left"
              tone="dark"
              eyebrow="For individuals: training outcomes"
              title={
                <>
                  Careers Built <em>with ARA</em>
                </>
              }
              intro="Our Training & Placement Programs Prepare Professionals for the Roles Companies Hire for, with Real Projects, Interview Preparation and Placement Assistance."
            />
            <ButtonLink
              href="/training-placement/"
              variant="light"
              arrow
              className="shrink-0 self-start lg:self-auto"
            >
              Explore Training Programs
            </ButtonLink>
          </div>
        </Container>
        <Container className="relative mt-14">
          <p className="flex items-center gap-4 font-mono text-[12px] uppercase tracking-[0.2em] text-white/70">
            <span aria-hidden className="h-px flex-1 bg-white/25" />
            Where the Professionals We Trained Now Work
            <span aria-hidden className="h-px flex-1 bg-white/25" />
          </p>
          <div className="mt-8">
            <LogoMarquee
              label="Companies Where Professionals Trained by ARA Work"
              duration={60}
              items={alumniCompanies.map((company) => ({
                id: company.logo,
                name: company.name,
                src: `/logos/alumni/${company.logo}.svg`,
                height: ALUMNI_HEIGHT[company.size],
              }))}
            />
          </div>
        </Container>
      </section>

      <Testimonials spacing="beforeLine" />

      {/* 9. Questions people ask */}
      <div className="border-t border-line">
        {/* The pinboard FAQ, as on the Services pages. */}
        <Faq
          spacing="afterLine"
          scene="pinboard"
          items={about.faqs}
          title={
            <>
              Questions People Ask About <em>ARA Solutions</em>
            </>
          }
        />
      </div>

      {/* 10. Closing call to action */}
      <ClosingCta
        title={about.closing}
        intro="Tell Us What You Need: The Right People for Your Team, or the Right Course for Your Career."
        email
        actions={
          <div className="mt-8 flex flex-wrap gap-3">
            <EnquiryButton size="lg" arrow interest="hiring" title="Tell Us About the Talent You Need">
              Hire Talent
            </EnquiryButton>
            <ButtonLink href="/training-placement/" variant="ghost-light" size="lg">
              Find the Right Course
            </ButtonLink>
          </div>
        }
      />
    </>
  );
}

/** Where a part of the page begins (Our Approach, Case Studies): a dark band with its title and jump links. */
function PartIntro({
  id,
  eyebrow,
  title,
  intro,
  children,
}: {
  id: string;
  eyebrow: string;
  title: React.ReactNode;
  intro: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="relative overflow-hidden bg-ink py-14 text-white sm:py-20">
      <div aria-hidden className="grid-lines absolute inset-0" />
      <Container className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading align="left" tone="dark" eyebrow={eyebrow} title={title} intro={intro} />
        <div className="flex shrink-0 flex-wrap gap-3">{children}</div>
      </Container>
    </section>
  );
}

/** A block in the "What we do" cards (a staffing service or a training track): the same look in both cards. */
const WHAT_WE_DO_BLOCK =
  'group rounded-2xl border border-white/15 bg-white/[0.06] p-4 transition-colors hover:border-white/40 hover:bg-white/[0.12]';

/**
 * One of the two "What we do" cards, navy for businesses and wine red for individuals (.what-we-do-card in
 * globals.css): a photo on top, then the title, intro, the card's blocks, and a button to the full list at the foot.
 */
function WhatWeDoCard({
  tone,
  photo,
  photoAlt,
  title,
  intro,
  action,
  children,
}: {
  tone: 'blue' | 'red';
  photo: string;
  photoAlt: string;
  title: string;
  intro: string;
  action: { href: string; label: string };
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        'what-we-do-card flex flex-col overflow-hidden rounded-3xl border',
        tone === 'red' && 'what-we-do-card-red',
      )}
    >
      <div className="what-we-do-photo relative h-48 overflow-hidden sm:h-56">
        {/* eslint-disable-next-line @next/next/no-img-element -- static card photo */}
        <img
          src={photo}
          alt={photoAlt}
          title={photoAlt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-7 sm:p-8">
        <h3 className="text-2xl font-semibold tracking-tight">{title}</h3>
        <p className="mt-2 leading-relaxed text-white/80">{intro}</p>
        {children}
        <div className="mt-auto pt-8">
          <ButtonLink href={action.href} variant="light" arrow>
            {action.label}
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}

/** The page's questions for Google (FAQ rich results). */
function AboutJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: about.faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
