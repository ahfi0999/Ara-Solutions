import { Container, SectionHeading, sectionSpace, type SectionSpace } from '@/components/ui/Section';
import { cn } from '@/lib/cn';
import { MediaBackground } from '@/components/motion/MediaBackground';
import { WhyAraBento } from '@/components/home/WhyAraBento';

/** Why companies choose ARA: the four pillars from ARA's pitch deck, plus reach and after-joining support. */
export function WhyAra({
  spacing = 'normal',
}: {
  /** Space above and below: less on a side where another light section meets it (see sectionSpace). */
  spacing?: SectionSpace;
}) {
  return (
    <section
      id="why-ara"
      className={cn('relative isolate overflow-hidden bg-ink text-white', sectionSpace(spacing))}
    >
      <MediaBackground
        video="/videos/why-meeting.mp4"
        mobileVideo="/videos/why-meeting-mobile.mp4"
        poster="/videos/why-meeting.jpg"
        alt="Business team in a boardroom meeting"
        overlayClassName="bg-ink/80"
      />
      <div aria-hidden className="grid-lines absolute inset-0" />
      <Container className="relative">
        <SectionHeading
          tone="dark"
          eyebrow="Why ARA Solutions"
          title={
            <>
              Our Pillars. <em>Your Hiring Advantage.</em>
            </>
          }
          intro="Founded in 2022 by Industry Veterans, We Connect Elite Talent and Technology to Accelerate Enterprise Growth. Four Pillars Tackle the Barriers That Slow Hiring Down."
        />

        <WhyAraBento />

        <p className="mt-12 text-center font-mono text-[12px] uppercase tracking-[0.2em] text-white/50">
          Qualified Talent · Faster Hiring · Stronger Teams
        </p>
      </Container>
    </section>
  );
}
