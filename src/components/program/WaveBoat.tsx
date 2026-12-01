'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { useReducedMotionSafe } from '@/components/motion/primitives';
import { INCLUDED } from '@/components/program/lmsIcons';
import { cn } from '@/lib/cn';

/*
 * The front wave of the "Included with Every Program" strip (the lower, grey layer in LmsIncluded's Waves):
 * 6 periods across 2880 units, centred at 40 with a height of 18, drawn in the lower 60px of the 80px wave box,
 * twice as wide as the box and rolling sideways.
 */
const WAVE = { units: 2880, periods: 6, mid: 40, amp: 18, top: 20, scale: 60 / 80 };
/** Average paddling speed (px a second) and how long one stroke, on one side, takes (seconds). */
const SPEED = 64;
const STROKE = 0.6;
/** How long the celebration at the far side lasts, and the pause off screen before the next trip (ms). */
const CHEER_MS = 2600;
const REST_MS = 1200;
/** Where the paddler stops to raise the paddle, in px from the right edge; and just off screen either side. */
const TURN = 100;
const OFF = 52;
const SKIN = '#f1c19c';

/** The front wave's surface (px from the top of the wave box) at `x`, and its steepness there. */
function surface(x: number, shift: number, width: number) {
  const perPx = WAVE.units / (2 * width);
  const half = WAVE.units / WAVE.periods / 2;
  const u = (x - shift) * perPx;
  const k = ((u % (2 * half)) + 2 * half) % (2 * half);
  const rising = k < half;
  const t = (rising ? k : k - half) / half;
  const sign = rising ? -1 : 1;
  // Each half of the wave is a curve whose x moves evenly, so its height is exactly 3 × amp × t(1 − t).
  const y = WAVE.mid + sign * 3 * WAVE.amp * t * (1 - t);
  const slope = ((sign * 3 * WAVE.amp * (1 - 2 * t)) / half) * WAVE.scale * perPx;
  return { y: WAVE.top + y * WAVE.scale, slope };
}
/** How far something floating tilts with the wave's slope (degrees), damped and capped. */
const tiltFor = (slope: number, damp: number, cap: number) =>
  Math.max(-cap, Math.min(cap, ((Math.atan(slope) * 180) / Math.PI) * damp));

type Point = { x: number; y: number };
/** Where the lower and upper hands are, and how far the paddler leans forward (degrees). */
type Pose = { low: Point; up: Point; lean: number };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const mixPoint = (a: Point, b: Point, t: number): Point => ({ x: mix(a.x, b.x, t), y: mix(a.y, b.y, t) });
const mixPose = (a: Pose, b: Pose, t: number): Pose => ({
  low: mixPoint(a.low, b.low, t),
  up: mixPoint(a.up, b.up, t),
  lean: mix(a.lean, b.lean, t),
});
const ease = (t: number) => 0.5 - 0.5 * Math.cos(Math.PI * t);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

/*
 * The paddler, in boat units (1 unit = 1px): the waterline is y 0 and the bow points right. A stroke: the lower
 * hand pulls the blade back through the water from beside the feet to the hip while the top hand pushes forward;
 * then the blade lifts out and swings forward, and the next stroke goes in on the other side.
 */
const HIP: Point = { x: -5, y: -4 };
const SHOULDER_NEAR: Point = { x: -3.6, y: -13.6 };
const SHOULDER_FAR: Point = { x: -5.6, y: -14 };
const CATCH: Pose = { low: { x: 9, y: -6 }, up: { x: -2, y: -18 }, lean: 8 };
const FINISH: Pose = { low: { x: -1, y: -6 }, up: { x: 4, y: -18 }, lean: -2 };
/** The paddle raised over the head with both hands, at the far side. */
const CHEER: Pose = { low: { x: 3, y: -27 }, up: { x: -9, y: -27 }, lean: 0 };
/** Share of a stroke the blade spends in the water. */
const PULL = 0.62;
/** Half the distance between the hands, and half the paddle's shaft. */
const GRIP = 6;
const HALF = 19;
/** Where the near blade goes into the water at the catch, and the splash drops (sideways, height). */
const ENTRY: Point = { x: 14.5, y: 0 };
const DROPS = [
  [-3, 4.5],
  [1.5, 6],
  [4, 3.5],
] as const;

/*
 * The celebration at the far side, with the cargo aboard: the paddle goes up, the items on deck hop one after
 * another, and two bursts of confetti go up from the kayak and fall into the water. Boat units and seconds; the
 * pieces stay low enough to keep clear of the link above the waves.
 */
const CONFETTI_COLOURS = ['#e5232d', '#1f2680', '#fbbf24', '#10b981', '#0ea5e9'];
const CONFETTI = Array.from({ length: 18 }, (_, i) => {
  const second = i >= 9;
  const spread = (i * 0.618034) % 1; // evenly spread, not in order
  const angle = ((-90 + (spread - 0.5) * 130) * Math.PI) / 180;
  const speed = 26 + ((i * 37) % 19);
  return {
    from: second ? { x: 6, y: -30 } : { x: -12, y: -30 },
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    spin: ((i * 97) % 600) - 300,
    delay: (second ? 0.6 : 0.05) + (i % 3) * 0.03,
    colour: CONFETTI_COLOURS[i % CONFETTI_COLOURS.length],
    round: i % 3 === 0,
  };
});
const GRAVITY = 110;
const CONFETTI_S = 1.5;

/*
 * The cargo: what's included with every program (the chips above the waves), floating as buoys. The kayak
 * collects each one it reaches, and it hops onto the back deck, behind the paddler. Each trip brings the next
 * group, so over a few trips the kayak collects them all: the platform features, then the career support.
 */
const FEATURES = INCLUDED;
/** Where collected items sit on the back deck (boat units), in the order they are collected: a small pile. */
const SLOTS: Point[] = [
  { x: -30, y: -9.5 },
  { x: -23.5, y: -9.5 },
  { x: -17, y: -9.5 },
  { x: -26.75, y: -18 },
  { x: -20.25, y: -18 },
];
/** Size of an item on the deck (a buoy is 18px), the hop's length, and how far a buoy's centre floats above the water. */
const ABOARD = 0.62;
const HOP_MS = 520;
const FLOAT = 4;
/** The part of a buoy under the waterline shows faintly through the water. */
const UNDERWATER = 'linear-gradient(to bottom, #000 72%, rgb(0 0 0 / 0.3) 72%)';
/** Up to five buoys a trip on wide screens, three on phones, spread across the middle of the strip. */
const buoyCount = (width: number) => Math.min(SLOTS.length, width < 640 ? 3 : 5);
const buoyX = (i: number, count: number, width: number) =>
  width * (0.2 + (0.58 * i) / Math.max(1, count - 1));
/** The items of trip `trip`: the list in groups of `size`, in turn. */
function tripGroup(trip: number, size: number) {
  const groups = Math.ceil(FEATURES.length / size);
  const start = (trip % groups) * size;
  return FEATURES.map((_, i) => i).slice(start, start + size);
}

/** One item: floating, hopping aboard, aboard or not in this trip; `order` is its place among this trip's buoys. */
type Cargo = {
  state: 'float' | 'hop' | 'aboard' | 'hidden';
  order: number;
  slot: number;
  from: Point & { r: number };
  at: number;
};

function strokePose(s: number): Pose {
  if (s < PULL) return mixPose(CATCH, FINISH, ease(s / PULL));
  const r = (s - PULL) / (1 - PULL);
  const lift = Math.sin(Math.PI * r);
  const pose = mixPose(FINISH, CATCH, ease(r));
  return {
    ...pose,
    low: { x: pose.low.x, y: pose.low.y - 9 * lift },
    up: { x: pose.up.x, y: pose.up.y - 3 * lift },
  };
}

/** A point turned with the paddler's lean (about the hip). */
function lean(p: Point, degrees: number): Point {
  const a = (degrees * Math.PI) / 180;
  const dx = p.x - HIP.x;
  const dy = p.y - HIP.y;
  return { x: HIP.x + dx * Math.cos(a) - dy * Math.sin(a), y: HIP.y + dx * Math.sin(a) + dy * Math.cos(a) };
}

/** The kayak: navy hull with a red stripe, the cockpit rim and a deck line. */
function Hull() {
  return (
    <>
      <path
        d="M-34 -5.4Q-18 -3 0 -3.2Q18 -3 35 -6.6Q31 1.8 20 3.2L-20 3.2Q-30 1.6 -34 -5.4Z"
        className="fill-navy"
      />
      <path d="M-31.5 -3.4Q0 -0.6 32 -4.6" className="stroke-brand" strokeWidth="1.2" fill="none" />
      <ellipse cx="-4.6" cy="-3.3" rx="6.6" ry="1.3" className="fill-ink" />
      <path d="M9 -3.5 22 -4.3" stroke="white" strokeOpacity="0.6" strokeWidth="0.5" />
    </>
  );
}

/** The double paddle, drawn along its own x axis: a wooden shaft with a red blade at each end. */
function Paddle() {
  return (
    <>
      <path d={`M${-HALF} 0H${HALF}`} stroke="#8a5a2b" strokeWidth="1.2" strokeLinecap="round" />
      <ellipse cx={HALF - 2} rx="4.2" ry="1.8" className="fill-brand-600" />
      <ellipse cx={-(HALF - 2)} rx="4.2" ry="1.8" className="fill-brand-600" />
    </>
  );
}

type Phase = 'paddle' | 'cheer' | 'leave' | 'rest';

/**
 * The course candidate paddling a kayak along the front wave: the kayak sits in the water, rises, dips and tilts
 * with it, and surges a little with every stroke; the blade goes into the water on alternate sides with a small
 * splash. On the way the kayak collects the platform features floating as buoys (5, or 3 on phones), which hop
 * onto its back deck. At the far side the paddler glides to a stop and celebrates (paddle up, the cargo hopping,
 * confetti), then paddles off, and
 * the next trip starts from the left with the buoys back in the water. Built in the browser only, hidden from
 * screen readers; with reduced motion the kayak and buoys float still.
 */
export function WaveBoat() {
  const ref = useRef<HTMLSpanElement>(null);
  const cargoRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const torso = useRef<SVGGElement>(null);
  const armLow = useRef<SVGLineElement>(null);
  const armUp = useRef<SVGLineElement>(null);
  const handLow = useRef<SVGCircleElement>(null);
  const handUp = useRef<SVGCircleElement>(null);
  const frontWrap = useRef<SVGGElement>(null);
  const frontAbove = useRef<SVGGElement>(null);
  const frontBelow = useRef<SVGGElement>(null);
  const backWrap = useRef<SVGGElement>(null);
  const back = useRef<SVGGElement>(null);
  const ripple = useRef<SVGEllipseElement>(null);
  const splash = useRef<SVGGElement>(null);
  const confetti = useRef<SVGGElement>(null);
  const reduce = useReducedMotionSafe();
  const [mounted, setMounted] = useState(false);
  const [moving, setMoving] = useState(false);
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const above = `boat-above-${id}`;
  const below = `boat-below-${id}`;
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const el = ref.current;
    const box = el?.parentElement;
    const wave = box?.querySelector<SVGSVGElement>('.wave-roll-slow');
    const parts = {
      torso: torso.current,
      armLow: armLow.current,
      armUp: armUp.current,
      handLow: handLow.current,
      handUp: handUp.current,
      frontWrap: frontWrap.current,
      frontAbove: frontAbove.current,
      frontBelow: frontBelow.current,
      backWrap: backWrap.current,
      back: back.current,
      ripple: ripple.current,
      splash: splash.current,
      confetti: confetti.current,
    };
    const cargoNodes = cargoRefs.current;
    if (
      !el ||
      !box ||
      !wave ||
      Object.values(parts).some((part) => !part) ||
      cargoNodes.length < FEATURES.length ||
      cargoNodes.some((node) => !node)
    )
      return;
    const p = parts as { [K in keyof typeof parts]: NonNullable<(typeof parts)[K]> };
    const nodes = cargoNodes as HTMLSpanElement[];
    let width = box.clientWidth;
    // How far the rolling wave has moved right now (its CSS animation), in px.
    const shift = () => new DOMMatrixReadOnly(getComputedStyle(wave).transform).m41;
    /** Floats the kayak at `x`: on the wave, tilted with its slope. Returns where it is. */
    const place = (x: number, sh: number) => {
      const s = surface(x, sh, width);
      const tilt = tiltFor(s.slope, 0.7, 10);
      el.style.transform = `translate(${x.toFixed(1)}px, ${s.y.toFixed(1)}px) rotate(${tilt.toFixed(1)}deg)`;
      return { x, y: s.y, tilt };
    };
    const line = (node: SVGLineElement, a: Point, b: Point) => {
      node.setAttribute('x1', a.x.toFixed(2));
      node.setAttribute('y1', a.y.toFixed(2));
      node.setAttribute('x2', b.x.toFixed(2));
      node.setAttribute('y2', b.y.toFixed(2));
    };
    const dot = (node: SVGCircleElement | SVGEllipseElement, at: Point) => {
      node.setAttribute('cx', at.x.toFixed(2));
      node.setAttribute('cy', at.y.toFixed(2));
    };
    /** Draws the paddler and paddle. `side` 0 is a stroke on our side, 1 on the far side; `s` the stroke so far. */
    const draw = (pose: Pose, side: 0 | 1, s: number | null) => {
      const mid = mixPoint(pose.low, pose.up, 0.5);
      let ux = pose.low.x - pose.up.x;
      let uy = pose.low.y - pose.up.y;
      const length = Math.hypot(ux, uy) || 1;
      ux /= length;
      uy /= length;
      const lower = { x: mid.x + GRIP * ux, y: mid.y + GRIP * uy };
      const upper = { x: mid.x - GRIP * ux, y: mid.y - GRIP * uy };
      const paddle = `translate(${mid.x.toFixed(2)} ${mid.y.toFixed(2)}) rotate(${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(1)})`;
      p.torso.setAttribute('transform', `rotate(${pose.lean.toFixed(1)} ${HIP.x} ${HIP.y})`);
      line(p.armLow, lean(SHOULDER_NEAR, pose.lean), lower);
      line(p.armUp, lean(SHOULDER_FAR, pose.lean), upper);
      dot(p.handLow, lower);
      dot(p.handUp, upper);
      p.frontAbove.setAttribute('transform', paddle);
      p.frontBelow.setAttribute('transform', paddle);
      p.back.setAttribute('transform', paddle);
      p.frontWrap.style.display = side === 0 ? '' : 'none';
      p.backWrap.style.display = side === 1 ? '' : 'none';
      // Where the shaft cuts the water on our side: a small ring that travels with the blade.
      const inWater = side === 0 && uy > 0.1 && mid.y + HALF * uy > 0.5;
      if (inWater) dot(p.ripple, { x: mid.x + (-mid.y / uy) * ux, y: 0 });
      p.ripple.style.opacity = inWater ? '1' : '0';
      // A few drops as the blade goes in.
      const k = s === null || side !== 0 ? 1 : s / 0.25;
      p.splash.style.opacity = k < 1 ? (1 - k).toFixed(2) : '0';
      if (k < 1)
        [...p.splash.children].forEach((drop, i) =>
          dot(drop as SVGCircleElement, {
            x: ENTRY.x + DROPS[i][0] * k,
            y: ENTRY.y - DROPS[i][1] * Math.sin(Math.PI * k),
          }),
        );
    };

    /** The confetti, `t` seconds into the celebration (nothing outside it). */
    const celebrate = (t: number) => {
      const on = t >= 0 && t <= 2.4;
      p.confetti.style.opacity = on ? '1' : '0';
      if (!on) return;
      [...p.confetti.children].forEach((node, i) => {
        const piece = CONFETTI[i];
        const life = t - piece.delay;
        if (life < 0 || life > CONFETTI_S) return node.setAttribute('opacity', '0');
        const x = piece.from.x + piece.vx * life;
        const y = piece.from.y + piece.vy * life + 0.5 * GRAVITY * life * life;
        // Fades out towards the end, and as it reaches the water.
        const fade = clamp01((CONFETTI_S - life) / 0.45) * clamp01(1 - y / 6);
        node.setAttribute(
          'transform',
          `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${(piece.spin * life).toFixed(0)})`,
        );
        node.setAttribute('opacity', fade.toFixed(2));
      });
    };

    /** Puts one cargo item at `at` (px in the wave box), turned and scaled; under the waterline only while floating. */
    const setCargo = (i: number, at: Point, rotate: number, scale: number, floating: boolean) => {
      const node = nodes[i];
      node.style.transform = `translate(${at.x.toFixed(1)}px, ${at.y.toFixed(1)}px) rotate(${rotate.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
      node.style.opacity = scale > 0.01 ? '1' : '0';
      const buoy = node.firstElementChild as HTMLElement | null;
      if (buoy) {
        buoy.style.maskImage = floating ? UNDERWATER : 'none';
        buoy.style.setProperty('-webkit-mask-image', floating ? UNDERWATER : 'none');
      }
    };
    /** Buoy `i`, `order`-th of `count` this trip, floating on the wave; `rise` 0 to 1 as it bobs up at the start. */
    const floatAt = (i: number, order: number, count: number, sh: number, rise = 1) => {
      const bx = buoyX(order, count, width);
      const s = surface(bx, sh, width);
      const at = { x: bx, y: s.y - FLOAT + 6 * (1 - rise) };
      const r = tiltFor(s.slope, 0.6, 12);
      setCargo(i, at, r, ease(rise), true);
      return { ...at, r };
    };
    const hide = (i: number) => {
      nodes[i].style.opacity = '0';
    };

    if (reduce) {
      const still = () => {
        width = box.clientWidth;
        const sh = shift();
        draw(strokePose(0.3), 0, null);
        place(Math.min(120, width * 0.14), sh);
        const group = tripGroup(0, buoyCount(width));
        FEATURES.forEach((_, i) =>
          group.includes(i) ? floatAt(i, group.indexOf(i), group.length, sh) : hide(i),
        );
        el.style.opacity = '1';
      };
      still();
      const resize = new ResizeObserver(still);
      resize.observe(box);
      return () => resize.disconnect();
    }

    let x = -OFF;
    let speed = SPEED;
    let strokeTime = 0;
    let raised = 0;
    let phase: Phase = 'paddle';
    let until = 0;
    let cheerAt = -1e9;
    let frame = 0;
    let last = 0;
    // This trip's buoys, and when they bobbed up.
    let trip = -1;
    let count = 0;
    let collected = 0;
    let tripStart = -1;
    const cargo: Cargo[] = FEATURES.map(() => ({
      state: 'hidden',
      order: 0,
      slot: 0,
      from: { x: 0, y: 0, r: 0 },
      at: 0,
    }));
    const newTrip = (time: number) => {
      trip += 1;
      const group = tripGroup(trip, buoyCount(width));
      count = group.length;
      collected = 0;
      tripStart = time;
      cargo.forEach((item, i) => {
        item.state = group.includes(i) ? 'float' : 'hidden';
        item.order = group.indexOf(i);
      });
    };
    setMoving(true);
    const loop = (time: number) => {
      frame = requestAnimationFrame(loop);
      const dt = last ? Math.min(0.05, (time - last) / 1000) : 0;
      last = time;
      if (tripStart < 0) newTrip(time);
      if (phase === 'rest') {
        if (time < until) return;
        x = -OFF;
        speed = SPEED;
        phase = 'paddle';
        newTrip(time);
        setMoving(true);
      }
      const paddling = phase === 'paddle' || phase === 'leave';
      if (paddling) strokeTime += dt;
      const s = (strokeTime / STROKE) % 1;
      const side = (Math.floor(strokeTime / STROKE) % 2) as 0 | 1;
      // A surge while the blade pulls, a glide while it swings forward; a slow glide to a stop at the far side.
      const target = paddling ? SPEED * (s < PULL ? 1.2 : 0.68) : 0;
      speed += (target - speed) * Math.min(1, dt * (paddling ? 2.5 : 2.2));
      x += speed * dt;
      raised = clamp01(raised + (phase === 'cheer' ? dt : -dt) / 0.4);
      if (phase === 'paddle' && x >= width - TURN) {
        phase = 'cheer';
        until = time + CHEER_MS;
        cheerAt = time;
        setMoving(false);
      } else if (phase === 'cheer' && time >= until) {
        phase = 'leave';
        setMoving(true);
      } else if (phase === 'leave' && x > width + OFF) {
        phase = 'rest';
        until = time + REST_MS;
        setMoving(false);
        return;
      }
      const pump = 1.2 * Math.sin(time / 130);
      const cheer: Pose = {
        ...CHEER,
        low: { x: CHEER.low.x, y: CHEER.low.y + pump },
        up: { x: CHEER.up.x, y: CHEER.up.y + pump },
      };
      const pose = raised > 0 ? mixPose(strokePose(s), cheer, ease(raised)) : strokePose(s);
      draw(pose, raised > 0.5 ? 0 : side, paddling && raised === 0 ? s : null);
      celebrate((time - cheerAt) / 1000);
      const sh = shift();
      const kayak = place(x, sh);

      // The cargo: buoys bob until the bow reaches them, hop onto the back deck, then ride along.
      const a = (kayak.tilt * Math.PI) / 180;
      const onDeck = (slot: Point) => ({
        x: kayak.x + slot.x * Math.cos(a) - slot.y * Math.sin(a),
        y: kayak.y + slot.x * Math.sin(a) + slot.y * Math.cos(a),
      });
      cargo.forEach((item, i) => {
        if (item.state === 'hidden') return hide(i);
        if (item.state === 'float') {
          const rise = clamp01((time - tripStart - 300 - item.order * 140) / 500);
          const at = floatAt(i, item.order, count, sh, rise);
          if (phase === 'paddle' && kayak.x + 33 >= at.x) {
            item.state = 'hop';
            item.slot = Math.min(collected++, SLOTS.length - 1);
            item.from = at;
            item.at = time;
          }
          return;
        }
        const deck = onDeck(SLOTS[item.slot]);
        if (item.state === 'hop') {
          const t = clamp01((time - item.at) / HOP_MS);
          const e = ease(t);
          setCargo(
            i,
            { x: mix(item.from.x, deck.x, e), y: mix(item.from.y, deck.y, e) - 20 * Math.sin(Math.PI * t) },
            mix(item.from.r, kayak.tilt, e),
            mix(1, ABOARD, e),
            false,
          );
          if (t >= 1) {
            item.state = 'aboard';
            item.at = time;
          }
          return;
        }
        // On deck: a small bounce as it lands, and in the celebration a hop each, in turn, twice.
        const land = clamp01((time - item.at) / 260);
        const since = time - cheerAt - 250 - item.slot * 120;
        const hop =
          phase === 'cheer' && since > 0 ? 5 * Math.sin(Math.PI * clamp01((since % 1100) / 320)) : 0;
        const slot = SLOTS[item.slot];
        setCargo(
          i,
          onDeck({ x: slot.x, y: slot.y - hop }),
          kayak.tilt,
          ABOARD * (1 + 0.22 * Math.sin(Math.PI * land)),
          false,
        );
      });
    };

    draw(strokePose(0), 0, null);
    place(x, shift());
    FEATURES.forEach((_, i) => hide(i));
    el.style.opacity = '1';
    // Paddles only while the strip is on screen.
    const seen = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !frame) {
        last = 0;
        frame = requestAnimationFrame(loop);
      } else if (!entry.isIntersecting && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    });
    seen.observe(box);
    const resize = new ResizeObserver(() => (width = box.clientWidth));
    resize.observe(box);
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      resize.disconnect();
    };
  }, [mounted, reduce]);

  if (!mounted) return null;
  return (
    <>
      <span
        ref={ref}
        aria-hidden
        className={cn('absolute left-0 top-0 block opacity-0 will-change-transform', moving && 'boat-rowing')}
      >
        {/* The point on the waterline the kayak floats on is this span's corner. */}
        <svg
          viewBox="-48 -36 96 48"
          width="96"
          height="48"
          className="absolute -left-12 -top-9 block overflow-visible"
        >
          <defs>
            <clipPath id={above}>
              <rect x="-60" y="-60" width="120" height="60" />
            </clipPath>
            <clipPath id={below}>
              <rect x="-60" y="0" width="120" height="30" />
            </clipPath>
          </defs>
          {/* Wake: ripples drifting back from the stern. */}
          <g
            className="text-navy/30"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeLinecap="round"
          >
            <path className="boat-wake" d="M-35 0.6q-3-1.4-6 0" />
            <path className="boat-wake boat-wake-late" d="M-39 1.2q-3-1.4-6 0" />
          </g>
          {/* Strokes on the far side: the paddle behind the paddler and the kayak. */}
          <g ref={backWrap} clipPath={`url(#${above})`} style={{ display: 'none' }}>
            <g ref={back}>
              <Paddle />
            </g>
          </g>
          {/* The paddler, sitting in the cockpit, in a life jacket. */}
          <g ref={torso}>
            <rect x="-9.3" y="-16.2" width="8.8" height="13.6" rx="3.6" className="fill-brand" />
            <rect x="-8.8" y="-14.6" width="7.8" height="10.2" rx="2.2" className="fill-amber-400" />
            <path d="M-4.9 -14.6v10" className="stroke-amber-600" strokeWidth="0.6" />
            <circle cx="-3.6" cy="-20.6" r="4.3" fill={SKIN} />
            <path
              d="M-7.9 -20.2A4.3 4.3 0 0 1 0.5 -21.8Q-1.8 -23.1 -4.2 -21.6Q-5.6 -20.6 -6.1 -17.6Q-7.7 -18.4 -7.9 -20.2Z"
              className="fill-ink"
            />
            <circle cx="-1.3" cy="-20.6" r="0.6" className="fill-ink" />
            <path
              d="M-1.9 -18.5q0.9 0.6 1.8 0"
              className="stroke-ink"
              strokeWidth="0.5"
              fill="none"
              strokeLinecap="round"
            />
          </g>
          {/* The kayak above the waterline, then its underwater part, seen faintly through the water. */}
          <g clipPath={`url(#${above})`}>
            <Hull />
          </g>
          <g clipPath={`url(#${below})`} opacity="0.3">
            <Hull />
          </g>
          <line ref={armUp} className="stroke-brand" strokeWidth="2" strokeLinecap="round" />
          <line ref={armLow} className="stroke-brand-600" strokeWidth="2.2" strokeLinecap="round" />
          {/* Strokes on our side: the paddle in front, its blade going into the water. */}
          <g ref={frontWrap}>
            <g clipPath={`url(#${above})`}>
              <g ref={frontAbove}>
                <Paddle />
              </g>
            </g>
            <g clipPath={`url(#${below})`} opacity="0.35">
              <g ref={frontBelow}>
                <Paddle />
              </g>
            </g>
          </g>
          <circle ref={handUp} r="1.25" fill={SKIN} />
          <circle ref={handLow} r="1.25" fill={SKIN} />
          <ellipse
            ref={ripple}
            rx="2.8"
            ry="0.75"
            className="stroke-navy/40"
            fill="none"
            strokeWidth="0.6"
            style={{ opacity: 0 }}
          />
          <g ref={splash} className="fill-navy/35" style={{ opacity: 0 }}>
            {DROPS.map((_, i) => (
              <circle key={i} r="0.75" />
            ))}
          </g>
          {/* The celebration's confetti. */}
          <g ref={confetti} style={{ opacity: 0 }}>
            {CONFETTI.map((piece, i) =>
              piece.round ? (
                <circle key={i} r="0.85" fill={piece.colour} opacity="0" />
              ) : (
                <rect
                  key={i}
                  x="-1.2"
                  y="-0.7"
                  width="2.4"
                  height="1.4"
                  rx="0.3"
                  fill={piece.colour}
                  opacity="0"
                />
              ),
            )}
          </g>
        </svg>
      </span>
      {/* The platform features as buoys: each span's corner is the buoy's centre. */}
      {FEATURES.map(({ key, Icon }, i) => (
        <span
          key={key}
          ref={(node) => {
            cargoRefs.current[i] = node;
          }}
          aria-hidden
          className="absolute left-0 top-0 block opacity-0 will-change-transform"
        >
          <span className="absolute flex size-[18px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[1.5px] border-brand bg-paper shadow-[0_2px_6px_-2px_rgb(11_13_34/0.35)]">
            <Icon className="size-2.5 text-brand" strokeWidth={2.4} />
          </span>
        </span>
      ))}
    </>
  );
}
