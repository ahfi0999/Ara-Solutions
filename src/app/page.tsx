import type { Metadata } from 'next';
import Link from 'next/link';
import { Building2, GraduationCap } from 'lucide-react';
import { hiringFaqs, trainingFaqs } from '@/content/home';
import { Hero } from '@/components/home/Hero';
import { Divisions } from '@/components/home/Divisions';
import { Clientele } from '@/components/home/Clientele';
import { ServicesOverview } from '@/components/home/HomeSections';
import { HiringFlow } from '@/components/home/HiringFlow';
import { WhyAra } from '@/components/home/WhyAra';
import { ProgramShowcase } from '@/components/home/ProgramShowcase';
import { Journey } from '@/components/home/Journey';
import { ProgramFinder } from '@/components/home/ProgramFinder';
import { AudienceBand, ResultsSplit, TrainingPillars } from '@/components/home/AudienceSections';
import { FaqTabs } from '@/components/home/FaqTabs';
import { AudienceSwitch } from '@/components/home/AudienceSwitch';
import { ClosingCta } from '@/components/home/ClosingCta';
import { INLINE_LINK } from '@/lib/internal-links';
import { cn } from '@/lib/cn';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [...hiringFaqs, ...trainingFaqs].map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
};

/**
 * A long section further down the page: the browser skips laying it out and drawing it until it nears the screen
 * (`.cv-auto` in globals.css), so the page opens and scrolls faster on phones. `className` sets --cv-h, the
 * section's usual height on phones, tablets and laptops, which holds its place until then. Not used on the hiring
 * timeline or the journey, which measure themselves while the page scrolls.
 */
function Later({ className, children }: { className: string; children: React.ReactNode }) {
  return <div className={cn('cv-auto', className)}>{children}</div>;
}

/** The home page gives staffing and training equal weight: one half for businesses, one for individuals. */
export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Hero />
      <Divisions />
      {/* Proof for both audiences: clients we hire for, and where alumni work. */}
      <Later className="[--cv-h:766px] sm:[--cv-h:886px] lg:[--cv-h:729px]">
        <Clientele />
      </Later>

      {/* ── For businesses ── */}
      <AudienceBand
        id="for-businesses"
        label="For Businesses"
        title="Hire the Right People, Faster"
        text={
          <>
            Staffing for IT and Non-IT Roles:{' '}
            <Link href="/services/corp-to-corp/" className={INLINE_LINK}>
              Contract
            </Link>
            ,{' '}
            <Link href="/services/fulltime-staffing/" className={INLINE_LINK}>
              Permanent
            </Link>
            ,{' '}
            <Link href="/services/rpo/" className={INLINE_LINK}>
              Outsourced
            </Link>{' '}
            and{' '}
            <Link href="/services/international-consulting/" className={INLINE_LINK}>
              International
            </Link>
            .
          </>
        }
        href="/services/"
        cta="Explore Staffing Services"
        icon={Building2}
      />
      <Later className="[--cv-h:3076px] sm:[--cv-h:2275px] lg:[--cv-h:1434px]">
        <ServicesOverview />
      </Later>
      <HiringFlow />
      <Later className="[--cv-h:3684px] sm:[--cv-h:2136px] lg:[--cv-h:1884px]">
        <WhyAra />
      </Later>

      {/* ── For individuals ── */}
      <AudienceBand
        id="for-professionals"
        label="For Individuals"
        title="Build the Career Companies Hire For"
        text="Six Career Tracks with Real Projects, Interview Preparation and Placement Assistance."
        href="/training-placement/"
        cta="Explore All Programs"
        icon={GraduationCap}
      />
      <Later className="[--cv-h:3256px] sm:[--cv-h:1993px] lg:[--cv-h:1482px]">
        <ProgramShowcase />
      </Later>
      <Later className="[--cv-h:2810px] sm:[--cv-h:1760px] lg:[--cv-h:1281px]">
        <TrainingPillars />
      </Later>
      <Journey eyebrow="Your journey" id="journey" />
      <Later className="[--cv-h:967px] sm:[--cv-h:967px] lg:[--cv-h:682px]">
        <ProgramFinder />
      </Later>

      {/* ── Results and questions, for both ── */}
      <Later className="[--cv-h:1774px] sm:[--cv-h:1560px] lg:[--cv-h:1037px]">
        <ResultsSplit />
      </Later>
      <Later className="[--cv-h:1248px] sm:[--cv-h:1074px] lg:[--cv-h:988px]">
        <FaqTabs />
      </Later>
      <Later className="[--cv-h:1163px] sm:[--cv-h:1081px] lg:[--cv-h:658px]">
        <ClosingCta />
      </Later>

      <AudienceSwitch />
    </>
  );
}
