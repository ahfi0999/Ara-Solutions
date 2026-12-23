import { alumniCompanies } from '@/content/home';
import { cn } from '@/lib/cn';
import { Container, sectionSpace } from '@/components/ui/Section';
import { LogoMarquee } from '@/components/home/LogoMarquee';
import { ALUMNI_HEIGHT } from '@/components/home/Clientele';
import { StoryCards } from '@/components/home/StoryCards';
import type { Testimonial } from '@/content/testimonials';

const ALUMNI = alumniCompanies.map((company) => ({
  id: company.logo,
  name: company.name,
  src: `/logos/alumni/${company.logo}.svg`,
  height: ALUMNI_HEIGHT[company.size],
}));

/**
 * "Where our alumni work": one rolling band of logos (pauses on hover), in the same style as the
 * home page's client section, with the spotlight: each logo turns from grey to colour as it rolls through the
 * middle. The title's lines draw out from it as the strip scrolls into view (`.title-line` in globals.css).
 * Used on the Training & Placement pages. With `stories`, a moving row of student stories follows the logos.
 */
export function AlumniMarquee({
  title = 'Where Our Alumni Work',
  className,
  stories,
  storiesTrack,
}: {
  title?: string;
  className?: string;
  stories?: Testimonial[];
  /** The track's short name, e.g. "ServiceNow", when `stories` are that track's. */
  storiesTrack?: string;
}) {
  return (
    <section aria-labelledby="alumni-title" className={cn(sectionSpace(), className)}>
      <Container>
        <h2
          id="alumni-title"
          className="flex items-center gap-4 text-center font-mono text-[12px] uppercase tracking-[0.2em] text-muted"
        >
          <span aria-hidden className="title-line h-px flex-1 origin-right bg-text/15" />
          {title}
          <span aria-hidden className="title-line h-px flex-1 origin-left bg-text/15" />
        </h2>
        <div className="mt-8">
          <LogoMarquee items={ALUMNI} duration={60} label={title} spotlight />
        </div>
      </Container>
      {stories && <StoryCards items={stories} trackName={storiesTrack} />}
    </section>
  );
}
