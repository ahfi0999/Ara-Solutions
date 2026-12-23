import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getService, serviceFit, staffingFaqs } from '@/content/services';
import { seoFor } from '@/content/seo';
import { PageHero } from '@/components/ui/PageHero';
import { Container, SectionHeading, sectionSpace } from '@/components/ui/Section';
import { ButtonLink } from '@/components/ui/Button';
import { EnquiryButton } from '@/components/enquiry/EnquiryProvider';
import { EngagementComparison, ServiceCards } from '@/components/services/ServiceSections';
import { RoleGroups } from '@/components/home/HomeSections';
import { Clientele } from '@/components/home/Clientele';
import { HiringResults } from '@/components/home/Results';
import { WhyAra } from '@/components/home/WhyAra';
import { HiringFlow } from '@/components/home/HiringFlow';
import { Faq } from '@/components/home/Faq';
import { ClosingCta } from '@/components/home/ClosingCta';
import { Later } from '@/components/ui/Later';

export const metadata: Metadata = {
  ...seoFor('/services/'),
  alternates: { canonical: '/services/' },
};

/** "Which one fits you?": a situation on each row, and the service to start with. */
function ServiceFit() {
  return (
    <div className="mt-16 rounded-3xl border border-line bg-paper p-6 shadow-soft sm:p-8">
      <h3 className="text-2xl font-semibold tracking-tight">Which One Fits You?</h3>
      <ul className="mt-6 divide-y divide-line border-y border-line">
        {serviceFit.map((row) => {
          const service = getService(row.slug);
          if (!service) return null;
          return (
            <li key={row.slug}>
              <Link
                href={`/services/${service.slug}/`}
                className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
              >
                <span className="text-[17px] text-muted">{row.situation}</span>
                <span className="inline-flex shrink-0 items-center gap-2 font-semibold text-text transition-colors group-hover:text-brand">
                  {service.shortName}
                  <ArrowRight
                    aria-hidden
                    className="size-4 transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            </li>
          );
        })}
        <li className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <span className="text-[17px] text-muted">Not Sure? Tell Us the Role and Timeline.</span>
          <Link
            href="/contact/"
            className="group inline-flex shrink-0 items-center gap-2 font-semibold text-text transition-colors hover:text-brand"
          >
            Call or WhatsApp Us
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </li>
      </ul>
    </div>
  );
}

/** Staffing overview: what ARA provides for businesses, why, how it hires and who it has hired for. */
export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Staffing services"
        title={
          <>
            IT and Non-IT Staffing Services <em>in Hyderabad</em>
          </>
        }
        intro="Profiles in 2 to 4 Hours. Fully Assessed Candidates in 48. ARA Solutions Finds IT and Non-IT Talent for Companies in India, the USA and the UK: Fulltime, Contract, Outsourced or International."
      >
        <div className="flex flex-wrap gap-3">
          <EnquiryButton size="lg" arrow interest="hiring" title="Tell Us About the Talent You Need">
            Hire Talent
          </EnquiryButton>
          <ButtonLink href="#how-we-hire" variant="ghost-light" size="lg">
            How We Hire
          </ButtonLink>
        </div>
      </PageHero>

      <section className={sectionSpace('beforeLine')}>
        <Container>
          <SectionHeading
            eyebrow="What we provide"
            title={
              <>
                Hiring Models That Fit <em>How You Work</em>
              </>
            }
            intro="From a Single Contract Specialist to a Full Recruiting Team, Choose the Engagement That Matches Your Roadmap."
          />
          <div className="mt-12">
            <ServiceCards />
          </div>
          <ServiceFit />
          <RoleGroups className="mt-20 border-t border-line pt-14" />
        </Container>
      </section>

      <Clientele alumni={false} className="border-t border-line" spacing="betweenLines" />
      {/* Drawn only when it nears the screen (Later), so its endless motion costs nothing until then. */}
      <Later className="[--cv-h:1235px] sm:[--cv-h:983px] lg:[--cv-h:758px]">
        <HiringResults />
      </Later>
      <WhyAra />
      <HiringFlow spacing="beforeLine" />
      <div className="border-t border-line">
        <EngagementComparison highlight="none" spacing="betweenLines" />
      </div>
      <div className="border-t border-line">
        <Faq
          scene="pinboard"
          spacing="afterLine"
          items={staffingFaqs}
          title={
            <>
              Staffing Questions, <em>Answered.</em>
            </>
          }
        />
      </div>
      <ClosingCta
        defaultInterest="hiring"
        title="Tell Us About the Role You Need to Fill."
        intro="Share a Few Details and Our Team Will Call You Back with a Shortlist Plan and Timeline."
      />
    </>
  );
}
