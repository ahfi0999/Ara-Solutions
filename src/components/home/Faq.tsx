import { Plus } from 'lucide-react';
import { Container, SectionHeading, sectionSpace, type SectionSpace } from '@/components/ui/Section';
import { LinkedText } from '@/components/ui/LinkedText';
import { FaqClassroom } from '@/components/home/FaqClassroom';

/** Accessible FAQ built on native <details>, so it works without JavaScript. */
export function FaqList({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, index) => (
        <details key={item.q} className="group" open={index === 0}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left text-lg font-medium tracking-tight [&::-webkit-details-marker]:hidden">
            {item.q}
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-line transition-all duration-300 group-open:rotate-45 group-open:border-brand group-open:bg-brand group-open:text-white">
              <Plus aria-hidden className="size-4" />
            </span>
          </summary>
          <p className="-mt-2 pb-6 pr-12 leading-relaxed text-muted">
            <LinkedText>{item.a}</LinkedText>
          </p>
        </details>
      ))}
    </div>
  );
}

/**
 * FAQ section. `classroom`: the questions beside a chalkboard where a teacher shows each answer;
 * `scene="pinboard"`: beside a recruiter's pinboard instead (FaqClassroom).
 */
export function Faq({
  items,
  title,
  classroom = false,
  scene,
  spacing = 'normal',
}: {
  items: readonly { q: string; a: string }[];
  title?: React.ReactNode;
  classroom?: boolean;
  scene?: 'chalkboard' | 'pinboard';
  /** Space above and below: less on a side where another light section meets it (see sectionSpace). */
  spacing?: SectionSpace;
}) {
  const board = scene ?? (classroom ? 'chalkboard' : undefined);
  const heading = (
    <SectionHeading
      align={board ? 'center' : 'left'}
      eyebrow="FAQ"
      title={
        title ?? (
          <>
            Questions, <em>Answered.</em>
          </>
        )
      }
      intro="Can't Find What You're Looking for? Call or WhatsApp Us and We'll Help."
    />
  );
  if (board) {
    return (
      <section id="faq" className={sectionSpace(spacing)}>
        <Container>
          {heading}
          <div className="mt-12">
            <FaqClassroom items={items} scene={board} />
          </div>
        </Container>
      </section>
    );
  }
  return (
    <section id="faq" className={sectionSpace(spacing)}>
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        {heading}
        <FaqList items={items} />
      </Container>
    </section>
  );
}
