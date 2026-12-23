'use client';

import { motion, useMotionTemplate, useMotionValue, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { BriefcaseBusiness, GraduationCap } from 'lucide-react';
import { heroSharedStat, heroStatGroups, site, type StatGroup } from '@/content/site';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Section';
import { EnquiryButton } from '@/components/enquiry/EnquiryProvider';
import {
  CountUp,
  EASE,
  Magnetic,
  RiseWords,
  useOnScreen,
  useReducedMotionSafe,
} from '@/components/motion/primitives';
import { TalentOrbit } from '@/components/visuals/TalentOrbit';
import { HeroNetwork } from '@/components/visuals/HeroNetwork';
import { MediaBackground } from '@/components/motion/MediaBackground';
import { cn } from '@/lib/cn';

// The headline, intro, buttons and figures are on screen from the very first paint and only rise into place
// (CSS, no fade from invisible), so slow phones show them at once and Google counts the page as loaded straight away.
const rise = (delay: number) => ({ animationDelay: `${delay}s` });

/**
 * The two stat boxes in the logo's colours, as a light tint over the dark hero: staffing in the logo blue (a
 * little brighter than the navy, so it shows on the navy background), training in the logo red.
 */
const STAT_TONES = {
  staffing: {
    Icon: BriefcaseBusiness,
    box: 'border-[rgb(120_132_255/0.4)] bg-[linear-gradient(135deg,rgb(64_76_220/0.34),rgb(31_38_128/0.14))] shadow-[0_14px_34px_-18px_rgb(64_76_220/0.7)]',
    icon: 'text-[#a9b1ff]',
  },
  training: {
    Icon: GraduationCap,
    box: 'border-brand/60 bg-[linear-gradient(135deg,rgb(229_35_45/0.46),rgb(214_30_40/0.34))] shadow-[0_14px_34px_-18px_rgb(229_35_45/0.75)]',
    icon: 'text-[#ffb3b7]',
  },
} as const;

/** One of the two stat boxes: staffing (two figures) or training (three points). */
function StatBox({ group }: { group: StatGroup }) {
  const tone = STAT_TONES[group.key];
  return (
    <div className={cn('rounded-2xl border px-5 py-4 backdrop-blur sm:px-7 sm:py-5 xl:px-5', tone.box)}>
      <p className="flex items-center gap-2 text-[13px] font-medium text-white/75">
        <tone.Icon aria-hidden className={cn('size-4', tone.icon)} />
        {group.title}
      </p>
      <dl
        className={cn(
          'mt-2.5 grid gap-x-4 sm:gap-x-6 xl:gap-x-4',
          group.stats.length === 2 ? 'grid-cols-2' : 'grid-cols-3',
        )}
      >
        {group.stats.map((stat) => (
          <div key={stat.label} className="flex min-w-0 flex-col gap-1">
            <dt className="order-2 text-[12px] leading-snug text-white/55 sm:text-[13px]">{stat.label}</dt>
            <dd className="order-1 text-lg font-semibold leading-tight tracking-tight sm:text-2xl xl:text-[22px] min-[100rem]:text-[26px]">
              {stat.text ?? <CountUp value={stat.value} suffix={stat.suffix} />}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/**
 * "3 Decades", shared by staffing and training (the client's sketch, 22 Dec 2026): a third box between the two, in
 * both of their colours, joined to each by a line with a small light running out to it (.hero-shared in
 * globals.css): left and right side by side, up and down when the boxes are stacked.
 */
function SharedStat() {
  return (
    <div className="hero-shared mx-auto flex w-full max-w-[17rem] flex-col items-center justify-center rounded-2xl border border-white/25 bg-[linear-gradient(135deg,rgb(64_76_220/0.4),rgb(229_35_45/0.42))] px-4 py-4 text-center shadow-[0_14px_34px_-18px_rgb(140_60_180/0.75)] backdrop-blur sm:py-5 xl:max-w-none">
      <span aria-hidden className="hero-light hero-light-staffing" />
      <span aria-hidden className="hero-light hero-light-training" />
      <p className="flex items-center gap-1.5 text-[13px] font-medium text-white/75">
        <BriefcaseBusiness aria-hidden className="size-4 text-[#a9b1ff]" />
        <GraduationCap aria-hidden className="size-4 text-[#ffb3b7]" />
        For Both
      </p>
      <dl className="mt-2.5 flex flex-col items-center gap-1">
        <dt className="order-2 text-balance text-[12px] leading-snug text-white/60 sm:text-[13px] xl:max-w-[8.5rem]">
          {heroSharedStat.label}
        </dt>
        <dd className="order-1 whitespace-nowrap text-lg font-semibold leading-tight tracking-tight sm:text-2xl xl:text-[22px] min-[100rem]:text-[26px]">
          {heroSharedStat.text}
        </dd>
      </dl>
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotionSafe();
  // Scrolled past (or tab in the background): the drifting glows and the orbit stop until it comes back.
  const onScreen = useOnScreen(ref);
  const mx = useMotionValue(-1000);
  const my = useMotionValue(-1000);
  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${mx}px ${my}px, rgb(255 255 255 / 0.07), transparent 60%)`;

  // Hero content drifts up and fades as you scroll past it.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const orbitY = useTransform(scrollYProgress, [0, 1], [0, 60]);

  return (
    <section
      ref={ref}
      data-paused={onScreen ? undefined : ''}
      className="relative isolate overflow-hidden bg-ink pb-16 pt-24 text-white [@media(max-width:639px)_and_(max-height:600px)]:pt-[5.25rem] sm:pb-20 sm:pt-[clamp(6.5rem,15vh,10rem)]"
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        mx.set(event.clientX - rect.left);
        my.set(event.clientY - rect.top);
      }}
    >
      <MediaBackground
        video="/videos/hero-team.mp4"
        mobileVideo="/videos/hero-team-mobile.mp4"
        poster="/videos/hero-team.jpg"
        alt="IT professionals working together at a laptop"
        eager
        control
        overlayClassName="bg-gradient-to-r from-ink/90 via-ink/75 to-ink/55"
      />
      <Container className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 [&>*]:min-w-0">
        <motion.div style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}>
          <h1 className="text-balance text-[length:clamp(1.95rem,9.4vw,2.4rem)] font-semibold leading-[1.04] tracking-[-0.045em] sm:text-6xl lg:text-[length:clamp(2.6rem,min(4.2vw,7.4vh),4.1rem)] [@media(max-width:639px)_and_(max-height:600px)]:text-[length:clamp(1.7rem,8.4vw,2.05rem)]">
            <RiseWords>Empowering Businesses Through Talent.</RiseWords>{' '}
            <RiseWords
              delay={0.2}
              className="font-serif font-normal italic tracking-[-0.02em]"
              wordClassName="text-gradient pr-[0.06em]"
            >
              Transforming Careers
            </RiseWords>{' '}
            <RiseWords delay={0.3}>Through Technology.</RiseWords>
          </h1>

          <p
            className="rise-in mt-6 max-w-xl text-pretty text-base leading-relaxed text-white/65 sm:text-lg [@media(max-height:760px)]:mt-4"
            style={rise(0.4)}
          >
            {site.description}
          </p>

          <div
            className="rise-in mt-9 flex flex-wrap gap-3 [@media(max-height:760px)]:mt-6"
            style={rise(0.5)}
          >
            <Magnetic>
              <EnquiryButton size="lg" arrow interest="hiring" title="Tell Us About the Talent You Need">
                Hire Talent
              </EnquiryButton>
            </Magnetic>
            <Magnetic>
              <ButtonLink href="/training-placement/" variant="ghost-light" size="lg">
                Explore Training
              </ButtonLink>
            </Magnetic>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.4, ease: EASE, delay: 0.3 }}
          style={reduce ? undefined : { y: orbitY }}
        >
          <TalentOrbit paused={!onScreen} />
        </motion.div>
      </Container>

      <Container className="mt-16 sm:mt-20">
        {/* Staffing and training as two separate boxes, side by side on screens 1280px and wider (stacked below that, where the training words would not fit), with the
            shared "3 Decades" box between them, joined to both. The two side boxes are always the same width. */}
        <div
          data-hero-stats
          className="rise-in grid gap-[var(--hero-gap)] [--hero-gap:1.25rem] xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]"
          style={rise(0.6)}
        >
          <StatBox group={heroStatGroups[0]} />
          <SharedStat />
          <StatBox group={heroStatGroups[1]} />
        </div>
      </Container>
      {/* Background: drifting aurora, moving talent network, cursor light. Last in the hero's markup (it sits
          behind everything either way, -z-10): a slow phone can draw the page while still reading it, and these
          glows are placed by the hero's height, so if they came first they would jump as the rest of the hero
          arrived (layout shift, which Google counts against the page). Last, they only appear once it is complete. */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="blob-a absolute -right-[10%] -top-[20%] size-[70vw] max-w-[900px] rounded-full bg-[radial-gradient(circle,rgb(46_58_190/0.55),transparent_65%)] blur-3xl" />
        <div className="blob-b absolute -bottom-[30%] -left-[15%] size-[60vw] max-w-[800px] rounded-full bg-[radial-gradient(circle,rgb(229_35_45/0.35),transparent_65%)] blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_40%,rgb(31_38_128/0.55),transparent)]" />
        <div className="grid-lines absolute inset-0 opacity-50" />
        <HeroNetwork className="absolute inset-0 h-full w-full [mask-image:linear-gradient(to_right,rgb(0_0_0/0.5),black_55%)]" />
        {!reduce && <motion.div className="absolute inset-0" style={{ background: spotlight }} />}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />
      </div>
    </section>
  );
}
