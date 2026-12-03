import { Mail } from 'lucide-react';
import { sampleTestimonials, testimonials, type Testimonial } from '@/content/testimonials';
import { site } from '@/content/site';
import { Container, SectionHeading } from '@/components/ui/Section';
import { StoriesBoard } from '@/components/home/StoriesBoard';

/** Real stories on the live site. The local dev server shows samples while there are none. */
function shown(): { items: Testimonial[]; sample: boolean } {
  if (testimonials.length) return { items: testimonials, sample: false };
  if (process.env.NODE_ENV === 'development') return { items: sampleTestimonials, sample: true };
  return { items: [], sample: false };
}

/**
 * Student stories (client's design, 3 Dec 2026): two rows of small cards scrolling in
 * opposite directions (or every story in a grid), and an invitation to share a story. Renders nothing until real
 * stories are added.
 */
export function Testimonials() {
  const { items } = shown();
  if (!items.length) return null;

  return (
    <section id="student-stories" className="overflow-hidden border-t border-line py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Student Stories"
          title={
            <>
              What Our Students <em>Say</em>
            </>
          }
          intro="In Their Own Words, Shared with Their Permission: What They Learned at ARA Solutions and How the Training Felt."
        />
      </Container>

      <StoriesBoard items={items} />

      <Container>
        <aside
          aria-labelledby="share-story-title"
          className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-line bg-paper p-7 sm:flex-row sm:items-center sm:p-9"
        >
          <div>
            <h3 id="share-story-title" className="text-xl font-semibold tracking-tight sm:text-2xl">
              Studied with ARA? Share Your Story
            </h3>
            <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">
              Tell Us About Your Course and Your Experience. We Publish a Story Only After You Approve the
              Exact Wording.
            </p>
          </div>
          <a
            href={`${site.emailHref}?subject=${encodeURIComponent('My ARA Solutions Story')}`}
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-brand px-5 text-[15px] font-semibold text-white transition-colors hover:bg-brand-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <Mail aria-hidden className="size-4" /> Send Your Story
          </a>
        </aside>
      </Container>
    </section>
  );
}
