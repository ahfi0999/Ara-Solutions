import { cn } from '@/lib/cn';

export type MarqueeLogo = {
  id: string;
  name: string;
  /** Logo file under /public. Without one, the name is shown as a wordmark. */
  src?: string;
  /** Logo height in px, so wide wordmarks and compact marks look equally weighted. */
  height?: number;
};

/** For a company without a logo file: its name set as a simple wordmark (first word large). */
function Wordmark({ name }: { name: string }) {
  const [first, ...rest] = name.split(' ');
  return (
    <span className="text-center leading-tight">
      <span className="block text-[18px] font-bold tracking-tight text-ink">{first}</span>{' '}
      {rest.length > 0 && (
        <span className="mt-0.5 block text-[9.5px] font-semibold uppercase tracking-[0.16em] text-muted">
          {rest.join(' ')}
        </span>
      )}
    </span>
  );
}

/**
 * One white band of logos rolling sideways forever (the list is drawn twice so the loop is seamless),
 * with thin dividers between logos. It pauses while the pointer is over it, so a visitor can read a logo.
 * Logos load straight away (they are small) so no tile is ever empty as it rolls in.
 *
 * `spotlight`: the logos sit in soft grey and each turns to full colour as it rolls through the middle of the
 * band, under a faint red glow. A full-colour copy of the band rolls in step on top and shows only through a
 * window in the middle; it is hidden from screen readers. Hovering turns every logo to colour (and stops the band).
 */
export function LogoMarquee({
  items,
  duration,
  reverse = false,
  label,
  spotlight = false,
}: {
  items: MarqueeLogo[];
  /** Seconds for one full loop. */
  duration: number;
  reverse?: boolean;
  label: string;
  spotlight?: boolean;
}) {
  /** The rolling list; `lens` is the full-colour copy for the spotlight. */
  const track = (lens: boolean) => (
    <ul
      aria-label={lens ? undefined : label}
      className={cn(
        'flex shrink-0 animate-marquee group-hover/marquee:[animation-play-state:paused]',
        reverse && '[animation-direction:reverse]',
      )}
      style={{ '--marquee-duration': `${duration}s` } as React.CSSProperties}
    >
      {[...items, ...items].map((item, index) => {
        const copy = index >= items.length;
        return (
          <li
            key={`${item.id}-${index}`}
            aria-hidden={(!lens && copy) || undefined}
            className={cn(
              'flex h-20 w-40 shrink-0 items-center justify-center border-r px-6 sm:h-24 sm:w-52 sm:px-8',
              lens ? 'border-transparent' : 'border-line',
            )}
          >
            <span
              className={cn(
                'flex max-w-full items-center justify-center',
                spotlight &&
                  !lens &&
                  'opacity-45 grayscale transition-[filter,opacity] duration-500 group-hover/marquee:opacity-100 group-hover/marquee:grayscale-0',
              )}
            >
              {item.src ? (
                /* eslint-disable-next-line @next/next/no-img-element -- small logo files */
                <img
                  src={item.src}
                  alt={item.name}
                  title={item.name}
                  decoding="async"
                  style={{ height: item.height ?? 28 }}
                  className="max-h-11 w-auto max-w-full object-contain"
                />
              ) : (
                <Wordmark name={item.name} />
              )}
            </span>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="group/marquee relative overflow-hidden rounded-2xl border border-line bg-paper shadow-soft">
      {spotlight && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(closest-side,rgb(229_35_45/0.08),transparent)] bg-[length:38%_100%] bg-center bg-no-repeat"
        />
      )}
      <div className="flex [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
        {track(false)}
      </div>
      {spotlight && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 flex transition-opacity duration-500 [mask-image:linear-gradient(to_right,transparent_12%,black_28%,black_72%,transparent_88%)] group-hover/marquee:opacity-0 sm:[mask-image:linear-gradient(to_right,transparent_31%,black_43%,black_57%,transparent_69%)]"
        >
          {track(true)}
        </div>
      )}
    </div>
  );
}
