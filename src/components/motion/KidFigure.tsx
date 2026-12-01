import { cn } from '@/lib/cn';

export type WalkerMode = 'still' | 'walking' | 'waving';

/** The walker: a kid facing right. Stage 0 carries a backpack, 1 a laptop bag, 2 wears a crown. */
export function KidFigure({ stage, mode }: { stage: number; mode: WalkerMode }) {
  const only = (on: boolean) => cn('transition-opacity duration-300', on ? 'opacity-100' : 'opacity-0');
  const skin = '#f1c19c';
  return (
    <svg
      viewBox="0 0 24 38"
      width="24"
      height="38"
      className={cn(
        'block overflow-visible',
        mode === 'walking' && 'walker-walking',
        mode === 'waving' && 'walker-waving',
      )}
    >
      {/* Back arm and both legs sit behind the body. */}
      <g className="walker-arm walker-b">
        <path d="M12 19v6" className="stroke-brand-600" strokeWidth="2.6" strokeLinecap="round" />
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
      <rect
        x="3.2"
        y="17.5"
        width="5.8"
        height="8.5"
        rx="2"
        className={cn('fill-sky-500', only(stage === 0))}
      />
      <rect x="7.5" y="17" width="9" height="11" rx="3.5" className="fill-brand" />
      <path
        d="M10 17.6v6.2"
        className={cn('stroke-sky-700', only(stage === 0))}
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <g className={only(stage === 1)}>
        <path d="M9 17.6 16 24" className="stroke-ink" strokeWidth="1.1" strokeLinecap="round" />
        <rect x="14" y="23.5" width="7.5" height="5.5" rx="1.2" className="fill-ink" />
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
      <path
        d="M7.6 6.2 8.3 2.2 10.4 4.4 12 1.4 13.6 4.4 15.7 2.2 16.4 6.2Z"
        className={cn('fill-amber-400 stroke-amber-500', only(stage === 2))}
        strokeWidth="0.6"
        strokeLinejoin="round"
      />
      {/* Front arm: swings while walking, waves at the end. */}
      <g className="walker-arm walker-a walker-wave">
        <path d="M12 19v6" className="stroke-brand-600" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="12" cy="26.2" r="1.4" fill={skin} />
      </g>
    </svg>
  );
}
