'use client';

/**
 * Motion for the course pages' long body (syllabus, tools, projects, careers): headings that rise out of a
 * mask, items that rise or pop in as they scroll into view, a syllabus timeline that fills as you read, and a
 * career path that draws itself. Reveals play on every visit (scrolling down or back up). Everything shows as
 * plain, still content for visitors who turn off animations.
 */
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { PartyPopper } from 'lucide-react';
import { cn } from '@/lib/cn';
import { EASE, revealTo, useReducedMotionSafe, useReplayInView } from '@/components/motion/primitives';
import { Confetti } from '@/components/motion/Confetti';
import { PathWalker } from '@/components/motion/PathWalker';
import type { WalkerMode } from '@/components/motion/KidFigure';
import { CANDIDATE_FORMS, CandidateFigure, FormSparkle } from '@/components/motion/CandidateFigure';

const VIEW = { margin: '0px 0px -8% 0px' } as const;

/** A section's eyebrow and heading: the eyebrow's line draws in, then the heading rises out of a mask. */
export function BlockHeading({ id, eyebrow, title }: { id: string; eyebrow: string; title: string }) {
  const reduce = useReducedMotionSafe();
  const ref = useRef<HTMLParagraphElement>(null);
  const shown = useReplayInView(ref, VIEW);
  const headingClass = 'text-3xl font-semibold tracking-[-0.03em] sm:text-4xl';
  if (reduce) {
    return (
      <>
        <p className="flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.18em] text-brand">
          <span aria-hidden className="h-px w-6 bg-brand/70" />
          {eyebrow}
        </p>
        <h2 id={`${id}-title`} className={cn('mt-3', headingClass)}>
          {title}
        </h2>
      </>
    );
  }
  return (
    <>
      <p
        ref={ref}
        className="flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.18em] text-brand"
      >
        <motion.span
          aria-hidden
          className="h-px w-6 origin-left bg-brand/70"
          initial={{ scaleX: 0 }}
          animate={revealTo(shown, { scaleX: 0 }, { scaleX: 1 })}
          transition={{ duration: 0.7, ease: EASE }}
        />
        <motion.span
          initial={{ opacity: 0, x: -8 }}
          animate={revealTo(shown, { opacity: 0, x: -8 }, { opacity: 1, x: 0 })}
          transition={{ duration: 0.6, ease: EASE, delay: 0.15 }}
        >
          {eyebrow}
        </motion.span>
      </p>
      <div className="mt-3 overflow-hidden pb-1.5">
        <motion.h2
          id={`${id}-title`}
          className={headingClass}
          initial={{ y: '65%', opacity: 0 }}
          animate={revealTo(shown, { y: '65%', opacity: 0 }, { y: '0%', opacity: 1 })}
          transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
        >
          {title}
        </motion.h2>
      </div>
    </>
  );
}

/**
 * One item of a list, card grid or table that rises (or, with `pop`, pops) into view; items of a row follow
 * each other by `index`. `hover` lifts it a little under the cursor.
 */
export function Item({
  children,
  className,
  index = 0,
  pop = false,
  hover = false,
  as = 'li',
}: {
  children: ReactNode;
  className?: string;
  index?: number;
  pop?: boolean;
  hover?: boolean;
  as?: 'li' | 'div' | 'tr';
}) {
  const reduce = useReducedMotionSafe();
  const ref = useRef<HTMLLIElement>(null);
  const shown = useReplayInView(ref, VIEW);
  if (reduce) {
    const Static = as;
    return <Static className={className}>{children}</Static>;
  }
  const Moving = motion[as];
  const start = pop ? { opacity: 0, scale: 0.88, y: 8 } : { opacity: 0, y: 18 };
  return (
    <Moving
      ref={ref as never}
      className={className}
      initial={start}
      animate={revealTo(shown, start, { opacity: 1, scale: 1, y: 0 })}
      whileHover={hover ? { y: -4, transition: { duration: 0.25, ease: EASE } } : undefined}
      transition={{ duration: pop ? 0.45 : 0.65, ease: EASE, delay: (index % 6) * (pop ? 0.035 : 0.07) }}
    >
      {children}
    </Moving>
  );
}

/** Where the syllabus line starts: level with the first module's dot. */
const LINE_TOP = 32;

/**
 * The syllabus timeline: a line down the left of the modules that fills as the reader scrolls through them,
 * ending at a finish marker under the last module. A candidate walks down the line at the tip of the fill and
 * changes look at every module it passes (backpack, glasses, book, headset, laptop bag, medal, blazer,
 * briefcase; courses with more modules than looks change every few modules). At the finish confetti bursts
 * (again after the reader scrolls back up and down), the marker turns green, the "Course Complete" card lights up and the candidate, now wearing a crown,
 * sets the briefcase down and waves. The modules list goes inside; each module carries a `RailDot`. With
 * animations off, everything shows in its finished state.
 */
export function ModuleRail({ children, total }: { children: ReactNode; total: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const finishRef = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 65%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  // The line runs from the first dot to the top of the finish marker, whatever height the modules have
  // (opening one changes it). `stops` are the module dots, measured down the line.
  const [length, setLength] = useState(0);
  const lengthValue = useMotionValue(0);
  const stops = useRef<number[]>([]);
  useEffect(() => {
    const box = ref.current;
    const finish = finishRef.current;
    if (!box || !finish) return;
    const update = () => {
      const b = box.getBoundingClientRect();
      const next = Math.max(0, finish.getBoundingClientRect().top - b.top - LINE_TOP);
      stops.current = [...box.querySelectorAll('[data-rail-dot]')].map((dot) => {
        const d = dot.getBoundingClientRect();
        return d.top + d.height / 2 - b.top - LINE_TOP;
      });
      setLength(next);
      lengthValue.set(next);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(box);
    return () => observer.disconnect();
  }, [lengthValue]);
  const tipY = useTransform(
    [progress, lengthValue],
    ([p, l]) => LINE_TOP + Math.min(1, Math.max(0, p as number)) * (l as number),
  );

  // Walking while the page scrolls, standing still when it stops; a new look at every module passed.
  const [mode, setMode] = useState<WalkerMode>('still');
  const [step, setStep] = useState(0);
  const [atEnd, setAtEnd] = useState(false);
  const modeRef = useRef<WalkerMode>('still');
  const stopTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const setWalker = useCallback((next: WalkerMode) => {
    if (modeRef.current === next) return;
    modeRef.current = next;
    setMode(next);
  }, []);

  // Celebrate when the line reaches the finish (once per trip down the syllabus).
  const [arrived, setArrived] = useState(false);
  const [burst, setBurst] = useState(false);
  const arrivedRef = useRef(false);
  const arrive = useCallback(() => {
    if (arrivedRef.current) return;
    arrivedRef.current = true;
    setArrived(true);
    setBurst(true);
    clearTimeout(stopTimer.current);
    setWalker('waving');
    stopTimer.current = setTimeout(() => setWalker('still'), 2600);
  }, [setWalker]);

  useMotionValueEvent(progress, 'change', (value) => {
    // Back up the syllabus: reset the finish so it celebrates again on the way down.
    if (value < 0.9 && arrivedRef.current) {
      arrivedRef.current = false;
      setArrived(false);
    }
    const tip = Math.min(1, Math.max(0, value)) * lengthValue.get();
    const passed = stops.current.filter((stop) => stop <= tip + 2).length;
    const dots = Math.max(1, stops.current.length);
    setStep(Math.min(CANDIDATE_FORMS - 1, Math.floor((Math.max(0, passed - 1) * CANDIDATE_FORMS) / dots)));
    setAtEnd(value >= 0.985);
    if (value >= 0.985) {
      arrive();
      return;
    }
    if (modeRef.current === 'waving') return;
    setWalker('walking');
    clearTimeout(stopTimer.current);
    stopTimer.current = setTimeout(() => setWalker('still'), 160);
  });
  // Page opened (or restored) already past the syllabus.
  useEffect(() => {
    if (scrollYProgress.get() < 0.985) return;
    setAtEnd(true);
    arrive();
  }, [arrive, scrollYProgress]);
  useEffect(() => {
    if (!burst) return;
    const timer = setTimeout(() => setBurst(false), 2000);
    return () => clearTimeout(timer);
  }, [burst]);
  useEffect(() => () => clearTimeout(stopTimer.current), []);

  const finished = reduce || arrived;
  const form = reduce || (arrived && atEnd) ? CANDIDATE_FORMS : step;
  const line = { top: LINE_TOP, height: length };
  return (
    <div ref={ref} className="relative">
      <span
        aria-hidden
        style={line}
        className="absolute left-[11px] w-0.5 rounded-full bg-line sm:left-[15px]"
      />
      <motion.span
        aria-hidden
        className="absolute left-[11px] w-0.5 origin-top rounded-full bg-gradient-to-b from-brand to-brand-300 sm:left-[15px]"
        style={reduce ? line : { ...line, scaleY: progress }}
      />
      {/* The candidate, standing on the tip of the line. */}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute left-3 top-0 z-20 block sm:left-4"
        style={{ y: reduce ? LINE_TOP + length : tipY }}
      >
        {/* Feet on the tip, centred on the line. Keyed by the look, so each change pops in with sparkles. */}
        <span className="absolute bottom-0 left-0 block -translate-x-1/2">
          <span key={form} className={cn('block origin-bottom', form > 0 && !reduce && 'form-pop')}>
            <CandidateFigure
              form={form}
              mode={reduce ? 'still' : mode}
              className="h-[46px] w-[29px] sm:h-[57px] sm:w-9"
            />
          </span>
          {form > 0 && !reduce && <FormSparkle key={`sparkle-${form}`} />}
        </span>
      </motion.span>

      {children}

      {/* The finish line. */}
      <div className="relative mt-3 pl-9 sm:pl-12">
        <span ref={finishRef} className="absolute -left-0.5 top-5 z-10 size-7 sm:left-0.5">
          <span className="absolute inset-0 flex items-center justify-center rounded-full border border-line bg-paper text-faint shadow-soft">
            <PartyPopper aria-hidden className="size-3.5" />
          </span>
          <motion.span
            aria-hidden
            initial={reduce ? false : { scale: 0 }}
            animate={{ scale: finished ? 1 : 0 }}
            transition={{ type: 'spring', stiffness: 380, damping: 15 }}
            className="absolute inset-0 flex items-center justify-center rounded-full bg-emerald-500 text-white shadow-[0_0_0_5px_rgb(16_185_129/0.18)]"
          >
            <PartyPopper className="size-3.5" />
          </motion.span>
          {burst && !reduce && <Confetti />}
        </span>
        <motion.div
          initial={reduce ? false : { opacity: 0.5, y: 8 }}
          animate={finished ? { opacity: 1, y: 0, scale: [1, 1.02, 1] } : { opacity: 0.5, y: 8 }}
          transition={{ duration: 0.6, ease: EASE }}
          className={cn(
            'rounded-2xl border p-5 transition-colors duration-500 sm:p-6',
            finished ? 'border-emerald-500/30 bg-emerald-50' : 'border-line bg-paper',
          )}
        >
          <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-emerald-700">
            {total} of {total} Modules
          </p>
          <p className="mt-1 text-[17px] font-semibold tracking-tight">Course Complete!</p>
          <p className="mt-0.5 text-sm text-muted">Next Up: Mock Interviews and Placement Assistance.</p>
        </motion.div>
      </div>
    </div>
  );
}

/** A module's dot on the syllabus timeline: it fills in when the module scrolls into the middle of the screen. */
export function RailDot() {
  const reduce = useReducedMotionSafe();
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useReplayInView(ref, { margin: '0px 0px -40% 0px' });
  return (
    <span
      ref={ref}
      aria-hidden
      data-rail-dot
      className="absolute -left-[31px] top-[25px] flex size-3.5 items-center justify-center rounded-full border-2 border-brand/40 bg-paper sm:-left-[41px] sm:top-[29px]"
    >
      {reduce ? (
        <span className="size-1.5 rounded-full bg-brand" />
      ) : (
        <motion.span
          className="size-1.5 rounded-full bg-brand"
          initial={{ scale: 0 }}
          animate={revealTo(shown, { scale: 0 }, { scale: 1 })}
          transition={{ type: 'spring', stiffness: 420, damping: 18 }}
        />
      )}
    </span>
  );
}

/** The career path's track above its steps: the line draws from the first step to the last, dot by dot. */
export function PathTrack({ steps, dotClass }: { steps: number; dotClass: string }) {
  const reduce = useReducedMotionSafe();
  const ref = useRef<HTMLDivElement>(null);
  const shown = useReplayInView(ref, VIEW);
  const centres = Array.from({ length: steps }, (_, index) => ((index + 0.5) / steps) * 100);
  return (
    // The top margin (it takes the place of the wrapper's own) leaves room for the candidate standing on the
    // first dot, clear of the heading above.
    <div ref={ref} aria-hidden className="relative mb-4 mt-14 hidden h-4 sm:block">
      <span
        className="absolute top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-line"
        style={{ left: `${centres[0]}%`, right: `${100 - centres[centres.length - 1]}%` }}
      />
      <motion.span
        className="absolute top-1/2 h-0.5 origin-left -translate-y-1/2 rounded-full bg-gradient-to-r from-brand to-brand-300"
        style={{ left: `${centres[0]}%`, right: `${100 - centres[centres.length - 1]}%` }}
        initial={reduce ? false : { scaleX: 0 }}
        animate={reduce ? { scaleX: 1, transition: { duration: 0 } } : revealTo(shown, { scaleX: 0 }, { scaleX: 1 })}
        transition={{ duration: 1.4, ease: EASE, delay: 0.2 }}
      />
      {centres.map((left, index) => (
        <motion.span
          key={left}
          className={cn(
            'absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full ring-4 ring-canvas',
            dotClass,
          )}
          style={{ left: `${left}%` }}
          initial={reduce ? false : { scale: 0 }}
          animate={reduce ? { scale: 1, transition: { duration: 0 } } : revealTo(shown, { scale: 0 }, { scale: 1 })}
          transition={{
            type: 'spring',
            stiffness: 380,
            damping: 16,
            delay: 0.2 + (index / Math.max(1, steps - 1)) * 1.2,
          }}
        />
      ))}
      {/* Our candidate walks the line and hops onto each dot (wide screens only, like the line). */}
      <PathWalker
        steps={steps}
        perch={8}
        hop={16}
        className="absolute top-1/2 h-0.5 -translate-y-1/2"
        style={{ left: `${centres[0]}%`, right: `${100 - centres[centres.length - 1]}%` }}
      />
    </div>
  );
}
