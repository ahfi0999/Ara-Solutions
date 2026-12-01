import { cn } from '@/lib/cn';

/** How the teacher holds the pointer: down at the side, pointing at the board, or tapping the board with it. */
export type TeacherPose = 'rest' | 'point' | 'tap';

/** Arm angle for each pose (degrees, around the shoulder). */
const ARM: Record<TeacherPose, number> = { rest: 0, point: -122, tap: -122 };

/**
 * The FAQ teacher: our syllabus candidate in its finished look (blazer, tie, glasses), facing right and
 * holding a pointer stick. `walking` swings the legs (shared walker animation); `tapKey` restarts the tap, so
 * each change of question taps the board again. Size it with `className` (it keeps its 24 x 38 shape).
 */
export function TeacherFigure({
  pose,
  walking = false,
  tapKey = 0,
  className,
}: {
  pose: TeacherPose;
  walking?: boolean;
  tapKey?: number;
  className?: string;
}) {
  const skin = '#f1c19c';
  return (
    <svg viewBox="0 0 24 38" className={cn('block overflow-visible', walking && 'walker-walking', className)}>
      {/* Back arm and both legs sit behind the body. */}
      <g className="walker-arm walker-b">
        <path d="M12 19v6" className="stroke-slate-700" strokeWidth="2.6" strokeLinecap="round" />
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

      {/* Blazer over a white shirt and a red tie. */}
      <rect x="7.5" y="17" width="9" height="11" rx="3.5" className="fill-slate-700" />
      <path d="M13 17.3h3.4v4.6Z" className="fill-white" />
      <path d="M15.4 17.6l1.1 1-0.4 5.2-0.9-1Z" className="fill-brand" />

      {/* Head, hair, face and glasses. */}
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
      <circle cx="15.1" cy="11.3" r="1.9" className="fill-white/30 stroke-ink" strokeWidth="0.75" />
      <path d="M13.2 11 10.4 10.6" className="stroke-ink" strokeWidth="0.75" strokeLinecap="round" />

      {/* Front arm with the pointer stick (white chalk-dusty tip). */}
      <g
        key={tapKey}
        className={cn('teacher-arm', pose === 'tap' && 'teacher-tap')}
        style={{ transform: `rotate(${ARM[pose]}deg)` }}
      >
        <path d="M12.3 26.6 9 39.6" className="stroke-amber-800" strokeWidth="1.1" strokeLinecap="round" />
        <circle cx="9" cy="39.6" r="0.75" className="fill-white" />
        <path d="M12 19v6" className="stroke-slate-700" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="12" cy="26.2" r="1.4" fill={skin} />
      </g>
    </svg>
  );
}
