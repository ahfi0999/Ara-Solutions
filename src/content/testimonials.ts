/**
 * Testimonials: what hiring clients and learners say about ARA Solutions.
 *
 * Real testimonials only. Each one needs the person's written permission to be shown on the website, and the
 * words must be their own (spelling fixes are fine). Never invent a testimonial, a name or a rating.
 *
 * While `testimonials` is empty the section is hidden on the live site. The local dev server shows
 * `sampleTestimonials` instead, marked "Sample", so the design can be checked.
 */

export type Testimonial = {
  /** The person's words. */
  quote: string;
  name: string;
  /** Who they are: the course they took and where they work now, or their role and company. */
  detail: string;
  /** A hiring client or a learner. */
  group: 'client' | 'learner';
  /** Optional photo in public/images/testimonials/, used only with permission. */
  photo?: string;
};

export const testimonials: Testimonial[] = [];

/** Design preview only: shown by the local dev server, never on the live site. */
export const sampleTestimonials: Testimonial[] = [
  {
    quote:
      'Sample text. A learner describes the course in their own words: the projects they built, the interview preparation, and how they found their first role.',
    name: 'Sample learner',
    detail: 'Course taken, and where they work now',
    group: 'learner',
  },
  {
    quote:
      'Sample text. A hiring client says how quickly ARA Solutions found the right people and how the candidates performed once they joined the team.',
    name: 'Sample client',
    detail: 'Role, company',
    group: 'client',
  },
  {
    quote:
      'Sample text. A second learner talks about the trainers, the live classes and the support they had while preparing for interviews.',
    name: 'Sample learner',
    detail: 'Course taken, and where they work now',
    group: 'learner',
  },
];
