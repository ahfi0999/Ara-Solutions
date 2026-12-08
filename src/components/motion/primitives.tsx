'use client';

/**
 * Motion toolkit used across the site. Every component degrades to static content
 * when the visitor prefers reduced motion.
 */
import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion as usePrefersReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type HTMLMotionProps,
  type Target,
  type TargetAndTransition,
} from 'motion/react';
import {
  Children,
  Fragment,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from 'react';
import { cn } from '@/lib/cn';

export const EASE = [0.22, 1, 0.36, 1] as const;

type InViewOptions = Pick<NonNullable<Parameters<typeof useInView>[1]>, 'margin' | 'amount'>;

/**
 * Whether a scroll animation should show, every time the visitor scrolls to it (down or back up): true once
 * the element comes `margin` (or `amount`) into the window, false again only after it has left the window
 * completely. So it resets out of sight and plays again on the next visit, without fading out on screen.
 */
export function useReplayInView(
  ref: RefObject<Element | null>,
  options: InViewOptions = { margin: '0px 0px -10% 0px' },
) {
  const entered = useInView(ref, options);
  const onScreen = useInView(ref);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (entered) setShown(true);
    else if (!onScreen) setShown(false);
  }, [entered, onScreen]);
  return shown;
}

/**
 * One pair of IntersectionObservers per set of margins, shared by every replaying reveal that uses it (instead of
 * two per element). They set `attribute` on an element once it comes `margin` into the window and remove it once
 * the element has left the window completely (by `drop` px above the top, see below), straight on the element, so
 * React does not re-render anything.
 */
const replayObservers = new Map<string, { enter: IntersectionObserver; leave: IntersectionObserver }>();

function watchReplay(element: Element, attribute: string, margin: string, drop: number) {
  const key = `${attribute}|${margin}|${drop}`;
  let pair = replayObservers.get(key);
  if (!pair) {
    pair = {
      enter: new IntersectionObserver(
        (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.setAttribute(attribute, '')),
        { rootMargin: margin },
      ),
      leave: new IntersectionObserver(
        (entries) => entries.forEach((entry) => !entry.isIntersecting && entry.target.removeAttribute(attribute)),
        { rootMargin: `${drop}px 0px 0px 0px` },
      ),
    };
    replayObservers.set(key, pair);
  }
  const { enter, leave } = pair;
  enter.observe(element);
  leave.observe(element);
  return () => {
    enter.unobserve(element);
    leave.unobserve(element);
  };
}

/**
 * Like `useReplayInView`, but marks the element with `attribute` (for CSS to animate) instead of returning a
 * value, so showing and hiding never re-renders the component. `drop`: how far the hidden element sits lower than
 * its place, when the element itself moves (Reveal); it is only reset once it is more than that above the top
 * of the window, or the drop would bring its bottom edge back on screen, show it, lift it off again, and so on.
 */
export function useReplayAttribute(
  ref: RefObject<Element | null>,
  attribute: string,
  margin = '0px 0px -10% 0px',
  drop = 0,
) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    return watchReplay(element, attribute, margin, drop);
  }, [ref, attribute, margin, drop]);
}

/**
 * True while any part of the element is in the window and the tab is showing (true until first checked). For
 * pausing endless animations nobody can see: mark the element `data-paused` when false, which pauses every CSS
 * animation inside it (globals.css), and stop any timers.
 */
export function useOnScreen(ref: RefObject<Element | null>) {
  const [inView, setInView] = useState(true);
  const [tabShown, setTabShown] = useState(true);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(element);
    const onVisibility = () => setTabShown(!document.hidden);
    onVisibility();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [ref]);
  return inView && tabShown;
}

/** Animation target for a replaying reveal: the end state, or the start state set instantly (out of sight). */
export function revealTo(shown: boolean, start: Target, end: TargetAndTransition): TargetAndTransition {
  return shown ? end : { ...start, transition: { duration: 0 } };
}

/**
 * The visitor's reduced-motion preference, safe for server rendering. The server cannot know it,
 * so the first browser render also reports `false` (matching the server HTML, so React can hydrate
 * without a mismatch); the real preference applies right after the page mounts.
 */
export function useReducedMotionSafe() {
  const prefers = usePrefersReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted ? Boolean(prefers) : false;
}

/**
 * Headline that rises word by word. The words are visible from the very first paint (a CSS rise, no fade from
 * invisible and no wait for the page's scripts), so slow phones show the headline at once and Google counts the
 * page as loaded straight away. Screen readers read it as normal text.
 */
export function RiseWords({
  children,
  className,
  wordClassName,
  delay = 0,
  stagger = 0.045,
}: {
  children: string;
  className?: string;
  /** Classes for each word, e.g. gradient text (kept off the moving element, whose animation it would replace). */
  wordClassName?: string;
  delay?: number;
  stagger?: number;
}) {
  const words = children.split(' ');
  return (
    <span className={className}>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="rise-in inline-block" style={{ animationDelay: `${delay + index * stagger}s` }}>
            {wordClassName ? <span className={cn('inline-block', wordClassName)}>{word}</span> : word}
          </span>
          {index < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </span>
  );
}

/**
 * Fade + rise when scrolled into view, every visit. A CSS transition (`.reveal` in globals.css), which the browser
 * runs off the main thread; this component only marks the element `data-revealed` while it is in view. Reduced
 * motion: shown as is.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  as = 'div',
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: 'div' | 'li' | 'section' | 'article' | 'tr';
}) {
  const ref = useRef<HTMLElement>(null);
  useReplayAttribute(ref, 'data-revealed', undefined, Math.max(0, y) + 8);
  const Tag = as;
  const style = {
    ...(y !== 28 ? { '--reveal-y': `${y}px` } : {}),
    ...(delay ? { '--reveal-delay': `${delay}s` } : {}),
  } as CSSProperties;
  return (
    <Tag ref={ref as never} className={cn('reveal', className)} style={style}>
      {children}
    </Tag>
  );
}

/** Reveals each child in turn. Wrap a list of cards with it. */
export function Stagger({
  children,
  className,
  gap = 0.08,
  itemClassName,
}: {
  children: ReactNode;
  className?: string;
  gap?: number;
  itemClassName?: string;
}) {
  return (
    <div className={className}>
      {Children.toArray(children).map((child, index) => (
        <Reveal key={index} delay={(index % 6) * gap} className={itemClassName}>
          {child}
        </Reveal>
      ))}
    </div>
  );
}

/** Number that counts up when it scrolls into view. Server HTML shows the final value. */
export function CountUp({
  value,
  suffix = '',
  className,
}: {
  value: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  // Counts as soon as any of it is on screen: a number sitting at the bottom edge (the hero's figures on a laptop)
  // must never be left showing 0.
  const inView = useReplayInView(ref, { margin: '0px' });
  // Read straight away (not the hydration-safe version): it is only used in effects, which run in the
  // browser, so a reduced-motion visitor never sees the number reset to 0 or count up.
  const reduce = Boolean(usePrefersReducedMotion());
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    setDisplay(reduce ? value : 0);
  }, [reduce, value]);

  useEffect(() => {
    if (reduce) return;
    // Out of sight: back to 0, ready to count up again on the next visit.
    if (!inView) {
      setDisplay(0);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.8,
      ease: EASE,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className={cn('tabular-nums', className)}>
      {display.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

/** Card with a soft light that follows the cursor. */
export function Spotlight({
  children,
  className,
  color = 'rgb(255 255 255 / 0.10)',
  size = 380,
  ...props
}: { children: ReactNode; className?: string; color?: string; size?: number } & Omit<
  HTMLMotionProps<'div'>,
  'children'
>) {
  const x = useMotionValue(-1000);
  const y = useMotionValue(-1000);
  const background = useMotionTemplate`radial-gradient(${size}px circle at ${x}px ${y}px, ${color}, transparent 70%)`;
  return (
    <motion.div
      {...props}
      className={cn('group/spot relative', className)}
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        x.set(event.clientX - rect.left);
        y.set(event.clientY - rect.top);
      }}
      onPointerLeave={() => {
        x.set(-1000);
        y.set(-1000);
      }}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{ background }}
      />
      {children}
    </motion.div>
  );
}

/** Subtle 3D tilt towards the cursor. */
export function Tilt({
  children,
  className,
  max = 6,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const reduce = useReducedMotionSafe();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), { stiffness: 200, damping: 20 });
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        px.set((event.clientX - rect.left) / rect.width);
        py.set((event.clientY - rect.top) / rect.height);
      }}
      onPointerLeave={() => {
        px.set(0.5);
        py.set(0.5);
      }}
    >
      {children}
    </motion.div>
  );
}

/** Element drifts slightly towards the cursor (for primary buttons). */
export function Magnetic({
  children,
  className,
  strength = 0.25,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const reduce = useReducedMotionSafe();
  const x = useSpring(0, { stiffness: 250, damping: 18 });
  const y = useSpring(0, { stiffness: 250, damping: 18 });
  if (reduce) return <span className={cn('inline-flex', className)}>{children}</span>;
  return (
    <motion.span
      className={cn('inline-flex', className)}
      style={{ x, y }}
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - rect.left - rect.width / 2) * strength);
        y.set((event.clientY - rect.top - rect.height / 2) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}

/** Moves its content vertically at a different speed than the page (parallax). */
export function Parallax({
  children,
  className,
  offset = 60,
}: {
  children: ReactNode;
  className?: string;
  offset?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  return (
    <motion.div ref={ref} className={className} style={reduce ? undefined : { y }}>
      {children}
    </motion.div>
  );
}

/** Thin brand-coloured bar at the top of the window showing scroll progress. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-brand via-brand-300 to-brand"
      style={{ scaleX }}
    />
  );
}

/** True when the media query matches (false during server render). */
export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const list = window.matchMedia(query);
    const update = () => setMatches(list.matches);
    update();
    list.addEventListener('change', update);
    return () => list.removeEventListener('change', update);
  }, [query]);
  return matches;
}

/** Animates the leading number of a figure such as "50+", "40%", "2x" or "6 Months". */
export function Figure({ value, className }: { value: string; className?: string }) {
  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return <span className={className}>{value}</span>;
  return <CountUp value={Number(match[1])} suffix={match[2]} className={className} />;
}
