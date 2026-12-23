import type { ReactNode } from 'react';
import { Clock, Mail, MessageCircle, Phone } from 'lucide-react';
import { site, staffingLine, trainingLine, whatsappLink } from '@/content/site';
import { cn } from '@/lib/cn';
import { Container, sectionSpace, type SectionSpace } from '@/components/ui/Section';
import { EnquiryForm } from '@/components/enquiry/EnquiryForm';
import { MediaBackground } from '@/components/motion/MediaBackground';

/** Final call to action with the full enquiry form and direct contact options. */
export function ClosingCta({
  title = "Let's Talk About What You Need.",
  intro = 'Hiring for Your Team or Starting Your Tech Career? Share a Few Details and Our Team Will Call You Back.',
  defaultInterest,
  line = 'staffing',
  actions,
  email = false,
  spacing = 'normal',
}: {
  title?: string;
  intro?: string;
  defaultInterest?: string;
  /** Which phone line to show: the training line on Training & Placement pages, the main line elsewhere. */
  line?: 'staffing' | 'training';
  /** Buttons under the intro (the About page's "Hire Talent" and "Find the Right Course"). */
  actions?: ReactNode;
  /** Also list the email address with the phone and WhatsApp. */
  email?: boolean;
  /** Space above and below: less on a side where another light section meets it (see sectionSpace). */
  spacing?: SectionSpace;
}) {
  const contact = line === 'training' ? trainingLine : staffingLine;
  const message =
    line === 'training'
      ? "Hi ARA Solutions, I'd like to know more about your programs."
      : "Hi ARA Solutions, I'd like to talk to your team.";
  return (
    <section
      id="enquire"
      className={cn('aurora relative isolate overflow-hidden text-white', sectionSpace(spacing))}
    >
      <MediaBackground
        video="/videos/cta-handshake.mp4"
        mobileVideo="/videos/cta-handshake-mobile.mp4"
        poster="/videos/cta-handshake.jpg"
        alt="Candidate and employer shaking hands"
        overlayClassName="bg-gradient-to-r from-ink/85 via-ink/80 to-ink/70"
      />
      <div aria-hidden className="grid-lines absolute inset-0 -z-10" />
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16">
        <div>
          <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-brand-300">Get in Touch</p>
          <h2 className="mt-4 text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-5xl">
            {title}
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/65">{intro}</p>
          {actions}
          <ul className="mt-10 space-y-4">
            <li>
              <a href={contact.phoneHref} className="group flex items-center gap-4">
                <span className="flex size-11 items-center justify-center rounded-full bg-white/[0.07] text-white transition-colors group-hover:bg-white group-hover:text-ink">
                  <Phone aria-hidden className="size-5" />
                </span>
                <span>
                  <span className="block text-sm text-white/50">Call Us</span>{' '}
                  <span className="text-lg font-medium">{contact.phone}</span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={whatsappLink(message, contact.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4"
              >
                <span className="flex size-11 items-center justify-center rounded-full bg-[#1faa53]/20 text-[#5ee08c] transition-colors group-hover:bg-[#1faa53] group-hover:text-white">
                  <MessageCircle aria-hidden className="size-5" />
                </span>
                <span>
                  <span className="block text-sm text-white/50">WhatsApp</span>{' '}
                  <span className="text-lg font-medium">Chat with Our Team</span>
                </span>
              </a>
            </li>
            {email && (
              <li>
                <a href={`mailto:${site.email}`} className="group flex items-center gap-4">
                  <span className="flex size-11 items-center justify-center rounded-full bg-white/[0.07] text-white transition-colors group-hover:bg-white group-hover:text-ink">
                    <Mail aria-hidden className="size-5" />
                  </span>
                  <span>
                    <span className="block text-sm text-white/50">Email</span>{' '}
                    <span className="text-lg font-medium">{site.email}</span>
                  </span>
                </a>
              </li>
            )}
            <li className="flex items-center gap-4 text-white/60">
              <span className="flex size-11 items-center justify-center rounded-full bg-white/[0.07]">
                <Clock aria-hidden className="size-5" />
              </span>
              Our Team Will Get Back to You on the Number You Share.
            </li>
          </ul>
        </div>

        <div className="rounded-3xl bg-paper p-6 text-text shadow-lift sm:p-9">
          <h3 className="text-xl font-semibold tracking-tight">Request a Callback</h3>
          <p className="mt-1 text-sm text-muted">Takes Less Than a Minute.</p>
          <div className="mt-6">
            <EnquiryForm defaultInterest={defaultInterest} />
          </div>
        </div>
      </Container>
    </section>
  );
}
