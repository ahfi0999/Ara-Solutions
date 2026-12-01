import Image from 'next/image';
import { Quote } from 'lucide-react';
import { sampleTestimonials, testimonials, type Testimonial } from '@/content/testimonials';
import { Container, SectionHeading } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';

const GROUP_LABEL: Record<Testimonial['group'], string> = {
  client: 'Hiring Client',
  learner: 'Learner',
};

/** Real testimonials on the live site. The local dev server shows samples while there are none. */
function shown(): { items: Testimonial[]; sample: boolean } {
  if (testimonials.length) return { items: testimonials, sample: false };
  if (process.env.NODE_ENV === 'development') return { items: sampleTestimonials, sample: true };
  return { items: [], sample: false };
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join('');
}

/** What hiring clients and learners say. Renders nothing until real testimonials are added. */
export function Testimonials() {
  const { items, sample } = shown();
  if (!items.length) return null;

  return (
    <section id="testimonials" className="border-t border-line py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Testimonials"
          title={
            <>
              What Clients and Learners <em>Say</em>
            </>
          }
        />
        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <Reveal as="li" key={`${item.name}-${index}`} delay={index * 0.06}>
              <figure className="flex h-full flex-col rounded-3xl border border-line bg-paper p-7 shadow-soft">
                <div className="flex items-center justify-between gap-4">
                  <Quote aria-hidden className="size-6 text-brand" />
                  <span
                    className={
                      sample
                        ? 'rounded-full bg-brand px-3 py-1 text-[12px] font-medium text-white'
                        : 'rounded-full bg-canvas px-3 py-1 text-[12px] text-muted'
                    }
                  >
                    {sample ? 'Sample' : GROUP_LABEL[item.group]}
                  </span>
                </div>
                <blockquote className="mt-5 flex-1 text-[17px] leading-relaxed text-text/85">
                  <p>{item.quote}</p>
                </blockquote>
                <figcaption className="mt-7 flex items-center gap-3 border-t border-line pt-5">
                  {item.photo ? (
                    <Image
                      src={item.photo}
                      alt={item.name}
                      title={item.name}
                      width={88}
                      height={88}
                      className="size-11 rounded-full object-cover"
                    />
                  ) : (
                    <span
                      aria-hidden
                      className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-[14px] font-medium text-white"
                    >
                      {initials(item.name)}
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="font-medium">{item.name}</p>
                    <p className="text-[14px] leading-snug text-muted">{item.detail}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
