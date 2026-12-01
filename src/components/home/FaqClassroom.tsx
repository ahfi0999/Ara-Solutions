'use client';

import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';
import { AnimatePresence, motion, useAnimate } from 'motion/react';
import { ArrowRight, Plus } from 'lucide-react';
import { cn } from '@/lib/cn';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LinkedText } from '@/components/ui/LinkedText';
import { INLINE_LINK, linkPieces } from '@/lib/internal-links';
import { revealTo, useReducedMotionSafe, useReplayInView } from '@/components/motion/primitives';
import { TeacherFigure, type TeacherPose } from '@/components/motion/TeacherFigure';

type FaqItem = { q: string; a: string };

/** Fine chalk grain over the slate (white noise at low strength). */
const GRAIN = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.1 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>",
)}")`;
/** A green school chalkboard: grain, the haze of old erased chalk, darker towards the frame. */
const SLATE: CSSProperties = {
  backgroundColor: '#2d4a3b',
  backgroundImage: [
    GRAIN,
    'radial-gradient(55% 40% at 24% 22%, rgb(255 255 255 / 0.075), transparent 70%)',
    'radial-gradient(45% 35% at 80% 70%, rgb(255 255 255 / 0.055), transparent 70%)',
    'radial-gradient(130% 100% at 50% 50%, transparent 55%, rgb(0 0 0 / 0.3))',
  ].join(', '),
};
/** Wooden frame and tray: warm brown with fine grain lines. */
const WOOD: CSSProperties = {
  backgroundColor: '#7a4a25',
  backgroundImage:
    'repeating-linear-gradient(0deg, rgb(0 0 0 / 0.08) 0 1px, transparent 1px 5px, rgb(255 255 255 / 0.05) 5px 6px, transparent 6px 11px), linear-gradient(180deg, #9c6638, #6c401e)',
};
/** Chalk strokes: a slightly rough edge (the SVG filter below) and a soft dusty glow. */
const CHALK_TEXT = '[filter:url(#faq-chalk)] [text-shadow:0_0_1.5px_rgb(255_255_255/0.45)]';

/** Cork granules: dark brown specks and pale flecks from two noise layers. */
const corkNoise = (seed: number, frequency: number, [r, g, b]: number[], alpha: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='c'><feTurbulence type='fractalNoise' baseFrequency='${frequency}' numOctaves='2' seed='${seed}' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 ${r} 0 0 0 0 ${g} 0 0 0 0 ${b} ${alpha}'/></filter><rect width='100%' height='100%' filter='url(#c)'/></svg>`,
  )}")`;
/** A cork pinboard: warm brown, granular, darker towards the frame. */
const CORK: CSSProperties = {
  backgroundColor: '#bd8653',
  backgroundImage: [
    corkNoise(7, 0.28, [0.45, 0.25, 0.1], '6 0 0 0 -3.05'),
    corkNoise(11, 0.36, [0.86, 0.66, 0.42], '0 6 0 0 -3.55'),
    'radial-gradient(130% 100% at 50% 50%, transparent 55%, rgb(70 32 8 / 0.32))',
  ].join(', '),
};
/** Light pine frame of the pinboard. */
const PINE: CSSProperties = {
  backgroundColor: '#d4a46a',
  backgroundImage:
    'repeating-linear-gradient(90deg, rgb(120 70 20 / 0.08) 0 1px, transparent 1px 7px, rgb(255 255 255 / 0.06) 7px 8px, transparent 8px 15px), linear-gradient(180deg, #e2b77e, #b98650)',
};
/** Top of the writing on an index card, in px (the red header line sits just above it). */
const CARD_TOP = 36;
/** A white ruled index card: red margin and header lines, blue rules every `rule` px under the writing. */
const indexCard = (rule: number, top = CARD_TOP): CSSProperties => ({
  backgroundColor: '#fffdf7',
  backgroundImage: [
    'linear-gradient(90deg, transparent 30px, rgb(244 63 94 / 0.45) 30px 31.5px, transparent 31.5px)',
    'linear-gradient(rgb(244 63 94 / 0.5), rgb(244 63 94 / 0.5))',
    'linear-gradient(#fffdf7, #fffdf7)',
    `linear-gradient(transparent ${rule - 1}px, rgb(96 165 250 / 0.42) ${rule - 1}px)`,
  ].join(', '),
  backgroundSize: `100% 100%, 100% 1.5px, 100% ${top - 7}px, 100% ${rule}px`,
  backgroundPosition: `0 0, 0 ${top - 8}px, 0 0, 0 ${top - 6}px`,
  backgroundRepeat: 'no-repeat, no-repeat, no-repeat, repeat',
});
const NOTE_SHADOW = 'shadow-[0_14px_18px_-12px_rgb(60_30_0/0.55),0_2px_3px_rgb(60_30_0/0.18)]';

/**
 * FAQ as a classroom. Wide screens: the questions on the left (scrolling inside a panel as tall as the board,
 * so the two always line up) and a chalkboard on the right, where the
 * teacher (our syllabus candidate in its finished look) walks in when the board comes into view, taps the
 * board with a pointer and the picked question and answer write themselves in chalk; picking another one
 * wipes the board with the eraser first. Phones: each question opens a small chalkboard under it; as it comes
 * into view a little teacher walks into the corner, taps it, and the answer writes itself. Every answer is in the page text (search engines and screen
 * readers get all of them); with animations off everything shows still.
 *
 * `scene="pinboard"` swaps the classroom for a recruiter's cork board: the question on a yellow sticky note,
 * the answer on a ruled index card pinned with a red push pin; a new question unpins the old card (it falls
 * away) and pins the next one in with a bounce. Each change of `flip` swings the board round like a
 * revolving wall panel (the home page does this when its tab changes).
 */
export function FaqClassroom({
  items,
  scene = 'chalkboard',
  flip = 0,
}: {
  items: readonly FaqItem[];
  scene?: 'chalkboard' | 'pinboard';
  flip?: number;
}) {
  const reduce = useReducedMotionSafe();
  const pinboard = scene === 'pinboard';
  const [flipScope, animateFlip] = useAnimate<HTMLDivElement>();
  const uid = useId();
  const boardId = `${uid}-board`;
  const panelId = (index: number) => `${uid}-panel-${index}`;
  const [active, setActive] = useState(0);
  // Bumped on every new pick (eraser sweep, phone board rewrites) and every time the board leaves the screen
  // (so the next visit writes the answer again).
  const [round, setRound] = useState(0);
  const [visit, setVisit] = useState(0);
  const boardRef = useRef<HTMLDivElement>(null);
  const shown = useReplayInView(boardRef, { amount: 0.4 });
  const [pose, setPose] = useState<TeacherPose>(reduce ? 'point' : 'rest');
  const [walking, setWalking] = useState(false);
  const [tapKey, setTapKey] = useState(0);

  // Each visit: walk in, tap the board, then keep pointing; off screen, step back out ready for next time.
  useEffect(() => {
    if (reduce) {
      setPose('point');
      return;
    }
    if (!shown) {
      setVisit((count) => count + 1);
      setPose('rest');
      setWalking(false);
      return;
    }
    setWalking(true);
    const arrive = setTimeout(() => {
      setWalking(false);
      setTapKey((key) => key + 1);
    }, 1100);
    return () => clearTimeout(arrive);
  }, [shown, reduce]);

  // A tap lasts under a second, then the pointer stays on the board.
  useEffect(() => {
    if (!tapKey || reduce) return;
    setPose('tap');
    const back = setTimeout(() => setPose('point'), 900);
    return () => clearTimeout(back);
  }, [tapKey, reduce]);

  // Now and then, while the board is on screen, the teacher taps it again.
  useEffect(() => {
    if (!shown || reduce) return;
    const idle = setInterval(() => setTapKey((key) => key + 1), 7000);
    return () => clearInterval(idle);
  }, [shown, reduce, round]);

  // The board swings round from edge-on (and a touch past) each time `flip` changes.
  useEffect(() => {
    if (!flip || reduce || !flipScope.current) return;
    animateFlip(flipScope.current, { rotateY: [-90, 0] }, { duration: 0.85, ease: [0.25, 1.3, 0.45, 1] });
  }, [flip, reduce, flipScope, animateFlip]);

  const pick = (index: number) => {
    const wide = window.matchMedia('(min-width: 1024px)').matches;
    // Phones: tapping the open question closes it. Wide screens: the board always shows one answer.
    if (index === active) {
      if (!wide) setActive(-1);
      return;
    }
    setActive(index);
    setRound((count) => count + 1);
    if (wide) setTapKey((key) => key + 1);
  };

  if (items.length === 0) return null;
  const onBoard = items[Math.max(0, active)];
  const boardIndex = Math.max(0, active);

  return (
    <div className="relative grid gap-10 lg:h-[clamp(460px,calc(100svh-230px),560px)] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
      {/* Rough chalk edges for the handwriting. */}
      {!pinboard && (
        <svg aria-hidden className="pointer-events-none absolute size-0 overflow-hidden">
          <filter id="faq-chalk" x="-5%" y="-20%" width="110%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="3" result="grain" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="grain"
              scale="1.8"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </svg>
      )}
      <div
        data-lenis-prevent
        className="lg:-mx-3 lg:h-full lg:overflow-y-auto lg:px-3 lg:[mask-image:linear-gradient(to_bottom,transparent,black_14px,black_calc(100%-36px),transparent)] lg:[scrollbar-color:rgb(13_17_80/0.18)_transparent] lg:[scrollbar-width:thin]"
      >
        <ol className="divide-y divide-line border-y border-line">
          {items.map((item, index) => {
            const open = index === active;
            return (
              <li key={item.q} className="relative">
                {/* Wide screens: the picked question gets a soft card and a red bar. */}
                {open && (
                  <motion.span
                    layoutId={`${uid}-picked`}
                    aria-hidden
                    className="absolute inset-y-1.5 -left-3 -right-3 hidden rounded-2xl bg-paper shadow-soft lg:block"
                    transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                  >
                    <span className="absolute inset-y-3 left-0 w-[3px] rounded-full bg-brand" />
                  </motion.span>
                )}
                <h3 className="relative">
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`${panelId(index)} ${boardId}`}
                    onClick={() => pick(index)}
                    className="group flex w-full items-center gap-4 py-5 text-left"
                  >
                    <span
                      className={cn(
                        'font-mono text-[13px] transition-colors',
                        open ? 'text-brand' : 'text-faint group-hover:text-brand',
                      )}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={cn(
                        'flex-1 text-[17px] font-medium leading-snug tracking-tight transition-transform duration-300 group-hover:translate-x-1',
                        open && 'lg:translate-x-1',
                      )}
                    >
                      {item.q}
                    </span>
                    <span
                      aria-hidden
                      className={cn(
                        'flex size-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300',
                        open
                          ? 'rotate-45 border-brand bg-brand text-white lg:rotate-0'
                          : 'border-line group-hover:border-brand/40 group-hover:bg-brand/10',
                      )}
                    >
                      <Plus className="size-4 lg:hidden" />
                      <ArrowRight className="hidden size-4 lg:block" />
                    </span>
                  </button>
                </h3>
                {/* Phones: the answer opens under its question as a small scene; closed answers stay in the
                    page text (hidden) for search engines. */}
                <div id={panelId(index)} hidden={!open} className="lg:hidden">
                  {!open ? (
                    <p>
                      <LinkedText>{item.a}</LinkedText>
                    </p>
                  ) : pinboard ? (
                    <MiniCard key={`${index}-${round}`} answer={item.a} reduce={reduce} />
                  ) : (
                    <MiniBoard key={`${index}-${round}`} answer={item.a} reduce={reduce} />
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Wide screens: the board and its presenter, as tall as the question panel. */}
      <div className="relative hidden pb-4 pl-16 [perspective:1600px] lg:flex lg:h-full lg:flex-col">
        <motion.div
          aria-hidden
          className="absolute bottom-1 left-0 z-20"
          initial={reduce ? false : { x: -90, opacity: 0 }}
          animate={
            reduce
              ? { x: 0, opacity: 1 }
              : revealTo(
                  shown,
                  { x: -90, opacity: 0 },
                  {
                    x: 0,
                    opacity: 1,
                    transition: { x: { duration: 1.1, ease: 'linear' }, opacity: { duration: 0.3 } },
                  },
                )
          }
        >
          <TeacherFigure
            pose={pose}
            role={pinboard ? 'recruiter' : 'teacher'}
            walking={walking}
            tapKey={tapKey}
            className="h-[106px] w-[67px]"
          />
        </motion.div>

        <div ref={flipScope} className="relative flex min-h-0 flex-1 flex-col">
          <div ref={boardRef} className="relative flex min-h-0 flex-1 flex-col">
            {pinboard ? (
              // Pine frame around the cork.
              <div
                style={PINE}
                className="relative flex min-h-0 flex-1 flex-col rounded-[6px] p-3 shadow-[inset_0_1px_0_rgb(255_255_255/0.35),inset_0_-2px_0_rgb(0_0_0/0.18),0_24px_40px_-26px_rgb(0_0_0/0.5)]"
              >
                <div
                  id={boardId}
                  role="region"
                  aria-live="polite"
                  aria-label="Answer"
                  style={CORK}
                  data-lenis-prevent
                  className="relative flex min-h-0 flex-1 flex-col overflow-y-auto overflow-x-hidden rounded-[2px] px-8 pb-6 pt-7 shadow-[inset_0_3px_10px_rgb(60_28_5/0.45),inset_0_0_0_1px_rgb(60_28_5/0.35)] [scrollbar-width:none]"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div key={`${boardIndex}-${visit}`} className="relative flex flex-1 flex-col">
                      <PinboardWriting
                        item={onBoard}
                        index={boardIndex}
                        total={items.length}
                        next={items[(boardIndex + 1) % items.length]}
                        nextIndex={(boardIndex + 1) % items.length}
                        onNext={() => pick((boardIndex + 1) % items.length)}
                        play={shown || reduce}
                        reduce={reduce}
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            ) : (
              <>
                {/* Wooden frame around the green board. */}
                <div
                  style={WOOD}
                  className="relative flex min-h-0 flex-1 flex-col rounded-[5px] p-3.5 shadow-[inset_0_1px_0_rgb(255_255_255/0.22),inset_0_-2px_0_rgb(0_0_0/0.25),0_24px_40px_-26px_rgb(0_0_0/0.5)]"
                >
                  <div
                    id={boardId}
                    role="region"
                    aria-live="polite"
                    aria-label="Answer"
                    style={SLATE}
                    data-lenis-prevent
                    className="relative flex min-h-0 flex-1 flex-col overflow-y-auto overflow-x-hidden rounded-[2px] px-10 pb-7 pt-8 text-white shadow-[inset_0_3px_10px_rgb(0_0_0/0.55),inset_0_0_0_1px_rgb(0_0_0/0.4)] [scrollbar-width:none]"
                  >
                    <EraserHaze />
                    <p
                      aria-hidden
                      className={cn(
                        'absolute right-8 top-6 font-chalk text-[17px] text-white/55',
                        CHALK_TEXT,
                      )}
                    >
                      {boardIndex + 1} / {items.length}
                    </p>
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={`${boardIndex}-${visit}`}
                        className="relative flex flex-1 flex-col"
                        exit={
                          reduce
                            ? undefined
                            : { opacity: 0, filter: 'blur(3px)', transition: { duration: 0.28 } }
                        }
                      >
                        <BoardWriting
                          item={onBoard}
                          index={boardIndex}
                          next={items[(boardIndex + 1) % items.length]}
                          nextIndex={(boardIndex + 1) % items.length}
                          onNext={() => pick((boardIndex + 1) % items.length)}
                          play={shown || reduce}
                          reduce={reduce}
                        />
                      </motion.div>
                    </AnimatePresence>

                    {/* The eraser wiping the board when another question is picked. */}
                    {round > 0 && !reduce && (
                      <motion.span
                        key={round}
                        aria-hidden
                        className="pointer-events-none absolute inset-0 z-10"
                        initial={{ x: '-100%' }}
                        animate={{ x: '100%' }}
                        transition={{ duration: 0.5, ease: 'easeInOut' }}
                      >
                        <span className="absolute right-0 top-1/2 h-[70%] w-24 -translate-y-1/2 rounded-full bg-white/[0.07] blur-xl" />
                        <span className="absolute right-0 top-1/2 flex h-10 w-20 -translate-y-1/2 -rotate-6 flex-col overflow-hidden rounded-[3px] shadow-lift">
                          <span className="h-6" style={WOOD} />
                          <span className="flex-1 bg-stone-300" />
                        </span>
                      </motion.span>
                    )}
                  </div>
                </div>
                {/* The chalk tray: white, yellow and pink chalk, the felt eraser and a little chalk dust. */}
                <div
                  aria-hidden
                  style={WOOD}
                  className="relative -mx-1.5 h-4 rounded-b-[4px] shadow-[inset_0_2px_0_rgb(255_255_255/0.18),0_10px_16px_-10px_rgb(0_0_0/0.5)]"
                >
                  <span className="absolute -top-0.5 left-[18%] h-px w-40 bg-white/25 blur-[1px]" />
                  <span className="absolute -top-1.5 left-[20%] h-2 w-10 rotate-[-2deg] rounded-full bg-[#f4f1e8] shadow-sm" />
                  <span className="absolute -top-1.5 left-[28%] h-2 w-6 rotate-[4deg] rounded-full bg-amber-200 shadow-sm" />
                  <span className="absolute -top-1.5 left-[33%] h-2 w-7 rotate-[-3deg] rounded-full bg-pink-300 shadow-sm" />
                  <span className="absolute -top-3.5 right-[16%] flex h-4 w-16 flex-col overflow-hidden rounded-[3px] shadow-sm">
                    <span className="h-2.5" style={WOOD} />
                    <span className="flex-1 bg-stone-300" />
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Push pin heads for the cork board: colour and darker rim. */
const PIN_COLORS = {
  red: ['#e11d48', '#9f1239'],
  blue: ['#2563eb', '#1e3a8a'],
  green: ['#16a34a', '#14532d'],
  yellow: ['#f59e0b', '#92400e'],
} as const;

/** A push pin seen from the front: a glossy round head with a soft shadow on the cork. */
function PushPin({ color = 'red', className }: { color?: keyof typeof PIN_COLORS; className?: string }) {
  const [fill, rim] = PIN_COLORS[color];
  return (
    <svg
      aria-hidden
      viewBox="0 0 20 20"
      className={cn(
        'block size-5 overflow-visible [filter:drop-shadow(1px_3px_1.5px_rgb(40_20_0/0.45))]',
        className,
      )}
    >
      <circle cx="10" cy="10" r="7.5" fill={rim} />
      <circle cx="9.4" cy="9.3" r="6.4" fill={fill} />
      <ellipse
        cx="7.3"
        cy="6.9"
        rx="2.4"
        ry="1.6"
        fill="white"
        opacity="0.6"
        transform="rotate(-32 7.3 6.9)"
      />
    </svg>
  );
}

/**
 * The picked question and answer on the cork board: the question on a yellow sticky note (taped), the
 * answer on a ruled index card that drops in and is pinned with a red push pin, then handwritten in blue pen;
 * the next question waits on a pink note, and a small pinned paper (checklist, calendar page or CV) takes
 * turns in the corner. On a new question the pin pops out and the card falls away.
 */
function PinboardWriting({
  item,
  index,
  total,
  next,
  nextIndex,
  onNext,
  play,
  reduce,
}: {
  item: FaqItem;
  index: number;
  total: number;
  next: FaqItem;
  nextIndex: number;
  onNext: () => void;
  play: boolean;
  reduce: boolean;
}) {
  const on = play || reduce;
  const still = { duration: 0 };
  const qWords = item.q.split(/\s+/).length;
  const aWords = item.a.split(/\s+/).length;
  const qStep = Math.min(0.07, 0.55 / qWords);
  const aStep = Math.min(0.045, 1.2 / aWords);
  const qStart = 0.3;
  const cardIn = qStart + qWords * qStep;
  const pinAt = cardIn + 0.35;
  const aStart = pinAt + 0.3;
  const after = aStart + aWords * aStep + 0.2;
  // Long questions and answers are written a little smaller (and the card's rules closer), so all fit.
  const rule = item.a.length > 320 ? 26 : item.a.length > 220 ? 28 : 30;
  const aSize = item.a.length > 320 ? 'text-[16px]' : item.a.length > 220 ? 'text-[17px]' : 'text-[19px]';
  const qSize = item.q.length > 70 ? 'text-[19px]' : 'text-[21px]';
  const noteFrom = { y: -40, rotate: -10, opacity: 0 };
  const cardFrom = { y: -70, x: 26, rotate: 10, opacity: 0 };
  const pinFrom = { scale: 0, y: -18, opacity: 0 };
  const nextFrom = { y: -26, rotate: 8, opacity: 0 };
  return (
    <div className="grid flex-1 grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] gap-x-7">
      <div className="flex flex-col gap-6">
        <motion.div
          className={cn('relative bg-[linear-gradient(172deg,#fef6a8,#fde475)] px-5 pb-6 pt-6', NOTE_SHADOW)}
          initial={reduce ? false : noteFrom}
          animate={revealTo(on, noteFrom, {
            y: 0,
            rotate: -2.5,
            opacity: 1,
            transition: reduce
              ? still
              : { default: { type: 'spring', stiffness: 260, damping: 15 }, opacity: { duration: 0.2 } },
          })}
          exit={
            reduce
              ? undefined
              : { x: -50, y: -70, rotate: -18, opacity: 0, transition: { duration: 0.35, ease: 'easeIn' } }
          }
        >
          {/* A strip of tape holding the note. */}
          <span
            aria-hidden
            className="absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 rotate-[4deg] bg-white/50 shadow-[0_1px_2px_rgb(0_0_0/0.12)]"
          />
          <p className="flex items-baseline justify-between font-chalk text-[16px] font-bold text-rose-600">
            <span>Q{index + 1}.</span>
            <span aria-hidden className="text-[14px] font-normal text-stone-500">
              {index + 1} / {total}
            </span>
          </p>
          <p className={cn('mt-1 font-chalk font-bold leading-[1.25] text-stone-800', qSize)}>
            <ChalkWords text={item.q} play={play} reduce={reduce} start={qStart} step={qStep} />
          </p>
        </motion.div>

        <motion.button
          type="button"
          onClick={onNext}
          aria-label={`Next question: ${next.q}`}
          className={cn(
            'group relative mt-auto bg-[linear-gradient(170deg,#ffdce6,#fbb9cd)] px-4 pb-3.5 pt-5 text-left font-chalk text-[16px] leading-snug text-stone-700 transition-[translate] hover:-translate-y-0.5',
            NOTE_SHADOW,
          )}
          initial={reduce ? false : nextFrom}
          animate={revealTo(on, nextFrom, {
            y: 0,
            rotate: 2,
            opacity: 1,
            transition: reduce
              ? still
              : {
                  default: { type: 'spring', stiffness: 260, damping: 16, delay: after },
                  opacity: { duration: 0.2, delay: after },
                },
          })}
          exit={
            reduce
              ? undefined
              : { y: 90, rotate: 14, opacity: 0, transition: { duration: 0.3, ease: 'easeIn' } }
          }
        >
          <span aria-hidden className="absolute -top-2 left-1/2 -ml-2 block">
            <PushPin color="green" className="size-4" />
          </span>
          <span className="font-bold text-rose-600">
            {nextIndex === 0 ? 'Back to Q1' : 'Next'}{' '}
            <span className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
          </span>{' '}
          <span className="line-clamp-2">
            Q{nextIndex + 1}. {next.q}
          </span>
        </motion.button>
      </div>

      <div className="flex flex-col">
        <motion.div
          style={indexCard(rule)}
          className="relative mt-2 pb-3 pl-[42px] pr-5 shadow-[0_16px_22px_-14px_rgb(60_30_0/0.6),0_2px_4px_rgb(60_30_0/0.2)]"
          initial={reduce ? false : cardFrom}
          animate={revealTo(on, cardFrom, {
            y: 0,
            x: 0,
            rotate: 1.2,
            opacity: 1,
            transition: reduce
              ? still
              : {
                  default: { type: 'spring', stiffness: 210, damping: 14, delay: cardIn },
                  opacity: { duration: 0.2, delay: cardIn },
                },
          })}
          exit={
            reduce
              ? undefined
              : {
                  x: 150,
                  y: 280,
                  rotate: 26,
                  opacity: 0,
                  transition: { duration: 0.45, ease: [0.55, 0, 0.85, 0.4], delay: 0.08 },
                }
          }
        >
          <motion.span
            aria-hidden
            className="absolute -top-2 left-1/2 z-10 -ml-2.5 block"
            initial={reduce ? false : pinFrom}
            animate={revealTo(on, pinFrom, {
              scale: [1.6, 0.9, 1],
              y: [-18, 2, 0],
              opacity: 1,
              transition: reduce ? still : { duration: 0.35, delay: pinAt, ease: 'easeOut' },
            })}
            exit={reduce ? undefined : { y: -30, scale: 1.4, opacity: 0, transition: { duration: 0.15 } }}
          >
            <PushPin />
          </motion.span>
          <p
            style={{ lineHeight: `${rule}px`, paddingTop: CARD_TOP }}
            className={cn('font-chalk text-blue-900 [text-shadow:0_0_0.6px_rgb(30_58_138/0.45)]', aSize)}
          >
            <ChalkWords text={item.a} play={play} reduce={reduce} start={aStart} step={aStep} links />
          </p>
        </motion.div>
        <PinDecor set={index % 3} play={play} reduce={reduce} delay={after + 0.2} />
      </div>
    </div>
  );
}

/** Small pinned papers for the board's corner (drawn in pen): a checklist, a calendar page and a CV. */
const PIN_DECOR: {
  paper: string;
  pin: keyof typeof PIN_COLORS;
  tilt: string;
  strokes: [string, string][];
}[] = [
  {
    paper: 'bg-sky-50',
    pin: 'blue',
    tilt: '-rotate-[4deg]',
    strokes: [
      ['M4 5h9v9H4Z M4 26h9v9H4Z M4 47h9v9H4Z', 'stroke-stone-500'],
      ['M5.5 9.5l3 3 6.5-8.5 M5.5 30.5l3 3 6.5-8.5', 'stroke-emerald-600'],
      [
        'M21 10c9-3 16 3 25 0s16-3 24 0 10 2 16 0 M21 31c9-3 16 3 25 0s14-3 22 0 M21 52c9-3 16 3 25 0s10-2 16 0',
        'stroke-blue-800/70',
      ],
    ],
  },
  {
    paper: 'bg-white',
    pin: 'yellow',
    tilt: 'rotate-[3deg]',
    strokes: [
      ['M2 5H92', 'stroke-rose-500'],
      [
        'M9 21h.1 M24 21h.1 M39 21h.1 M54 21h.1 M69 21h.1 M84 21h.1 M9 36h.1 M24 36h.1 M39 36h.1 M69 36h.1 M84 36h.1 M9 51h.1 M24 51h.1 M39 51h.1 M54 51h.1 M69 51h.1 M84 51h.1',
        'stroke-stone-400',
      ],
      ['M54 28c7 0 10 4 9 8s-6 7-11 6-8-5-6-9 5-6 10-5', 'stroke-rose-600'],
    ],
  },
  {
    paper: 'bg-white',
    pin: 'green',
    tilt: '-rotate-[3deg]',
    strokes: [
      ['M10 15a6 6 0 1 1 12 0a6 6 0 1 1-12 0 M5 33c2-8 20-8 22 0', 'stroke-stone-500'],
      ['M35 10h46 M35 18h38 M35 28h44 M6 44h76 M6 53h60', 'stroke-blue-800/60'],
      ['M70 50l5 5 11-13', 'stroke-emerald-600'],
    ],
  },
];

/** One of the small pinned papers, dropping in after the answer is written; its pen strokes draw in turn. */
function PinDecor({
  set,
  play,
  reduce,
  delay,
}: {
  set: number;
  play: boolean;
  reduce: boolean;
  delay: number;
}) {
  const on = play || reduce;
  const decor = PIN_DECOR[set];
  const from = { y: -16, opacity: 0 };
  return (
    <motion.div
      aria-hidden
      className="relative mt-auto self-end pr-2 pt-5"
      initial={reduce ? false : from}
      animate={revealTo(on, from, {
        y: 0,
        opacity: 1,
        transition: reduce ? { duration: 0 } : { duration: 0.3, delay },
      })}
      exit={reduce ? undefined : { opacity: 0, transition: { duration: 0.2 } }}
    >
      <div className={cn('relative w-[118px] px-3 pb-2.5 pt-4', decor.paper, decor.tilt, NOTE_SHADOW)}>
        <span className="absolute -top-2 left-1/2 -ml-2 block">
          <PushPin color={decor.pin} className="size-4" />
        </span>
        <svg viewBox="0 0 94 60" className="h-auto w-full overflow-visible">
          {decor.strokes.map(([d, tone], i) => (
            <motion.path
              key={i}
              d={d}
              fill="none"
              className={tone}
              strokeWidth={set === 1 && i === 0 ? 7 : set === 1 && i === 1 ? 3.4 : 1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={reduce ? false : { pathLength: 0, opacity: 0 }}
              animate={revealTo(on, { pathLength: 0, opacity: 0 }, { pathLength: 1, opacity: 1 })}
              transition={
                reduce ? { duration: 0 } : { duration: 0.45, ease: 'easeInOut', delay: delay + 0.3 + i * 0.3 }
              }
            />
          ))}
        </svg>
      </div>
    </motion.div>
  );
}

/**
 * The picked question and answer, handwritten on the board: question first, then its underline, then the
 * answer; at the bottom the next question (click it to move on) and a few chalk doodles.
 */
function BoardWriting({
  item,
  index,
  next,
  nextIndex,
  onNext,
  play,
  reduce,
}: {
  item: FaqItem;
  index: number;
  next: FaqItem;
  nextIndex: number;
  onNext: () => void;
  play: boolean;
  reduce: boolean;
}) {
  const qWords = item.q.split(/\s+/).length;
  const aWords = item.a.split(/\s+/).length;
  const qStep = Math.min(0.07, 0.55 / qWords);
  const aStep = Math.min(0.05, 1.3 / aWords);
  const aStart = qWords * qStep + 0.3;
  const after = aStart + aWords * aStep + 0.2;
  // Long questions and answers are written a little smaller, so every one fits on the board.
  const qSize = item.q.length > 70 ? 'text-[26px]' : 'text-[31px]';
  const aSize =
    item.a.length > 320
      ? 'text-[17px] leading-[1.55]'
      : item.a.length > 220
        ? 'text-[19px] leading-[1.55]'
        : 'text-[21px] leading-[1.6]';
  return (
    <div className={cn('flex flex-1 flex-col', CHALK_TEXT)}>
      <p className="font-chalk text-[19px] font-bold text-amber-200">Q{index + 1}.</p>
      <p className={cn('mt-1 pr-16 font-chalk font-bold leading-[1.25] text-white', qSize)}>
        <ChalkWords text={item.q} play={play} reduce={reduce} start={0} step={qStep} />
      </p>
      <svg aria-hidden viewBox="0 0 180 10" className="mt-1 h-2.5 w-48 overflow-visible">
        <motion.path
          d="M2 6 C 30 2, 60 9, 90 5 S 150 2, 178 6"
          fill="none"
          className="stroke-pink-300"
          strokeWidth="2.6"
          strokeLinecap="round"
          initial={reduce ? false : { pathLength: 0 }}
          animate={revealTo(play || reduce, { pathLength: 0 }, { pathLength: 1 })}
          transition={reduce ? { duration: 0 } : { duration: 0.35, ease: 'easeOut', delay: aStart - 0.3 }}
        />
      </svg>
      <p className={cn('mt-5 font-chalk text-white/90', aSize)}>
        <ChalkWords text={item.a} play={play} reduce={reduce} start={aStart} step={aStep} links />
      </p>
      <div className="mt-auto flex items-end gap-6 pt-6">
        <motion.button
          type="button"
          onClick={onNext}
          aria-label={`Next question: ${next.q}`}
          className="group min-w-0 flex-1 text-left font-chalk text-[18px] leading-snug text-white/70 transition-colors hover:text-white"
          initial={reduce ? false : { opacity: 0 }}
          animate={revealTo(play || reduce, { opacity: 0 }, { opacity: 1 })}
          transition={reduce ? { duration: 0 } : { duration: 0.5, delay: after }}
        >
          <span className="font-bold text-amber-200">
            {nextIndex === 0 ? 'Back to Q1' : 'Next'}{' '}
            <span className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
          </span>{' '}
          <span className="line-clamp-2">
            Q{nextIndex + 1}. {next.q}
          </span>
        </motion.button>
        <Doodles set={index % 3} play={play} reduce={reduce} delay={after + 0.2} />
      </div>
    </div>
  );
}

/** Chalk doodles for the board's corner: three sets that take turns by question. */
const DOODLES = [
  // A light bulb with rays, and a star.
  [
    'M40 64 C 24 54, 24 26, 46 22 C 68 18, 74 46, 58 62 L 56 74 L 42 74 Z',
    'M43 80 H 56 M 45 86 H 54',
    'M48 10 V 2 M 24 22 L 18 16 M 72 22 L 78 16 M 16 44 H 8 M 80 44 H 88',
    'M118 30 L 122 42 L 134 42 L 124 50 L 128 62 L 118 54 L 108 62 L 112 50 L 102 42 L 114 42 Z',
  ],
  // A graduation cap with its tassel, and a tick.
  [
    'M14 40 L 62 22 L 110 40 L 62 58 Z',
    'M32 47 V 66 C 46 78, 78 78, 92 66 V 47',
    'M104 42 V 68 M 100 68 Q 104 76 108 68',
    'M124 60 L 132 70 L 150 44',
  ],
  // A laptop with code brackets, and an arrow going up.
  [
    'M24 26 H 92 V 66 H 24 Z',
    'M14 74 H 102 L 96 82 H 20 Z',
    'M48 38 L 40 46 L 48 54 M 68 38 L 76 46 L 68 54',
    'M134 74 V 30 M 122 42 L 134 28 L 146 42',
  ],
];

/** Chalk doodles in the corner of the board, drawn in one stroke after another once the answer is written. */
function Doodles({
  set,
  play,
  reduce,
  delay,
}: {
  set: number;
  play: boolean;
  reduce: boolean;
  delay: number;
}) {
  const paths = DOODLES[set];
  return (
    <svg aria-hidden viewBox="0 0 160 92" className="h-[78px] w-[136px] shrink-0 overflow-visible">
      {paths.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          fill="none"
          className={i === paths.length - 1 ? 'stroke-amber-200/70' : 'stroke-white/55'}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reduce ? false : { pathLength: 0, opacity: 0 }}
          animate={revealTo(play || reduce, { pathLength: 0, opacity: 0 }, { pathLength: 1, opacity: 1 })}
          transition={
            reduce ? { duration: 0 } : { duration: 0.45, ease: 'easeInOut', delay: delay + i * 0.3 }
          }
        />
      ))}
    </svg>
  );
}

/** Faint swirls of old, half-erased chalk on the board. */
function EraserHaze() {
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute inset-0 size-full"
      preserveAspectRatio="none"
      viewBox="0 0 100 100"
    >
      <g fill="none" stroke="white" strokeLinecap="round" className="[filter:blur(6px)]">
        <path d="M8 30 C 30 18, 52 40, 78 24" strokeWidth="9" strokeOpacity="0.035" />
        <path d="M20 78 C 40 64, 62 86, 92 70" strokeWidth="11" strokeOpacity="0.03" />
        <path d="M60 50 C 70 44, 84 56, 96 46" strokeWidth="7" strokeOpacity="0.03" />
      </g>
    </svg>
  );
}

/** Small, steady unevenness for handwriting: the same for a word every time it is written. */
const wobble = (i: number): CSSProperties => ({
  transform: `rotate(${(Math.sin(i * 12.9898) * 0.9).toFixed(2)}deg) translateY(${(Math.cos(i * 7.31) * 1.1).toFixed(2)}px)`,
});

/**
 * Text written word by word, like chalk on a board: each word draws in from the left after the one before,
 * slightly uneven like a hand. With `links`, names of our other pages are links (as everywhere else).
 */
function ChalkWords({
  text,
  play,
  reduce,
  start,
  step,
  links = false,
}: {
  text: string;
  play: boolean;
  reduce: boolean;
  start: number;
  step: number;
  links?: boolean;
}) {
  const pathname = usePathname() ?? '';
  const current = pathname.endsWith('/') ? pathname : `${pathname}/`;
  const pieces = links ? linkPieces(text, current) : [text];
  const hidden = { opacity: 0, clipPath: 'inset(-30% 100% -30% -8%)' };
  const shown = { opacity: 1, clipPath: 'inset(-30% -8% -30% -8%)' };
  let count = 0;
  const words = (part: string, key: string) =>
    part.split(/(\s+)/).map((bit, k) => {
      if (!bit) return null;
      if (/^\s+$/.test(bit)) return bit;
      const i = count++;
      return (
        <span key={`${key}-${k}`} className="inline-block" style={wobble(i)}>
          <motion.span
            className="inline-block"
            initial={reduce ? false : hidden}
            animate={revealTo(play || reduce, hidden, shown)}
            transition={
              reduce
                ? { duration: 0 }
                : { duration: Math.max(0.12, step * 2.2), ease: 'linear', delay: start + i * step }
            }
          >
            {bit}
          </motion.span>
        </span>
      );
    });
  return (
    <>
      {pieces.map((piece, p) =>
        typeof piece === 'string' ? (
          words(piece, String(p))
        ) : (
          <Link key={p} href={piece.href} className={INLINE_LINK}>
            {words(piece.text, `link-${p}`)}
          </Link>
        ),
      )}
    </>
  );
}

/*
 * Phones: the open answer as a small scene under its question. It plays each time it comes into view (not when
 * the page loads, so the visitor actually sees it): the little presenter walks in from the side and taps the
 * board, and the answer writes itself word by word. Off screen it resets, ready for the next visit.
 */
const MINI_VIEW = { amount: 0.5 };
/** How long the presenter takes to walk in, and when the writing starts (seconds). */
const MINI_WALK = 0.7;
const MINI_WRITE_AT = 0.85;

/** The presenter's steps on a phone board: walk in, tap the board, then keep pointing at it. */
function useMiniPresenter(play: boolean, reduce: boolean) {
  const [walking, setWalking] = useState(false);
  const [pose, setPose] = useState<TeacherPose>('rest');
  const [tapKey, setTapKey] = useState(0);
  useEffect(() => {
    if (reduce || !play) {
      setWalking(false);
      setPose(reduce ? 'point' : 'rest');
      return;
    }
    setWalking(true);
    const arrive = setTimeout(() => {
      setWalking(false);
      setPose('tap');
      setTapKey((key) => key + 1);
    }, MINI_WALK * 1000);
    const settle = setTimeout(() => setPose('point'), MINI_WALK * 1000 + 900);
    return () => {
      clearTimeout(arrive);
      clearTimeout(settle);
    };
  }, [play, reduce]);
  return { walking, pose, tapKey };
}

/** The little presenter in the corner of a phone board, facing the writing; it walks in from the right. */
function MiniPresenter({
  role = 'teacher',
  play,
  reduce,
  walking,
  pose,
  tapKey,
}: {
  role?: 'teacher' | 'recruiter';
  play: boolean;
  reduce: boolean;
  walking: boolean;
  pose: TeacherPose;
  tapKey: number;
}) {
  const from = { x: 56, opacity: 0 };
  return (
    <motion.span
      aria-hidden
      className="absolute bottom-1 right-1.5 block"
      initial={reduce ? false : from}
      animate={
        reduce
          ? { x: 0, opacity: 1 }
          : revealTo(play, from, {
              x: 0,
              opacity: 1,
              transition: { x: { duration: MINI_WALK, ease: 'linear' }, opacity: { duration: 0.2 } },
            })
      }
    >
      <span className="block -scale-x-100">
        <TeacherFigure
          role={role}
          pose={pose}
          walking={walking}
          tapKey={tapKey}
          className="h-[56px] w-[35px]"
        />
      </span>
    </motion.span>
  );
}

/** Phones (chalkboard): the answer written in chalk on a small board with its tray, the teacher in the corner. */
function MiniBoard({ answer, reduce }: { answer: string; reduce: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const play = useReplayInView(ref, MINI_VIEW);
  const presenter = useMiniPresenter(play, reduce);
  const step = Math.min(0.045, 1.4 / answer.split(/\s+/).length);
  return (
    <div ref={ref} className="mb-5">
      <div
        style={{ ...SLATE, borderImage: 'linear-gradient(180deg, #9c6638, #6c401e) 1' }}
        className="relative overflow-hidden border-[7px] border-solid pb-5 pl-5 pr-14 pt-4 text-white shadow-[inset_0_2px_8px_rgb(0_0_0/0.5)]"
      >
        <p className={cn('font-chalk text-[18px] leading-[1.55] text-white/90', CHALK_TEXT)}>
          <ChalkWords text={answer} play={play} reduce={reduce} start={MINI_WRITE_AT} step={step} links />
        </p>
        <MiniPresenter play={play} reduce={reduce} {...presenter} />
      </div>
      {/* The chalk tray: two sticks of chalk and the eraser. */}
      <div
        aria-hidden
        style={WOOD}
        className="relative -mx-1 h-2.5 rounded-b-[3px] shadow-[0_6px_10px_-6px_rgb(0_0_0/0.5)]"
      >
        <span className="absolute -top-1 left-[14%] h-1.5 w-7 rotate-[-2deg] rounded-full bg-[#f4f1e8]" />
        <span className="absolute -top-1 left-[24%] h-1.5 w-4 rotate-[4deg] rounded-full bg-amber-200" />
        <span className="absolute -top-2.5 right-[22%] flex h-3 w-10 flex-col overflow-hidden rounded-[2px]">
          <span className="h-1.5" style={WOOD} />
          <span className="flex-1 bg-stone-300" />
        </span>
      </div>
    </div>
  );
}

/**
 * Phones (pinboard): a small cork strip under the open question. The index card drops in and is pinned, the
 * answer is handwritten on it in blue pen, and the recruiter walks into the corner.
 */
function MiniCard({ answer, reduce }: { answer: string; reduce: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const play = useReplayInView(ref, MINI_VIEW);
  const presenter = useMiniPresenter(play, reduce);
  const on = play || reduce;
  const still = { duration: 0 };
  const step = Math.min(0.045, 1.4 / answer.split(/\s+/).length);
  const cardFrom = { y: -26, rotate: 7, opacity: 0 };
  const pinFrom = { scale: 0, y: -14, opacity: 0 };
  return (
    <div
      ref={ref}
      style={{ ...CORK, borderImage: 'linear-gradient(180deg, #e2b77e, #b98650) 1' }}
      className="relative mb-5 overflow-hidden border-[7px] border-solid pb-5 pl-4 pr-12 pt-5 shadow-[inset_0_2px_8px_rgb(60_28_5/0.4)]"
    >
      <motion.div
        style={indexCard(26, 28)}
        className="relative pb-2 pl-[40px] pr-3 shadow-[0_12px_16px_-10px_rgb(60_30_0/0.55),0_2px_3px_rgb(60_30_0/0.2)]"
        initial={reduce ? false : cardFrom}
        animate={revealTo(on, cardFrom, {
          y: 0,
          rotate: 1,
          opacity: 1,
          transition: reduce
            ? still
            : {
                default: { type: 'spring', stiffness: 240, damping: 15, delay: 0.25 },
                opacity: { duration: 0.2, delay: 0.25 },
              },
        })}
      >
        <motion.span
          aria-hidden
          className="absolute -top-2 left-1/2 -ml-2.5 block"
          initial={reduce ? false : pinFrom}
          animate={revealTo(on, pinFrom, {
            scale: [1.6, 0.9, 1],
            y: [-14, 2, 0],
            opacity: 1,
            transition: reduce ? still : { duration: 0.35, delay: 0.6, ease: 'easeOut' },
          })}
        >
          <PushPin />
        </motion.span>
        <p style={{ lineHeight: '26px', paddingTop: 28 }} className="font-chalk text-[16px] text-blue-900">
          <ChalkWords
            text={answer}
            play={play}
            reduce={reduce}
            start={MINI_WRITE_AT + 0.1}
            step={step}
            links
          />
        </p>
      </motion.div>
      <MiniPresenter role="recruiter" play={play} reduce={reduce} {...presenter} />
    </div>
  );
}
