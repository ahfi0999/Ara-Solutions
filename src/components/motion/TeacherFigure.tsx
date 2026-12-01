import { cn } from '@/lib/cn';

/** How the figure holds its hand: down at the side, pointing at the board, or tapping the board. */
export type TeacherPose = 'rest' | 'point' | 'tap';

/** Teacher (blazer, tie, glasses, pointer stick) or recruiter (headset, ID badge, clipboard, pen). */
export type FigureRole = 'teacher' | 'recruiter';

/** Arm angle for each pose (degrees, around the shoulder). */
const ARM: Record<TeacherPose, number> = { rest: 0, point: -122, tap: -122 };

/**
 * The FAQ presenter: our syllabus candidate in its finished look, facing right. As the teacher (chalkboard)
 * it wears a blazer, tie and glasses and holds a pointer stick; as the recruiter (pinboard) it wears a blue
 * blazer, a headset and an ID badge, keeps a clipboard under one arm and holds a pen. `walking` swings the
 * legs (shared walker animation); `tapKey` restarts the tap, so each change of question taps the board
 * again. Size it with `className` (it keeps its 24 x 38 shape).
 */
export function TeacherFigure({
  pose,
  role = 'teacher',
  walking = false,
  tapKey = 0,
  className,
}: {
  pose: TeacherPose;
  role?: FigureRole;
  walking?: boolean;
  tapKey?: number;
  className?: string;
}) {
  const skin = '#f1c19c';
  const recruiter = role === 'recruiter';
  const sleeve = recruiter ? 'stroke-blue-800' : 'stroke-slate-700';
  return (
    <svg viewBox="0 0 24 38" className={cn('block overflow-visible', walking && 'walker-walking', className)}>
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

      {/* Recruiter: a clipboard tucked under the back arm. */}
      {recruiter && (
        <g transform="rotate(-8 6.4 23.3)">
          <rect x="3.4" y="19.4" width="6" height="7.8" rx="0.7" className="fill-amber-700" />
          <rect x="4.1" y="20.5" width="4.6" height="6" className="fill-white" />
          <path d="M4.9 22h3M4.9 23.4h3M4.9 24.8h2" className="stroke-slate-400" strokeWidth="0.4" />
          <rect x="5.4" y="18.9" width="2.2" height="1.2" rx="0.3" className="fill-slate-400" />
        </g>
      )}

      {/* Blazer over a white shirt; a red tie for the teacher, a lanyard and ID badge for the recruiter. */}
      <rect
        x="7.5"
        y="17"
        width="9"
        height="11"
        rx="3.5"
        className={recruiter ? 'fill-blue-800' : 'fill-slate-700'}
      />
      <path d="M13 17.3h3.4v4.6Z" className="fill-white" />
      {recruiter ? (
        <>
          <path
            d="M13.3 17.6 14.6 22.1 15.9 17.6"
            className="stroke-brand"
            strokeWidth="0.5"
            fill="none"
            strokeLinejoin="round"
          />
          <rect x="13.4" y="21.8" width="2.5" height="3.1" rx="0.4" className="fill-white" />
          <rect x="13.4" y="21.8" width="2.5" height="0.9" className="fill-brand" />
          <path d="M14 23.6h1.3M14 24.3h0.9" className="stroke-slate-400" strokeWidth="0.3" />
        </>
      ) : (
        <path d="M15.4 17.6l1.1 1-0.4 5.2-0.9-1Z" className="fill-brand" />
      )}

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
      {recruiter ? (
        // Headset: band over the head, ear cup and a microphone by the mouth.
        <>
          <path
            d="M10.3 10.4C9.9 7.6 10.6 5.6 12.3 4.8"
            className="stroke-slate-300"
            strokeWidth="1.1"
            strokeLinecap="round"
            fill="none"
          />
          <rect x="9.1" y="10" width="2.5" height="3.6" rx="1.1" className="fill-slate-600" />
          <path
            d="M10.4 13.4Q10.9 15.6 13.3 15.3"
            className="stroke-slate-600"
            strokeWidth="0.6"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="13.5" cy="15.25" r="0.6" className="fill-ink" />
        </>
      ) : (
        <>
          <circle cx="15.1" cy="11.3" r="1.9" className="fill-white/30 stroke-ink" strokeWidth="0.75" />
          <path d="M13.2 11 10.4 10.6" className="stroke-ink" strokeWidth="0.75" strokeLinecap="round" />
        </>
      )}

      {/* Front arm: the pointer stick (white chalk-dusty tip), or the recruiter's pen. */}
      <g
        key={tapKey}
        className={cn('teacher-arm', pose === 'tap' && 'teacher-tap')}
        style={{ transform: `rotate(${ARM[pose]}deg)` }}
      >
        {recruiter ? (
          <>
            <path d="M12.4 26.4 11.3 31.4" className="stroke-ink" strokeWidth="1.1" strokeLinecap="round" />
            <circle cx="11.25" cy="31.6" r="0.45" className="fill-blue-500" />
          </>
        ) : (
          <>
            <path
              d="M12.3 26.6 9 39.6"
              className="stroke-amber-800"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
            <circle cx="9" cy="39.6" r="0.75" className="fill-white" />
          </>
        )}
        <path d="M12 19v6" className={sleeve} strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="12" cy="26.2" r="1.4" fill={skin} />
      </g>
    </svg>
  );
}
