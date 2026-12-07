import { testimonials, type Testimonial } from '@/content/testimonials';
import { Container } from '@/components/ui/Section';
import { StoriesBoard } from '@/components/home/StoriesBoard';

/** A track needs this many stories of its own before its row shows only them, so no card is on screen twice. */
const OWN_ROW_MIN = 8;
/** A topped-up row: the track's own stories first, then other students' stories, this many in all. */
const MIXED_ROW = 10;

/**
 * Student stories under the alumni logo strip on the Training & Placement pages: one moving row of the About Us
 * cards under a title in the strip's style. With `trackName`, `items` are that
 * track's stories (the page's own course first): a track with enough of them gets its own title ("What Our
 * ServiceNow Students Say"); a smaller one is topped up with other stories under the general title.
 */
export function StoryCards({ items, trackName }: { items: Testimonial[]; trackName?: string }) {
  const ownOnly = Boolean(trackName) && items.length >= OWN_ROW_MIN;
  const row =
    !trackName || ownOnly
      ? items
      : [...items, ...testimonials.filter((story) => !items.includes(story))].slice(
          0,
          Math.max(MIXED_ROW, items.length),
        );
  if (!row.length) return null;
  const title = ownOnly ? `What Our ${trackName} Students Say` : 'What Our Students Say';

  return (
    <section aria-labelledby="story-cards-title" className="mt-16 sm:mt-20">
      <Container>
        <h2
          id="story-cards-title"
          className="flex items-center gap-3 text-center font-mono text-[12px] uppercase tracking-[0.12em] text-muted sm:gap-4 sm:tracking-[0.2em]"
        >
          {/* Long track names wrap on phones; the lines keep a little length either side. */}
          <span aria-hidden className="title-line h-px min-w-5 flex-1 origin-right bg-text/15" />
          <span className="text-balance">{title}</span>
          <span aria-hidden className="title-line h-px min-w-5 flex-1 origin-left bg-text/15" />
        </h2>
      </Container>

      <StoriesBoard items={row} single />
    </section>
  );
}
