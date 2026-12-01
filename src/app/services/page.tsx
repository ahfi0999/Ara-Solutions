import type { Metadata } from 'next';
import { hiringFaqs } from '@/content/home';
import { seoFor } from '@/content/seo';
import { PageHero } from '@/components/ui/PageHero';
import { Container, SectionHeading } from '@/components/ui/Section';
import { ButtonLink } from '@/components/ui/Button';
import { EnquiryButton } from '@/components/enquiry/EnquiryProvider';
import { EngagementComparison, ServiceCards } from '@/components/services/ServiceSections';
import { RoleGroups } from '@/components/home/HomeSections';
import { Clientele } from '@/components/home/Clientele';
import { WhyAra } from '@/components/home/WhyAra';
import { HiringFlow } from '@/components/home/HiringFlow';
import { Faq } from '@/components/home/Faq';
import { ClosingCta } from '@/components/home/ClosingCta';

export const metadata: Metadata = {
  ...seoFor('/services/'),
  alternates: { canonical: '/services/' },
};

/** Staffing overview: what ARA provides for businesses, why, how it hires and who it has hired for. */
export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Staffing services"
        title={
          <>
            The Right People, <em>Hired the Right Way.</em>
          </>
        }
        intro="IT and Non-IT Hiring for Growing Companies: Contract, Permanent, Outsourced and International. Profiles from Our Own Database in 2 to 4 Hours, Open-Market Candidates Fully Assessed Within 48 Hours."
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

      <section className="py-20 sm:py-28">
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
          <RoleGroups className="mt-20 border-t border-line pt-14" />
        </Container>
      </section>

      <Clientele alumni={false} className="border-t border-line" />
      <WhyAra />
      <HiringFlow />
      <EngagementComparison highlight="none" />
      <Faq
        items={hiringFaqs}
        title={
          <>
            Hiring Questions, <em>Answered.</em>
          </>
        }
      />
      <ClosingCta
        defaultInterest="hiring"
        title="Tell Us About the Role You Need to Fill."
        intro="Share a Few Details and Our Team Will Call You Back with a Shortlist Plan and Timeline."
      />
    </>
  );
}
