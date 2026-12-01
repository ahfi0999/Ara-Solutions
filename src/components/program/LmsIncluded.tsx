import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { lmsFeatures } from '@/content/lms';
import { Container } from '@/components/ui/Section';
import { LMS_ICONS } from '@/components/program/lmsIcons';
import { Item } from '@/components/program/CourseMotion';

/** A smooth wave repeated `periods` times across `width` (so it can roll sideways without a seam). */
function wavePath(width: number, periods: number, mid: number, amp: number, closeAt?: number) {
  const step = width / periods;
  let d = `M0 ${mid}`;
  for (let i = 0; i < periods; i++) {
    const x = i * step;
    d += ` C ${x + step / 6} ${mid - amp} ${x + step / 3} ${mid - amp} ${x + step / 2} ${mid}`;
    d += ` C ${x + (step * 2) / 3} ${mid + amp} ${x + (step * 5) / 6} ${mid + amp} ${x + step} ${mid}`;
  }
  return closeAt === undefined ? d : `${d} V${closeAt} H0 Z`;
}

/** Soft waves rolling along the bottom of the strip, two layers at different speeds and directions. */
function Waves() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-20 overflow-hidden">
      <svg
        className="wave-roll absolute bottom-0 left-0 h-full w-[200%] fill-brand/[0.06]"
        viewBox="0 0 2880 80"
        preserveAspectRatio="none"
      >
        <path d={wavePath(2880, 4, 40, 22, 80)} />
      </svg>
      <svg
        className="wave-roll-slow absolute bottom-0 left-0 h-3/4 w-[200%] fill-ink/[0.05]"
        viewBox="0 0 2880 80"
        preserveAspectRatio="none"
      >
        <path d={wavePath(2880, 6, 40, 18, 80)} />
      </svg>
    </div>
  );
}

/** A short wavy line beside the heading that flows sideways. */
function WaveLine({ flip = false }: { flip?: boolean }) {
  return (
    <span
      aria-hidden
      className={`relative hidden h-3 w-12 overflow-hidden sm:block ${flip ? '-scale-x-100' : ''}`}
    >
      <svg className="wave-roll-fast absolute left-0 top-0 h-full w-[200%] text-brand/60" viewBox="0 0 96 12">
        <path
          d={wavePath(96, 4, 6, 4)}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

/**
 * A strip under each program's hero: what every program includes on the learning platform. The chips ride a
 * gentle wave one after another, a glint runs along them and each icon tingles as it passes.
 */
export function LmsIncluded() {
  return (
    <section
      aria-labelledby="lms-included"
      className="relative isolate overflow-hidden border-b border-line bg-paper pb-16 pt-9"
    >
      <Waves />
      <Container className="flex flex-col items-center text-center">
        <div className="flex items-center gap-3">
          <WaveLine />
          <h2 id="lms-included" className="text-[15px] font-semibold tracking-tight">
            Included with Every Program
          </h2>
          <WaveLine flip />
        </div>
        <ul className="mt-5 flex flex-wrap justify-center gap-2.5">
          {lmsFeatures.map((feature, index) => {
            const Icon = LMS_ICONS[feature.key];
            return (
              <Item pop hover index={index} key={feature.key} className="flex">
                <span
                  style={{ '--i': index } as React.CSSProperties}
                  className="chip-wave chip-glint inline-flex items-center gap-2 rounded-full border border-line bg-canvas px-4 py-2 text-[14px] shadow-[0_6px_16px_-10px_rgb(11_13_34/0.25)] transition-colors hover:border-brand/30"
                >
                  <Icon aria-hidden className="icon-tingle size-4 text-brand" />
                  {feature.short}
                </span>
              </Item>
            );
          })}
        </ul>
        <Link
          href="/training-placement/#learning-platform"
          className="group mt-5 inline-flex items-center gap-1.5 text-[14px] font-medium text-brand hover:text-ink"
        >
          How the Platform Works
          <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </Container>
    </section>
  );
}
