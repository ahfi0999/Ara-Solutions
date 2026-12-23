'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useMotionValueEvent, useScroll, useSpring } from 'motion/react';
import { Check, PartyPopper } from 'lucide-react';
import { journey, journeyFinale } from '@/content/home';
import { cn } from '@/lib/cn';
import { Container, SectionHeading, sectionSpace, type SectionSpace } from '@/components/ui/Section';
import { EnquiryButton } from '@/components/enquiry/EnquiryProvider';
import { revealTo, useReducedMotionSafe, useReplayInView } from '@/components/motion/primitives';
import { Confetti } from '@/components/motion/Confetti';

/**
 * Learner journey with a progress line that fills as you scroll; each step gets a tick as the line
 * reaches it. The line ends at a finish line: when it gets there the marker turns green, confetti
 * bursts and an offer letter gets its "Offer accepted" stamp (again on every trip down the section). `eyebrow`, `id` and `children`
 * (shown under the heading) let other pages reuse it.
 */
export function Journey({
  eyebrow = 'How It Works',
  id = 'journey',
  spacing = 'normal',
  children,
}: {
  eyebrow?: string;
  id?: string;
  /** Space above and below: less on a side where another light section meets it (see sectionSpace). */
  spacing?: SectionSpace;
  children?: ReactNode;
}) {
  const listRef = useRef<HTMLOListElement>(null);
  const finaleRef = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 60%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  // The line stops at the finish-line marker (20px into the last item), whatever height its card has.
  const [lineBottom, setLineBottom] = useState<number>();
  useEffect(() => {
    const finale = finaleRef.current;
    if (!finale) return;
    const update = () => setLineBottom(finale.offsetHeight - 20);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(finale);
    return () => observer.disconnect();
  }, []);

  // Celebrate when the drawn line reaches the finish line; scrolling back up resets it for the next trip.
  const [arrived, setArrived] = useState(false);
  const [burst, setBurst] = useState(false);
  const arrivedRef = useRef(false);
  const arrive = useCallback(() => {
    if (arrivedRef.current) return;
    arrivedRef.current = true;
    setArrived(true);
    setBurst(true);
  }, []);
  useMotionValueEvent(progress, 'change', (value) => {
    if (value >= 0.98) arrive();
    else if (value < 0.9 && arrivedRef.current) {
      arrivedRef.current = false;
      setArrived(false);
    }
  });
  // Page opened (or restored) already past the section.
  useEffect(() => {
    if (scrollYProgress.get() >= 0.98) arrive();
  }, [arrive, scrollYProgress]);
  useEffect(() => {
    if (!burst) return;
    const timer = setTimeout(() => setBurst(false), 2000);
    return () => clearTimeout(timer);
  }, [burst]);
  const finished = reduce || arrived;
  const lineStyle = lineBottom === undefined ? undefined : { bottom: lineBottom };

  return (
    <section id={id} className={cn('overflow-x-clip', sectionSpace(spacing))}>
      <Container className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            align="left"
            eyebrow={eyebrow}
            title={
              <>
                From Your First Call to <em>Your First Offer.</em>
              </>
            }
            intro="A Clear, Supported Path. You Always Know What Comes Next and Who to Ask."
          />
          {children}
          <EnquiryButton className="mt-8" arrow>
            Start with Step One
          </EnquiryButton>
        </div>

        <ol ref={listRef} className="relative">
          <span aria-hidden style={lineStyle} className="absolute bottom-6 left-[19px] top-6 w-px bg-line" />
          <motion.span
            aria-hidden
            style={{ ...lineStyle, scaleY: reduce ? 1 : progress }}
            className="absolute bottom-6 left-[19px] top-6 w-px origin-top bg-brand"
          />
          {journey.map((step, index) => (
            <li key={step.title} className="relative flex gap-6 pb-12">
              <span className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border border-line bg-paper font-mono text-sm font-medium text-text shadow-soft">
                {String(index + 1).padStart(2, '0')}
                <StepTick reduce={reduce} />
              </span>
              <div className="pt-1.5">
                <h3 className="text-xl font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-2 max-w-md leading-relaxed text-muted">{step.text}</p>
              </div>
            </li>
          ))}

          {/* The finish line: the goal every step works towards. */}
          <li ref={finaleRef} className="relative flex gap-6">
            <span className="relative z-10 size-10 shrink-0">
              <span className="absolute inset-0 flex items-center justify-center rounded-full border border-line bg-paper text-faint shadow-soft">
                <PartyPopper aria-hidden className="size-[18px]" />
              </span>
              <motion.span
                aria-hidden
                initial={reduce ? false : { scale: 0 }}
                animate={{ scale: finished ? 1 : 0 }}
                transition={{ type: 'spring', stiffness: 380, damping: 15 }}
                className="absolute inset-0 flex items-center justify-center rounded-full bg-emerald-500 text-white shadow-[0_0_0_6px_rgb(16_185_129/0.18)]"
              >
                <PartyPopper className="size-[18px]" />
              </motion.span>
              {burst && !reduce && <Confetti />}
            </span>
            <motion.div
              initial={reduce ? false : { opacity: 0.45, y: 14 }}
              animate={finished ? { opacity: 1, y: 0 } : { opacity: 0.45, y: 14 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                'relative -mt-1 min-w-0 flex-1 rounded-2xl border bg-paper p-5 transition-[border-color,box-shadow] duration-700 sm:p-6',
                finished ? 'border-emerald-500/30 shadow-lift' : 'border-line shadow-soft',
              )}
            >
              <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-3">
                <p className="text-[12px] font-semibold uppercase tracking-wider text-muted">
                  {journeyFinale.label}
                </p>
                <motion.span
                  initial={reduce ? false : { opacity: 0, scale: 2, rotate: -20 }}
                  animate={
                    finished ? { opacity: 1, scale: 1, rotate: -6 } : { opacity: 0, scale: 2, rotate: -20 }
                  }
                  transition={{ delay: reduce ? 0 : 0.45, type: 'spring', stiffness: 400, damping: 16 }}
                  className="inline-flex shrink-0 origin-right items-center gap-1 rounded-md border-2 border-emerald-500 px-2 py-0.5 text-[12px] font-bold uppercase tracking-wider text-emerald-600"
                >
                  {journeyFinale.stamp} <Check aria-hidden className="size-3.5" strokeWidth={3.5} />
                </motion.span>
              </div>
              <h3 className="mt-4 text-xl font-semibold tracking-tight">{journeyFinale.title}</h3>
              <p className="mt-2 max-w-md leading-relaxed text-muted">{journeyFinale.text}</p>
            </motion.div>
          </li>
        </ol>
      </Container>
    </section>
  );
}

/** A step's tick: pops in as the progress line reaches the step, every time the visitor scrolls past it. */
function StepTick({ reduce }: { reduce: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useReplayInView(ref, { margin: '0px 0px -42% 0px' });
  const start = { scale: 0, rotate: -40 };
  return (
    <span ref={ref} aria-hidden className="pointer-events-none absolute inset-0">
      <motion.span
        initial={reduce ? false : start}
        animate={
          reduce
            ? { scale: 1, rotate: 0, transition: { duration: 0 } }
            : revealTo(shown, start, { scale: 1, rotate: 0 })
        }
        transition={{ type: 'spring', stiffness: 420, damping: 16 }}
        className="absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full bg-emerald-500 text-white ring-2 ring-paper"
      >
        <Check className="size-3" strokeWidth={3} />
      </motion.span>
    </span>
  );
}
