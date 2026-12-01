import { cn } from '@/lib/cn';
import type { WalkerMode } from '@/components/motion/KidFigure';

/** How many looks the candidate has on the way down the syllabus; one more (`CANDIDATE_FORMS`) is the finish. */
export const CANDIDATE_FORMS = 8;

/**
 * The syllabus candidate, facing right, who changes look at every step: 0 a backpack, 1 glasses, 2 a book,
 * 3 a headset for live classes, 4 a laptop bag, 5 a certification medal, 6 a blazer and tie, 7 a briefcase.
 * At the finish (`form` 8) it wears a crown and sets the briefcase down. Shares the walker animations
 * (walking, waving) with `KidFigure`.
 */
export function CandidateFigure({
  form,
  mode,
  className,
}: {
  form: number;
  mode: WalkerMode;
  className?: string;
}) {
  const show = (on: boolean) => cn('transition-opacity duration-300', on ? 'opacity-100' : 'opacity-0');
  const between = (from: number, to: number) => show(form >= from && form <= to);
  const skin = '#f1c19c';
  const blazer = form >= 6;
  const sleeve = cn('transition-colors duration-300', blazer ? 'stroke-slate-700' : 'stroke-brand-600');
  return (
    <svg
      viewBox="0 0 24 38"
      width="24"
      height="38"
      className={cn(
        'block overflow-visible',
        mode === 'walking' && 'walker-walking',
        mode === 'waving' && 'walker-waving',
        className,
      )}
    >
      {/* Back arm and both legs sit behind the body. */}
      <g className="walker-arm walker-b">
        <path d="M12 19v6" className={sleeve} strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="12" cy="26.2" r="1.4" fill={skin} />
      </g>
      <path
        d="M12 27v8.5h3"
        className="walker-leg walker-a stroke-ink"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M12 27v8.5h3"
        className="walker-leg walker-b stroke-ink"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Backpack (looks 0 to 3). */}
      <rect x="3.2" y="17.5" width="5.8" height="8.5" rx="2" className={cn('fill-sky-500', between(0, 3))} />

      {/* Body: a brand T-shirt, then a blazer over a white shirt and tie. */}
      <rect
        x="7.5"
        y="17"
        width="9"
        height="11"
        rx="3.5"
        className={cn('transition-colors duration-300', blazer ? 'fill-slate-700' : 'fill-brand')}
      />
      <g className={show(blazer)}>
        <path d="M13 17.3h3.4v4.6Z" className="fill-white" />
        <path d="M15.4 17.6l1.1 1-0.4 5.2-0.9-1Z" className="fill-brand" />
      </g>
      <path
        d="M10 17.6v6.2"
        className={cn('stroke-sky-700', between(0, 3))}
        strokeWidth="1.3"
        strokeLinecap="round"
      />

      {/* Laptop bag (looks 4 to 6). */}
      <g className={between(4, 6)}>
        <path d="M9 17.6 16 24" className="stroke-ink" strokeWidth="1.1" strokeLinecap="round" />
        <rect x="14" y="23.5" width="7.5" height="5.5" rx="1.2" className="fill-ink" />
      </g>

      {/* Certification medal (look 5), worn over the bag strap. */}
      <g className={between(5, 5)}>
        <path d="M11 17.3l2.4 3.4 2.4-3.4" className="stroke-sky-300" strokeWidth="1" fill="none" />
        <circle cx="13.4" cy="21.6" r="2" className="fill-amber-400 stroke-amber-600" strokeWidth="0.5" />
      </g>

      {/* Briefcase set down beside the candidate at the finish. */}
      <g className={between(8, 8)}>
        <path d="M18 31.4v-1.3h2.6v1.3" className="stroke-amber-900" strokeWidth="0.8" fill="none" />
        <rect x="16.4" y="31.2" width="5.8" height="4.6" rx="0.9" className="fill-amber-700" />
      </g>

      {/* Head, hair and face. */}
      <circle cx="12" cy="11" r="6" fill={skin} />
      <path
        d="M6 11.2A6 6 0 0 1 18 10.4C16.6 8.6 14 7.8 11.6 8.6 9.6 9.3 7.6 10.2 6 11.2Z"
        className="fill-ink"
      />
      <path d="M6.1 10.6A6 6 0 0 0 8.4 15.8L9 11.2Z" className="fill-ink" />
      <circle cx="14.8" cy="11.4" r="0.95" className="fill-ink" />
      <path
        d="M13.6 13.9q1.3 1.1 2.7 0"
        className="stroke-ink"
        strokeWidth="0.9"
        strokeLinecap="round"
        fill="none"
      />

      {/* Glasses (from look 1 on). */}
      <g className={show(form >= 1)}>
        <circle cx="15.1" cy="11.3" r="1.9" className="fill-white/30 stroke-ink" strokeWidth="0.75" />
        <path d="M13.2 11 10.4 10.6" className="stroke-ink" strokeWidth="0.75" strokeLinecap="round" />
      </g>

      {/* Headset for live classes (look 3). */}
      <g className={between(3, 3)}>
        <path
          d="M10.2 10.4C9.6 6.6 12.2 4.2 15.4 5.2"
          className="stroke-sky-500"
          strokeWidth="1.3"
          fill="none"
          strokeLinecap="round"
        />
        <rect x="8.7" y="9.4" width="3" height="4.2" rx="1.3" className="fill-sky-500" />
        <path
          d="M11 13.4q1.6 2 4.2 1.7"
          className="stroke-ink"
          strokeWidth="0.7"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="15.4" cy="15.1" r="0.8" className="fill-ink" />
      </g>

      {/* Crown at the finish. */}
      <path
        d="M7.6 6.2 8.3 2.2 10.4 4.4 12 1.4 13.6 4.4 15.7 2.2 16.4 6.2Z"
        className={cn('fill-amber-400 stroke-amber-500', between(8, 8))}
        strokeWidth="0.6"
        strokeLinejoin="round"
      />

      {/* Front arm: swings while walking, waves at the end. It carries the book, then the briefcase. */}
      <g className="walker-arm walker-a walker-wave">
        <path d="M12 19v6" className={sleeve} strokeWidth="2.6" strokeLinecap="round" />
        <g className={between(2, 2)}>
          <rect x="12.2" y="23.2" width="4.4" height="5.6" rx="0.6" className="fill-emerald-500" />
          <path d="M12.9 23.2v5.6" className="stroke-emerald-700" strokeWidth="0.7" />
        </g>
        <g className={between(7, 7)}>
          <path d="M11 27.6v-1.4h2.6v1.4" className="stroke-amber-900" strokeWidth="0.8" fill="none" />
          <rect x="9.4" y="27.4" width="5.8" height="4.6" rx="0.9" className="fill-amber-700" />
        </g>
        <circle cx="12" cy="26.2" r="1.4" fill={skin} />
      </g>
    </svg>
  );
}

/** A small burst of sparkles around the candidate when it changes look. Mount it keyed by the look. */
export function FormSparkle() {
  const spots = [
    [-12, -26],
    [14, -30],
    [-14, -8],
    [16, -10],
    [0, -40],
  ];
  return (
    <span aria-hidden className="pointer-events-none absolute left-1/2 top-1/2">
      {spots.map(([x, y], i) => (
        <span
          key={i}
          style={{ '--sx': `${x}px`, '--sy': `${y}px`, animationDelay: `${i * 30}ms` } as React.CSSProperties}
          className={cn(
            'form-sparkle absolute size-1.5 rotate-45 rounded-[1px]',
            i % 2 ? 'bg-amber-400' : 'bg-brand',
          )}
        />
      ))}
    </span>
  );
}
